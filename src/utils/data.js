// ============================================================
// CONTENT — sourced from Santhosh B's resume.
// Centralising copy here keeps the section components clean
// and makes future edits a one-file job.
// ============================================================

export const focusAreas = ["Hardware", "Software", "AI / ML", "Data"];

export const heroCopy = {
  eyebrow: "Portfolio / 2026",
  headline: "I build systems that sense, think, and run on their own.",
  sub: "Electronics & Communication Engineering graduate working across hardware, software and AI — from face-authenticated assistants to automated data pipelines and embedded circuits.",
};

export const aboutCopy = {
  eyebrow: "About",
  heading: "From circuits to software",
  paragraphs: [
    "I'm a final-year Electronics & Communication Engineering student at CARE College of Engineering, Tiruchirappalli, with a CGPA of 8.52. My path started in hardware — sensors, PCBs, signal processing — and pulled me steadily toward software once I realised the fastest way to make a circuit smart was to teach it to think.",
    "That curiosity turned into hands-on work across AI/ML, computer vision and backend development: a face-authenticated voice assistant, an automated news pipeline that replaced hours of manual scraping, and internships where I went from writing my first Flask route to building n8n automation workflows for real data pipelines.",
    "I care about systems that actually ship — readable code, measured improvements, and circuits or programs that keep running after the demo ends. Right now I'm looking for an entry-level role, hardware, software, AI, or otherwise, where I can keep building things that solve real problems.",
  ],
  stats: [
    { value: "8.52", label: "CGPA, B.E. ECE" },
    { value: "3", label: "Major projects shipped" },
    { value: "2", label: "Technical internships" },
    { value: "95%", label: "Voice command accuracy achieved" },
  ],
};

