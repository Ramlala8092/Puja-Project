import { Router } from "express";
import { body } from "express-validator";
import {
  forgotPassword,
  googleLogin,
  login,
  logout,
  me,
  register,
  resetPassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { authLimiter } from "../middleware/rateLimiters.js";

const router = Router();

const passwordRule = body("password")
  .isLength({ min: 8, max: 72 })
  .withMessage("Password must be at least 8 characters")
  .matches(/[A-Za-z]/)
  .withMessage("Password must contain a letter")
  .matches(/[0-9]/)
  .withMessage("Password must contain a number");

router.post(
  "/register",
  authLimiter,
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Name is required"),
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  passwordRule,
  body("language").optional().isIn(["en", "hi"]),
  validate,
  register,
);

router.post(
  "/login",
  authLimiter,
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
  validate,
  login,
);

router.post(
  "/google",
  authLimiter,
  body("credential").isString().notEmpty().withMessage("Google credential is required"),
  validate,
  googleLogin,
);

router.post(
  "/forgot-password",
  authLimiter,
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  validate,
  forgotPassword,
);

router.post(
  "/reset-password/:token",
  authLimiter,
  passwordRule,
  validate,
  resetPassword,
);

router.get("/me", protect, me);
router.post("/logout", protect, logout);

export default router;
