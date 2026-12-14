import { Router } from "express";
import { body, param } from "express-validator";
import {
  clearPanchangCache,
  createEvent,
  createFestival,
  createSamagri,
  deleteEvent,
  deleteFestival,
  deleteSamagri,
  getAdminDashboard,
  getPanchangCacheInfo,
  listActivity,
  listAllEvents,
  listAllSamagri,
  listUsers,
  toggleFestivalFeatured,
  togglePujaFeatured,
  updateEvent,
  updateFestival,
  updateRashifal,
  updateSamagri,
  updateUser,
} from "../controllers/adminController.js";
import { createPuja, deletePuja, updatePuja } from "../controllers/pujaController.js";
import { authorize, protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

// Every route below requires a valid token AND the admin role. A normal user
// receives 403 before any controller code runs.
router.use(protect, authorize("admin"));

router.get("/dashboard", getAdminDashboard);
router.get("/users", listUsers);
router.put(
  "/users/:id",
  param("id").isMongoId().withMessage("Invalid user id"),
  body("role").optional().isIn(["user", "admin"]),
  body("isActive").optional().isBoolean(),
  validate,
  updateUser,
);
router.get("/activity", listActivity);

// Pujas
router.post("/pujas", createPuja);
router.put("/pujas/:id", updatePuja);
router.delete("/pujas/:id", deletePuja);
router.patch(
  "/pujas/:id/featured",
  param("id").isMongoId().withMessage("Invalid puja id"),
  validate,
  togglePujaFeatured,
);

// Festivals
router.post(
  "/festivals",
  body("slug").matches(/^[a-z0-9-]+$/),
  body("name.en").trim().notEmpty(),
  body("name.hi").trim().notEmpty(),
  body("type").optional().isIn(["festival", "vrat"]),
  validate,
  createFestival,
);
router.put("/festivals/:id", updateFestival);
router.delete("/festivals/:id", deleteFestival);
router.patch(
  "/festivals/:id/featured",
  param("id").isMongoId().withMessage("Invalid festival id"),
  validate,
  toggleFestivalFeatured,
);

// Calendar events
router.get("/events", listAllEvents);
router.post(
  "/events",
  body("title.en").trim().notEmpty(),
  body("title.hi").trim().notEmpty(),
  body("date").isISO8601().withMessage("date must be an ISO date"),
  validate,
  createEvent,
);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);

// Rashifal content
router.put(
  "/rashifal/:sign",
  param("sign").isIn([
    "mesh",
    "vrishabh",
    "mithun",
    "kark",
    "singh",
    "kanya",
    "tula",
    "vrishchik",
    "dhanu",
    "makar",
    "kumbh",
    "meen",
  ]),
  validate,
  updateRashifal,
);

// Samagri
router.get("/samagri", listAllSamagri);
router.post(
  "/samagri",
  body("slug").matches(/^[a-z0-9-]+$/),
  body("name.en").trim().notEmpty(),
  body("name.hi").trim().notEmpty(),
  validate,
  createSamagri,
);
router.put("/samagri/:id", updateSamagri);
router.delete("/samagri/:id", deleteSamagri);

// Panchang cache (computed data only)
router.get("/panchang-cache", getPanchangCacheInfo);
router.delete("/panchang-cache", clearPanchangCache);

export default router;
