import Coupon from "../models/couponModel.js";

// Create a coupon (normally Admin)
export const createCoupon = async (req, res) => {
  try {
    const { code, discount, expiresAt } = req.body;

    const coupon = await Coupon.create({
      code,
      discount,
      expiresAt
    });

    res.status(201).json({ message: "Coupon created", coupon });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Apply a coupon
export const applyCoupon = async (req, res) => {
  try {
    const { code, total } = req.body;

    const coupon = await Coupon.findOne({ code });

    if (!coupon)
      return res.status(404).json({ message: "Invalid coupon" });

    if (coupon.expiresAt < new Date())
      return res.status(400).json({ message: "Coupon expired" });

    const discountedTotal = total - (total * coupon.discount) / 100;

    res.json({
      message: "Coupon applied",
      discountedTotal,
      discount: coupon.discount
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
