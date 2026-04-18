import express from "express";
import {
  getUsers,
  promoteUser,
  demoteUser,
  deleteUser,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// Admin-only user management
router.get("/", protect, admin, getUsers);
router.patch("/:id/promote", protect, admin, promoteUser);
router.patch("/:id/demote", protect, admin, demoteUser);
router.delete("/:id", protect, admin, deleteUser);

export default router;
