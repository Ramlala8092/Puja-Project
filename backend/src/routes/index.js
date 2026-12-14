import { Router } from "express";
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import pujaRoutes from "./pujaRoutes.js";
import calendarRoutes, { festivalRouter } from "./calendarRoutes.js";
import panchangRoutes from "./panchangRoutes.js";
import rashifalRoutes from "./rashifalRoutes.js";
import { favoriteRouter, progressRouter } from "./progressRoutes.js";
import kundliRoutes from "./kundliRoutes.js";
import adminRoutes from "./adminRoutes.js";
import dashboardRoutes from "./dashboardRoutes.js";

const router = Router();

router.get("/health", (req, res) =>
  res.json({
    success: true,
    data: {
      status: "ok",
      service: "PujaGuide API",
      time: new Date().toISOString(),
      panchangEngine: "astronomy-engine (VSOP87/ELP-2000) + Lahiri ayanamsa",
    },
  }),
);

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/pujas", pujaRoutes);
router.use("/calendar", calendarRoutes);
router.use("/festivals", festivalRouter);
router.use("/panchang", panchangRoutes);
router.use("/rashifal", rashifalRoutes);
router.use("/progress", progressRouter);
router.use("/favorites", favoriteRouter);
router.use("/kundli", kundliRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/admin", adminRoutes);

export default router;
