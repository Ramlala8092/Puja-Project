import { Router } from "express";
import { body, param } from "express-validator";
import {
  createPuja,
  deletePuja,
  getPuja,
  listPujas,
  listSamagri,
  updatePuja,
} from "../controllers/pujaController.js";
import { authorize, optionalAuth, protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const pujaRules = [
  body("slug").matches(/^[a-z0-9-]+$/).withMessage("Slug must be lowercase-with-dashes"),
  body("title.en").trim().notEmpty(),
  body("title.hi").trim().notEmpty(),
  body("festival.en").trim().notEmpty(),
  body("festival.hi").trim().notEmpty(),
  body("description.en").trim().notEmpty(),
  body("description.hi").trim().notEmpty(),
  body("significance.en").trim().notEmpty(),
  body("significance.hi").trim().notEmpty(),
  body("duration.en").trim().notEmpty(),
  body("duration.hi").trim().notEmpty(),
  body("price").optional().isFloat({ min: 0, max: 100000 }),
];

router.get("/", optionalAuth, listPujas);
router.get("/meta/samagri", listSamagri);
router.get("/:id", optionalAuth, getPuja);

router.post("/", protect, authorize("admin"), pujaRules, validate, createPuja);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  param("id").custom((value) => /^([a-f0-9]{24}|[a-z0-9-]+)$/i.test(value)),
  validate,
  updatePuja,
);
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  param("id").custom((value) => /^([a-f0-9]{24}|[a-z0-9-]+)$/i.test(value)),
  validate,
  deletePuja,
);

export default router;
