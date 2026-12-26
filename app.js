const TRANSLATIONS = {
  en: {
    brandRole: "AI & Security",
    navProjects: "Projects",
    navCredentials: "Credentials",
    navSkills: "Stack",
    navContact: "Contact",
    eyebrow: "Puebla / Mexico City · Open to Remote & Mexico Roles",
    heroTitle: "Engineering applied AI systems and verifiable security controls.",
    heroLead:
      "Computer Systems Engineering student at UDLAP (9.1/10.0 GPA) building guardrailed AI agents, CPU-efficient computer vision pipelines, secure CoDi payment workflows, and FIPS 180-4 hardware cryptography.",
    ctaPrimary: "Download AI CV (PDF)",
    ctaSecondary: "Cybersecurity CV",
    factGpaLabel: "Academic Standing",
    factCertLabel: "GPU & Security",
    factHonorsLabel: "Hackathons",
    factLangLabel: "Languages",
    factLangValue: "ES (Native) · EN (B2–C1)",
    projectsTitle: "Selected Engineering Work",
    projectsSub: "Verifiable systems with source code, reproducible benchmarks, or live deployments.",
    filterAll: "All",
    filterAi: "AI & ML",
    filterSec: "Cybersecurity",
    filterSys: "Hardware & Systems",
    credentialsTitle: "Education, Certifications & Honors",
    credentialsSub: "Formal foundations paired with industry cloud, security, and GPU credentials.",
    eduDegree: "B.S. in Computer Systems Engineering",
    eduCourses:
      "Coursework: Artificial Intelligence, Computer Vision, Computer Security, Operating Systems, Processor & Memory Architecture.",
    certAmdDesc: "GPU and heterogeneous computing ecosystem for AI and scientific workloads.",
    certSecTitle: "Cloud & Cybersecurity Credentials",
    badgesTitle: "Verified Digital Badges",
    badgesSub: "Issued by AMD, Cisco Networking Academy, and AWS Educate.",
    galleryTitle: "Certificates & Recognition Gallery",
    gallerySub: "Click any certificate to inspect it in full resolution.",
    certFilterAll: "All (17)",
    certFilterAi: "AI & AMD",
    certFilterHonors: "Hackathons",
    certFilterOther: "Other",
    skillsTitle: "Technical Stack",
    skillsSub: "Organized by domain so hiring teams can scan relevance quickly.",
    skillAi: "AI, ML & Computer Vision",
    skillSec: "Cybersecurity & AppSec",
    skillBackend: "Web, Backend & Tools",
    skillHw: "Hardware & Low-Level Systems",
    contactTitle: "Let’s talk about AI or Security roles",
    contactSub:
      "Available for junior/entry-level positions remotely worldwide or with high-bar engineering teams in Mexico.",
    footerNote: "Built with semantic HTML, CSS & vanilla JS.",
    codeLabel: "GitHub",
    liveLabel: "Live Demo",
    videoLabel: "Video"
  },
  es: {
    brandRole: "IA y Seguridad",
    navProjects: "Proyectos",
    navCredentials: "Credenciales",
    navSkills: "Stack",
    navContact: "Contacto",
    eyebrow: "Puebla / CDMX · Disponible para Empleo Remoto y en México",
    heroTitle: "Ingeniería en sistemas de IA aplicada y controles de seguridad verificables.",
    heroLead:
      "Estudiante de Ingeniería en Sistemas Computacionales en UDLAP (promedio 9.1/10.0). Construyo agentes de IA con guardrails, pipelines de visión por computadora en CPU, flujos seguros de pago CoDi y criptografía en hardware FIPS 180-4.",
    ctaPrimary: "Descargar CV IA (PDF)",
    ctaSecondary: "CV Ciberseguridad",
    factGpaLabel: "Promedio Académico",
    factCertLabel: "GPU y Seguridad",
    factHonorsLabel: "Hackathons",
    factLangLabel: "Idiomas",
    factLangValue: "ES (Nativo) · EN (B2–C1)",
    projectsTitle: "Proyectos de Ingeniería Seleccionados",
    projectsSub: "Sistemas verificables con código fuente, benchmarks reproducibles o despliegues en vivo.",
    filterAll: "Todos",
    filterAi: "IA y ML",
    filterSec: "Ciberseguridad",
    filterSys: "Hardware y Sistemas",
    credentialsTitle: "Educación, Certificaciones y Reconocimientos",
    credentialsSub: "Base formal respaldada por certificaciones de nube, seguridad y cómputo en GPU.",
    eduDegree: "Ingeniería en Sistemas Computacionales",
    eduCourses:
      "Materias clave: Inteligencia Artificial, Visión por Computadora, Seguridad Informática, Sistemas Operativos, Arquitectura de Procesadores y Memoria.",
    certAmdDesc: "Ecosistema GPU y cómputo heterogéneo para cargas de IA y cómputo científico.",
    certSecTitle: "Credenciales en Nube y Ciberseguridad",
    badgesTitle: "Insignias Digitales Verificadas",
    badgesSub: "Emitidas por AMD, Cisco Networking Academy y AWS Educate.",
    galleryTitle: "Galería de Certificados y Reconocimientos",
    gallerySub: "Haz clic en cualquier certificado para verlo en alta resolución.",
    certFilterAll: "Todos (17)",
    certFilterAi: "IA y AMD",
    certFilterHonors: "Hackathons",
    certFilterOther: "Otros",
    skillsTitle: "Stack Técnico",
    skillsSub: "Organizado por dominio para facilitar la revisión técnica.",
    skillAi: "IA, ML y Visión por Computadora",
    skillSec: "Ciberseguridad y AppSec",
    skillBackend: "Web, Backend y Herramientas",
    skillHw: "Hardware y Sistemas de Bajo Nivel",
    contactTitle: "Conversemos sobre vacantes de IA o Ciberseguridad",
    contactSub:
      "Disponible para posiciones junior/entry-level en esquema remoto internacional o en equipos de ingeniería sólidos en México.",
    footerNote: "Construido con HTML semántico, CSS y JavaScript puro.",
    codeLabel: "GitHub",
    liveLabel: "Demo en vivo",
    videoLabel: "Video"
  }
};

