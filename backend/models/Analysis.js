const mongoose = require('mongoose')

const analysisSchema = new mongoose.Schema({
  resumeFileName: { type: String, required: true },
  jobDescription: { type: String, required: true },
  resumeTextLength: { type: Number, default: 0 },
  score: { type: Number, min: 0, max: 100, required: true },
  scoreLabel: { type: String, default: '' },
  summary: { type: String, default: '' },
  matchedSkills: [{ type: String }],
  missingSkills: [{ type: String }],
  recommendations: [{ type: String }],
}, { timestamps: true })

module.exports = mongoose.model('Analysis', analysisSchema)
