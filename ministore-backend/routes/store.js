import express from "express";
import { createStore, getStores } from "../controllers/storeController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createStore);
router.get("/", getStores);

export default router;
