import genAI from "../config/gemini.js";

const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
// Chat with document context
export const chatWithDocument = async (documentText, question) => {
  const prompt = `You are a helpful study assistant. Based on the following document content, answer the user's question clearly and concisely. If the answer isn't in the document, say so.

Document content:
"""
${documentText.slice(0, 30000)}
"""

Question: ${question}

Answer:`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};

// Generate summary of document
export const summarizeDocument = async (documentText) => {
  const prompt = `Summarize the following document in a clear, well-structured way. Use bullet points for key ideas where helpful. Keep it concise but comprehensive.

Document content:
"""
${documentText.slice(0, 30000)}
"""

Summary:`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};

// Explain a specific concept from the document
export const explainConcept = async (documentText, concept) => {
  const prompt = `Based on the following document, explain the concept "${concept}" in a detailed, easy-to-understand way, as if teaching a student. Use examples if helpful.

Document content:
"""
${documentText.slice(0, 30000)}
"""

Explain: ${concept}

Explanation:`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};
// Generate flashcards from document
export const generateFlashcards = async (documentText) => {
  const prompt = `Based on the following document, create 10 flashcards for studying. Each flashcard should have a clear question and a concise answer testing key concepts.

Respond ONLY with a valid JSON array in this exact format, no extra text, no markdown:
[
  { "question": "...", "answer": "..." },
  { "question": "...", "answer": "..." }
]

Document content:
"""
${documentText.slice(0, 30000)}
"""`;

  const result = await model.generateContent(prompt);
  let text = result.response.text();

  // Clean up in case Gemini wraps it in markdown code blocks
  text = text.replace(/```json/g, "").replace(/```/g, "").trim();

  return JSON.parse(text);
};
// Generate quiz questions from document
export const generateQuiz = async (documentText, numQuestions = 5) => {
  const prompt = `Based on the following document, create ${numQuestions} multiple-choice quiz questions to test understanding. Each question should have exactly 4 options, one correct answer, and a short explanation.

Respond ONLY with a valid JSON array in this exact format, no extra text, no markdown:
[
  {
    "question": "...",
    "options": ["...", "...", "...", "..."],
    "correctIndex": 0,
    "explanation": "..."
  }
]

Document content:
"""
${documentText.slice(0, 30000)}
"""`;

  const result = await model.generateContent(prompt);
  let text = result.response.text();

  text = text.replace(/```json/g, "").replace(/```/g, "").trim();

  return JSON.parse(text);
};