const PROJECTS = [
  {
    id: "sigma-ia",
    date: "Sep 2026",
    tracks: ["ai", "security"],
    domain: { en: "AI Agents & Guardrails", es: "Agentes IA y Guardrails" },
    title: {
      en: "SIGMA IA: Autonomous AI Options Trading Agent (Hackathon)",
      es: "SIGMA IA: Agente Autónomo de IA para Trading de Opciones (Hackathon)"
    },
    summary: {
      en: "Autonomous 60-second loop paper-trading agent built for LabLab.ai × Alpaca Hackathon (2026) using NVIDIA NIM (DeepSeek V4 Pro) and a native MCP client exposing 35+ market tools. Features a backend Dynamic Risk Gates Engine that intercepts LLM tool calls to enforce hard risk limits, verified with pytest.",
      es: "Agente autónomo de paper-trading con ciclo de 60 s creado para LabLab.ai × Alpaca Hackathon (2026) con NVIDIA NIM (DeepSeek V4 Pro) y cliente nativo MCP con 35+ herramientas de mercado. Incluye motor backend Dynamic Risk Gates que intercepta llamadas del LLM para imponer límites estrictos de riesgo, validado con pytest."
    },
    metrics: [
      { k: { en: "MCP Tools", es: "Herramientas MCP" }, v: "35+" },
      { k: { en: "Cycle", es: "Ciclo autónomo" }, v: "60 s" },
      { k: { en: "Safety", es: "Seguridad" }, v: "Dynamic Risk Gates + pytest" }
    ],
    stack: "Python 3.11 · FastAPI · NVIDIA NIM · MCP · React · pytest",
    github: "https://github.com/DiegoBCA/AlpacaAI",
    live: "https://alpaca-ai-sigma.vercel.app"
  },
  {
    id: "bestopay",
    date: "Dec 2026",
    tracks: ["security", "ai"],
    domain: { en: "AppSec & Multimodal AI", es: "AppSec e IA Multimodal" },
    title: {
      en: "BestoPay: CoDi Payment App & Gemini Receipt Scanner",
      es: "BestoPay: App de Cobro CoDi y Escáner Multimodal Gemini"
    },
    summary: {
      en: "CoDi (Banxico) restaurant payment web app integrated with pey's live API enforcing 100% server-side pricing, cryptographic webhook signature verification (standardwebhooks), idempotent settlement, 360-second optimistic concurrency locking (409 Conflict), and Google Gemini multimodal ticket scanning with Zod structured outputs.",
      es: "App web de cobro en mesa conectada a la API productiva de CoDi (pey / Banxico) con cálculo de montos 100% en servidor, verificación criptográfica de webhooks (standardwebhooks), idempotencia, bloqueo optimista de 360 s (409 Conflict) y escaneo multimodal de comandas con Google Gemini y Zod."
    },
    metrics: [
      { k: { en: "Webhooks", es: "Webhooks" }, v: "HMAC / standardwebhooks" },
      { k: { en: "Concurrency Lock", es: "Bloqueo concurrencia" }, v: "360 s (409 Conflict)" },
      { k: { en: "AI Parsing", es: "Escáner IA" }, v: "Gemini + Zod" }
    ],
    stack: "Next.js 15 · React 19 · TypeScript · Supabase · Zod · Gemini API",
    github: "https://github.com/DiegoBCA/bestopay2000",
    live: "https://bestopay2000.vercel.app",
    video: "https://youtu.be/s6F79wzwtOg"
  },
  {
    id: "vision-hands",
    date: "Nov 2026",
    tracks: ["ai"],
    domain: { en: "Computer Vision", es: "Visión por Computadora" },
    title: {
      en: "CPU-Only Robust 2D Hand Landmark Tracking & Grasp Detection",
      es: "Seguimiento 2D de Mano y Detección de Agarre 100% CPU"
    },
    summary: {
      en: "Multi-stage vision pipeline combining conditional CIELAB adaptive gamma/CLAHE, Laplacian-gated unsharp masking, adaptive 1:1 ROI cropping with YCrCb skin rescue, Kalman-guided bidirectional Lucas-Kanade optical flow, Savitzky-Golay smoothing, and fuzzy grasp detection—evaluated across 10 DexYCB sequences and documented in IEEE format.",
      es: "Pipeline multi-etapa con CIELAB/CLAHE condicional, enfoque laplaciano, recorte adaptativo ROI 1:1 con rescate de piel YCrCb, flujo óptico bidireccional Lucas-Kanade con Kalman, suavizado Savitzky-Golay y detección fuzzy de agarre; validado por ablación en 10 secuencias DexYCB con reporte IEEE."
    },
    metrics: [
      { k: { en: "Event F1", es: "Event F1" }, v: "72.96% → 88.31%" },
      { k: { en: "Jitter Reduction", es: "Reducción jitter" }, v: "-29% (3.82 → 2.71 px/f²)" },
      { k: { en: "Detection Rate", es: "Detección" }, v: "88.09% → 92.18%" }
    ],
    stack: "Python 3.11 · MediaPipe · OpenCV · NumPy · SciPy · scikit-learn",
    github: "https://github.com/DiegoBCA/Artificial_Vision_Hands"
  },
  {
    id: "sha256-fpga",
    date: "May 2026",
    tracks: ["security", "systems"],
    domain: { en: "Hardware Cryptography", es: "Criptografía en Hardware" },
    title: {
      en: "Dual-FPGA SHA-256 Hardware Accelerator & UART Integrity Verification",
      es: "Acelerador Hardware SHA-256 en Dual-FPGA y Verificación UART"
    },
    summary: {
      en: "Standalone FIPS 180-4 SHA-256 cryptographic core in Verilog with automatic 512-bit padding and a 16-word sliding window, deployed across two Intel MAX 10 DE10-Lite boards over 115,200 bps UART to verify 33-byte frame integrity in real time without an external processor.",
      es: "Núcleo criptográfico standalone FIPS 180-4 SHA-256 en Verilog con padding de 512 bits y ventana deslizante de 16 palabras, desplegado en dos tarjetas Intel MAX 10 DE10-Lite sobre UART a 115,200 bps para verificar integridad en tiempo real sin procesador externo."
    },
    metrics: [
      { k: { en: "Latency", es: "Latencia" }, v: "67 cycles @ 50 MHz" },
      { k: { en: "Link", es: "Enlace" }, v: "UART 8N1 · 115,200 bps" },
      { k: { en: "Standard", es: "Estándar" }, v: "FIPS 180-4" }
    ],
    stack: "Verilog · Intel Quartus Prime · Intel MAX 10 (DE10-Lite) · UART 8N1",
    github: "https://github.com/DiegoBCA/SHA-256_FPGA"
  },
  {
    id: "os-concurrency",
    date: "May 2026",
    tracks: ["security", "systems"],
    domain: { en: "Linux & Systems Security", es: "Linux y Seguridad de Sistemas" },
    title: {
      en: "Linux POSIX Concurrency & Race Condition Mitigation Simulator",
      es: "Simulador de Concurrencia POSIX y Mitigación de Race Conditions"
    },
    summary: {
      en: "Multi-threaded C simulation on Linux reproducing deterministic race conditions (-O0) and mitigating them via POSIX counting semaphores and mutexes with FIFO ordering, plus automated Bash benchmarks for throughput and turnaround.",
      es: "Simulación multihilo en C sobre Linux que reproduce condiciones de carrera deterministas (-O0) y las mitiga con semáforos contadores y mutexes POSIX en orden FIFO, con benchmarks automatizados en Bash."
    },
    metrics: [
      { k: { en: "Primitives", es: "Primitivas" }, v: "pthread · Semaphores · Mutex" },
      { k: { en: "Focus", es: "Enfoque" }, v: "Race Condition Mitigation" }
    ],
    stack: "C · Linux · POSIX Threads (pthread) · Bash · gcc",
    github: "https://github.com/DiegoBCA/OS-concurrency-simulator"
  },
  {
    id: "wine-ml",
    date: "Apr 2025",
    tracks: ["ai"],
    domain: { en: "Classical ML", es: "Machine Learning Clásico" },
    title: {
      en: "Leak-Free Wine Quality ML Classification & PCA Ablation Pipeline",
      es: "Pipeline ML Sin Fuga de Datos y Ablación PCA (UCI Wine Quality)"
    },
    summary: {
      en: "End-to-end reproducible supervised and unsupervised ML pipeline on 6,497 samples combining 5-fold stratified cross-validation, PCA dimensionality reduction, t-SNE, K-Means, and precision/recall analysis comparing Random Forest against class-balanced SVC.",
      es: "Pipeline reproducible supervisado y no supervisado sobre 6,497 muestras combinando validación cruzada estratificada 5-fold, ablación PCA, t-SNE, K-Means y análisis precisión/recall entre Random Forest y SVC balanceado."
    },
    metrics: [
      { k: { en: "Test ROC-AUC", es: "ROC-AUC Test" }, v: "0.9104" },
      { k: { en: "5-Fold CV", es: "CV 5-Fold" }, v: "0.9141 ± 0.0135" },
      { k: { en: "Accuracy", es: "Exactitud" }, v: "88.46%" }
    ],
    stack: "Python · scikit-learn · Pandas · NumPy · Matplotlib · Seaborn",
    github: "https://github.com/DiegoBCA/wine_selector"
  },
  {
    id: "riscv-fpga",
    date: "Apr 2026",
    tracks: ["systems"],
    domain: { en: "Computer Architecture", es: "Arquitectura de Computadoras" },
    title: {
      en: "Single-Cycle 32-Bit RISC-V Processor & Hardware Controller on FPGA",
      es: "Procesador RISC-V 32-Bit Single-Cycle en FPGA"
    },
    summary: {
      en: "Custom 32-bit single-cycle RISC-V core built from scratch in VHDL (PC, instruction ROM, R-type control unit, register file, 32-bit ALU) synthesized on Xilinx PYNQ-Z1 with an 8-state FSM, 125 MHz-to-1 Hz divider, and custom 4-bit HD44780 LCD driver.",
      es: "Procesador RISC-V single-cycle de 32 bits diseñado desde cero en VHDL (PC, ROM, unidad de control, banco de registros, ALU de 32 bits) sintetizado en Xilinx PYNQ-Z1 con FSM de 8 estados y driver LCD HD44780."
    },
    metrics: [
      { k: { en: "ISA", es: "Arquitectura" }, v: "32-bit RISC-V" },
      { k: { en: "Clock Divider", es: "Divisor de reloj" }, v: "125 MHz → 1 Hz" }
    ],
    stack: "VHDL · Xilinx Vivado · PYNQ-Z1 (Zynq XC7Z020) · .xdc Constraints",
    github: "https://github.com/DiegoBCA/simon_says"
  }
];

