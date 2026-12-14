import crypto from "node:crypto";
import { OAuth2Client } from "google-auth-library";
import { User } from "../models/User.js";
import { signToken } from "../middleware/auth.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";
import { sendPasswordResetEmail } from "../services/emailService.js";

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  role: user.role,
  language: user.language,
  location: user.location,
  zodiacSign: user.zodiacSign,
  preferences: user.preferences,
  reminders: user.reminders,
  isActive: user.isActive,
  lastLoginAt: user.lastLoginAt,
  createdAt: user.createdAt,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, language, cityId, cityName, lat, lon, tz } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) throw ApiError.conflict("An account with this email already exists");

  const user = await User.create({
    name,
    email,
    password,
    language: language === "hi" ? "hi" : "en",
    location: {
      cityId: cityId || "varanasi",
      name: cityName || "Varanasi",
      lat: typeof lat === "number" ? lat : 25.3176,
      lon: typeof lon === "number" ? lon : 82.9739,
      tz: tz || "Asia/Kolkata",
    },
  });

  user.recordActivity("register", "Created a PujaGuide account");
  await user.save();

  const token = signToken(user);
  return sendSuccess(res, { token, user: publicUser(user) }, undefined, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) throw ApiError.unauthorized("Email or password is incorrect");
  if (!user.isActive) throw ApiError.forbidden("This account has been disabled");

  if (!user.password) {
    throw ApiError.badRequest(
      "This account uses Google sign-in. Please continue with Google.",
    );
  }

  const matches = await user.comparePassword(password);
  if (!matches) throw ApiError.unauthorized("Email or password is incorrect");

  user.lastLoginAt = new Date();
  user.recordActivity("login", "Signed in with email");
  await user.save();

  const token = signToken(user);
  return sendSuccess(res, { token, user: publicUser(user) });
});

/**
 * Google sign-in.
 *
 * The frontend sends the Google ID token (credential) obtained from Google
 * Identity Services. Only the token is trusted; it is verified against
 * GOOGLE_CLIENT_ID on the server. No client secret is exposed to the browser.
 */
export const googleLogin = asyncHandler(async (req, res) => {
  const { credential } = req.body;

  if (!process.env.GOOGLE_CLIENT_ID) {
    throw new ApiError(
      503,
      "Google sign-in is not configured on this server. Set GOOGLE_CLIENT_ID in backend/.env.",
    );
  }

  if (!credential) throw ApiError.badRequest("Google credential is required");

  const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  let payload;
  try {
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch {
    throw ApiError.unauthorized("Google sign-in could not be verified");
  }

  if (!payload?.email || !payload.email_verified) {
    throw ApiError.unauthorized("Google account email is not verified");
  }

  let user = await User.findOne({
    $or: [{ googleId: payload.sub }, { email: payload.email.toLowerCase() }],
  });

  if (!user) {
    user = await User.create({
      name: payload.name || payload.email.split("@")[0],
      email: payload.email.toLowerCase(),
      googleId: payload.sub,
      avatar: payload.picture || "",
      role: "user",
    });
  } else if (!user.googleId) {
    user.googleId = payload.sub;
    if (!user.avatar && payload.picture) user.avatar = payload.picture;
  }

  user.lastLoginAt = new Date();
  user.recordActivity("login", "Signed in with Google");
  await user.save();

  const token = signToken(user);
  return sendSuccess(res, { token, user: publicUser(user) });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  const genericMessage =
    "If an account exists for this email, a password reset link has been sent.";

  if (!user) {
    return sendSuccess(res, { message: genericMessage });
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  user.passwordResetToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");
  user.passwordResetExpires = new Date(Date.now() + 30 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.APP_URL || "http://localhost:5173"}/reset-password/${rawToken}`;

  let emailSent = false;
  try {
    emailSent = await sendPasswordResetEmail({ user, resetUrl });
  } catch (error) {
    console.error("[auth] reset email failed:", error.message);
  }

  const devHint =
    !emailSent && process.env.NODE_ENV !== "production"
      ? { devResetUrl: resetUrl }
      : {};

  if (process.env.NODE_ENV !== "production" && !emailSent) {
    console.log(`[auth] password reset link for ${user.email}: ${resetUrl}`);
  }

  return sendSuccess(res, { message: genericMessage, ...devHint });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!token || token.length < 20) throw ApiError.badRequest("Invalid reset token");

  const hashed = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashed,
    passwordResetExpires: { $gt: new Date() },
  }).select("+password +passwordResetToken +passwordResetExpires");

  if (!user) throw ApiError.badRequest("This reset link is invalid or has expired");

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  user.recordActivity("profile", "Password was reset");
  await user.save();

  const authToken = signToken(user);
  return sendSuccess(res, {
    message: "Password updated successfully",
    token: authToken,
    user: publicUser(user),
  });
});

export const me = asyncHandler(async (req, res) =>
  sendSuccess(res, { user: publicUser(req.user) }),
);

export const logout = asyncHandler(async (req, res) => {
  // JWTs are stateless: the client discards the token. This endpoint exists so
  // the frontend has a single, explicit logout call.
  return sendSuccess(res, { message: "Signed out" });
});

export { publicUser };
