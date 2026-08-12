import express from "express";
import { createFlashcards, getFlashcards } from "../controllers/flashcardController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:documentId", protect, createFlashcards);
router.get("/:documentId", protect, getFlashcards);

export default router;