const BADGES = [
  {
    id: "badge-amd-rocm",
    issuer: "AMD AI Academy",
    date: "Sep 2026 – 2028",
    title: {
      en: "AMD ROCm Certified Associate",
      es: "AMD ROCm Certified Associate"
    },
    img: "./assets/badges/amd-rocm.png",
    fullImg: "./assets/certs/amd-rocm-certified-associate.jpg"
  },
  {
    id: "badge-cisco-cyber",
    issuer: "Cisco Networking Academy",
    date: "Verified",
    title: {
      en: "Introduction to Cybersecurity",
      es: "Introduction to Cybersecurity"
    },
    img: "./assets/badges/cisco-cybersecurity.png",
    fullImg: "./assets/badges/cisco-cybersecurity.png"
  },
  {
    id: "badge-cisco-ai",
    issuer: "Cisco Networking Academy",
    date: "Verified",
    title: {
      en: "Introduction to Modern AI",
      es: "Introduction to Modern AI"
    },
    img: "./assets/badges/cisco-modern-ai.png",
    fullImg: "./assets/badges/cisco-modern-ai.png"
  },
  {
    id: "badge-aws-genai",
    issuer: "AWS Educate",
    date: "Trained",
    title: {
      en: "Introduction to Generative AI",
      es: "Introduction to Generative AI"
    },
    img: "./assets/badges/aws-generative-ai.png",
    fullImg: "./assets/badges/aws-generative-ai.png"
  }
];

