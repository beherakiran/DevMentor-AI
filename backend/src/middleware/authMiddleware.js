import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { readAuthCookie } from "../utils/authToken.js";

export const protect = async (req, res, next) => {
  const payload = readAuthCookie(req);
  const user = payload && (await User.findById(payload.sub));

  if (!user || user.tokenVersion !== payload.tokenVersion) {
    throw new ApiError(401, "Please log in to continue");
  }

  req.user = user;
  next();
};
