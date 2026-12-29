const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const progressBar = document.getElementById('scrollProgress');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) root.dataset.theme = 'light';

themeToggle?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', root.dataset.theme);
});

// Mobile navigation
menuBtn?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded', 'false');
}));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Scroll progress
function updateScrollProgress() {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}
updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);

// Active nav section
const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sectionById = new Map(navAnchors.map(a => [a.getAttribute('href').slice(1), a]));
const activeObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navAnchors.forEach(a => a.classList.remove('active'));
  sectionById.get(visible.target.id)?.classList.add('active');
}, { rootMargin: '-35% 0px -55% 0px', threshold: [0, .15, .35, .6] });
sectionById.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) activeObserver.observe(section);
});

// Hero focus rotator
const focusRotator = document.getElementById('focusRotator');
const focusWords = ['Software Development', 'IT & Systems', 'Data & Machine Learning', 'Cybersecurity'];
let focusIndex = 0;
window.portfolioFocusManualUntil = 0;
if (focusRotator && !reduceMotion) {
  window.setInterval(() => {
    if (Date.now() < window.portfolioFocusManualUntil) return;
    focusRotator.classList.add('swap');
    window.setTimeout(() => {
      focusIndex = (focusIndex + 1) % focusWords.length;
      focusRotator.textContent = focusWords[focusIndex];
      focusRotator.classList.remove('swap');
    }, 220);
  }, 2600);
}

// Subtle pointer tilt for cards on devices with hover
if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 2.8).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

// Credential filtering
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const credentialCards = [...document.querySelectorAll('.credential-card')];
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(b => b.classList.toggle('active', b === button));
    credentialCards.forEach(card => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// Certificate viewer data
const certificates = [
  {
    id: 'graduation',
    type: 'Academic credential',
    title: 'Graduation Certificate',
    issuer: 'King Khalid University',
    date: '21 Jun 2026',
    image: 'assets/certificates/graduation.webp',
    alt: 'Redacted preview of King Khalid University Graduation Certificate',
    description: 'Bachelor of Science in Computer Science with a GPA of 4.87/5.00 and First Class Honors.'
  },
  {
    id: 'cybersecurity',
    type: 'Academic credential',
    title: 'Cybersecurity Track Completion',
    issuer: 'King Khalid University',
    date: '21 Jun 2026',
    image: 'assets/certificates/cybersecurity-track.webp',
    alt: 'Redacted preview of Cybersecurity Track Completion Letter',
    description: 'Official concentration completion letter confirming successful completion of the Cyber Security track within the Computer Science bachelor degree.'
  },
  {
    id: 'ibm-it-fundamentals',
    type: 'Professional credential',
    title: 'Information Technology Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: '17 Nov 2026',
    image: 'assets/certificates/ibm-it-fundamentals.webp.png',
    alt: 'IBM SkillsBuild Information Technology Fundamentals certificate',
    description: 'Completed an 11-hour IBM SkillsBuild course covering IT fundamentals, hardware, software, networking, cybersecurity, troubleshooting, and IT support.',
    credentialUrl: 'https://www.credly.com/badges/6ee05a1d-2f41-4d3b-a372-e3b8c476ddff'
  },
  {
    id: 'honors',
    type: 'Academic achievement',
    title: 'First Class Honors',
    issuer: 'King Khalid University',
    date: '2025/26',
    image: 'assets/certificates/first-class-honors.webp',
    alt: 'Redacted preview of First Class Honors certificate',
    description: 'Academic distinction awarded with the Bachelor Degree in Computer Science.'
  },
  {
    id: 'evc',
    type: 'Professional training',
    title: 'Information Security Cooperative Training',
    issuer: 'Experts Vision Consulting (EVC)',
    date: '23 Jun – 5 Aug 2025',
    image: 'assets/certificates/evc-training.webp',
    alt: 'Redacted preview of Experts Vision Consulting cooperative training certificate',
    description: 'Certificate of appreciation for successful completion of the Cooperative Training Program in Computer Science — Information Security Track.'
  },
  {
    id: 'deepfakes',
    type: 'Workshop',
    title: 'Modern Attacks: Deepfakes',
    issuer: 'Cyber Guard Club',
    date: '4 Oct 2025',
    image: 'assets/certificates/deepfakes-workshop.webp',
    alt: 'Modern Attacks Deepfakes workshop certificate',
    description: 'Workshop covering deepfake concepts, AI-based creation techniques, and associated cybersecurity risks.'
  },
  {
    id: 'webdev',
    type: 'Training',
    title: 'Web Development Camp',
    issuer: 'KKU Programming Club',
    date: 'Oct 2024',
    image: 'assets/certificates/web-development-camp.webp',
    alt: 'Web Development Camp certificate',
    description: 'Three-day web development camp with approximately four training hours per day.'
  }
];

const certificateDialog = document.getElementById('certificateDialog');
const certificateDialogImage = document.getElementById('certificateDialogImage');
const certificateDialogType = document.getElementById('certificateDialogType');
const certificateDialogTitle = document.getElementById('certificateDialogTitle');
const certificateDialogIssuer = document.getElementById('certificateDialogIssuer');
const certificateDialogDate = document.getElementById('certificateDialogDate');
const certificateDialogDescription = document.getElementById('certificateDialogDescription');
let currentCertificateIndex = 0;

function showCertificate(index) {
  currentCertificateIndex = (index + certificates.length) % certificates.length;
  const c = certificates[currentCertificateIndex];
  certificateDialogImage.src = c.image;
  certificateDialogImage.alt = c.alt;
  certificateDialogType.textContent = c.type;
  certificateDialogTitle.textContent = c.title;
  certificateDialogIssuer.textContent = c.issuer;
  certificateDialogDate.textContent = c.date;
  certificateDialogDescription.textContent = c.description;
}

function openCertificate(id) {
  const index = certificates.findIndex(c => c.id === id);
  if (index < 0 || !certificateDialog) return;
  showCertificate(index);
  certificateDialog.showModal();
}

credentialCards.forEach(card => {
  const open = () => openCertificate(card.dataset.cert);
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
});

document.getElementById('prevCertificate')?.addEventListener('click', () => showCertificate(currentCertificateIndex - 1));
document.getElementById('nextCertificate')?.addEventListener('click', () => showCertificate(currentCertificateIndex + 1));

// Architecture dialog
const architectureDialog = document.getElementById('architectureDialog');
document.getElementById('architectureBtn')?.addEventListener('click', () => architectureDialog?.showModal());

// Close dialogs with close buttons and backdrop clicks
document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog')?.close());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', e => {
    const rect = dialog.getBoundingClientRect();
    const inDialog = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inDialog) dialog.close();
  });
});

