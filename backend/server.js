require('dotenv').config()

const express = require('express')
const cors = require('cors')
const multer = require('multer')
const pdfParse = require('pdf-parse')
const mongoose = require('mongoose')
const Analysis = require('./models/Analysis')

const app = express()
const port = Number(process.env.PORT || 5000)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== 'application/pdf' && !file.originalname.toLowerCase().endsWith('.pdf')) {
      callback(new Error('Only PDF files are accepted'))
      return
    }
    callback(null, true)
  },
})

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
      return
    }
    callback(new Error('Origin not allowed'))
  },
}))
app.use(express.json({ limit: '2mb' }))

app.get('/', (_req, res) => {
  res.redirect(process.env.FRONTEND_URL || 'http://localhost:5173')
})

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not set. Analysis history will not be stored.')
    return
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')
  } catch (error) {
    console.warn(`MongoDB connection failed: ${error.message}`)
  }
}

function extractJson(text) {
  const start = text.indexOf('{')
  const end = text.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('The AI returned an invalid response.')
  return JSON.parse(text.slice(start, end + 1))
}

async function analyzeWithGemini(resumeText, jobDescription) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('GEMINI_API_KEY is missing. Add it to backend/.env.')

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
  const prompt = `You are an exact, evidence-based resume analyst. Compare the resume only against the job description.

Return valid JSON only with this exact shape:
{
  "score": 0,
  "scoreLabel": "Strong Match",
  "summary": "One concise evidence-based summary.",
  "matchedSkills": ["skill"],
  "missingSkills": ["skill"],
  "recommendations": ["specific improvement"]
}

Scoring rules:
- 0-100 integer overall suitability score.
- Use experience, required skills, seniority, education, and measurable achievements.
- Do not invent experience or skills absent from the resume.
- scoreLabel must be "Excellent Match", "Strong Match", "Good Match", "Moderate Match", or "Needs Development".
- matchedSkills and missingSkills must contain 3-12 concise terms.
- recommendations must contain 3-5 prioritized, practical actions.

JOB DESCRIPTION:
${jobDescription.slice(0, 12000)}

RESUME:
${resumeText.slice(0, 30000)}`

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    },
  )

  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload.error?.message || 'Gemini analysis request failed.')
  }
  const text = payload.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('')
  if (!text) throw new Error('Gemini returned no analysis.')

  const result = extractJson(text)
  const score = Number(result.score)
  if (!Number.isFinite(score)) throw new Error('Gemini returned an invalid score.')
  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    scoreLabel: String(result.scoreLabel || 'Needs Development'),
    summary: String(result.summary || 'The resume was analyzed against the supplied job description.'),
    matchedSkills: Array.isArray(result.matchedSkills) ? result.matchedSkills.slice(0, 12).map(String) : [],
    missingSkills: Array.isArray(result.missingSkills) ? result.missingSkills.slice(0, 12).map(String) : [],
    recommendations: Array.isArray(result.recommendations) ? result.recommendations.slice(0, 5).map(String) : [],
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected',
  })
})

app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'A PDF resume is required.' })
    if (req.file.mimetype !== 'application/pdf' && !req.file.originalname.toLowerCase().endsWith('.pdf')) {
      return res.status(400).json({ message: 'Only PDF files are accepted.' })
    }
    const jobDescription = String(req.body.jobDescription || '').trim()
    if (jobDescription.length < 30) {
      return res.status(400).json({ message: 'Paste a job description with at least 30 characters.' })
    }

    const parsed = await pdfParse(req.file.buffer)
    const resumeText = String(parsed.text || '').replace(/\s+/g, ' ').trim()
    if (!resumeText) {
      return res.status(422).json({ message: 'No readable text was found in this PDF. Try a text-based PDF.' })
    }

    const analysis = await analyzeWithGemini(resumeText, jobDescription)

    if (mongoose.connection.readyState === 1) {
      await Analysis.create({
        resumeFileName: req.file.originalname,
        jobDescription,
        resumeTextLength: resumeText.length,
        ...analysis,
      })
    }

    res.json(analysis)
  } catch (error) {
    console.error(error)
    const status = error.message?.includes('GEMINI_API_KEY') ? 503 : 500
    res.status(status).json({ message: error.message || 'Unable to analyze the resume.' })
  }
})

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ message: error.code === 'LIMIT_FILE_SIZE' ? 'Resume must be smaller than 10 MB.' : error.message })
  }
  res.status(400).json({ message: error.message || 'Invalid request.' })
})

module.exports = app

if (require.main === module) {
  connectDatabase().finally(() => {
    app.listen(port, () => console.log(`NIZORA server running at http://localhost:${port}`))
  })
} else {
  void connectDatabase()
}
