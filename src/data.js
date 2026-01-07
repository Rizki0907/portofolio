import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

// --- TOOLS & SKILLS (Sesuai yang kamu berikan) ---
import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/Excel.png";
import Tools3 from "/assets/tools/powerbi.png";
import Tools4 from "/assets/tools/python.png";
import Tools5 from "/assets/tools/docker.png";
import Tools6 from "/assets/tools/github.png";
import Tools7 from "/assets/tools/canva.png";
import Tools8 from "/assets/tools/figma.png";
import Tools9 from "/assets/tools/html.png";
import Tools10 from "/assets/tools/css.png";
import Tools11 from "/assets/tools/database.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Excel",
    ket: "Data Editor",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Power BI",
    ket: "Visualization Dashboard",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Python",
    ket: "Language",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Docker",
    ket: "Container Virtualization",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Github",
    ket: "Repository",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Canva",
    ket: "Design App",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Figma",
    ket: "Design App",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "HTML",
    ket: "Language",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "CSS",
    ket: "Language",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "PostgreSql",
    ket: "Database",
    dad: "1100",
  },
];

// --- PROJECT LIST (Tanpa Image, Bahasa Inggris) ---

export const listProyek = [
  {
    id: 1,
    title: "SMARTSAVE – Financial App",
    subtitle: "GUI-based desktop application for managing income, expenses, and wishlists.",
    fullDescription: "A comprehensive desktop application built with Python and CustomTkinter designed to streamline personal financial management. It features a user-friendly GUI for tracking income and expenses, managing wishlists, and visualizing financial health. The project emphasizes robust application logic, efficient data handling, and an intuitive user experience.",
    borderColor: "#3B82F6", 
    gradient: "linear-gradient(145deg, #3B82F6, #000)", 
    url: "https://github.com/Rizki0907/Project-UASP-PEMDAS24", 
    dad: "100",
  },
  {
    id: 2,
    title: "Pharmora – Drug Data Mgmt",
    subtitle: "GUI app focusing on sorting and searching algorithms for medication datasets.",
    fullDescription: "Pharmora is a desktop application designed to demonstrate the practical implementation of data structures and algorithms. Built with Python, it focuses on the efficiency of sorting and searching methods within large drug datasets, showcasing a deep understanding of algorithmic complexity and data optimization.",
    borderColor: "#10B981", 
    gradient: "linear-gradient(180deg, #10B981, #000)", 
    url: "https://github.com/Rizki0907",
    dad: "200",
  },
  {
    id: 3,
    title: "CERAH – Weather App UI/UX",
    subtitle: "Modern and informative weather tracker interface design created in Figma.",
    fullDescription: "A high-fidelity UI/UX design project for a weather application named CERAH. Created in Figma, the design prioritizes user experience and visual clarity, offering a modern aesthetic that presents complex weather data in an accessible and engaging manner.",
    borderColor: "#F59E0B", 
    gradient: "linear-gradient(145deg, #F59E0B, #000)", 
    url: "https://www.figma.com/",
    dad: "300",
  },
  {
    id: 4,
    title: "Market Price Prediction",
    subtitle: "Machine learning project predicting product prices using Random Forest & XGBoost.",
    fullDescription: "An end-to-end machine learning project that predicts e-commerce product prices based on scraped data (Tokopedia). Utilizing Scikit-learn, the project implements Random Forest, XGBoost, and MLP Regressor models. It involves rigorous feature engineering and importance analysis to understand key pricing factors.",
    borderColor: "#3B82F6", 
    gradient: "linear-gradient(180deg, #3B82F6, #000)", 
    url: "https://github.com/Rizki0907",
    dad: "400",
  },
  {
    id: 5,
    title: "MBG Sentiment Analysis",
    subtitle: "Analyzing public opinion on the Free Nutritious Meal program using IndoBERT.",
    fullDescription: "A Natural Language Processing (NLP) study analyzing public opinion regarding the 'Makan Bergizi Gratis' (MBG) program. By scraping data from X (Twitter) and YouTube, the project utilizes IndoBERT for sentiment classification and Latent Dirichlet Allocation (LDA) for topic modeling to uncover underlying themes.",
    borderColor: "#EF4444", 
    gradient: "linear-gradient(145deg, #EF4444, #000)", 
    url: "https://github.com/Rizki0907",
    dad: "500",
  },
  {
    id: 6,
    title: "Vehicle Sound Classification",
    subtitle: "Audio classification using spectral analysis and DSP feature extraction.",
    fullDescription: "An audio processing project designed to classify different types of vehicle sounds. It leverages Digital Signal Processing (DSP) techniques for feature extraction and spectral analysis, enabling accurate classification through machine learning algorithms. Highlights expertise in signal processing and pattern recognition.",
    borderColor: "#8B5CF6", 
    gradient: "linear-gradient(180deg, #8B5CF6, #000)", 
    url: "https://github.com/Rizki0907/vehicle-sound-classification-psd",
    dad: "600",
  },
];