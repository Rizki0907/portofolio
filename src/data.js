import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

// --- TOOLS & SKILLS (Updated to Semester 5 Resume) ---
import ToolsPython from "/assets/tools/python.png";
import ToolsPostgres from "/assets/tools/database.png";
import ToolsMysql from "/assets/tools/mysql.png";
import ToolsPowerBi from "/assets/tools/powerbi.png";
import ToolsExcel from "/assets/tools/Excel.png";
import ToolsReact from "/assets/tools/reactjs.png";
import ToolsNextjs from "/assets/tools/nextjs.png";
import ToolsDocker from "/assets/tools/docker.png";
import ToolsGithub from "/assets/tools/github.png";

export const listTools = [
  {
    id: 1,
    gambar: ToolsPython,
    nama: "Python",
    ket: "Pandas, GBDT, Optuna, SHAP",
    dad: "50",
  },
  {
    id: 2,
    iconKey: "pytorch",
    iconColor: "#EE4C2C",
    nama: "PyTorch & GNN",
    ket: "Deep Learning, NLP & Graphs",
    dad: "100",
  },
  {
    id: 3,
    iconKey: "sklearn",
    iconColor: "#F7931E",
    nama: "Scikit-Learn & GBDT",
    ket: "XGBoost, LightGBM, CatBoost",
    dad: "150",
  },
  {
    id: 4,
    gambar: ToolsPostgres,
    nama: "PostgreSQL",
    ket: "Relational DB & Warehousing",
    dad: "200",
  },
  {
    id: 5,
    gambar: ToolsMysql,
    nama: "MySQL",
    ket: "SQL & Data Modeling",
    dad: "250",
  },
  {
    id: 6,
    iconKey: "r",
    iconColor: "#276DC3",
    nama: "R Language",
    ket: "Statistical Modeling",
    dad: "300",
  },
  {
    id: 7,
    gambar: ToolsPowerBi,
    nama: "Power BI",
    ket: "KPI & Business Dashboards",
    dad: "350",
  },
  {
    id: 8,
    iconKey: "looker",
    iconColor: "#4285F4",
    nama: "Looker Studio",
    ket: "Automated BI Reporting",
    dad: "400",
  },
  {
    id: 9,
    gambar: ToolsExcel,
    nama: "Microsoft Excel",
    ket: "Pivot Tables & Automation",
    dad: "450",
  },
  {
    id: 10,
    iconKey: "fastapi",
    iconColor: "#009688",
    nama: "FastAPI",
    ket: "ML APIs & Backends",
    dad: "500",
  },
  {
    id: 11,
    gambar: ToolsReact,
    nama: "React",
    ket: "Interactive Web Dashboards",
    dad: "550",
  },
  {
    id: 12,
    gambar: ToolsNextjs,
    nama: "Next.js",
    ket: "Full-Stack Web Apps",
    dad: "600",
  },
  {
    id: 13,
    iconKey: "supabase",
    iconColor: "#3ECF8E",
    nama: "Supabase",
    ket: "Postgres Cloud & Auth",
    dad: "650",
  },
  {
    id: 14,
    iconKey: "azure",
    iconColor: "#0078D4",
    nama: "Microsoft Azure",
    ket: "Azure ML, Maps & Static Apps",
    dad: "700",
  },
  {
    id: 15,
    gambar: ToolsDocker,
    nama: "Docker & Airflow",
    ket: "Containers & ETL Pipelines",
    dad: "750",
  },
  {
    id: 16,
    gambar: ToolsGithub,
    nama: "Git & GitHub",
    ket: "Version Control & CI/CD",
    dad: "800",
  },
];

