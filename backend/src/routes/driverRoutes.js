import { Router } from "express";
import { getAvailableDrivers } from "../controllers/driverController.js";
import { getPendingRides } from "../controllers/driverController.js";

const router = Router();

router.get("/", getAvailableDrivers);
router.get("/:driver_id/rides", getPendingRides);

export default router;