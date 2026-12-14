import { Router } from "express";
import { body, param } from "express-validator";
import { generateKundli, listKundli } from "../controllers/kundliController.js";
import { optionalAuth, protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.post(
  "/generate",
  optionalAuth,
  body("date").matches(/^\d{4}-\d{2}-\d{2}$/).withMessage("date must be YYYY-MM-DD"),
  body("time").matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage("time must be HH:MM"),
  body("cityId").optional().isString(),
  body("place").optional().isString().isLength({ max: 120 }),
  body("latitude").optional().isFloat({ min: -90, max: 90 }),
  body("longitude").optional().isFloat({ min: -180, max: 180 }),
  body("timezone").optional().isString(),
  body("name").optional().isString().isLength({ max: 80 }),
  validate,
  generateKundli,
);

router.get("/", protect, listKundli);

router.get(
  "/:id",
  protect,
  param("id").isMongoId().withMessage("Invalid kundli id"),
  validate,
  async (req, res, next) => {
    try {
      const { Kundli } = await import("../models/Kundli.js");
      const doc = await Kundli.findOne({ _id: req.params.id, user: req.user._id });
      if (!doc) {
        return res.status(404).json({ success: false, message: "Kundli not found" });
      }
      return res.json({ success: true, data: doc });
    } catch (error) {
      return next(error);
    }
  },
);

export default router;
