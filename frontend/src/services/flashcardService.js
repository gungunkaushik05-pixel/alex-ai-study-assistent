import api from "./api.js";

export const generateFlashcards = async (documentId, token) => {
  const res = await api.post(
    `/flashcards/${documentId}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const getFlashcards = async (documentId, token) => {
  const res = await api.get(`/flashcards/${documentId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};