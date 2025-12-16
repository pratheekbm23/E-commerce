import express from "express";
import {
  validateCoupon,
  createCoupon,
  getAllCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
} from "../controllers/couponController.js";
import { authenticate, authorizeAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/validate", validateCoupon);

// Admin routes
router.post("/", authenticate, authorizeAdmin, createCoupon);
router.get("/", authenticate, authorizeAdmin, getAllCoupons);
router.get("/:id", authenticate, authorizeAdmin, getCouponById);
router.put("/:id", authenticate, authorizeAdmin, updateCoupon);
router.delete("/:id", authenticate, authorizeAdmin, deleteCoupon);

export default router;
