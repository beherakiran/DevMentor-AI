import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";
import { clearAuthCookie, setAuthCookie } from "../utils/authToken.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  let user;
  try {
    user = await User.create({ name, email, password });
  } catch (err) {
    if (err.code === 11000) {
      throw new ApiError(409, "An account with this email already exists");
    }
    throw err;
  }

  setAuthCookie(res, user);
  sendSuccess(res, 201, "Account created successfully", { user });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  setAuthCookie(res, user);
  sendSuccess(res, 200, "Logged in successfully", { user });
};

export const getMe = (req, res) => {
  sendSuccess(res, 200, "User fetched successfully", { user: req.user });
};

export const logout = async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { $inc: { tokenVersion: 1 } });
  clearAuthCookie(res);
  sendSuccess(res, 200, "Logged out successfully");
};
