import { Router } from "express";
import {
  getCalendarDate,
  getCalendarMonth,
  getFestival,
  listEvents,
  listFestivals,
  upcomingFestivals,
} from "../controllers/calendarController.js";
import { optionalAuth } from "../middleware/auth.js";
import { calculationLimiter } from "../middleware/rateLimiters.js";

const router = Router();

router.use(optionalAuth);
router.use(calculationLimiter);

// Calendar
router.get("/", getCalendarMonth);
router.get("/events", listEvents);
router.get("/:date", getCalendarDate);

export default router;

export const festivalRouter = Router();

festivalRouter.use(optionalAuth);
festivalRouter.use(calculationLimiter);

festivalRouter.get("/", listFestivals);
festivalRouter.get("/upcoming", upcomingFestivals);
festivalRouter.get("/:id", getFestival);
