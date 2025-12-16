// This script adds sample coupons to the database
// Run this once: node ADD_SAMPLE_COUPONS.js

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Define Coupon schema inline
const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },
  discountPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Coupon = mongoose.model("Coupon", couponSchema);

async function addSampleCoupons() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Sample coupons
    const sampleCoupons = [
      { code: "SAVE10", discountPercentage: 10, isActive: true },
      { code: "SAVE20", discountPercentage: 20, isActive: true },
      { code: "WELCOME", discountPercentage: 15, isActive: true },
      { code: "SUMMER50", discountPercentage: 50, isActive: true },
      { code: "FLAT5", discountPercentage: 5, isActive: true },
    ];

    // Clear existing coupons (optional)
    await Coupon.deleteMany({});
    console.log("Cleared existing coupons");

    // Insert sample coupons
    const result = await Coupon.insertMany(sampleCoupons);
    console.log(`✅ Added ${result.length} sample coupons:`);
    result.forEach((coupon) => {
      console.log(`   - ${coupon.code}: ${coupon.discountPercentage}% off`);
    });

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error adding coupons:", error);
    process.exit(1);
  }
}

addSampleCoupons();
