import mongoose from "mongoose";
import dotenv from "dotenv";
import Coupon from "../models/couponModel.js";

dotenv.config();

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const sampleCoupons = [
      { code: "SAVE10", discountPercentage: 10, isActive: true },
      { code: "SAVE20", discountPercentage: 20, isActive: true },
      { code: "WELCOME", discountPercentage: 15, isActive: true },
      { code: "SUMMER50", discountPercentage: 50, isActive: true },
      { code: "FLAT5", discountPercentage: 5, isActive: true },
    ];

    await Coupon.deleteMany({});
    const inserted = await Coupon.insertMany(sampleCoupons);
    console.log(`Inserted ${inserted.length} coupons`);
    inserted.forEach((c) =>
      console.log(` - ${c.code}: ${c.discountPercentage}%`)
    );
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected");
  }
}

run();
