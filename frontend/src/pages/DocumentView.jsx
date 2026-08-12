import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { getDocumentById } from "../services/documentService.js";
import { askQuestion, generateSummary } from "../services/chatService.js";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function DocumentView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [doc, setDoc] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);

  const [tab, setTab] = useState("chat");

  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const chatEndRef = useRef(null);

  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadDoc();
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadDoc = async () => {
    try {
      const data = await getDocumentById(id, token);
      setDoc(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setAsking(true);

    try {
      const res = await askQuestion(id, question, token);
      setMessages((prev) => [...prev, { role: "ai", text: res.answer }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setAsking(false);
    }
  };

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const res = await generateSummary(id, token);
      setSummary(res.summary);
    } catch (err) {
      setSummary("Failed to generate summary. Please try again.");
    } finally {
      setSummarizing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Document not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="text-indigo-600 font-medium hover:underline">
          ← Back to Dashboard
        </Link>

  <h1 className="text-md font-semibold text-gray-700 truncate max-w-xs">
    {doc.title}
  </h1>

  <div className="flex items-center gap-5">
    <Link
      to={`/document/${id}/flashcards`}
      className="text-sm text-indigo-600 font-medium hover:underline"
    >
      📁 Flashcards
    </Link>

    <Link to={`/document/${id}/quiz/new`}
      className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
    >
      🧠 Take Quiz
    </Link>
  </div>
</nav>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-center overflow-auto max-h-[85vh]">
          <Document
            file={doc.fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<p className="text-gray-400">Loading PDF...</p>}
            error={<p className="text-red-500">Failed to load PDF</p>}
          >
            <Page pageNumber={pageNumber} width={480} />
          </Document>

          {numPages && (
            <div className="flex items-center gap-4 mt-4">
              <button
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((p) => p - 1)}
                className="px-3 py-1.5 bg-indigo-100 text-indigo-600 rounded-lg text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-gray-600 text-sm">
                Page {pageNumber} of {numPages}
              </span>
              <button
                disabled={pageNumber >= numPages}
                onClick={() => setPageNumber((p) => p + 1)}
                className="px-3 py-1.5 bg-indigo-100 text-indigo-600 rounded-lg text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm flex flex-col max-h-[85vh]">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setTab("chat")}
              className={`flex-1 py-3 text-sm font-medium ${
                tab === "chat" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-400"
              }`}
            >
              💬 Chat
            </button>
            <button
              onClick={() => setTab("summary")}
              className={`flex-1 py-3 text-sm font-medium ${
                tab === "summary"
                  ? "text-indigo-600 border-b-2 border-indigo-600"
                  : "text-gray-400"
              }`}
            >
              📝 Summary
            </button>
          </div>

          {tab === "chat" && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 && (
                  <p className="text-gray-400 text-sm text-center mt-10">
                    Ask anything about this document 👋
                  </p>
                )}
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white rounded-br-sm"
                          : "bg-gray-100 text-gray-800 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {asking && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-400 px-4 py-2 rounded-2xl text-sm">
                      Thinking...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleAsk} className="p-3 border-t border-gray-100 flex gap-2">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <button
                  type="submit"
                  disabled={asking}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-medium disabled:opacity-50"
                >
                  Send
                </button>
              </form>
            </div>
          )}

          {tab === "summary" && (
            <div className="flex-1 overflow-y-auto p-5">
              {!summary && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-gray-400 text-sm mb-4">
                    Generate an AI summary of this document.
                  </p>
                  <button
                    onClick={handleSummarize}
                    disabled={summarizing}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
                  >
                    {summarizing ? "Generating..." : "Generate Summary"}
                  </button>
                </div>
              )}
              {summary && (
                <div>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
                    {summary}
                  </p>
                  <button
                    onClick={handleSummarize}
                    disabled={summarizing}
                    className="mt-4 text-indigo-600 text-sm font-medium hover:underline"
                  >
                    {summarizing ? "Regenerating..." : "Regenerate"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DocumentView;