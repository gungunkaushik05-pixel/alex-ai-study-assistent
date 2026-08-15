# 📚 AI Study Assistant

> An AI-powered study platform that helps students learn, revise, and test their knowledge from PDF documents.

AI Study Assistant transforms study material into an interactive learning experience using **Google Gemini LLM**. Users can upload PDF documents, ask questions, generate summaries and flashcards, and create AI-powered quizzes from their study material.

---

## ✨ Features

### 📄 PDF Document Viewer
- Upload and view study documents directly in the application.
- Navigate through PDF pages using the built-in document viewer.

### 💬 AI-Powered Document Chat
- Ask questions about uploaded documents.
- Get AI-generated answers based on the document content.
- Powered by **Google Gemini LLM**.

### 📝 AI Summarization
- Generate concise summaries of study documents.
- Quickly understand the key concepts from lengthy material.

### 🗂️ AI Flashcards
- Generate flashcards from document content.
- Useful for quick revision and active recall.

### 🧠 AI Quiz Generator
- Generate multiple-choice quizzes from uploaded documents.
- Choose between **5, 10, or 15 questions**.
- Each question contains four options.
- Select answers interactively and submit the quiz.

### 📊 Quiz Results
- Automatic score calculation.
- View correct and incorrect answers.
- Review quiz questions and answers after submission.

### 🔐 User Authentication
- User registration and login.
- JWT-based authentication.
- User-specific document access.

---

## 🤖 AI & LLM

The application uses **Google Gemini as the Large Language Model (LLM)** to power its core AI features.

### AI Capabilities

- Document-based question answering
- Automatic document summarization
- Flashcard generation
- Multiple-choice quiz generation
- Quiz answer evaluation

### AI Workflow

```text
PDF Document
      ↓
Text Extraction
      ↓
Document Content
      ↓
Google Gemini LLM
      ↓
 ┌─────────┬───────────┬────────────┐
 ↓         ↓           ↓            ↓
 Chat    Summary    Flashcards     Quiz