const CERTIFICATES = [
  {
    id: "amd-rocm-cert",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Sep 2026",
    title: {
      en: "AMD ROCm Certified Associate (Official Certificate)",
      es: "AMD ROCm Certified Associate (Certificado Oficial)"
    },
    img: "./assets/certs/amd-rocm-certified-associate.jpg"
  },
  {
    id: "google-gemini",
    category: "ai",
    issuer: "Google for Education",
    date: "Sep 2026",
    title: {
      en: "Gemini Certified Student (University Level)",
      es: "Estudiante con Certificación de Gemini (Nivel Universitario)"
    },
    img: "./assets/certs/google-gemini-certified.jpg"
  },
  {
    id: "anthropic-fluency",
    category: "ai",
    issuer: "Anthropic",
    date: "2026",
    title: {
      en: "AI Fluency (Anthropic)",
      es: "AI Fluency (Anthropic)"
    },
    img: "./assets/certs/anthropic-ai-fluency.jpg"
  },
  {
    id: "nasa-2026",
    category: "honors",
    issuer: "NASA Space Apps Challenge",
    date: "Nov 2026",
    title: {
      en: "Galactic Problem Solver (2026)",
      es: "Galactic Problem Solver (2026)"
    },
    img: "./assets/certs/nasa-space-apps-2026.jpg"
  },
  {
    id: "nasa-2025",
    category: "honors",
    issuer: "NASA Space Apps Challenge",
    date: "Oct 2025",
    title: {
      en: "Galactic Problem Solver (2025)",
      es: "Galactic Problem Solver (2025)"
    },
    img: "./assets/certs/nasa-space-apps-2025.jpg"
  },
  {
    id: "hackaton-mexico",
    category: "honors",
    issuer: "Hackatón México · pey · SpaceX · CDMX",
    date: "Dec 2026",
    title: {
      en: "Digital Payments Hackathon (CoDi & pey API)",
      es: "Hackatón México: Pagos Digitales con CoDi y API de pey"
    },
    img: "./assets/certs/hackaton-mexico-pey.jpg"
  },
  {
    id: "hackadton-2026",
    category: "honors",
    issuer: "HackAdton by Adcademy",
    date: "Aug 2026",
    title: {
      en: "Team Captain — Hackztecas (Puebla 2026)",
      es: "Capitán de Equipo — Hackztecas (Puebla 2026)"
    },
    img: "./assets/certs/hackadton-captain-2026.jpg"
  },
  {
    id: "amd-pytorch",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Dec 2026",
    title: { en: "PyTorch on AMD", es: "PyTorch on AMD" },
    img: "./assets/certs/amd-pytorch.jpg"
  },
  {
    id: "amd-llm",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Dec 2026",
    title: {
      en: "Introduction to LLM Architectures & AMD AI Models",
      es: "Introduction to LLM Architectures & AMD AI Models"
    },
    img: "./assets/certs/amd-llm-architectures.jpg"
  },
  {
    id: "amd-rag",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Dec 2026",
    title: { en: "Introduction to RAG", es: "Introduction to RAG" },
    img: "./assets/certs/amd-rag.jpg"
  },
  {
    id: "amd-quant",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Dec 2026",
    title: { en: "Introduction to Quantization", es: "Introduction to Quantization" },
    img: "./assets/certs/amd-quantization.jpg"
  },
  {
    id: "amd-agents",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Nov 2026",
    title: { en: "Introduction to AI Agents", es: "Introduction to AI Agents" },
    img: "./assets/certs/amd-ai-agents.jpg"
  },
  {
    id: "amd-hf",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Nov 2026",
    title: { en: "Hugging Face on AMD", es: "Hugging Face on AMD" },
    img: "./assets/certs/amd-huggingface.jpg"
  },
  {
    id: "amd-prompt",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Nov 2026",
    title: { en: "Introduction to Prompting", es: "Introduction to Prompting" },
    img: "./assets/certs/amd-prompting.jpg"
  },
  {
    id: "amd-pc",
    category: "ai",
    issuer: "AMD AI Academy",
    date: "Oct 2026",
    title: { en: "Introduction to AI on AMD AI PC", es: "Introduction to AI on AMD AI PC" },
    img: "./assets/certs/amd-ai-pc.jpg"
  },
  {
    id: "lean-six-sigma",
    category: "other",
    issuer: "International Lean Six Sigma · UDLAP",
    date: "Mar 2025",
    title: { en: "Lean Six Sigma White Belt", es: "Lean Six Sigma White Belt" },
    img: "./assets/certs/lean-six-sigma-white-belt.jpg"
  },
  {
    id: "santander-en",
    category: "other",
    issuer: "Santander Open Academy",
    date: "Aug 2026",
    title: { en: "Business English, Part 1", es: "Business English, Part 1" },
    img: "./assets/certs/santander-business-english.jpg"
  }
];

