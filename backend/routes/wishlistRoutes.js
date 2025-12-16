import express from "express";
import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  toggleWishlist,
} from "../controllers/wishlistController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/add", authenticate, addToWishlist);
router.post("/remove", authenticate, removeFromWishlist);
router.post("/toggle", authenticate, toggleWishlist);
router.get("/", authenticate, getWishlist);

export default router;
