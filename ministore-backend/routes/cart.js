import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Get current user's cart
router.get("/", protect, async (req, res) => {
  const user = await User.findById(req.user.id).populate("cart.product");
  res.json(user.cart);
});

// Add/update cart item
router.post("/", protect, async (req, res) => {
  const { productId, quantity } = req.body;
  const user = await User.findById(req.user.id);
  const item = user.cart.find((i) => i.product.toString() === productId);
  if (item) {
    item.quantity = quantity;
  } else {
    user.cart.push({ product: productId, quantity });
  }
  await user.save();
  res.json(user.cart);
});

// Remove item from cart
router.delete("/:productId", protect, async (req, res) => {
  const user = await User.findById(req.user.id);
  user.cart = user.cart.filter(
    (i) => i.product.toString() !== req.params.productId,
  );
  await user.save();
  res.json(user.cart);
});

export default router;
