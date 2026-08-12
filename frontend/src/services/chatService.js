import api from "./api.js";

export const askQuestion = async (documentId, question, token) => {
  const res = await api.post(
    `/chat/${documentId}`,
    { question },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const explainConcept = async (documentId, concept, token) => {
  const res = await api.post(
    `/chat/${documentId}/explain`,
    { concept },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const generateSummary = async (documentId, token) => {
  const res = await api.post(
    `/summary/${documentId}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};