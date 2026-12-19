# NIZORA - AI Resume Analyzer

A React and Express application that compares a PDF resume against a job description using Google Gemini.

## Structure

- `frontend/` - React + Vite interface
- `backend/` - Express API, PDF parsing, Gemini integration, and optional MongoDB storage
- `API_SETUP.md` - Gemini API key and MongoDB setup instructions

## Run locally

1. Configure the backend using `backend/.env.example`.
2. Start MongoDB if `MONGODB_URI` is configured.
3. Start backend:

```powershell
cd backend
npm install
npm run dev
```

4. Start frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.