let currentLang = "en";
let currentFilter = "all";
let currentCertFilter = "all";

function updateCvLinks() {
  const suffix = currentLang.toUpperCase();
  const primary = document.getElementById("primaryCvLink");
  const secondary = document.getElementById("secondaryCvLink");
  if (primary) primary.href = `./cv/CV_AI_${suffix}.pdf`;
  if (secondary) secondary.href = `./cv/CV_Cybersecurity_${suffix}.pdf`;
}

function applyTranslations() {
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  updateCvLinks();
  renderProjects();
  renderBadges();
  renderCertificates();
}

function renderBadges() {
  const grid = document.getElementById("badgeGrid");
  if (!grid) return;
  grid.innerHTML = BADGES.map(
    (b) => `
      <button type="button" class="badge-item" data-badge-id="${b.id}">
        <div class="badge-img-wrap">
          <img src="${b.img}" alt="${b.title[currentLang]}" loading="lazy" />
        </div>
        <div class="badge-meta">
          <span class="cert-issuer">${b.issuer}</span>
          <span class="cert-name">${b.title[currentLang]}</span>
        </div>
      </button>
    `
  ).join("");

  grid.querySelectorAll(".badge-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = BADGES.find((x) => x.id === btn.dataset.badgeId);
      if (b) openModalWith(b.title[currentLang], `${b.issuer} · ${b.date}`, b.fullImg);
    });
  });
}

