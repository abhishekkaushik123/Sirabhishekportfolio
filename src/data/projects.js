export const projects = [
  {
    id: "eventora",
    title: "Eventora",
    tagline: "Event Booking Platform",
    description:
      "A full-stack event booking platform with secure JWT login, email OTP verification, and role-based dashboards for users and admins.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "",
    live: "",
  },
  {
    id: "cold-email",
    title: "AI Cold Email Generator",
    tagline: "MERN + Groq AI",
    description:
      "A full-stack AI app that writes personalized cold emails using the Groq AI API, with JWT auth, email history and REST APIs.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Groq AI", "JWT"],
    github: "",
    live: "",
  },
  {
    id: "irrigation",
    title: "Precision Irrigation Intelligence",
    tagline: "Machine Learning",
    description:
      "Predicts whether a field needs Low, Medium or High irrigation. I compared nine models on 630,000 synthetic Kaggle records, and the released CatBoost model scores 0.971 macro F1 on unseen data. Includes a web app, a JSON API and 79 automated tests.",
    tech: ["Python", "CatBoost", "XGBoost", "LightGBM", "scikit-learn", "Pandas", "Flask", "Docker"],
    github: "https://github.com/abhishekkaushik123/irrigation-advisor",
    live: "https://irrigation-advisor.onrender.com",
  },
  {
    id: "student-tracker",
    title: "Student Tracker",
    tagline: "Coming Soon",
    description: "A parent–teacher–admin platform that tracks student progress.",
    tech: ["React", "Express", "Node.js", "PostgreSQL", "Prisma"],
    github: "",
    live: "",
  },
  {
    id: "house-price-predictor",
    title: "House Price Predictor",
    tagline: "Machine Learning",
    description:
      "A machine learning model with a simple web interface that estimates house prices, so users can check a property's value without visiting it.",
    tech: ["Machine Learning"],
    github: "",
    live: "",
  },
];