import { Router } from "express";
import { body, param } from "express-validator";
import {
  addFavorite,
  listFavorites,
  listProgress,
  removeFavorite,
  resetProgress,
  saveProgress,
  toggleStep,
  updateProgress,
} from "../controllers/progressController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const progressRouter = Router();

progressRouter.use(protect);

progressRouter.post(
  "/",
  body("pujaId").isString().notEmpty().withMessage("pujaId is required"),
  body("completedSteps").optional().isArray(),
  body("currentStep").optional().isInt({ min: 0 }),
  validate,
  saveProgress,
);

progressRouter.get("/", listProgress);

progressRouter.put(
  "/:id",
  param("id").isMongoId().withMessage("Invalid progress id"),
  body("completedSteps").optional().isArray(),
  body("notes").optional().isString().isLength({ max: 1000 }),
  validate,
  updateProgress,
);

progressRouter.post(
  "/:pujaId/toggle",
  body("stepIndex").isInt({ min: 0 }).withMessage("stepIndex is required"),
  validate,
  toggleStep,
);

progressRouter.delete(
  "/:id",
  param("id").isMongoId().withMessage("Invalid progress id"),
  validate,
  resetProgress,
);

export const favoriteRouter = Router();

favoriteRouter.use(protect);

favoriteRouter.get("/", listFavorites);
favoriteRouter.post(
  "/",
  body("pujaId").isString().notEmpty().withMessage("pujaId is required"),
  validate,
  addFavorite,
);
favoriteRouter.delete("/:pujaId", removeFavorite);