function openModalWith(title, meta, src) {
  const modal = document.getElementById("certModal");
  if (!modal) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalMeta").textContent = meta;
  const img = document.getElementById("modalImg");
  img.src = src;
  img.alt = title;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function renderCertificates() {
  const grid = document.getElementById("certGrid");
  if (!grid) return;
  const items =
    currentCertFilter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === currentCertFilter);

  grid.innerHTML = items
    .map(
      (c) => `
        <button type="button" class="cert-item" data-cert-id="${c.id}">
          <div class="cert-thumb">
            <img src="${c.img}" alt="${c.title[currentLang]}" loading="lazy" />
          </div>
          <div class="cert-info">
            <span class="cert-issuer">${c.issuer} &middot; ${c.date}</span>
            <span class="cert-name">${c.title[currentLang]}</span>
          </div>
        </button>
      `
    )
    .join("");

  grid.querySelectorAll(".cert-item").forEach((btn) => {
    btn.addEventListener("click", () => openCertModal(btn.dataset.certId));
  });
}

function openCertModal(id) {
  const cert = CERTIFICATES.find((c) => c.id === id);
  if (!cert) return;
  openModalWith(cert.title[currentLang], `${cert.issuer} · ${cert.date}`, cert.img);
}

function closeCertModal() {
  const modal = document.getElementById("certModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeCertModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCertModal();
});

