import express from "express";
import { askQuestion, explainDocConcept } from "../controllers/chatController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:documentId", protect, askQuestion);
router.post("/:documentId/explain", protect, explainDocConcept);

export default router;