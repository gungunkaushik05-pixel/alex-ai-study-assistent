import express from "express";
import { generateSummary } from "../controllers/summaryController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:documentId", protect, generateSummary);

export default router;