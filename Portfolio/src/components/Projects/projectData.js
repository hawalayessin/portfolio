import { localize } from "../../profile";

const pub = process.env.PUBLIC_URL;

// Chaque capture existe en deux largeurs WebP : nom.webp (grande) et nom-800.webp.
const shots = (folder, list) =>
  list.map(([name, width, height, fr, en]) => ({
    src: `${pub}/projects/${folder}/${name}.webp`,
    thumb: `${pub}/projects/${folder}/${name}-800.webp`,
    width,
    height,
    caption: { fr, en },
  }));

const projects = [
  {
    id: "digmaco",
    category: "data",
    kind: "capstone",
    title: { fr: "DigMaco Analytics", en: "DigMaco Analytics" },
    path: ["PostgreSQL", { fr: "ETL Python", en: "Python ETL" }, "FastAPI", "React"],
    screenshots: shots("digmaco", [
      ["01-dashboard", 1600, 1000, "Vue d’ensemble du dashboard", "Dashboard overview"],
      ["02-user-activity", 1600, 1000, "Activité des utilisateurs", "User activity"],
      ["03-retention", 1600, 1000, "Analyse de la rétention", "Retention analysis"],
      ["04-churn-prediction", 1600, 1000, "Prédiction du churn", "Churn prediction"],
      ["05-segmentation", 1600, 1000, "Segmentation des utilisateurs", "User segmentation"],
      ["06-report-generator", 1600, 1000, "Génération de rapports", "Report generation"],
      ["07-engagement", 1600, 1000, "Engagement des utilisateurs", "User engagement"],
      ["08-revenue", 1600, 1000, "Abonnements et revenus", "Subscriptions and revenue"],
      ["09-activity-charts", 1600, 1000, "Graphiques d’activité", "Activity charts"],
      ["10-segmentation-charts", 1600, 1000, "Graphiques de segmentation", "Segmentation charts"],
    ]),
    summary: {
      fr: "Plateforme d’analyse pour des services d’abonnement SMS : pipeline ETL, API FastAPI, tableaux de bord React, segmentation et prédiction du churn.",
      en: "Analytics platform for SMS subscription services: ETL pipeline, FastAPI API, React dashboards, segmentation and churn prediction.",
    },
    description: {
      fr: "Plateforme d’analyse pour des services d’abonnement SMS. Un pipeline ETL relie la base de production à un entrepôt analytique. L’API FastAPI alimente des tableaux de bord React, une segmentation K-Means, une détection d’anomalies et la comparaison de quatre modèles de churn. Google Gemini (function calling) interroge les données et génère des rapports PDF. La démo publique tourne sur des données fictives.",
      en: "Analytics platform for SMS subscription services. An ETL pipeline links the production database to an analytical warehouse. The FastAPI API feeds React dashboards, K-Means segmentation, anomaly detection and a comparison of four churn models. Google Gemini (function calling) queries the data and generates PDF reports. The public demo runs on synthetic data.",
    },
    code: "https://github.com/hawalayessin/user-behavior-analytics",
    demo: "https://insighthub-demo.vercel.app",
    tech: ["FastAPI", "React", "PostgreSQL", "Redis", "scikit-learn", "Docker", "Gemini"],
  },
  {
    id: "soa",
    category: "web",
    kind: "academic",
    title: { fr: "SOAEXA, console de transactions", en: "SOAEXA, transaction console" },
    path: ["gRPC / REST", "Kafka", "MongoDB", "GraphQL", "React"],
    screenshots: shots("soaexa", [
      ["preview", 1440, 1080, "Console de transactions", "Transaction console"],
      ["console", 1440, 1540, "Exécution REST et trace de classification", "REST execution and classification trace"],
      ["graphql", 1440, 1080, "Explorateur GraphQL et résultat de requête", "GraphQL explorer and query response"],
      ["architecture", 1440, 1080, "Architecture et règles métier", "Architecture and business rules"],
    ]),
    summary: {
      fr: "Exécuter une transaction, suivre sa classification et interroger les résultats en GraphQL, à travers cinq services Node.js.",
      en: "Run a transaction, follow its classification and query the results in GraphQL, across five Node.js services.",
    },
    description: {
      fr: "Pipeline de transactions commerciales en cinq services Node.js : réception gRPC et REST, événements Kafka, classification métier, stockage MongoDB et lecture GraphQL. La console React exécute des scénarios, montre les règles appliquées et exporte les résultats. La démo Vercel exécute le moteur de règles côté serveur, sans Kafka ni MongoDB.",
      en: "Commercial transaction pipeline built with five Node.js services: gRPC and REST intake, Kafka events, business classification, MongoDB storage and GraphQL reads. The React console runs scenarios, shows the rules applied and exports results. The Vercel demo runs the rules engine server-side, without Kafka or MongoDB.",
    },
    code: "https://github.com/hawalayessin/SOAEXA",
    demo: "https://soaexa-console.vercel.app",
    tech: ["Node.js", "React", "Kafka", "gRPC", "GraphQL", "MongoDB"],
  },
  {
    id: "stadium",
    category: "web",
    kind: "academic",
    title: { fr: "Stadium Reservation", en: "Stadium Reservation" },
    path: ["MongoDB", "Express / Node.js", "React"],
    summary: {
      fr: "Réserver et annuler un créneau sportif, gérer les terrains et les avis, avec authentification JWT et espace administrateur.",
      en: "Book and cancel sports time slots, manage venues and reviews, with JWT authentication and an admin area.",
    },
    description: {
      fr: "Application MERN de réservation de stades avec authentification JWT. Gestion des créneaux disponibles, réservation et annulation, espace d’administration des stades et des disponibilités. Avis et notes des utilisateurs, avec synthèse des commentaires via Google Gemini.",
      en: "MERN stadium booking application with JWT authentication. Available time slots, booking and cancellation, plus an admin area for stadiums and availability. User reviews and ratings, with comment summaries generated by Google Gemini.",
    },
    code: "https://github.com/hawalayessin/reservation-stade-module-mern-2026",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "Gemini"],
  },
  {
    id: "louzir",
    category: "web",
    kind: "ecommerce",
    title: { fr: "LouzirModeIntime, boutique en ligne", en: "LouzirModeIntime, online store" },
    path: ["MySQL", "Laravel / Bagisto", "Vue.js"],
    screenshots: shots("louzir-mode-intime", [
      ["home", 1440, 1000, "Accueil et carrousel de collections", "Homepage and collection carousel"],
      ["catalogue", 1440, 1000, "Catalogue, filtres et cartes produits", "Catalogue, filters and product cards"],
      ["product", 1440, 1000, "Fiche produit et recommandations", "Product details and recommendations"],
    ]),
    description: {
      fr: "Personnalisation d’une boutique Bagisto (Laravel, Vue.js) en français, anglais et arabe : thème responsive, carrousel administrable, catalogue avec filtres, fiches produits, panier et parcours de commande. Le catalogue, les commandes, les livraisons et les contenus se gèrent depuis l’administration. Données de démonstration.",
      en: "Customization of a Bagisto store (Laravel, Vue.js) in French, English and Arabic: responsive theme, admin-managed carousel, catalogue with filters, product pages, cart and checkout. Catalogue, orders, shipping and content are managed from the admin. Demonstration data.",
    },
    code: "https://github.com/hawalayessin/LouzirModeIntime",
    tech: ["Laravel", "Bagisto", "PHP", "Vue.js", "MySQL", "Tailwind CSS"],
  },
  {
    id: "smartshop",
    category: "web",
    kind: "learning",
    title: { fr: "SmartShop, catalogue Angular", en: "SmartShop, Angular catalogue" },
    path: ["MongoDB", "Express", "Angular"],
    screenshots: shots("smartshop", [
      ["catalogue", 1440, 1100, "Catalogue SmartShop et filtres combinés", "SmartShop catalogue and combined filters"],
      ["form", 1440, 1100, "Formulaire réactif de gestion des produits", "Reactive product management form"],
      ["footer", 1440, 315, "Pied de page et navigation de la boutique", "Footer and shop navigation"],
    ]),
    description: {
      fr: "Application Angular 17 de catalogue et de gestion de smartphones : recherche, filtres, fiches détaillées, CRUD avec formulaires réactifs et panier de démonstration. La démo lit des données JSON, sans back-end déployé ni achat réel. L’API Express et MongoDB est dans le code source.",
      en: "Angular 17 smartphone catalogue and inventory application: search, filters, detail pages, CRUD with reactive forms and a demo cart. The demo reads JSON data, with no deployed back end and no real purchases. The Express and MongoDB API is in the source code.",
    },
    code: "https://github.com/hawalayessin/SmartphoneShop",
    demo: "https://smartshop-angular-demo.vercel.app",
    tech: ["Angular", "TypeScript", "RxJS", "Bootstrap", "Express", "MongoDB"],
  },
  {
    id: "fifa",
    category: "data",
    kind: "academic",
    title: { fr: "FIFA World Cup, 1930 à 2014", en: "FIFA World Cup, 1930 to 2014" },
    path: ["CSV", "Python / Pandas", "SQLite", "Power BI"],
    screenshots: shots("fifa-world-cup", [["dashboard", 1600, 834, "Dashboard Power BI des Coupes du Monde", "World Cup Power BI dashboard"]]),
    description: {
      fr: "Préparation des données CSV avec Python et Pandas : dédoublonnage, jointures et calcul des buts. Modélisation en étoile sous SQLite, puis dashboard Power BI pour explorer les matchs, les buts et l’affluence par édition, pays hôte, stade et phase.",
      en: "CSV data preparation with Python and Pandas: deduplication, joins and goal calculations. Star schema in SQLite, then a Power BI dashboard to explore matches, goals and attendance by edition, host country, stadium and stage.",
    },
    code: "https://github.com/hawalayessin/bi-data-portfolio",
    report: `${pub}/projects/fifa-world-cup/fifa-world-cup.pbix`,
    document: `${pub}/projects/fifa-world-cup/rapport.pdf`,
    tech: ["Power BI", "Python", "Pandas", "SQLite", "ETL"],
  },
  {
    id: "car-sales",
    category: "data",
    kind: "bi",
    title: { fr: "Car Sales, tableau de bord", en: "Car Sales, dashboard" },
    path: ["Excel", "Power BI"],
    screenshots: shots("car-sales", [["dashboard", 1173, 670, "Dashboard Power BI des ventes automobiles", "Car sales Power BI dashboard"]]),
    description: {
      fr: "Analyse des ventes automobiles à partir de données Excel : ventes cumulées (YTD), prix moyen, véhicules vendus, tendance hebdomadaire et répartition par carrosserie, couleur, constructeur et région. Filtres par moteur, carrosserie, région et gamme de prix.",
      en: "Car sales analysis from Excel data: year-to-date sales, average price, vehicles sold, weekly trend and breakdowns by body style, color, manufacturer and region. Filters for engine, body style, region and price range.",
    },
    code: "https://github.com/hawalayessin/bi-data-portfolio",
    report: `${pub}/projects/car-sales/car-sales.pbix`,
    tech: ["Power BI", "Excel"],
  },
  {
    id: "seo",
    category: "web",
    kind: "internship",
    title: { fr: "Plateforme SEO Locale", en: "SEO Locale platform" },
    path: [{ fr: "API Google", en: "Google APIs" }, "Symfony", "React / TypeScript"],
    description: {
      fr: "Gestion et synchronisation de fiches Google Business Profile, avec analyse statistique via l’API Google Analytics. Interfaces React et TypeScript reliées à un back-end Symfony par API REST. Code non public.",
      en: "Management and synchronization of Google Business Profile listings, with statistics from the Google Analytics API. React and TypeScript interfaces connected to a Symfony back end through a REST API. Source code not public.",
    },
    tech: ["Symfony", "React", "TypeScript", "MySQL", "Google API", "Docker"],
  },
  {
    id: "neuralbey",
    category: "web",
    kind: "internship",
    title: { fr: "Plateforme e-learning NeuralBey", en: "NeuralBey e-learning platform" },
    path: ["MySQL", "Symfony / Node.js", "React"],
    description: {
      fr: "Front-end React et back-end Symfony / Node.js d’une plateforme e-learning : cours, utilisateurs, certifications et diffusion en direct (OBS). Code non public.",
      en: "React front end and Symfony / Node.js back end of an e-learning platform: courses, users, certifications and live streaming (OBS). Source code not public.",
    },
    tech: ["Symfony", "React", "Node.js", "MySQL", "Scrum"],
  },
  {
    id: "talend",
    category: "data",
    kind: "training",
    title: { fr: "ETL Talend, clients et ventes", en: "Talend ETL, customers and sales" },
    path: ["SQLite / CSV", "Talend (tMap)", "PostgreSQL"],
    screenshots: shots("talend", [["pipeline", 1200, 783, "Schéma reconstitué à partir des jobs Talend", "Diagram reconstructed from Talend job definitions"]]),
    description: {
      fr: "Jobs de formation Data Engineering sous Talend Open Studio. Extraction depuis SQLite et CSV, calcul de la tranche d’âge des clients avec tMap, montant des achats et catégories basic, standard ou premium, puis chargement PostgreSQL. Un job distinct réalise des agrégations avec tAggregateRow et affiche les résultats via tLogRow.",
      en: "Data Engineering training jobs in Talend Open Studio. SQLite and CSV extraction, customer age groups with tMap, purchase amounts and basic, standard or premium categories, then loading into PostgreSQL. A separate job aggregates data with tAggregateRow and displays results through tLogRow.",
    },
    tech: ["Talend", "ETL", "SQLite", "CSV", "PostgreSQL", "tMap"],
  },
];

export function getProjects(lang) {
  return projects.map((project) => ({
    ...project,
    title: localize(project.title, lang),
    summary: localize(project.summary, lang),
    description: localize(project.description, lang),
    path: project.path.map((step) => localize(step, lang)),
  }));
}
