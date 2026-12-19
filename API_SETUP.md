# NIZORA API Setup

## 1. Create a Gemini API key

1. Open Google AI Studio: https://aistudio.google.com/apikey
2. Sign in with a Google account.
3. Select **Create API key**.
4. Copy the key. Keep it private and never place it in React or Git.

## 2. Configure the backend

```powershell
cd backend
Copy-Item .env.example .env
```

Open `backend/.env` and set:

```env
GEMINI_API_KEY=your_real_key
GEMINI_MODEL=gemini-3.5-flash-lite
MONGODB_URI=mongodb://127.0.0.1:27017/nizora
FRONTEND_URL=http://localhost:5173
PORT=5000
```

`gemini-3.5-flash-lite` is the recommended default: fast and cost-effective for document comparison.

If a key is unavailable or quota is exhausted, the backend returns an explicit analysis error. MongoDB is optional for testing: leave `MONGODB_URI` unset to run without analysis-history storage.

## 3. Run MongoDB

Local MongoDB:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/nizora
```

MongoDB Atlas:

1. Create a free cluster.
2. Create a database user.
3. Allow the server IP or `0.0.0.0/0` only during development.
4. Copy the connection string and replace username/password/placeholders.

## 4. Start the project

Backend:

```powershell
cd backend
npm run dev
```

Frontend:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:5173`.
