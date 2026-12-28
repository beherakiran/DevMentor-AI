import jwt from "jsonwebtoken";

const COOKIE_NAME = "token";
const SESSION_DAYS = 7;

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
});

export const setAuthCookie = (res, user) => {
  const token = jwt.sign(
    { tokenVersion: user.tokenVersion },
    process.env.JWT_SECRET,
    { subject: user.id, expiresIn: `${SESSION_DAYS}d` },
  );

  res.cookie(COOKIE_NAME, token, {
    ...cookieOptions(),
    maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000,
  });
};

export const clearAuthCookie = (res) =>
  res.clearCookie(COOKIE_NAME, cookieOptions());

export const readAuthCookie = (req) => {
  try {
    return jwt.verify(req.cookies[COOKIE_NAME], process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return null;
  }
};