// --- EXPERIENCE (Updated to Semester 5 Resume) ---
export const listExperience = [
  {
    id: 1,
    role: "Data Analyst & Web Dashboard Intern",
    org: "Dinas Kelautan dan Perikanan (DKP) Provinsi Jawa Timur",
    period: "Jun 2026 - Aug 2026",
    location: "Surabaya, Indonesia",
    summary:
      "Built a centralized web dashboard covering fisheries data across 38 cities and regencies in East Java, replacing manual Excel reporting through full SDLC and agency User Acceptance Testing (UAT).",
  },
  {
    id: 2,
    role: "Freelance Data Analyst & Data Specialist",
    org: "projects.co.id & Fastwork",
    period: "Dec 2025 - Present",
    location: "Remote",
    summary:
      "Delivered 10+ client projects in data analytics, B2B market research, and Indonesian sentiment labeling with 5-star ratings, alongside automated Google Sheets, Looker Studio (P2TL tracking), Power BI, SQL, and Excel/PowerPoint reports.",
  },
  {
    id: 3,
    role: "Teaching Assistant, Basic Programming",
    org: "Universitas Negeri Surabaya (S1 Data Science)",
    period: "Sep 2025 - Dec 2025",
    location: "Surabaya, Indonesia",
    summary:
      "Guided 70+ first-semester students across 8 lab sessions and 2 classes, evaluating 70+ Python assignments for code structure and algorithmic accuracy.",
  },
  {
    id: 4,
    role: "Staff of SENOR Division (Arts & Sports)",
    org: "HIMASADA (Data Science Student Association, UNESA)",
    period: "Mar 2025 - Jan 2026",
    location: "Surabaya, Indonesia",
    summary:
      "Planned and ran arts and sports initiatives involving 300+ Data Science students across campus programs.",
  },
];

// --- NATIONAL COMPETITIONS & HONORS (2026) ---
export const listAchievements = [
  {
    id: 1,
    award: "Silver Medal (Team Lead)",
    event: "The 3rd IKMS 2026, PT Pertamina Patra Niaga",
    period: "Nov - Dec 2026",
    detail:
      "Built MUARA across 7 fuel terminals and 920 gas stations in East Java, cutting simulated cascading stockouts by 88.6% (from 5,474 to 624) out of 600+ national participants.",
  },
  {
    id: 2,
    award: "1st Place (Data Scientist)",
    event: "ISFEST 2026 Data Competition, Universitas Multimedia Nusantara",
    period: "Sep - Oct 2026",
    detail:
      "Built ChargeIQ with a 6-model GBDT ensemble on 1.3M+ EV charging logs, reaching 0.0680 Kaggle RMSE and delivering dynamic pricing recommendations.",
  },
  {
    id: 3,
    award: "National Finalist (Team Lead)",
    event: "GEMASTIK XIX 2026 (Division VII: ICT Scientific Paper)",
    period: "Aug - Nov 2026",
    detail:
      "Designed TRACE, a cancelable face biometrics pipeline that lowered re-identification success to 0.095% on 1,057 test samples (vs 20.62% BioHashing).",
  },
  {
    id: 4,
    award: "3rd Place",
    event: "GEMATIK VI 2026",
    period: "2026",
    detail:
      "Created SkillGraph-AI using JobBERT NER, PMI skill graphs, HDBSCAN-GMM clustering, and quantile stacking for job market skill and salary analytics.",
  },
  {
    id: 5,
    award: "Finalist",
    event: "Datathon METC 2026",
    period: "2026",
    detail:
      "Built UrbanShield, a full-stack interactive flood evacuation routing app using Microsoft Azure (Azure Maps, Azure ML, Static Web Apps).",
  },
  {
    id: 6,
    award: "Winner (Game Coding) + National Finalists",
    event: "JAWARA Game Dev Bandung, SSDS 2026 (Top 8), DICE FEST 2026 (#1 Prelim)",
    period: "2026",
    detail:
      "Won Game Coding with Sore di Dago, placed Top 8 at SSDS 2026 UNS (HydroSphere, RMSE 1.42078), and ranked #1 nationally in DICE FEST 2026 prelims (CASCADE-X, NRMSE 0.23438).",
  },
];

