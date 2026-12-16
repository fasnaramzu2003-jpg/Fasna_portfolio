export const profile = {
  name: "Fasna Fathima",
  title: "Python Full-Stack Developer | Generative AI",
  email: "fasnaramzu2003@gmail.com",
  phone: "+91 8547469323",
  linkedin: "https://linkedin.com/in/fasna-fathima-236600255",
  github: "https://github.com/fasnaramzu2003-jpg",
  resume: "/Fasna_Fathima_CV.pdf",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
export const about = {
  headline: "B.Tech in Computer Science and Engineering, KTU, 2026.",
  paragraphs: [
    "I'm a Python full-stack developer focused on Generative AI. I built and deployed a retrieval-augmented generation app with LangChain, FAISS and the Groq API, and an AI-powered agricultural platform with an LLM-based assistant.",
    "I work with Django, Django REST Framework and React.js, and I have experience with prompt engineering, LLM API integration, user authentication and cloud deployment on Vercel and Render.",
  ],
  direction: "Seeking an entry-level Full-Stack Python Developer role.",
  interests: ["Generative AI", "RAG", "Full-stack development", "Federated learning"],
  volunteer: "Volunteer Coordinator for workshops and Techfest, FOSS CEAL (2023 to 2024).",
};

export const skillGroups = [
  { title: "Retrieve", role: "Grounding LLMs in your own data", items: ["LLMs", "Prompt Engineering", "RAG", "LangChain", "FAISS", "Vector Databases", "Groq API"] },
  { title: "Build", role: "Apps, APIs and interfaces", items: ["Python", "JavaScript", "Django", "Django REST Framework", "REST APIs", "React.js", "HTML5", "CSS3"] },
  { title: "Data", role: "Storing and shaping data", items: ["PostgreSQL", "MySQL", "SQL", "Pandas", "NumPy"] },
  { title: "Learn", role: "Machine learning foundations", items: ["Machine Learning", "Federated Learning", "PyTorch", "TensorFlow"] },
  { title: "Ship", role: "Version control and deployment", items: ["Git", "GitHub", "VS Code", "Render", "Vercel"] },
];
export const projects = [
  {
    id: "askyourpdf",
    variant: "dark",
    tag: "RAG PIPELINE · 2026",
    title: "AskYourPDF",
    summary: "Upload a PDF and ask questions in plain language. Answers are grounded in the document's own content.",
    problem: "Finding specific answers inside long PDF documents is slow.",
    solution: "A retrieval pipeline finds the relevant passages, and an LLM writes the answer from them.",
    features: [
      "PDF upload, text extraction and processing",
      "LangChain + FAISS vector search with Jina AI embeddings",
      "Answers generated through the Groq API",
      "Secure user authentication and REST APIs",
    ],
    tech: ["Python", "Django REST Framework", "React.js", "LangChain", "FAISS", "Jina AI", "Groq API"],
    contribution: "Designed the document workflow end to end, built the Django REST backend and deployed the app on Vercel.",
    live: "https://askyourpdf-final.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/AskYourPDF-Final",
  },
  {
    id: "krishiconnect",
    variant: "accent",
    tag: "7 MODULES · 2026",
    title: "KrishiConnect AI",
    summary: "A full-stack platform for farmers, buyers and agricultural experts, with an AI farming assistant.",
    problem: "Farmers, buyers and experts need one place to manage farms, trade and get advice.",
    solution: "Seven connected modules, planned through a 24-step roadmap from requirements to deployment.",
    features: [
      "Farm and crop records",
      "Marketplace with group selling",
      "Market price trends (demo data)",
      "Community Q&A with notifications",
      "AI farming assistant in English and Malayalam",
      "Crop health check from a leaf photo",
    ],
    tech: ["React", "Django REST Framework", "PostgreSQL", "Groq AI API", "Cloudinary", "Render", "Vercel"],
    contribution: "Planned and built the platform, deployed it, fixed CORS, API routing and image storage issues, and wrote the documentation and demo video.",
    live: "https://krishiconnect-fawn.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/krishiconnect",
  },
  {
    id: "edumanage",
    variant: "accent",
    tag: "CRUD + ANALYTICS · 2026",
    title: "EduManage",
    summary: "A dashboard to manage students, teachers, courses and attendance.",
    problem: "Schools need a clear view of students, courses and attendance in one place.",
    solution: "A React dashboard that reads live data from Django REST APIs and shows it with charts.",
    features: [
      "Full CRUD for students, teachers, courses and attendance",
      "Summary cards and an enrollment trend chart (Recharts)",
      "Relational database with foreign keys, PostgreSQL in production",
    ],
    tech: ["React.js", "Django REST Framework", "PostgreSQL", "Recharts", "Vercel", "Render"],
    contribution: "Built the React frontend and Django backend, configured CORS, migrated to PostgreSQL and deployed on Vercel and Render.",
    live: "https://edu-manage-full-stack.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/EduManage-FullStack",
  },
  {
    id: "federated",
    variant: "dark",
    tag: "ACADEMIC PROJECT · 2025 – 2026",
    title: "Heart Disease Prediction using Federated Learning",
    summary: "A prediction model trained across decentralized clients without sharing raw patient data.",
    problem: "Patient data is private, so it cannot simply be pooled to train a model.",
    solution: "Only model updates are shared while data stays with each client. Federated performance was compared with a centralized baseline.",
    features: [
      "Data preprocessing, training and evaluation",
      "PyTorch and TensorFlow models in a federated setup",
      "Findings documented in a project report",
    ],
    tech: ["Python", "Machine Learning", "Federated Learning", "PyTorch", "TensorFlow", "Pandas", "NumPy"],
    contribution: "Implemented and evaluated the models and documented the comparison.",
  },
];
export const education = {
  degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
  school: "College of Engineering, Attingal",
  university: "APJ Abdul Kalam Technological University (KTU)",
  period: "2022 – 2026",
  details: ["CGPA: 7.33 / 10", "No active backlogs"],
};

export const certifications = [
  { title: "Generative AI Foundations: IT Integration with Generative AI", by: "Infosys Springboard", date: "Nov 2026" },
  { title: "Full-Stack Web Development with Django and Angular 8", by: "Infosys Springboard", date: "Nov 2026" },
  { title: "Beginning Frontend Development with React", by: "Infosys Springboard", date: "Nov 2026" },
  { title: "Begin Python Programming in 7 Days", by: "Infosys Springboard", date: "Oct 2026" },
];
export const facts = [
  { value: projects.length, label: "Projects built" },
  { value: certifications.length, label: "Certifications" },
  { value: 7.33, decimals: 2, label: "CGPA out of 10" },
  { text: "2026", label: "B.Tech, KTU" },
];