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
    contribution: "Built the whole project myself, end to end: defined the scope, designed the document workflow, built the retrieval pipeline (LangChain, FAISS, Jina AI embeddings, Groq API), the Django REST backend with secure authentication, and the React interface, then deployed it on Vercel.",
    live: "https://askyourpdf-final.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/AskYourPDF-Final",
    caseStudy: true,
    linkedin: "https://www.linkedin.com/posts/fasna-fathima-236600255_python-django-reactjs-activity-7528792907798155264-Kf8g",
    facts: [["TYPE", "Full-stack GenAI app"], ["YEAR", "2026"], ["BACKEND", "Django REST Framework"], ["FRONTEND", "React.js"], ["DEPLOYED", "Vercel"]],
    pipeline: [
      ["01", "Upload PDF", "User adds a document"],
      ["02", "Extract text", "Text is read and processed"],
      ["03", "Embed", "Jina AI embeddings"],
      ["04", "Retrieve", "FAISS vector search"],
      ["05", "Answer", "LLM via Groq API"],
    ],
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
        contribution: "Planned and built the whole platform myself using a 24-step roadmap, from requirements to deployment: all 7 modules, the AI assistant, and the Render and Vercel deployment. I fixed the CORS, API routing and image storage issues, and wrote the documentation, architecture overview and demo video.",
    live: "https://krishiconnect-fawn.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/krishiconnect",
    caseStudy: true,
    linkedin: "https://www.linkedin.com/posts/fasna-fathima-236600255_kerala-agritech-react-activity-7533561352959782912-Et-c",
    facts: [["TYPE", "Full-stack AI platform"], ["YEAR", "2026"], ["MODULES", "7"], ["BACKEND", "Render + PostgreSQL"], ["FRONTEND", "Vercel"]],
    note: "Market price trends use demo data.",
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
        contribution: "Built the whole project myself: planned the features, designed the relational database, built the Django REST backend and the React dashboard with Recharts, configured CORS, migrated to PostgreSQL and deployed on Vercel and Render.",
    live: "https://edu-manage-full-stack.vercel.app",
    github: "https://github.com/fasnaramzu2003-jpg/EduManage-FullStack",
    caseStudy: true,
    linkedin: "https://www.linkedin.com/posts/fasna-fathima-236600255_fullstackdeveloper-python-django-activity-7525611795366076416-bP3E",
    facts: [["TYPE", "Full-stack dashboard"], ["YEAR", "2026"], ["BACKEND", "Django REST + PostgreSQL"], ["FRONTEND", "React + Recharts"], ["DEPLOYED", "Vercel and Render"]],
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
    caseStudy: true,
    facts: [["TYPE", "Academic project"], ["PERIOD", "2025 – 2026"], ["APPROACH", "Federated learning"], ["FRAMEWORKS", "PyTorch + TensorFlow"], ["DATA", "Stays with each client"]],
    note: "Findings are documented in a project report.",
    results: {
      image: "/images/federated/dashboard.jpg",
      alt: "Dashboard of federated learning results over 25 rounds: F1-score, ROC-AUC, all metrics, per-client F1, final metrics by client and a confusion matrix",
      caption: "Results dashboard from the project: five simulated clients trained over 25 rounds with weighted federated averaging.",
      stats: [["≈ 73%", "Accuracy"], ["≈ 0.80", "ROC-AUC"], ["≈ 0.69", "F1-score"], ["25", "Rounds"], ["5", "Clients"]],
      note: "Values read from the results dashboard after round 25. Performance differs between clients; the Rural Primary Care client scores lowest.",
    },
    demo: [
      { src: "/images/federated/low-input.jpg", alt: "Demo form with clinical inputs for a low-risk example", caption: "Demo input: low-risk example" },
      { src: "/images/federated/low-result.jpg", alt: "Prediction result card showing low risk, 67.1 percent healthy", caption: "Result: low risk" },
      { src: "/images/federated/high-input.jpg", alt: "Demo form with clinical inputs for a high-risk example", caption: "Demo input: high-risk example" },
      { src: "/images/federated/high-result.jpg", alt: "Prediction result card showing high risk, 72.4 percent probability", caption: "Result: high risk" },
    ],
    demoNote: "Demo only, not medical advice.",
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
  {
    title: "Generative AI Foundations: IT Integration with Generative AI",
    by: "Infosys Springboard", date: "Nov 2026", area: "Generative AI",
    related: [["AskYourPDF", "askyourpdf"], ["KrishiConnect AI", "krishiconnect"]],
  },
  {
    title: "Full-Stack Web Development with Django and Angular 8",
    by: "Infosys Springboard", date: "Nov 2026", area: "Full-stack",
    related: [["EduManage", "edumanage"], ["KrishiConnect AI", "krishiconnect"]],
  },
  {
    title: "Beginning Frontend Development with React",
    by: "Infosys Springboard", date: "Nov 2026", area: "Frontend",
    related: [["AskYourPDF", "askyourpdf"], ["EduManage", "edumanage"]],
  },
  {
    title: "Begin Python Programming in 7 Days",
    by: "Infosys Springboard", date: "Oct 2026", area: "Python",
    related: [["AskYourPDF", "askyourpdf"], ["Federated Learning project", "federated"]],
  },
];
export const facts = [
  { value: projects.length, label: "Projects built" },
  { value: certifications.length, label: "Certifications" },
  { value: 7.33, decimals: 2, label: "CGPA out of 10" },
  { text: "2026", label: "B.Tech, KTU" },
];
export const resumeSkills = [
  ["Generative AI", "LLMs, Prompt Engineering, Retrieval-Augmented Generation (RAG), Machine Learning, Federated Learning"],
  ["AI Frameworks & Tools", "LangChain, FAISS, Vector Databases, Groq API, PyTorch, TensorFlow"],
  ["Programming Languages", "Python, JavaScript, SQL"],
  ["Backend", "Django, Django REST Framework, REST APIs"],
  ["Frontend", "React.js, HTML5, CSS3"],
  ["Databases & Libraries", "PostgreSQL, MySQL, Pandas, NumPy"],
  ["Tools & Platforms", "Git, GitHub, Visual Studio Code, Render, Vercel"],
  ["Core Concepts", "OOP, DBMS, Software Development Lifecycle (SDLC)"],
];

export const resumeExtra = {
  summary:
    "Python Full-Stack Developer with a focus on Generative AI and a B.Tech in Computer Science and Engineering (KTU, 2026). Built and deployed a Retrieval-Augmented Generation (RAG) application using LangChain, FAISS vector search and the Groq API, and an AI-powered agricultural platform with an LLM-based assistant. Experienced in prompt engineering, LLM API integration, user authentication, Git/GitHub version control and cloud deployment on Vercel and Render. Familiar with Agile, Scrum and the software development lifecycle (SDLC).",
  competencies: [
    "Project Planning and Task Tracking", "Timeline and Deliverable Tracking",
    "Documentation and Status Reporting", "Stakeholder Communication",
    "Cross-functional Team Collaboration", "Agile, Scrum and Kanban (Familiar)",
    "Quality Assurance and Testing", "Problem Solving and Analytical Thinking",
  ],
  soft: [
    "Written and Verbal Communication", "Team Collaboration and Leadership",
    "Attention to Detail", "Time Management and Prioritization",
    "Quick Learner", "Adaptability",
  ],
  languages: ["English", "Malayalam"],
};