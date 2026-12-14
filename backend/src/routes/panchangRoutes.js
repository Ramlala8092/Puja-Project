import { Router } from "express";
import {
  getMonthHandler,
  getPanchangByDate,
  getPanchangHandler,
  getRangeHandler,
  listCities,
} from "../controllers/panchangController.js";
import { optionalAuth } from "../middleware/auth.js";
import { calculationLimiter } from "../middleware/rateLimiters.js";

const router = Router();

router.use(optionalAuth);
router.use(calculationLimiter);

router.get("/cities", listCities);
router.get("/month/:month", getMonthHandler);
router.get("/range", getRangeHandler);
router.get("/:date", getPanchangByDate);
router.get("/", getPanchangHandler);

export default router;
