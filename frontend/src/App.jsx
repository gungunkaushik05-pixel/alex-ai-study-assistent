import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DocumentView from "./pages/DocumentView.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import QuizResultsPage from "./pages/QuizResultsPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/document/:id" element={<DocumentView />} />

        <Route
          path="/document/:id/flashcards"
          element={<Flashcards />}
        />

        <Route
          path="/document/:id/quiz/:quizId"
          element={<QuizPage />}
        />

        <Route
          path="/document/:id/quiz/:quizId/results"
          element={<QuizResultsPage />}
        />

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;