export const skillCategories = [
  {
    title: "Programming",
    icon: "code",
    skills: ["Python", "Java (OOPs)", "C", "SQL"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    skills: ["Flask", "FastAPI", "REST APIs", "Postman"],
  },
  {
    title: "Web Scraping & Automation",
    icon: "bot",
    skills: ["Selenium", "Playwright", "BeautifulSoup4", "Requests", "n8n", "OCR"],
  },
  {
    title: "AI / ML",
    icon: "brain",
    skills: ["TensorFlow", "OpenCV", "NumPy", "Pandas", "Scikit-learn", "Computer Vision", "LLMs", "RAG"],
  },
  {
    title: "Data Analytics",
    icon: "chart",
    skills: ["Tableau", "Matplotlib", "Seaborn", "Data Preprocessing"],
  },
  {
    title: "DevOps & Tools",
    icon: "git",
    skills: ["Git", "GitHub", "Docker", "Kubernetes"],
  },
  {
    title: "Hardware & Embedded",
    icon: "cpu",
    skills: ["PCB Design (KiCad)", "Arduino", "Raspberry Pi", "MATLAB", "Sensors & Actuators"],
  },
];

export const projects = [
  {
    id: "voice-assistant",
    title: "AI-Powered Voice Assistant with Face Recognition",
    description:
      "A voice-controlled desktop assistant with biometric access control — built to prove that authentication and convenience don't have to trade off against each other.",
    tech: ["Python", "OpenCV", "Tkinter", "Speech Recognition", "face_recognition"],
    features: [
      "Executes web search, music playback, joke retrieval, alarm scheduling and real-time GPS tracking by voice",
      "OpenCV-based face recognition for biometric login — zero unauthorized access recorded during testing",
      "3+ interactive Tkinter GUI modules (alarm manager, search interface, profile panel), ~40% faster user interaction",
      "Speech Recognition pipeline tuned to ~95% command accuracy under standard acoustic conditions",
    ],
    github: "",
    demo: "",
  },
  {
    id: "news-pipeline",
    title: "Automated News Data Pipeline",
    description:
      "An end-to-end pipeline that scrapes, cleans, stores and emails curated news — turning a manual daily chore into a scheduled, hands-off process.",
    tech: ["Python", "Selenium", "Pandas", "MySQL", "SMTP"],
    features: [
      "Selenium + API-based scraping cut manual data collection effort by roughly 80%",
      "Pandas-driven structuring with MySQL storage, batch insertion and duplicate handling for reliability",
      "Modular SMTP email reporting system for scheduled, maintainable delivery of news digests",
    ],
    github: "",
    demo: "",
  },
  {
    id: "netflix-dashboard",
    title: "Netflix Movies & TV Shows Analysis Dashboard",
    description:
      "An interactive Tableau dashboard that turns 8,000+ raw Netflix titles into clear, filterable insight on content strategy.",
    tech: ["Tableau", "Data Cleaning", "Netflix Dataset"],
    features: [
      "Analyzes 8,000+ titles across genre, content rating, release year and country of origin",
      "Structured data-cleaning pass improved visualization accuracy ahead of analysis",
      "Dynamic filters and slicers surface year-wise content growth trends for strategic decisions",
    ],
    github: "",
    demo: "",
  },
];

export const experience = [
  {
    role: "Data Analytics Intern",
    org: "MercuryMinds Technologies",
    period: "Ongoing",
    points: [
      "Hands-on training in Python, SQL and Flask, strengthening data analysis and backend development skills",
      "Built automated data collection solutions with Requests, BeautifulSoup, Selenium and Playwright",
      "Developed n8n automation workflows to streamline extraction, transformation and integration",
      "Worked with SQL optimization, schema design, NoSQL concepts, vector databases and OCR",
    ],
  },
  {
    role: "AI/ML Intern",
    org: "Tessolve Semiconductor",
    period: "6 Months",
    points: [
      "Hands-on training in Machine Learning, Computer Vision and NLP using Python",
      "Used NumPy, Pandas, Scikit-learn and TensorFlow for preprocessing, modeling and evaluation",
      "Implemented core ML algorithms, feature engineering and evaluation on real-world datasets",
      "Built foundational knowledge of Deep Learning, CNNs, RNNs, Transformers, LLMs and RAG",
    ],
  },
];

export const certifications = [
  {
    title: "Young Creator Program (YCP)",
    issuer: "Zoho Corporation",
    points: [
      "Built a basic Event Management app on Zoho's low-code/no-code platform",
      "Implemented event registration and form-based data management with drag-and-drop components",
      "Learned rapid application development and business application design",
    ],
  },
  {
    title: "C & Python Programming",
    issuer: "CADD Centre",
    period: "3 Months",
    points: [
      "Structured training in C — variables, arrays, pointers, control structures",
      "Python training covering data structures, file handling and OOP",
      "Applied concepts through real-world problem-solving exercises",
    ],
  },
];

export const education = [
  {
    degree: "B.E. — Electronics & Communication Engineering",
    school: "CARE College of Engineering, Tiruchirappalli",
    period: "2022 – 2026",
    detail: "CGPA: 8.52",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Dharani Matric Hr. Sec. School, Mannargudi, Tiruvarur",
    period: "2021 – 2022",
    detail: "75%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "Ashoka Sishu Vihar Matric School, Mannargudi, Tiruvarur",
    period: "2019 – 2020",
    detail: "71%",
  },
];

export const achievements = [
  {
    title: "First Rank in Academics",
    org: "Department of ECE, CARE College of Engineering",
    period: "2024 – 2025",
  },
  {
    title: "Best Student of the Month",
    org: "CARE College of Engineering",
    period: "April 2024",
  },
  {
    title: "First Rank in Academics",
    org: "Department of ECE, CARE College of Engineering",
    period: "2023 – 2024",
  },
];

export const navLinks = [
  { to: "hero", label: "Home" },
  { to: "about", label: "About" },
  { to: "skills", label: "Skills" },
  { to: "projects", label: "Projects" },
  { to: "experience", label: "Experience" },
  { to: "education", label: "Education" },
  { to: "github", label: "GitHub" },
  { to: "contact", label: "Contact" },
];
