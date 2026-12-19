import { useRef, useState } from 'react'
import {
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiChevronDown,
  FiFileText,
  FiGlobe,
  FiTarget,
  FiTrash2,
  FiUploadCloud,
  FiZap,
} from 'react-icons/fi'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function App() {
  const inputRef = useRef(null)
  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [analysis, setAnalysis] = useState(null)

  const selectFile = (file) => {
    setError('')
    setAnalysis(null)
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a PDF resume.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Resume must be smaller than 10 MB.')
      return
    }
    setResume(file)
  }

  const removeResume = () => {
    setResume(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragging(false)
    selectFile(event.dataTransfer.files?.[0])
  }

  const analyze = async () => {
    if (!resume) {
      setError('Upload your resume PDF first.')
      return
    }
    if (jobDescription.trim().length < 30) {
      setError('Paste a job description with at least 30 characters.')
      return
    }
    setLoading(true)
    setError('')
    setAnalysis(null)

    const formData = new FormData()
    formData.append('resume', resume)
    formData.append('jobDescription', jobDescription)

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Analysis failed.')
      setAnalysis(data)
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? 'Cannot reach the analysis server. Check the backend URL; on mobile, do not use localhost.'
          : requestError.message || 'Unable to connect to the analysis server.',
      )
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setResume(null)
    setJobDescription('')
    setAnalysis(null)
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const scrollToAnalyzer = () => {
    document.querySelector('#analyzer')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <div className="ambient" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: `${(index * 37) % 100}%`,
              animationDuration: `${18 + (index % 7) * 3}s`,
              animationDelay: `${-index * 1.7}s`,
            }}
          />
        ))}
        <div className="orb orb-one" />
        <div className="orb orb-two" />
      </div>

      <header className="navbar">
        <a className="brand" href="#home" aria-label="NIZORA home">
          <span className="brand-mark">N</span>
          <span>NIZORA</span>
        </a>
        <nav>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>
        <button className="nav-button" type="button" onClick={scrollToAnalyzer}>
          Get Started <FiArrowRight />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> AI Resume Intelligence</div>
            <h1>Unlock Your Potential.<br /><em>One Resume at a Time.</em></h1>
            <p>Compare your resume against any role, discover the exact gaps, and receive a clear, actionable career match report.</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={scrollToAnalyzer}>
                Analyze Resume <FiArrowRight />
              </button>
              <a className="secondary-button" href="#features">Explore Features <FiChevronDown /></a>
            </div>
            <div className="trust-line">
              <span><FiZap /> Gemini-powered analysis</span>
              <span><FiGlobe /> Secure PDF processing</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Resume match preview">
            <div className="orbit orbit-large" />
            <div className="orbit orbit-small" />
            <div className="preview-card">
              <div className="preview-header">
                <div>
                  <small>Analysis report</small>
                  <strong>Role Match</strong>
                </div>
                <span className="live-status">AI</span>
              </div>
              <div className="preview-score">
                <div className="ring">
                  <svg viewBox="0 0 120 120">
                    <circle className="track" cx="60" cy="60" r="50" />
                    <circle className="progress" cx="60" cy="60" r="50" />
                  </svg>
                  <div><strong>87</strong><small>/100</small></div>
                </div>
                <div>
                  <small>Overall match</small>
                  <strong>Excellent</strong>
                  <div className="signal-bars"><i /><i /><i /><i /><i /></div>
                </div>
              </div>
              <div className="preview-skills">
                <span>React</span><span>Python</span><span>SQL</span><span>APIs</span>
              </div>
            </div>
            <div className="floating-chip chip-top"><span><FiCheck /></span><div><strong>Skills found</strong><small>Strong alignment</small></div></div>
            <div className="floating-chip chip-bottom"><span><FiTarget /></span><div><strong>3 gaps</strong><small>Actionable insights</small></div></div>
          </div>
        </section>

        <section className="analyzer-section" id="analyzer">
          <div className="section-heading">
            <div className="eyebrow"><span /> Resume intelligence</div>
            <h2>Turn your experience into <em>clear direction.</em></h2>
          </div>

          <div className="analyzer-grid">
            <div className="upload-card">
              <div className="card-heading">
                <div><small>01</small><h3>Resume & role</h3></div>
                {(resume || jobDescription) && (
                  <button type="button" onClick={reset}><FiTrash2 /> Clear</button>
                )}
              </div>

              <div
                className={`drop-zone ${dragging ? 'dragging' : ''}`}
                onDragOver={(event) => { event.preventDefault(); setDragging(true) }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <input
                  ref={inputRef}
                  id="resumeFile"
                  className="upload-input"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(event) => selectFile(event.target.files?.[0])}
                />
                {resume ? (
                  <div className="selected-file">
                    <span className="pdf-icon"><FiFileText /></span>
                    <div><strong>{resume.name}</strong><small>{formatSize(resume.size)}</small></div>
                    <button type="button" onClick={removeResume} aria-label="Remove resume"><FiTrash2 /></button>
                  </div>
                ) : (
                  <>
                    <span className="upload-icon"><FiUploadCloud /></span>
                    <strong>Drop your PDF resume here</strong>
                    <small>or browse from your device</small>
                    <label className="browse-button" htmlFor="resumeFile" onClick={() => { if (inputRef.current) inputRef.current.value = '' }}>
                      Browse Files <FiUploadCloud />
                    </label>
                    <em>PDF only · Maximum 10 MB</em>
                  </>
                )}
              </div>

              <label className="jd-label" htmlFor="jobDescription">
                <span>Target job description</span>
                <small>{jobDescription.length} characters</small>
              </label>
              <textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder="Paste the full job description here..."
              />

              {error && <div className="error-message">{error}</div>}
              <button className="analyze-button" type="button" onClick={analyze} disabled={loading}>
                {loading ? <><span className="button-loader" /> Analyzing with Gemini</> : <>Analyze Match <FiArrowRight /></>}
              </button>
            </div>

            <div className="analysis-card">
              <div className="card-heading">
                <div><small>02</small><h3>Match dashboard</h3></div>
                <span className={`status ${analysis ? 'complete' : ''}`}>{analysis ? 'Complete' : 'Waiting'}</span>
              </div>

              {!analysis ? (
                <div className="empty-state">
                  <div className="empty-orbit"><FiBriefcase /></div>
                  <strong>Your career insights appear here</strong>
                  <p>Upload a resume and paste a job description to begin.</p>
                </div>
              ) : (
                <div className="dashboard">
                  <div className="score-panel">
                    <div className="dashboard-ring">
                      <svg viewBox="0 0 180 180">
                        <circle className="score-track" cx="90" cy="90" r="76" />
                        <circle
                          className="score-progress"
                          cx="90" cy="90" r="76"
                          style={{ strokeDashoffset: 477 - (analysis.score / 100) * 477 }}
                        />
                      </svg>
                      <div><strong>{analysis.score}</strong><small>/100</small></div>
                    </div>
                    <div className="score-copy">
                      <small>Resume match</small>
                      <strong>{analysis.scoreLabel}</strong>
                      <p>{analysis.summary}</p>
                    </div>
                  </div>

                  <div className="detail-grid">
                    <div className="detail-column">
                      <div className="detail-heading"><span>Matched skills</span><strong>{analysis.matchedSkills.length}</strong></div>
                      <div className="badges matched">
                        {analysis.matchedSkills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                    <div className="detail-column">
                      <div className="detail-heading"><span>Skills to develop</span><strong>{analysis.missingSkills.length}</strong></div>
                      <div className="badges missing">
                        {analysis.missingSkills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  </div>

                  {analysis.recommendations?.length > 0 && (
                    <div className="recommendations">
                      <span>Recommendations</span>
                      <ul>
                        {analysis.recommendations.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading centered">
            <div className="eyebrow"><span /> Why NIZORA</div>
            <h2>Clarity for every <em>career move.</em></h2>
          </div>
          <div className="feature-grid">
            <article><span>01</span><FiFileText /><h3>Resume parsing</h3><p>Extract readable text from PDF resumes and prepare it for intelligent comparison.</p></article>
            <article><span>02</span><FiTarget /><h3>Role alignment</h3><p>Measure requirements against real experience, skills, education, and achievements.</p></article>
            <article><span>03</span><FiZap /><h3>Actionable insights</h3><p>Receive matched capabilities, missing skills, and prioritized recommendations.</p></article>
          </div>
        </section>

        <section className="about-section" id="about">
          <div><div className="eyebrow"><span /> Our purpose</div><h2>Your career deserves a <em>better beginning.</em></h2></div>
          <p>NIZORA turns a resume and a job description into a focused, evidence-based career report. It helps you understand where you stand and what to improve next.</p>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark">N</span><span>NIZORA</span></a>
        <p>Every Skill Counts. Every Opportunity Matters.</p>
        <small>© {new Date().getFullYear()} NIZORA. Your future starts here.</small>
      </footer>
    </div>
  )
}

export default App
