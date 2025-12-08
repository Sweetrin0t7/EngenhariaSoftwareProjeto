import { Router } from "express";
import { confirmRide, finishRide } from "../controllers/rideController.js";

const router = Router();

router.patch("/:ride_id/confirm", confirmRide);
router.patch("/:ride_id/finish", finishRide);

export default router;