document.querySelectorAll(".cert-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentCertFilter = tab.dataset.certFilter;
    document.querySelectorAll(".cert-tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderCertificates();
  });
});

function renderProjects() {
  const container = document.getElementById("projectList");
  const dict = TRANSLATIONS[currentLang];
  const filtered =
    currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tracks.includes(currentFilter));

  container.innerHTML = filtered
    .map((p) => {
      const metricsHtml = p.metrics
        .map(
          (m) =>
            `<span class="metric-item">${m.k[currentLang]}: <strong>${m.v}</strong></span>`
        )
        .join("");

      const links = [
        `<a class="project-link" href="${p.github}" target="_blank" rel="noopener">${dict.codeLabel} &nearr;</a>`
      ];
      if (p.live) {
        links.push(
          `<a class="project-link" href="${p.live}" target="_blank" rel="noopener">${dict.liveLabel} &nearr;</a>`
        );
      }
      if (p.video) {
        links.push(
          `<a class="project-link" href="${p.video}" target="_blank" rel="noopener">${dict.videoLabel} &nearr;</a>`
        );
      }

      return `
        <article class="project-row">
          <div class="project-meta">
            <span class="project-date mono-num">${p.date}</span>
            <span class="project-domain">${p.domain[currentLang]}</span>
          </div>
          <div class="project-content">
            <h3>${p.title[currentLang]}</h3>
            <p class="project-summary">${p.summary[currentLang]}</p>
            <div class="project-metrics">${metricsHtml}</div>
            <div class="project-footer">
              <span class="stack-line">${p.stack}</span>
              <div class="project-links">${links.join("")}</div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    applyTranslations();
  });
});

document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentFilter = tab.dataset.filter;
    document.querySelectorAll(".filter-tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderProjects();
  });
});

applyTranslations();
