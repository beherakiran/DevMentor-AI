import ApiError from "../utils/ApiError.js";

export const notFound = (req, res) => {
  throw new ApiError(404, `Route not found: ${req.method} ${req.path}`);
};

const describeError = (err) => {
  if (err instanceof ApiError) return [err.statusCode, err.message];
  if (err.type === "entity.parse.failed")
    return [400, "Invalid JSON in request body"];
  if (err.type === "entity.too.large")
    return [413, "Request body is too large"];
  if (err.name === "CastError") return [400, `Invalid ${err.path}`];

  if (err.status >= 400 && err.status < 500)
    return [err.status, "Invalid request"];
  return [500, "Something went wrong. Please try again."];
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const [statusCode, message] = describeError(err);

  if (statusCode === 500) console.error(err);

  res.status(statusCode).json({ _status: false, message });
};
