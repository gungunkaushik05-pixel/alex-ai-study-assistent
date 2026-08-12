import Document from "../models/Document.js";
import { summarizeDocument } from "../services/geminiService.js";

// @desc    Generate summary of a document
// @route   POST /api/summary/:documentId
export const generateSummary = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.documentId,
      user: req.user._id,
    });

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const summary = await summarizeDocument(document.extractedText);

    res.json({ summary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};