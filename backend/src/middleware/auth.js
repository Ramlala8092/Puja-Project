import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { ApiError, asyncHandler } from "../utils/apiError.js";

export function signToken(user) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
  );
}

function extractToken(req) {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) return header.slice(7).trim();
  if (req.cookies?.token) return req.cookies.token;
  return null;
}

/** Requires a valid JWT and loads the current user. */
export const protect = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) throw ApiError.unauthorized("Please sign in to continue");

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw ApiError.unauthorized("Your session has expired. Please sign in again");
  }

  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) {
    throw ApiError.unauthorized("This account is no longer active");
  }

  // Invalidate tokens issued before the last password change.
  if (
    user.passwordChangedAt &&
    decoded.iat &&
    decoded.iat * 1000 < user.passwordChangedAt.getTime()
  ) {
    throw ApiError.unauthorized("Password changed. Please sign in again");
  }

  req.user = user;
  next();
});

/** Attaches the user when a token is present, but never rejects the request. */
export const optionalAuth = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user && user.isActive) req.user = user;
  } catch {
    // Ignore invalid tokens for public endpoints.
  }

  return next();
});

/** Role based access control. Normal users can never reach admin handlers. */
export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden("Admin access only"));
    }
    return next();
  };
}

export const adminOnly = [protect, authorize("admin")];
