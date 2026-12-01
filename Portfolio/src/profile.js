// Contenu aligné sur le CV. Restent à confirmer : le début du PFE DigMaco et le CCNA 2.
const pub = process.env.PUBLIC_URL;

export const contact = {
  email: "hawalayessin@gmail.com",
  github: "https://github.com/hawalayessin",
  linkedin: "https://linkedin.com/in/yessinbh",
  whatsapp: "https://wa.me/21699866350?text=Bonjour%20Yassine%2C%20j%27aimerais%20%C3%A9changer%20avec%20vous.",
};

export const resumes = ["fr", "en"].map((lang) => ({
  lang,
  pdf: `${pub}/cv/Yassine_Ben_Hawala_CV_${lang.toUpperCase()}.pdf`,
  preview: `${pub}/cv/apercu-${lang}.webp`,
}));
export const getResume = (lang) => resumes.find((resume) => resume.lang === lang);

export const experience = [
  {
    id: "digmaco",
    company: "DigMaco Analytics, Sousse",
    date: { fr: "2025 – 2026", en: "2025 – 2026" },
    role: { fr: "Développeur Full-Stack et Data, stage de fin d’études", en: "Full-Stack and Data Developer, final-year internship" },
    points: {
      fr: [
        "Plateforme d’analyse pour des services d’abonnement SMS : front-end React, API REST FastAPI, PostgreSQL, Redis, authentification JWT avec rôles, déploiement Docker.",
        "Pipeline ETL, comparaison de quatre modèles de prédiction du churn, segmentation des utilisateurs et détection d’anomalies.",
        "Google Gemini (function calling) pour interroger les données et générer des rapports PDF.",
      ],
      en: [
        "Analytics platform for SMS subscription services: React front end, FastAPI REST API, PostgreSQL, Redis, JWT authentication with roles, Docker deployment.",
        "ETL pipeline, comparison of four churn prediction models, user segmentation and anomaly detection.",
        "Google Gemini (function calling) to query the data and generate PDF reports.",
      ],
    },
  },
  {
    id: "seo",
    company: "SEO LOCALE, Monastir",
    date: { fr: "Juin – août 2025", en: "June – August 2025" },
    role: { fr: "Développeur Full-Stack, stage", en: "Full-Stack Developer, internship" },
    points: {
      fr: ["En équipe Scrum, interfaces React et TypeScript pour gérer des fiches Google Business Profile, reliées à un back-end Symfony par API REST, avec analyse statistique via l’API Google Analytics."],
      en: ["In a Scrum team, React and TypeScript interfaces to manage Google Business Profile listings, connected to a Symfony back end through a REST API, with statistics from the Google Analytics API."],
    },
  },
  {
    id: "edigiapp",
    company: "E-DIGIAPP",
    date: { fr: "Juin – juillet 2024", en: "June – July 2024" },
    role: { fr: "Développeur Back-end, stage", en: "Back-End Developer, internship" },
    points: {
      fr: ["Back-end et API REST d’un outil de contenu WordPress optimisé SEO, avec Django, PostgreSQL et Docker."],
      en: ["Back end and REST API of an SEO-optimized WordPress content tool, with Django, PostgreSQL and Docker."],
    },
  },
  {
    id: "neuralbey",
    company: "NeuralBey, Monastir",
    date: { fr: "Janvier – juin 2023", en: "January – June 2023" },
    role: { fr: "Développeur Full-Stack, stage", en: "Full-Stack Developer, internship" },
    points: {
      fr: ["Front-end React et back-end Symfony / Node.js d’une plateforme e-learning : cours, utilisateurs, certifications et diffusion en direct (OBS)."],
      en: ["React front end and Symfony / Node.js back end of an e-learning platform: courses, users, certifications and live streaming (OBS)."],
    },
  },
];

export const education = [
  {
    date: "2023 – 2026",
    title: { fr: "Diplôme national d’ingénieur en génie informatique, option Business Intelligence", en: "National Engineering Diploma in Computer Engineering, Business Intelligence" },
    place: { fr: "École Polytechnique de Sousse (EPS)", en: "Polytechnic School of Sousse (EPS)" },
  },
  {
    date: "2020 – 2023",
    title: { fr: "Licence en génie logiciel et systèmes d’information", en: "Bachelor’s Degree in Software Engineering and Information Systems" },
    place: { fr: "ISIMM, Monastir", en: "ISIMM, Monastir" },
  },
];

export const community = [
  {
    date: "2024 – 2025",
    title: { fr: "Projet socioculturel (PSC) Ahna Likom", en: "Ahna Likom sociocultural project (PSC)" },
    place: { fr: "École Polytechnique de Sousse", en: "Polytechnic School of Sousse" },
  },
  {
    date: "2022 – 2023",
    title: { fr: "Secrétariat général du club étudiant TheCodeBey", en: "General Secretary, TheCodeBey student club" },
    place: { fr: "ISIMM, Monastir", en: "ISIMM, Monastir" },
  },
];

const certificate = (name, width, height) => ({
  src: `${pub}/certifications/${name}.webp`,
  thumb: `${pub}/certifications/${name}-800.webp`,
  width,
  height,
});

