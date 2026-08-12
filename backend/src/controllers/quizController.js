import Quiz from "../models/Quiz.js";
import QuizAttempt from "../models/QuizAttempt.js";
import Document from "../models/Document.js";
import { generateQuiz } from "../services/geminiService.js";

// @desc    Generate a quiz for a document
// @route   POST /api/quiz/:documentId
export const createQuiz = async (req, res) => {
  try {
    const { numQuestions } = req.body;

    const document = await Document.findOne({
      _id: req.params.documentId,
      user: req.user._id,
    });

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const questions = await generateQuiz(document.extractedText, numQuestions || 5);

    const quiz = await Quiz.create({
      document: document._id,
      user: req.user._id,
      questions,
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a quiz by ID
// @route   GET /api/quiz/:quizId
export const getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({
      _id: req.params.quizId,
      user: req.user._id,
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit quiz answers
// @route   POST /api/quiz/:quizId/submit
export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body;

    const quiz = await Quiz.findOne({
      _id: req.params.quizId,
      user: req.user._id,
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctIndex) score++;
    });

    const attempt = await QuizAttempt.create({
      quiz: quiz._id,
      user: req.user._id,
      answers,
      score,
      totalQuestions: quiz.questions.length,
    });

    res.status(201).json({
      attemptId: attempt._id,
      score,
      totalQuestions: quiz.questions.length,
      questions: quiz.questions,
      answers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};