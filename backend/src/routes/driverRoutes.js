import { Router } from "express";
import { getAvailableDrivers } from "../controllers/driverController.js";

const router = Router();

router.get("/", getAvailableDrivers);

export default router;