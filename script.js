const TARGET_SKILLS = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Angular", "Vue",
  "Node.js", "Express.js", "Python", "Java", "C++", "C#", "SQL", "MongoDB",
  "PostgreSQL", "MySQL", "REST API", "GraphQL", "Git", "GitHub", "Docker",
  "Kubernetes", "AWS", "Azure", "Machine Learning", "Data Analysis", "Excel", "Figma"
];

const SKILL_PATTERNS = [
  ["HTML", /\bhtml5?\b/i],
  ["CSS", /\bcss3?\b/i],
  ["JavaScript", /\b(java[\s-]?script|js)\b/i],
  ["TypeScript", /\btype[\s-]?script\b|\bts\b/i],
  ["React", /\breact(?:\.js)?\b/i],
  ["Tailwind CSS", /\btailwind(?:\s+css)?\b/i],
  ["Angular", /\bangular(?:js)?\b/i],
  ["Vue", /\bvue(?:\.js)?\b/i],
  ["Node.js", /\bnode(?:\.js)?\b/i],
  ["Express.js", /\bexpress(?:\.js)?\b/i],
  ["Python", /\bpython\b/i],
  ["Java", /\bjava\b/i],
  ["C++", /\bc\+\+\b/i],
  ["C#", /\bc#\b|\bcsharp\b/i],
  ["SQL", /\b(sql|structured query language)\b/i],
  ["MongoDB", /\bmongo(?:db)?\b/i],
  ["PostgreSQL", /\bpostgres(?:ql)?\b/i],
  ["MySQL", /\bmysql\b/i],
  ["REST API", /\b(rest|restful)(?:\s+api|\s+apis)?\b/i],
  ["GraphQL", /\bgraphql\b/i],
  ["Git", /\bgit\b/i],
  ["GitHub", /\bgithub\b/i],
  ["Docker", /\bdocker\b/i],
  ["Kubernetes", /\bkubernetes\b|\bk8s\b/i],
  ["AWS", /\baws\b|\bamazon web services\b/i],
  ["Azure", /\bazure\b/i],
  ["Machine Learning", /\bmachine learning\b|\bml\b/i],
  ["Data Analysis", /\bdata analysis\b|\bdata analytics\b|\bdata scientist\b/i],
  ["Excel", /\bmicrosoft excel\b|\bms excel\b|\bexcel\b/i],
  ["Figma", /\bfigma\b/i]
];

const elements = {
  fileInput: document.querySelector("#fileInput"),
  browseButton: document.querySelector("#browseButton"),
  dropZone: document.querySelector("#dropZone"),
  fileRow: document.querySelector("#fileRow"),
  fileName: document.querySelector("#fileName"),
  fileSize: document.querySelector("#fileSize"),
  removeButton: document.querySelector("#removeButton"),
  resetButton: document.querySelector("#resetButton"),
  analyzeButton: document.querySelector("#analyzeButton"),
  loadingRow: document.querySelector("#loadingRow"),
  loadingText: document.querySelector("#loadingText"),
  emptyState: document.querySelector("#emptyState"),
  dashboard: document.querySelector("#dashboard"),
  analysisStatus: document.querySelector("#analysisStatus"),
  presentSkills: document.querySelector("#presentSkills"),
  missingSkills: document.querySelector("#missingSkills"),
  presentCount: document.querySelector("#presentCount"),
  missingCount: document.querySelector("#missingCount"),
  scoreValue: document.querySelector("#scoreValue"),
  scoreTitle: document.querySelector("#scoreTitle"),
  scoreDescription: document.querySelector("#scoreDescription"),
  scoreProgress: document.querySelector("#scoreProgress"),
  toast: document.querySelector("#toast")
};

let selectedFile = null;
let toastTimer = null;

function createParticles() {
  const container = document.querySelector("#particles");
  for (let i = 0; i < 22; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${18 + Math.random() * 24}s`;
    particle.style.animationDelay = `${-Math.random() * 30}s`;
    particle.style.opacity = `${0.12 + Math.random() * 0.24}`;
    container.appendChild(particle);
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 3200);
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateFile(file) {
  if (!file) return false;
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    showToast("Please select a PDF file.");
    return false;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast("The PDF must be smaller than 10 MB.");
    return false;
  }
  return true;
}

function selectFile(file) {
  if (!validateFile(file)) return;
  selectedFile = file;
  elements.fileName.textContent = file.name;
  elements.fileSize.textContent = formatSize(file.size);
  elements.fileRow.hidden = false;
  elements.dropZone.hidden = true;
  elements.resetButton.hidden = false;
  elements.analyzeButton.disabled = false;
  elements.analysisStatus.textContent = "Ready";
}

function clearFile() {
  selectedFile = null;
  elements.fileInput.value = "";
  elements.fileRow.hidden = true;
  elements.dropZone.hidden = false;
  elements.resetButton.hidden = true;
  elements.loadingRow.hidden = true;
  elements.analyzeButton.disabled = true;
  elements.emptyState.hidden = false;
  elements.dashboard.hidden = true;
  elements.analysisStatus.textContent = "Waiting";
  elements.scoreProgress.style.strokeDashoffset = "477";
  elements.scoreValue.textContent = "0";
  elements.presentSkills.innerHTML = "";
  elements.missingSkills.innerHTML = "";
  elements.presentCount.textContent = "0";
  elements.missingCount.textContent = "0";
}

async function extractPdfText(file) {
  if (!window.pdfjsLib) throw new Error("PDF.js could not be loaded.");
  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const buffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
  const pageTexts = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    pageTexts.push(content.items.map((item) => item.str).join(" "));
  }
  return pageTexts.join("\n");
}

function detectSkills(text) {
  const found = [];
  const seen = new Set();
  SKILL_PATTERNS.forEach(([skill, pattern]) => {
    if (pattern.test(text) && !seen.has(skill)) {
      seen.add(skill);
      found.push(skill);
    }
  });
  return found;
}

function normalizeTargetMatch(foundSkills) {
  const normalizedFound = new Set(foundSkills.map((skill) => skill.toLowerCase()));
  const uniqueTarget = [];
  TARGET_SKILLS.forEach((skill) => {
    if (!uniqueTarget.includes(skill)) uniqueTarget.push(skill);
  });
  const present = uniqueTarget.filter((skill) => {
    const aliases = [skill, skill.replace(".js", "")];
    return aliases.some((alias) => normalizedFound.has(alias.toLowerCase()));
  });
  const missing = uniqueTarget.filter((skill) => !present.includes(skill));
  return { present, missing, total: uniqueTarget.length };
}

function renderSkills(container, skills, limit = 20) {
  container.innerHTML = "";
  skills.slice(0, limit).forEach((skill) => {
    const badge = document.createElement("span");
    badge.textContent = skill;
    container.appendChild(badge);
  });
  if (!skills.length) {
    const badge = document.createElement("span");
    badge.textContent = "None detected";
    container.appendChild(badge);
  }
}

function animateScore(score) {
  elements.scoreValue.textContent = "0";
  const circumference = 477;
  elements.scoreProgress.style.strokeDashoffset = String(circumference);
  requestAnimationFrame(() => {
    elements.scoreProgress.style.strokeDashoffset = String(circumference - (score / 100) * circumference);
  });
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    elements.scoreValue.textContent = String(Math.round(score * eased));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function renderAnalysis(text) {
  const found = detectSkills(text);
  const result = normalizeTargetMatch(found);
  const score = result.total ? Math.round((result.present.length / result.total) * 100) : 0;

  elements.emptyState.hidden = true;
  elements.dashboard.hidden = false;
  elements.analysisStatus.textContent = "Complete";
  elements.presentCount.textContent = String(result.present.length);
  elements.missingCount.textContent = String(result.missing.length);
  renderSkills(elements.presentSkills, result.present);
  renderSkills(elements.missingSkills, result.missing);

  let title = "Growth profile";
  let description = "Several core skills are missing from this 30-skill match set.";
  if (score >= 70) {
    title = "Strong profile";
    description = "A high proportion of the core skill set appears in your resume.";
  } else if (score >= 40) {
    title = "Promising profile";
    description = "Good foundations, with meaningful opportunities for added skills.";
  }
  elements.scoreTitle.textContent = title;
  elements.scoreDescription.textContent = description;
  animateScore(score);
}

async function analyzeResume() {
  if (!selectedFile) return;
  elements.analyzeButton.disabled = true;
  elements.loadingRow.hidden = false;
  elements.loadingText.textContent = "Extracting text and identifying skills...";
  elements.analysisStatus.textContent = "Analyzing";

  try {
    const text = await extractPdfText(selectedFile);
    if (!text.trim()) throw new Error("No readable text was found in this PDF.");
    elements.loadingText.textContent = "Calculating skill match...";
    await new Promise((resolve) => setTimeout(resolve, 450));
    renderAnalysis(text);
  } catch (error) {
    console.error(error);
    showToast(error.message || "We could not analyze this PDF.");
    elements.analysisStatus.textContent = "Error";
  } finally {
    elements.loadingRow.hidden = true;
    elements.analyzeButton.disabled = false;
  }
}

elements.browseButton.addEventListener("click", () => elements.fileInput.click());
elements.fileInput.addEventListener("change", (event) => selectFile(event.target.files[0]));
elements.removeButton.addEventListener("click", clearFile);
elements.resetButton.addEventListener("click", clearFile);
elements.analyzeButton.addEventListener("click", analyzeResume);

["dragenter", "dragover"].forEach((eventName) => {
  elements.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropZone.classList.add("dragging");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  elements.dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropZone.classList.remove("dragging");
  });
});
elements.dropZone.addEventListener("drop", (event) => selectFile(event.dataTransfer.files[0]));

document.querySelector(".menu-button").addEventListener("click", (event) => {
  const menu = document.querySelector(".nav-links");
  const isOpen = menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => document.querySelector(".nav-links").classList.remove("open"));
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
createParticles();
