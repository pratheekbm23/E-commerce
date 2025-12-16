import User from "../models/userModel.js";
import Product from "../models/productModel.js";
import asyncHandler from "../middlewares/asyncHandler.js";

const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Check if product is already in wishlist
  if (user.wishlist.includes(productId)) {
    return res.status(400).json({ message: "Product already in wishlist" });
  }

  user.wishlist.push(productId);
  await user.save();

  res.status(201).json({
    message: "Product added to wishlist",
    wishlist: user.wishlist,
  });
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Check if product is in wishlist
  if (!user.wishlist.includes(productId)) {
    return res.status(400).json({ message: "Product not in wishlist" });
  }

  user.wishlist = user.wishlist.filter(
    (id) => id.toString() !== productId.toString()
  );
  await user.save();

  res.status(200).json({
    message: "Product removed from wishlist",
    wishlist: user.wishlist,
  });
});

const getWishlist = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const user = await User.findById(userId).populate("wishlist");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({
    wishlist: user.wishlist,
  });
});

const toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const isInWishlist = user.wishlist.some(
    (id) => id.toString() === productId.toString()
  );

  if (isInWishlist) {
    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId.toString()
    );
    await user.save();
    return res.status(200).json({
      message: "Product removed from wishlist",
      isInWishlist: false,
      wishlist: user.wishlist,
    });
  } else {
    user.wishlist.push(productId);
    await user.save();
    return res.status(201).json({
      message: "Product added to wishlist",
      isInWishlist: true,
      wishlist: user.wishlist,
    });
  }
});

export {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  toggleWishlist,
};
