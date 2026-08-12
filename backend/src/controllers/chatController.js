import Document from "../models/Document.js";
import { chatWithDocument, explainConcept } from "../services/geminiService.js";

// @desc    Ask a question about a document
// @route   POST /api/chat/:documentId
export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ message: "Please provide a question" });
    }

    const document = await Document.findOne({
      _id: req.params.documentId,
      user: req.user._id,
    });

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const answer = await chatWithDocument(document.extractedText, question);

    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Explain a concept from a document
// @route   POST /api/chat/:documentId/explain
export const explainDocConcept = async (req, res) => {
  try {
    const { concept } = req.body;

    if (!concept) {
      return res.status(400).json({ message: "Please provide a concept" });
    }

    const document = await Document.findOne({
      _id: req.params.documentId,
      user: req.user._id,
    });

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const explanation = await explainConcept(document.extractedText, concept);

    res.json({ explanation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};