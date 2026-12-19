Here is a complete document.md prompt for building your NIZORA – AI Resume Analyzer landing page. You can copy this into your document.md file and give it to an AI coding tool.

NIZORA – AI Resume Analyzer

1. Project Overview

Build a premium, modern, responsive AI Resume Analyzer landing page named NIZORA using HTML, CSS, and JavaScript.

NIZORA helps users analyze their resumes by uploading a PDF and displaying:

- Overall Resume Score (out of 100).
- Skills identified in the resume.
- Missing or recommended skills.

The website must look like a professional AI SaaS startup product, not a basic college project.

2. Brand Identity

Brand Name: NIZORA

Product Name: AI Resume Analyzer

Tagline: "Your Skills. Your Potential. Your Next Opportunity."

Motivational messages:

- Unlock Your Potential.
- Every Skill Counts. Every Opportunity Matters.
- Discover Your Strength. Identify Your Potential.
- Your Career Deserves a Better Beginning.

3. Design Theme

Create a premium luxury black-and-gold theme.

Color Palette

- Primary Background: #080808
- Secondary Background: #111111
- Primary Gold: #D4AF37
- Light Gold: #F5D77A
- Dark Gold: #8C6A18
- Primary Text: #FFFFFF
- Secondary Text: #A5A5A5
- Card Background: #151515

Visual Style

- Premium dark SaaS interface.
- Metallic gold gradient effects.
- Glassmorphism cards.
- Soft golden glow effects.
- Elegant typography.
- Rounded corners.
- Smooth hover transitions.
- Professional spacing and alignment.

4. Background Animations

The background must look visually attractive and unique.

Implement:

- Floating golden particles.
- Slowly moving golden gradient orbs.
- Subtle animated golden lines.
- Soft glowing effects.
- Smooth fade-in animations.
- Animated background gradients.

Animations must be lightweight and should not affect website performance.

5. Landing Page Structure

Section 1: Navigation Bar

Display:

- NIZORA logo.
- Home.
- Features.
- About.
- Get Started button.

Keep the navbar transparent with a subtle gold border.

Section 2: Hero Section

Main heading:

"Unlock Your Potential. One Resume at a Time."

Subtitle:

"Analyze your resume intelligently, discover your strengths, identify missing skills, and take the next step toward your dream career."

Display:

- NIZORA branding.
- AI Resume Analyzer label.
- Motivational text.
- Upload Resume button.
- Explore Features button.

Add attractive gold glow animations around the hero section.

Section 3: Resume Upload Section

Create a premium upload card.

Features:

- Drag and drop PDF functionality.
- Browse Files button.
- Accept PDF files only.
- Display uploaded file name.
- Display PDF file size.
- Remove uploaded file option.
- Analyze Resume button.

Add a golden animated border when a PDF is dragged over the upload area.

Show a loading animation while analyzing.

Section 4: Resume Analysis Dashboard

After successful analysis, display a professional dashboard.

A. Resume Score

Display:

- Circular animated progress indicator.
- Score out of 100.
- Example: 85/100.
- Short score description.

Use a smooth animation when displaying the score.

B. Skills Present

Display the skills identified from the uploaded resume.

Example:

- HTML
- CSS
- JavaScript
- React.js
- Python
- SQL

Use attractive gold-colored skill badges.

C. Missing Skills

Display relevant skills that are not found in the resume.

Example:

- Node.js
- Express.js
- MongoDB
- REST API

Use a different visual style to distinguish missing skills.

Important: Missing skills should be determined by comparing the extracted resume skills against a defined target skill set.

6. JavaScript Functionality

Implement the following:

1. PDF file upload.
2. Drag and drop functionality.
3. PDF validation.
4. PDF text extraction using PDF.js.
5. Skill identification using JavaScript.
6. Resume score calculation.
7. Display identified skills.
8. Display missing skills.
9. Reset and upload another resume.

The application must analyze the actual uploaded PDF.

Do not display hardcoded or randomly generated scores.

For the initial version, implement rule-based skill detection and scoring using JavaScript.

Keep the analysis logic separate so an AI-powered backend can be integrated later.

7. Resume Score Calculation

Implement a basic transparent scoring mechanism.

Example:

- Compare detected skills against a predefined target skill list.
- Calculate the percentage of matched skills.
- Display the resulting score out of 100.

Formula:

Resume Score = (Matched Skills / Total Target Skills) × 100

Clearly mention that this is a basic skill-match score, not a complete professional resume evaluation.

8. Footer Section

Display:

NIZORA – AI Resume Analyzer

"Your Future Starts With Understanding Your Strengths."

Include:

- About NIZORA.
- Features.
- Copyright information.

9. Technical Requirements

Use:

- HTML5
- CSS3
- Vanilla JavaScript
- PDF.js for PDF text extraction
- Google Fonts
- CSS animations

Avoid:

- React.js
- Bootstrap
- Tailwind CSS
- Unnecessary external libraries.

Use clean, reusable and well-organized code.

10. Responsive Design

The website must work smoothly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile devices.

Ensure the upload card and analysis dashboard adapt properly to smaller screens.

11. Project Folder Structure

Create the following structure:

NIZORA/
│
├── index.html
├── style.css
├── script.js
├── document.md
│
└── assets/
├── logo.png
└── favicon.png

12. Final Expectations

The final website must:

- Look like a premium AI SaaS startup.
- Have a unique black-and-gold visual identity.
- Include beautiful golden background animations.
- Have a functional PDF upload system.
- Extract actual text from uploaded PDFs.
- Identify skills present.
- Identify missing skills.
- Calculate and display a resume score.
- Include smooth transitions and interactive elements.
- Have a professional, polished user interface.

IMPORTANT DESIGN DIRECTION:

Make NIZORA visually impressive, elegant, futuristic, and premium.

The black-and-gold theme must be consistent throughout the website.

Do not create a generic template. Give NIZORA its own unique brand identity.

The final output should be a fully functional frontend project with clean HTML, CSS, and JavaScript code.My suggestion: First build this frontend completely. Later, connect your Node.js + Express.js + MongoDB backend and an AI API to make NIZORA a full-stack AI Resume Analyzer.
dont want any backend animation small gold particles moving background in slow motion build my resume parser professsion and rich
I want to convert this entire project into a react project

I want you to move this react project into frontend folder and build a backend folder that contains the express server to handle the request, lets connect to mongoDB.

The application should take resume PDF and a JD for comparison, you will addd the ai api for give the score in the resume unlimited time to upload resume to give score it give accurate score api information give me in the sepate file for understand

