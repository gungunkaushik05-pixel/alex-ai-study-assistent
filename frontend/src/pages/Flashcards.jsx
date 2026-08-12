import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { generateFlashcards, getFlashcards } from "../services/flashcardService.js";

function Flashcards() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadCards();
  }, [id]);

  const loadCards = async () => {
    try {
      const data = await getFlashcards(id, token);
      setCards(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const data = await generateFlashcards(id, token);
      setCards(data);
      setCurrent(0);
      setFlipped(false);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const nextCard = () => {
    setFlipped(false);
    setCurrent((c) => (c + 1) % cards.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCurrent((c) => (c - 1 + cards.length) % cards.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <Link to={`/document/${id}`} className="text-indigo-600 font-medium hover:underline">
          ← Back to Document
        </Link>
        <h1 className="text-md font-semibold text-gray-700">🗂️ Flashcards</h1>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-10 flex flex-col items-center">
        {cards.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-400 mb-4">No flashcards yet for this document.</p>
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              {generating ? "Generating..." : "Generate Flashcards"}
            </button>
          </div>
        ) : (
          <>
            <p className="text-gray-400 text-sm mb-4">
              Card {current + 1} of {cards.length}
            </p>

            <div
              className={`flip-card w-full h-72 cursor-pointer ${flipped ? "flipped" : ""}`}
              onClick={() => setFlipped(!flipped)}
            >
              <div className="flip-card-inner">
                <div className="flip-card-front bg-white rounded-2xl shadow-md p-8 text-center">
                  <p className="text-gray-800 text-lg font-medium">{cards[current].question}</p>
                </div>
                <div className="flip-card-back bg-indigo-600 rounded-2xl shadow-md p-8 text-center">
                  <p className="text-white text-lg font-medium">{cards[current].answer}</p>
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-xs mt-3">Click card to flip</p>

            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={prevCard}
                className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg text-sm"
              >
                Previous
              </button>
              <button
                onClick={nextCard}
                className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg text-sm"
              >
                Next
              </button>
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="mt-8 text-indigo-600 text-sm font-medium hover:underline"
            >
              {generating ? "Regenerating..." : "🔄 Regenerate Flashcards"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Flashcards;