import { Router } from "express";
import { getRashifal, listRashifal } from "../controllers/rashifalController.js";

const router = Router();

router.get("/", listRashifal);
router.get("/:sign", getRashifal);

export default router;
