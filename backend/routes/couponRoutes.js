import express from "express";
import { createCoupon, applyCoupon } from "../controllers/couponController.js";

const router = express.Router();

// Create a coupon (Admin normally)
router.post("/create", createCoupon);

// Apply coupon
router.post("/apply", applyCoupon);

export default router;
