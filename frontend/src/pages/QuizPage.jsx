import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { generateQuiz, submitQuiz } from "../services/quizService.js";

function QuizPage() {
  const { id } = useParams(); // documentId
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [numQuestions, setNumQuestions] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const data = await generateQuiz(id, numQuestions, token);
      setQuiz(data);
      setSelected(new Array(data.questions.length).fill(null));
      setCurrent(0);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const selectOption = (optionIndex) => {
    const updated = [...selected];
    updated[current] = optionIndex;
    setSelected(updated);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const result = await submitQuiz(quiz._id, selected, token);
      navigate(`/document/${id}/quiz/${quiz._id}/results`, { state: result });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <Link to={`/document/${id}`} className="text-indigo-600 font-medium hover:underline">
          ← Back to Document
        </Link>
        <h1 className="text-md font-semibold text-gray-700">🧠 Quiz</h1>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {!quiz ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Ready to test yourself?</h2>
            <p className="text-gray-500 text-sm mb-6">
              Choose how many questions you'd like.
            </p>

            <div className="flex justify-center gap-3 mb-6">
              {[5, 10, 15].map((n) => (
                <button
                  key={n}
                  onClick={() => setNumQuestions(n)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium border ${
                    numQuestions === n
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-600 border-gray-200"
                  }`}
                >
                  {n} Questions
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              {generating ? "Generating quiz..." : "Start Quiz"}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 text-sm">
                Question {current + 1} of {quiz.questions.length}
              </span>
              <div className="w-32 bg-gray-100 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${((current + 1) / quiz.questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              {quiz.questions[current].question}
            </h3>

            <div className="space-y-3">
              {quiz.questions[current].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => selectOption(i)}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition ${
                    selected[current] === i
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <button
                disabled={current === 0}
                onClick={() => setCurrent((c) => c - 1)}
                className="px-5 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm disabled:opacity-40"
              >
                Previous
              </button>

              {current < quiz.questions.length - 1 ? (
                <button
                  disabled={selected[current] === null}
                  onClick={() => setCurrent((c) => c + 1)}
                  className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm disabled:opacity-40"
                >
                  Next
                </button>
              ) : (
                <button
                  disabled={selected.includes(null) || submitting}
                  onClick={handleSubmit}
                  className="px-5 py-2 bg-green-600 text-white rounded-lg text-sm disabled:opacity-40"
                >
                  {submitting ? "Submitting..." : "Submit Quiz"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;