// Keyboard navigation while certificate viewer is open
document.addEventListener('keydown', e => {
  if (!certificateDialog?.open) return;
  if (e.key === 'ArrowLeft') showCertificate(currentCertificateIndex - 1);
  if (e.key === 'ArrowRight') showCertificate(currentCertificateIndex + 1);
});

// ================= PROFILE EXPLORER =================
const focusProfiles = {
  software: {
    overline: 'Software Development',
    title: 'Full-stack applications, from design to deployment.',
    description: 'Built NexusIT with React, TypeScript, FastAPI and PostgreSQL, deployed a public demo with Docker, and developed a separate full-stack ransomware analysis application using React and Flask.',
    skills: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'Flask', 'REST APIs', 'PostgreSQL', 'SQLite', 'Docker', 'GitHub Actions'],
    hero: 'Software Development',
    evidence: [
      ['NexusIT', 'Bilingual React UI, FastAPI backend, PostgreSQL, Docker, and automated CI with a deployed public demo.'],
      ['Graduation project', 'Client-server web application with a React frontend and Flask backend.'],
      ['Backend integration', 'REST API endpoints connect file analysis, scan history, health, training, and registration flows.'],
      ['Working product', 'The project includes dashboard, file analysis, alerts, scan logs, training, and settings interfaces.']
    ]
  },
  it: {
    overline: 'IT & Systems',
    title: 'IT service delivery, systems, and technical troubleshooting.',
    description: 'NexusIT models enterprise service desk workflows, SLA tracking, asset inventory and procurement. My internship and coursework added practical exposure to networks, logs and virtual environments.',
    skills: ['ITSM', 'SLA Management', 'IT Support', 'Asset Management', 'Operating Systems', 'Computer Networks', 'TCP/IP', 'VMware', 'Troubleshooting'],
    hero: 'IT & Systems',
    evidence: [
      ['NexusIT service desk', 'Created a simulated ticket lifecycle, service catalog, role-scoped inventory and procurement workflows.'],
      ['Network analysis', 'Analyzed packet captures and network traffic with Wireshark during the EVC internship.'],
      ['System visibility', 'Reviewed system logs and security alerts to identify unusual activity.'],
      ['Virtual labs', 'Worked in virtual lab environments while testing IDS rules and analysis workflows.']
    ]
  },
  data: {
    overline: 'Data & Machine Learning',
    title: 'Operational analytics and measurable machine learning.',
    description: 'Built operational dashboards and Power BI reports for NexusIT on synthetic PostgreSQL data. My graduation project applied preprocessing, feature selection, model comparison and five-fold cross-validation.',
    skills: ['SQL', 'PostgreSQL', 'Power BI', 'DAX', 'Power Query', 'Data Processing', 'Feature Selection', 'Random Forest', 'SVM', 'Decision Tree', 'Model Evaluation'],
    hero: 'Data & Machine Learning',
    evidence: [
      ['NexusIT analytics', 'Operational and financial reporting on 500 synthetic employees, 1,500 tickets and 850 assets, alongside a six-page Power BI report.'],
      ['Model comparison', 'Random Forest, SVM, and Decision Tree were trained and evaluated on the same problem.'],
      ['Validation', 'Random Forest achieved 99.45% accuracy with 5-fold stratified cross-validation.'],
      ['Feature pipeline', 'The project included cleaning, normalization, encoding, and feature selection before training.']
    ]
  },
  security: {
    overline: 'Cybersecurity',
    title: 'Security analysis backed by internship work and a security-focused graduation project.',
    description: 'Experience includes scoped application access and audit trails in NexusIT, IDS alert review, packet and log analysis, digital forensics, and ransomware detection using static analysis and machine learning.',
    skills: ['RBAC', 'Audit Logging', 'Snort', 'Wireshark', 'IDS', 'Incident Response', 'Log Analysis', 'FTK Imager', 'Autopsy', 'Ransomware Analysis'],
    hero: 'Cybersecurity',
    evidence: [
      ['NexusIT security', 'Role-based, scoped access controls, session protection, audit trail and restricted public preview.'],
      ['EVC internship', 'Configured and tested Snort IDS rules and reviewed generated alerts.'],
      ['Digital forensics', 'Used FTK Imager and Autopsy for file examination and recovery tasks.'],
      ['Ransomware project', 'Four-layer file analysis combines signature matching, entropy, PE parsing, and ML prediction.']
    ]
  }
};

