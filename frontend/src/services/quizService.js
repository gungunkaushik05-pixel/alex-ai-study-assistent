import api from "./api.js";

export const generateQuiz = async (documentId, numQuestions, token) => {
  const res = await api.post(
    `/quiz/${documentId}`,
    { numQuestions },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const getQuiz = async (quizId, token) => {
  const res = await api.get(`/quiz/single/${quizId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const submitQuiz = async (quizId, answers, token) => {
  const res = await api.post(
    `/quiz/${quizId}/submit`,
    { answers },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};