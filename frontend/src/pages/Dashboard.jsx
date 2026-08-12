import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { uploadDocument, getDocuments, deleteDocument } from "../services/documentService.js";

function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const docs = await getDocuments(token);
      setDocuments(docs);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file only");
      return;
    }

    setError("");
    setUploading(true);
    try {
      await uploadDocument(file, token);
      await loadDocuments();
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id, token);
      setDocuments(documents.filter((doc) => doc._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">📚 StudyAI</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-red-500 transition font-medium"
        >
          Logout
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Welcome back 👋</h2>
          <p className="text-gray-500 mt-1">Upload a document to start studying smarter.</p>
        </div>

        <input
          type="file"
          accept="application/pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        <div
          onClick={() => fileInputRef.current.click()}
          className="border-2 border-dashed border-indigo-200 rounded-2xl bg-white p-10 flex flex-col items-center justify-center text-center hover:border-indigo-400 transition cursor-pointer"
        >
          <div className="text-4xl mb-3">📄</div>
          <p className="text-gray-700 font-medium">
            {uploading ? "Uploading..." : "Upload your first PDF"}
          </p>
          <p className="text-gray-400 text-sm mt-1">Click to browse (PDF only)</p>
        </div>

        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

        <div className="mt-10">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Documents</h3>
          {documents.length === 0 ? (
            <p className="text-gray-400 text-sm">No documents uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {documents.map((doc) => (
                <div
                  key={doc._id}
                  className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition"
                >
                  <div className="text-2xl mb-2">📄</div>
                  <p className="font-medium text-gray-800 truncate">{doc.title}</p>
                  <p className="text-gray-400 text-xs mt-1">{formatSize(doc.fileSize)}</p>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => navigate(`/document/${doc._id}`)}
                      className="text-indigo-600 text-sm font-medium hover:underline"
                    >
                      Open
                    </button>
                    <button
                      onClick={() => handleDelete(doc._id)}
                      className="text-red-500 text-sm font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;