// --- FEATURED PROJECTS (Audited from GitHub + Semester 5 Resume) ---
export const listProyek = [
  {
    id: 1,
    title: "MUARA: Adaptive Fuel Routing",
    badge: "Silver Medal · IKMS 2026",
    category: "Operations Research",
    subtitle:
      "Spatio-temporal ML, HDBSCAN, CVRPTW, and RAG decision support for 7 fuel terminals and 920 gas stations in East Java.",
    fullDescription:
      "Led a 4-person team for PT Pertamina Patra Niaga's 3rd IKMS 2026 to reduce cascading fuel stockouts across 38 cities and regencies in East Java. MUARA combines Spatio-Temporal XGBoost, HDBSCAN clustering, hybrid CRITIC-AHP weighting, MILP CVRPTW routing, and a RAG dispatcher copilot. In simulation, the system cut cascading stockouts by 88.6% (from 5,474 to 624 cases) and saved up to 782,500 km per year in emergency tanker distance.",
    tags: ["XGBoost", "HDBSCAN", "CVRPTW", "CRITIC-AHP", "RAG", "React"],
    borderColor: "#F59E0B",
    gradient: "linear-gradient(145deg, #F59E0B, #000)",
    url: "https://github.com/Rizki0907/MUARA",
    demoUrl: "https://muara-ikms2026.vercel.app",
    dad: "100",
  },
  {
    id: 2,
    title: "ChargeIQ: EV Utilization Forecast",
    badge: "1st Place · ISFEST 2026",
    category: "Tabular ML",
    subtitle:
      "Six-model GBDT consensus ensemble predicting EV station utilization across 1.3M+ logs at 0.0680 Kaggle RMSE.",
    fullDescription:
      "Won 1st Place nationally at ISFEST 2026 (Universitas Multimedia Nusantara) by forecasting utilization rates across 150 EV charging stations from over 1.3 million charging logs. Combined 6 LightGBM, CatBoost, and XGBoost models with convex linear post-processing to reach 0.0680 RMSE, paired with an interactive dashboard for dynamic pricing and capacity planning.",
    tags: ["LightGBM", "CatBoost", "XGBoost", "Optuna", "Dashboard"],
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/Rizki0907/MAKAN-ITU-PENTING---ISFEST-2026",
    demoUrl: "https://chargeiq-isfest.vercel.app",
    dad: "150",
  },
  {
    id: 3,
    title: "TRACE: Cancelable Biometrics",
    badge: "Finalist · GEMASTIK XIX",
    category: "Privacy AI",
    subtitle:
      "Privacy-preserving face biometrics with ArcFace, AdaFace, orthogonal projection, and Gradient Reversal Layers.",
    fullDescription:
      "Led our team to the national finals of GEMASTIK XIX 2026 (Division VII: ICT Scientific Paper). TRACE secures facial biometric templates using ArcFace, AdaFace, orthogonal projection, and Gradient Reversal Layers, cutting re-identification success down to 0.095% on 1,057 test samples compared to 20.62% for BioHashing. Packaged with a live web dashboard for national final demonstrations.",
    tags: ["PyTorch", "ArcFace", "AdaFace", "GRL", "Web Demo"],
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(145deg, #8B5CF6, #000)",
    url: "https://github.com/Rizki0907/Trace",
    demoUrl: "https://trace-dashboard-phi.vercel.app",
    dad: "200",
  },
  {
    id: 4,
    title: "SAMUDATA: DKP Jatim Dashboard",
    badge: "Internship · DKP Jatim",
    category: "Web Analytics",
    subtitle:
      "Centralized long-term fisheries analytics web portal covering 38 cities and regencies in East Java.",
    fullDescription:
      "Designed and developed a centralized web dashboard during my internship at Dinas Kelautan dan Perikanan (DKP) Provinsi Jawa Timur. Built with React, Vite, Node.js, Express, Prisma, and Supabase, SAMUDATA digitizes manual Excel reporting across agency units and supports public fisheries data access across 38 cities and regencies through full SDLC and User Acceptance Testing (UAT).",
    tags: ["React", "Vite", "Express", "Prisma", "Supabase"],
    borderColor: "#0EA5E9",
    gradient: "linear-gradient(180deg, #0EA5E9, #000)",
    url: "https://github.com/Rizki0907/samudera-dkp",
    dad: "250",
  },
  {
    id: 5,
    title: "SkillGraph-AI: Job Market NLP",
    badge: "3rd Place · GEMATIK VI",
    category: "NLP & Graphs",
    subtitle:
      "JobBERT NER, PMI skill graphs, HDBSCAN-GMM clustering, and quantile stacking for skill demand and salary insights.",
    fullDescription:
      "Placed 3rd at GEMATIK VI 2026 by building a job market intelligence pipeline and web dashboard. SkillGraph-AI extracts required skills with fine-tuned JobBERT NER, maps skill co-occurrence networks via PMI graphs, clusters job roles using HDBSCAN-GMM, and estimates compensation ranges with a quantile stacking ensemble.",
    tags: ["JobBERT", "NER", "PMI Graph", "HDBSCAN", "Quantile Stacking"],
    borderColor: "#06B6D4",
    gradient: "linear-gradient(145deg, #06B6D4, #000)",
    url: "https://github.com/Rizki0907/SkillGraph-AI",
    demoUrl: "https://skillgraph-ai-beige.vercel.app",
    dad: "300",
  },
  {
    id: 6,
    title: "PUNCHLINE: UFC Fight GNN",
    badge: "Sem 5 · Graph Data Science",
    category: "Graph ML",
    subtitle:
      "Temporal heterogeneous knowledge graph and GNN framework (R-GCN, GraphSAGE, HGT) predicting UFC finish methods.",
    fullDescription:
      "Led our Semester 5 Graph Data Science project predicting 3-class UFC fight finish methods (KO/TKO, Submission, Decision) and modeling tactical style clashes. Built a leak-free temporal heterogeneous fighter graph with diagonal GMM style archetypes, walk-forward sliding-window validation, and upgraded JK-Gated Hetero-GraphSAGE, R-GCN, and 4-Head HGT models paired with an interactive dashboard.",
    tags: ["PyTorch", "GraphSAGE", "R-GCN", "HGT", "TreeSHAP"],
    borderColor: "#EF4444",
    gradient: "linear-gradient(180deg, #EF4444, #000)",
    url: "https://github.com/Rizki0907/PUNCHLINE",
    demoUrl: "https://punchline-umber.vercel.app",
    dad: "350",
  },
  {
    id: 7,
    title: "CASCADE-X: Urban Energy ML",
    badge: "#1 Prelim · DICE FEST 2026",
    category: "Spatial ML",
    subtitle:
      "Physics-informed multi-target gradient boosting platform for national urban energy transition analysis.",
    fullDescription:
      "Ranked #1 nationally in the preliminary round of DICE FEST 2026 with a Private LB NRMSE of 0.23438. CASCADE-X pairs multi-target gradient boosting with spatial relative conditioning and cascaded macro-micro energy coupling while preserving thermodynamic EUI consistency inside an interactive web decision platform.",
    tags: ["GBDT", "Spatial ML", "Physics-Informed", "Web DSS"],
    borderColor: "#14B8A6",
    gradient: "linear-gradient(145deg, #14B8A6, #000)",
    url: "https://github.com/Rizki0907/CASCADE-X",
    demoUrl: "https://cascade-x-pearl.vercel.app",
    dad: "400",
  },
  {
    id: 8,
    title: "GeoSosEkon: Spatial Poverty",
    badge: "Sem 4 · Data Mining",
    category: "Spatial-Temporal",
    subtitle:
      "Multimodal poverty analytics across 38 Indonesian provinces combining BPS indicators and X sentiment (2021-2026).",
    fullDescription:
      "Built a multimodal spatial-temporal analytics platform for our Semester 4 Data Mining final project tracking poverty across 38 Indonesian provinces from 2021 to 2026. Combines BPS socioeconomic data with IndoRoBERTa public sentiment analysis, UMAP, GMM clustering, Moran's I and LISA spatial autocorrelation, and Fixed Effect Panel Regression in a deployed Streamlit app.",
    tags: ["UMAP", "GMM", "Moran's I", "IndoRoBERTa", "Streamlit"],
    borderColor: "#6366F1",
    gradient: "linear-gradient(180deg, #6366F1, #000)",
    url: "https://github.com/Rizki0907/GeoSosEkon-DatMin",
    demoUrl: "https://geososekon-datmin-gp5uqesskmm5dnqhaxfn2b.streamlit.app/",
    dad: "450",
  },
  {
    id: 9,
    title: "Casting Surface Defect Detection",
    badge: "Sem 4 · Image Processing",
    category: "Computer Vision",
    subtitle:
      "Industrial anomaly detection combining HOG+LBP SVM (>99% F1) and Convolutional Autoencoder localization.",
    fullDescription:
      "Built a two-stage industrial casting defect inspection pipeline for Digital Image Processing. Stage 1 extracts HOG and LBP features for RBF SVM classification (99.16% baseline accuracy, overall F1 > 99%) tested against Gaussian noise and spatial distortion. Stage 2 trains a Convolutional Autoencoder on normal parts to localize surface defects via MSE error, reaching 100% localization on 200 defect samples.",
    tags: ["HOG", "LBP", "SVM", "Autoencoder", "Computer Vision"],
    borderColor: "#EC4899",
    gradient: "linear-gradient(145deg, #EC4899, #000)",
    url: "https://github.com/Rizki0907/Project_PCD",
    dad: "500",
  },
  {
    id: 10,
    title: "HydroSphere: River Level ML",
    badge: "Top 8 Finalist · SSDS 2026",
    category: "Hydrology ML",
    subtitle:
      "River water level forecasting using LightGBM with Haversine spatial anchors and explicit temporal decay.",
    fullDescription:
      "Led Tim Datashine to the Top 8 Finals of Sebelas Maret Statistics Data Science (SSDS) 2026 at UNS, reaching a Kaggle Private RMSE of 1.42078. Engineered hydrological spatial-temporal features combining Haversine station anchors and explicit temporal decay in LightGBM, served through the HydroSphere web analytics dashboard.",
    tags: ["LightGBM", "Haversine", "Time Series", "Web Dashboard"],
    borderColor: "#3B82F6",
    gradient: "linear-gradient(180deg, #3B82F6, #000)",
    url: "https://github.com/Rizki0907/Datashine",
    demoUrl: "https://datashine-hydrosphere.vercel.app",
    dad: "550",
  },
  {
    id: 11,
    title: "Crypto DWH: Airflow Pipeline",
    badge: "Sem 4 · Data Warehouse",
    category: "Data Engineering",
    subtitle:
      "End-to-end Kimball dimensional warehouse ingesting hourly crypto OHLCV and sentiment data via Apache Airflow.",
    fullDescription:
      "Built an automated cryptocurrency data warehouse using Ralph Kimball dimensional modeling, orchestrated on Apache Airflow and hosted on Supabase (PostgreSQL). Extracts hourly market data for major crypto assets (BTC, ETH, BNB, SOL, ADA) alongside the daily Fear & Greed Index with automated data contract quality checks.",
    tags: ["Apache Airflow", "PostgreSQL", "Supabase", "Kimball ETL"],
    borderColor: "#F97316",
    gradient: "linear-gradient(145deg, #F97316, #000)",
    url: "https://github.com/Rizki0907/crypto-dwh-int24",
    dad: "600",
  },
  {
    id: 12,
    title: "Vehicle Sound Classification",
    badge: "Sem 3 · Signal Processing",
    category: "Audio DSP",
    subtitle:
      "Classified 9,000+ vehicle audio recordings using FFT/MFCC spectral feature extraction and Random Forest (0.90 accuracy).",
    fullDescription:
      "Built an audio signal processing pipeline classifying over 9,000 vehicle noise samples. Combines time-domain and frequency-domain feature extraction (FFT and MFCC spectral analysis) with a Random Forest classifier reaching 0.90 classification accuracy.",
    tags: ["Python", "FFT", "MFCC", "Random Forest", "DSP"],
    borderColor: "#A855F7",
    gradient: "linear-gradient(180deg, #A855F7, #000)",
    url: "https://github.com/Rizki0907/vehicle-sound-classification-psd",
    dad: "650",
  },
];