const focusTabs = [...document.querySelectorAll('.focus-tab')];
const focusOverline = document.getElementById('focusOverline');
const focusTitle = document.getElementById('focusTitle');
const focusDescription = document.getElementById('focusDescription');
const focusSkills = document.getElementById('focusSkills');
const focusEvidence = document.getElementById('focusEvidence');
const heroFocusLabel = document.getElementById('heroFocusLabel');

function renderFocus(key) {
  const profile = focusProfiles[key];
  if (!profile) return;
  focusTabs.forEach(tab => {
    const selected = tab.dataset.focus === key;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
  });
  if (focusOverline) focusOverline.textContent = profile.overline;
  if (focusTitle) focusTitle.textContent = profile.title;
  if (focusDescription) focusDescription.textContent = profile.description;
  if (heroFocusLabel) heroFocusLabel.textContent = profile.hero;
  if (focusRotator) focusRotator.textContent = profile.hero;
  window.portfolioFocusManualUntil = Date.now() + 9000;
  if (focusSkills) {
    focusSkills.innerHTML = '';
    profile.skills.forEach((skill, index) => {
      const chip = document.createElement('span');
      chip.textContent = skill;
      chip.style.animationDelay = `${index * 35}ms`;
      focusSkills.appendChild(chip);
    });
  }
  if (focusEvidence) {
    focusEvidence.innerHTML = '';
    profile.evidence.forEach(([title, detail], index) => {
      const item = document.createElement('div');
      item.className = 'evidence-item';
      const number = document.createElement('span');
      number.className = 'evidence-index';
      number.textContent = String(index + 1).padStart(2, '0');
      const copy = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = title;
      const text = document.createElement('span');
      text.textContent = detail;
      copy.append(strong, text);
      item.append(number, copy);
      focusEvidence.appendChild(item);
    });
  }
}
focusTabs.forEach(tab => tab.addEventListener('click', () => renderFocus(tab.dataset.focus)));
renderFocus('software');

