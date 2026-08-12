import api from "./api.js";

export const uploadDocument = async (file, token) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/documents/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getDocuments = async (token) => {
  const res = await api.get("/documents", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getDocumentById = async (id, token) => {
  const res = await api.get(`/documents/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteDocument = async (id, token) => {
  const res = await api.delete(`/documents/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};