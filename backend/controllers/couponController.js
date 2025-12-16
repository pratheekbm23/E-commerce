import Coupon from "../models/couponModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const validateCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ message: "Coupon code is required" });
  }

  const coupon = await Coupon.findOne({
    code: code.toUpperCase(),
    isActive: true,
  });

  if (!coupon) {
    return res.status(404).json({ message: "Invalid or inactive coupon code" });
  }

  res.status(200).json({
    message: "Coupon is valid",
    discountPercentage: coupon.discountPercentage,
    code: coupon.code,
  });
});

const createCoupon = asyncHandler(async (req, res) => {
  const { code, discountPercentage } = req.body;

  if (!code || discountPercentage === undefined) {
    return res
      .status(400)
      .json({ message: "Code and discount percentage are required" });
  }

  const couponExists = await Coupon.findOne({ code: code.toUpperCase() });
  if (couponExists) {
    return res.status(400).json({ message: "Coupon code already exists" });
  }

  const coupon = new Coupon({
    code: code.toUpperCase(),
    discountPercentage,
  });

  await coupon.save();

  res.status(201).json({
    message: "Coupon created successfully",
    coupon,
  });
});

const getAllCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({});
  res.status(200).json(coupons);
});

const getCouponById = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({ message: "Coupon not found" });
  }

  res.status(200).json(coupon);
});

const updateCoupon = asyncHandler(async (req, res) => {
  const { code, discountPercentage, isActive } = req.body;

  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    return res.status(404).json({ message: "Coupon not found" });
  }

  if (code && code.toUpperCase() !== coupon.code) {
    const codeExists = await Coupon.findOne({ code: code.toUpperCase() });
    if (codeExists) {
      return res.status(400).json({ message: "Coupon code already exists" });
    }
    coupon.code = code.toUpperCase();
  }

  if (discountPercentage !== undefined) {
    coupon.discountPercentage = discountPercentage;
  }

  if (isActive !== undefined) {
    coupon.isActive = isActive;
  }

  await coupon.save();

  res.status(200).json({
    message: "Coupon updated successfully",
    coupon,
  });
});

const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndDelete(req.params.id);

  if (!coupon) {
    return res.status(404).json({ message: "Coupon not found" });
  }

  res.status(200).json({
    message: "Coupon deleted successfully",
  });
});

export {
  validateCoupon,
  createCoupon,
  getAllCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
};