// ================= SKILL EVIDENCE =================
const skillEvidenceMap = {
  programming: {
    title: 'Programming & Web',
    text: 'NexusIT uses React, TypeScript, FastAPI and PostgreSQL. The ransomware-detection project uses React, Flask and SQLite.',
    href: '#nexusit-project',
    label: 'See NexusIT →'
  },
  data: {
    title: 'Data & Machine Learning',
    text: 'NexusIT provides SQL-based operational analytics and Power BI reporting. The graduation project evaluated multiple ML models with five-fold cross-validation.',
    href: '#nexusit-project',
    label: 'See analytics evidence →'
  },
  security: {
    title: 'Systems & Security',
    text: 'During the EVC internship, analyzed network traffic and system logs, tested Snort IDS rules, reviewed alerts, and used FTK Imager and Autopsy for forensic tasks.',
    href: '#experience',
    label: 'See internship evidence →'
  },
  tools: {
    title: 'Tools',
    text: 'NexusIT uses Docker, GitHub Actions, Pytest and Playwright for delivery and quality checks, and is deployed on Render with Neon.',
    href: '#nexusit-project',
    label: 'See development evidence →'
  }
};
const skillCards = [...document.querySelectorAll('.skill-card[data-skill]')];
const skillEvidenceTitle = document.getElementById('skillEvidenceTitle');
const skillEvidenceText = document.getElementById('skillEvidenceText');
const skillEvidenceLink = document.getElementById('skillEvidenceLink');
function selectSkillCard(card) {
  const data = skillEvidenceMap[card.dataset.skill];
  if (!data) return;
  skillCards.forEach(c => c.classList.toggle('is-selected', c === card));
  skillEvidenceTitle.textContent = data.title;
  skillEvidenceText.textContent = data.text;
  skillEvidenceLink.href = data.href;
  skillEvidenceLink.textContent = data.label;
}
skillCards.forEach(card => {
  card.addEventListener('click', () => selectSkillCard(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectSkillCard(card);
    }
  });
});
if (skillCards[0]) selectSkillCard(skillCards[0]);

// ================= COUNT-UP METRICS =================
if (!reduceMotion) {
  const counters = [...document.querySelectorAll('.count-up')];
  counters.forEach(counter => counter.textContent = `0${counter.dataset.suffix || ''}`);
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.value || 0);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const duration = 900;
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: .55 });
  counters.forEach(counter => counterObserver.observe(counter));
}

// ================= EXPERIENCE ACCORDION =================
const experienceToggle = document.getElementById('experienceToggle');
const experienceExtra = document.getElementById('experienceExtra');
experienceToggle?.addEventListener('click', () => {
  const expanded = experienceToggle.getAttribute('aria-expanded') === 'true';
  experienceToggle.setAttribute('aria-expanded', String(!expanded));
  if (experienceExtra) experienceExtra.hidden = expanded;
});

// ================= INTERACTIVE ARCHITECTURE =================
const architectureStages = {
  frontend: {
    label: '01 · Frontend',
    title: 'React + TypeScript interface',
    text: 'The browser-side application provides the dashboard, file upload and analysis flow, alerts, scan history, training interface, and settings. It communicates with the backend over HTTPS requests.'
  },
  api: {
    label: '02 · Backend API',
    title: 'Flask REST API orchestration',
    text: 'Flask is the central request entry point. The API exposes analysis, scan-history, health, supported-file, training, and registration endpoints and routes work to internal services.'
  },
  analyzer: {
    label: '03 · File analysis',
    title: 'Four sequential analysis layers',
    text: 'Each uploaded file passes through signature matching, entropy analysis, PE-header parsing, and machine-learning prediction before the final structured result is returned.'
  },
  ml: {
    label: '04 · Machine learning',
    title: 'Random Forest prediction engine',
    text: 'The trained Random Forest model uses 320 estimators. Model performance was evaluated with 5-fold stratified cross-validation and compared with SVM and Decision Tree.'
  },
  database: {
    label: '05 · Persistence',
    title: 'SQLite stores users and scan results',
    text: 'The database layer persists registered users, analysis results, scan history, and system records so results can be reviewed later through the application.'
  }
};
const architectureNodes = [...document.querySelectorAll('.architecture-node[data-stage]')];
const architectureDetailLabel = document.getElementById('architectureDetailLabel');
const architectureDetailTitle = document.getElementById('architectureDetailTitle');
const architectureDetailText = document.getElementById('architectureDetailText');
function selectArchitectureStage(stage) {
  const data = architectureStages[stage];
  if (!data) return;
  architectureNodes.forEach(node => node.classList.toggle('active', node.dataset.stage === stage));
  architectureDetailLabel.textContent = data.label;
  architectureDetailTitle.textContent = data.title;
  architectureDetailText.textContent = data.text;
}
architectureNodes.forEach(node => node.addEventListener('click', () => selectArchitectureStage(node.dataset.stage)));
selectArchitectureStage('frontend');
architectureDialog?.addEventListener('close', () => selectArchitectureStage('frontend'));

// ================= HERO POINTER SPOTLIGHT =================
const heroPanel = document.getElementById('heroPanel');
const heroSpotlight = document.getElementById('heroSpotlight');
if (heroPanel && heroSpotlight && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  heroPanel.addEventListener('pointermove', e => {
    const rect = heroPanel.getBoundingClientRect();
    heroSpotlight.style.left = `${e.clientX - rect.left}px`;
    heroSpotlight.style.top = `${e.clientY - rect.top}px`;
  });
}
