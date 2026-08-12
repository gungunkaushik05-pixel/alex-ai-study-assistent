import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function QuizResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    score = 0,
    total = 0,
    questions = [],
    answers = [],
  } = location.state || {};

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const getMessage = () => {
    if (percentage >= 80) return "Excellent work! 🎉";
    if (percentage >= 60) return "Good job! 👍";
    if (percentage >= 40) return "Keep practicing! 💪";
    return "Don't give up! Keep learning. 📚";
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Quiz Results
          </h1>

          <p className="text-gray-500 mt-2">
            {getMessage()}
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-center mb-8">
          <p className="text-gray-500 text-lg">
            Your Score
          </p>

          <div className="text-6xl font-bold text-blue-600 mt-3">
            {score}/{total}
          </div>

          <div className="text-2xl font-semibold text-gray-700 mt-3">
            {percentage}%
          </div>
        </div>

        {/* Questions & Explanations */}
        {questions.length > 0 && (
          <div className="space-y-6">

            <h2 className="text-2xl font-bold text-gray-900">
              Review Your Answers
            </h2>

            {questions.map((question, index) => {
              const userAnswer = answers[index];

              const correctAnswer =
                question.correctAnswer ??
                question.answer ??
                question.correct;

              const isCorrect = userAnswer === correctAnswer;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border p-6"
                >
                  {/* Question */}
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700">
                      {index + 1}.
                    </span>

                    <p className="font-semibold text-gray-900">
                      {question.question}
                    </p>
                  </div>

                  {/* User Answer */}
                  <div className="mt-4">
                    <p className="text-sm text-gray-500">
                      Your Answer
                    </p>

                    <p
                      className={`mt-1 font-medium ${
                        isCorrect
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {userAnswer || "Not answered"}
                    </p>
                  </div>

                  {/* Correct Answer */}
                  {!isCorrect && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-500">
                        Correct Answer
                      </p>

                      <p className="mt-1 font-medium text-green-600">
                        {correctAnswer}
                      </p>
                    </div>
                  )}

                  {/* Explanation */}
                  {question.explanation && (
                    <div className="mt-5 bg-blue-50 rounded-xl p-4">
                      <p className="font-semibold text-blue-700">
                        Explanation
                      </p>

                      <p className="text-gray-700 mt-1">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-10">

          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 font-medium"
          >
            Back to Dashboard
          </button>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-medium"
          >
            Retake Quiz
          </button>

        </div>

      </div>
    </div>
  );
}

export default QuizResultsPage;