export const certifications = [
  { id: "toeic", title: "TOEIC Listening & Reading, 650", issuer: "ETS", date: { fr: "22 juillet 2026", en: "July 22, 2026" }, image: certificate("toeic", 1280, 910) },
  { id: "dataanalytics", title: "IT Specialist Data Analytics", issuer: "Certiport / CertNexus", date: { fr: "30 mai 2026", en: "May 30, 2026" }, image: certificate("dataanalytics", 1224, 932) },
  { id: "azurefund", title: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft", date: { fr: "29 mai 2025", en: "May 29, 2025" }, image: certificate("azurefund", 1224, 942) },
  { id: "python", title: "IT Specialist Python", issuer: "Certiport", date: { fr: "28 mai 2024", en: "May 28, 2024" }, image: certificate("python", 1224, 930) },
  { id: "ccna1", title: "CCNA 1", issuer: "Cisco Networking Academy", date: { fr: "28 février 2024", en: "February 28, 2024" }, image: certificate("ccna1", 1224, 861) },
  { id: "ccna2", title: "CCNA 2", issuer: "Cisco Networking Academy" },
];

export const skills = [
  { label: { fr: "Langages", en: "Languages" }, items: "Python, TypeScript, JavaScript, SQL, Java, PHP" },
  { label: { fr: "Back-end", en: "Back end" }, items: "FastAPI, Node.js, Express.js, Spring Boot, Django, Symfony, Laravel, REST, GraphQL, JWT, gRPC, Kafka" },
  { label: { fr: "Front-end et mobile", en: "Front end and mobile" }, items: "React, Angular, Vite, HTML5, CSS3, Flutter" },
  { label: { fr: "Bases de données", en: "Databases" }, items: "PostgreSQL, MySQL, MongoDB, SQLite, Redis, SQLAlchemy, Alembic" },
  { label: { fr: "Data et BI", en: "Data and BI" }, items: { fr: "ETL, Power BI, DAX, modélisation en étoile, Pandas, Talend Open Studio, Excel", en: "ETL, Power BI, DAX, star schema modeling, Pandas, Talend Open Studio, Excel" } },
  { label: { fr: "IA et machine learning", en: "AI and machine learning" }, items: "scikit-learn, XGBoost, LLM, Google Gemini API, function calling" },
  { label: { fr: "DevOps et méthodes", en: "DevOps and methods" }, items: { fr: "Docker, Git, GitHub, Linux, pytest, Microsoft Azure (AZ-900), notions de CI/CD, Agile, Scrum", en: "Docker, Git, GitHub, Linux, pytest, Microsoft Azure (AZ-900), CI/CD basics, Agile, Scrum" } },
  { label: { fr: "Outils", en: "Tools" }, items: { fr: "VS Code, IntelliJ, Postman, Sage (comptabilité)", en: "VS Code, IntelliJ, Postman, Sage (accounting)" } },
];

export const languages = [
  { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "langue maternelle", en: "native" } },
  { name: { fr: "Français", en: "French" }, level: "B2" },
  { name: { fr: "Anglais", en: "English" }, level: "B1" },
  { name: { fr: "Allemand", en: "German" }, level: "A2" },
  { name: { fr: "Espagnol", en: "Spanish" }, level: "A2" },
];

export const localize = (value, lang) => (value && typeof value === "object" ? value[lang] : value);

// Matrice de l'accueil : technologies utilisées, couche par couche.
export const layers = ["ui", "api", "data", "etl", "bi", "ops"];
export const works = [
  { id: "digmaco", name: "DigMaco Analytics", kind: "capstone", to: "/project#digmaco", ui: ["React"], api: ["FastAPI", "JWT"], data: ["PostgreSQL", "Redis"], etl: ["Python", "Pandas"], bi: ["scikit-learn", "Gemini"], ops: ["Docker"] },
  { id: "seo", name: "SEO Locale", kind: "internship", to: "/project#seo", ui: ["React", "TypeScript"], api: ["Symfony"], data: ["MySQL"], bi: ["Google Analytics"], ops: ["Docker"] },
  { id: "edigiapp", name: "E-DIGIAPP", kind: "internship", to: "/about#edigiapp", api: ["Django"], data: ["PostgreSQL"], ops: ["Docker"] },
  { id: "neuralbey", name: "NeuralBey", kind: "internship", to: "/project#neuralbey", ui: ["React"], api: ["Symfony", "Node.js"], data: ["MySQL"] },
  { id: "soa", name: "SOAEXA", kind: "academic", to: "/project#soa", ui: ["React"], api: ["Node.js", "gRPC", "GraphQL"], data: ["MongoDB"], etl: ["Kafka"] },
  { id: "stadium", name: "Stadium Reservation", kind: "academic", to: "/project#stadium", ui: ["React", "Vite"], api: ["Node.js", "Express", "JWT"], data: ["MongoDB"], bi: ["Gemini"] },
  { id: "louzir", name: "LouzirModeIntime", kind: "ecommerce", to: "/project#louzir", ui: ["Vue.js", "Tailwind"], api: ["Laravel"], data: ["MySQL"] },
  { id: "smartshop", name: "SmartShop", kind: "learning", to: "/project#smartshop", ui: ["Angular", "TypeScript"], api: ["Express"], data: ["MongoDB"] },
  { id: "fifa", name: "FIFA World Cup", kind: "academic", to: "/project#fifa", data: ["SQLite"], etl: ["Python", "Pandas"], bi: ["Power BI"] },
  { id: "car-sales", name: "Car Sales", kind: "bi", to: "/project#car-sales", data: ["Excel"], bi: ["Power BI"] },
  { id: "talend", name: "ETL Talend", kind: "training", to: "/project#talend", data: ["PostgreSQL", "SQLite"], etl: ["Talend"] },
];

export const slicers = ["Python", "React", "Node.js", "PostgreSQL", "MongoDB", "MySQL", "Docker", "Power BI", "Gemini"];
const impliedLanguage = { FastAPI: "Python", Django: "Python", Pandas: "Python", "scikit-learn": "Python", Express: "Node.js" };
export const matchesTech = (tech, selected) => !selected || tech === selected || impliedLanguage[tech] === selected;
export const usesTech = (work, selected) =>
  layers.some((layer) => (work[layer] || []).some((tech) => matchesTech(tech, selected)));
