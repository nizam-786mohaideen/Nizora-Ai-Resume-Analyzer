# NIZORA — AI Resume Analyzer

## Build Summary

A polished, responsive frontend for a PDF-based resume analyzer. The application uses PDF.js to extract resume text in the browser, compares detected skills against a transparent target skill set, and renders the resulting match score and skills dashboard.

## Run

Open `index.html` in a browser or serve the project through a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Analysis Method

- PDF text extraction: PDF.js
- Skill detection: local regular-expression rules
- Score: matched target skills / 30 target skills × 100
- Privacy: resume files are processed locally and are not uploaded
