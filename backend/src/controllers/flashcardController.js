import Flashcard from "../models/Flashcard.js";
import Document from "../models/Document.js";
import { generateFlashcards } from "../services/geminiService.js";

// @desc    Generate flashcards for a document
// @route   POST /api/flashcards/:documentId
export const createFlashcards = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.documentId,
      user: req.user._id,
    });

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Delete old flashcards for this document (regenerate fresh)
    await Flashcard.deleteMany({ document: document._id, user: req.user._id });

    const cards = await generateFlashcards(document.extractedText);

    const savedCards = await Flashcard.insertMany(
      cards.map((card) => ({
        document: document._id,
        user: req.user._id,
        question: card.question,
        answer: card.answer,
      }))
    );

    res.status(201).json(savedCards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get flashcards for a document
// @route   GET /api/flashcards/:documentId
export const getFlashcards = async (req, res) => {
  try {
    const cards = await Flashcard.find({
      document: req.params.documentId,
      user: req.user._id,
    });
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};