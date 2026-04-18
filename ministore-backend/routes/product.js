import express from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect, seller, admin } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, seller, createProduct);
// Update product (seller/admin)
router.put("/:id", protect, seller, updateProduct);

// Delete product (seller/admin)
router.delete("/:id", protect, seller, deleteProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);

export default router;
