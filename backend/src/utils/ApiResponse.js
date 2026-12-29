export const sendSuccess = (res, statusCode, message, data = {}) =>
  res.status(statusCode).json({ _status: true, message, _data: data });
