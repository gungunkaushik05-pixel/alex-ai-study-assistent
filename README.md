# 📚 Alex — AI-Powered PDF Study Assistant

Alex is a full-stack study companion that turns any PDF into an interactive learning experience. Upload your notes or textbooks, chat with them, get instant summaries, auto-generated flashcards, and AI-created quizzes — all in one place.

🔗 **Live App:** [alex-ai-study-assistent.vercel.app](https://alex-ai-study-assistent.vercel.app)

---

## ✨ Features

- 🔐 **Secure Authentication** — JWT-based signup/login system
- 📄 **PDF Upload & Management** — upload, organize, and revisit your study documents
- 👀 **Embedded PDF Viewer** — read your documents directly in the app
- 💬 **AI Chat with Your PDFs** — ask questions and get answers grounded in your document
- 📝 **Smart Summarization** — instantly condense long documents into key points
- 💡 **Concept Explanation** — get simplified breakdowns of complex topics
- 🃏 **Auto-Generated Flashcards** — turn content into ready-to-study flashcard decks
- 🧠 **AI Quiz Generation** — test your understanding with auto-created quizzes
- 📊 **Quiz Analytics** — track your performance and progress over time

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose ODM) |
| AI | Google Gemini API |
| File Storage | Cloudinary |
| Auth | JWT + bcrypt |
| Frontend Hosting | Vercel |
| Backend Hosting | Railway |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Google Gemini API key
- Cloudinary account

### 1. Clone the repo
```bash
git clone https://github.com/gungunkaushik05-pixel/alex-ai-study-assistent.git
cd alex-ai-study-assistent
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
```

Run the backend:
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```

The app will be running at `http://localhost:5173` (frontend) and `http://localhost:5000` (backend).

---

## 📂 Project Structure

```
alex-ai-study-assistent/
├── backend/
│   ├── src/
│   │   ├── config/       # DB & Cloudinary configuration
│   │   ├── controllers/  # Route logic
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # API routes
│   │   └── middleware/   # Auth & error handling
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # App pages/screens
│   │   └── services/     # API service layer
│   └── index.html
└── README.md
```

---

## 🌐 Deployment

- **Frontend** is deployed on [Vercel](https://vercel.com)
- **Backend** is deployed on [Railway](https://railway.app)
- **Database** is hosted on [MongoDB Atlas](https://www.mongodb.com/atlas)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to open a pull request or an issue.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Gungun Kaushik](https://github.com/gungunkaushik05-pixel)
