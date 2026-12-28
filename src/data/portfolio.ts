export type DisciplineId =
  | "ai-ml"
  | "embedded-iot"
  | "robotics-energy"
  | "apps-web"
  | "mechanical-cad";

export interface DisciplineMeta {
  id: DisciplineId;
  doorLabel: string;
  shortLabel: string;
  subtitle: string;
  tagline: string;
  doorColor: string;
  doorDark: string;
  accentHex: string;
  secret?: boolean;
  highlights: string[];
  projectIds: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectResourceType =
  | "technical-doc"
  | "report"
  | "architecture"
  | "circuit"
  | "results"
  | "github"
  | "live-demo";

export interface ProjectResource {
  title: string;
  description: string;
  type: ProjectResourceType;
  url: string;
  fileSize?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  discipline: DisciplineId;
  category: string;
  status: string;
  development: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  features: string[];
  contributions?: string[];
  hardware?: string[];
  metrics?: ProjectMetric[];
  metricsNote?: string;
  disclaimer?: string;
  conceptFormula?: string;
  teamMembers?: string[];
  subProjects?: { name: string; focus: string }[];
  futureScope?: string[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  publishedAt?: string;
  resources?: ProjectResource[];
  deviceFrame: "desktop" | "mobile" | "hardware";
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: { name: string; level: "Advanced" | "Intermediate" | "Beginner" }[];
}

export interface StoryChapter {
  id: string;
  year: string;
  period: string;
  eyebrow: string;
  title: string;
  org: string;
  location?: string;
  isNow?: boolean;
  glowLight: [string, string];
  glowDark: [string, string];
  bullets: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  badge: string;
  summary: string;
  details: string[];
  pdfUrl: string;
  previewImage: string;
  previewAlt: string;
  note?: string;
}

export const PROFILE = {
  name: "Viswa Dharshan S",
  firstName: "Viswa",
  initials: "VD",
  roleLine: "Mechatronics & Automation Engineering Student | AI & ML Enthusiast | Developer",
  headline: "Building Intelligent Systems at the Intersection of Engineering and Technology.",
  supportingText:
    "Mechatronics and Automation Engineering student exploring AI, machine learning, robotics, embedded systems and software development.",
  location: "Tamil Nadu, India",
  campus: "Vellore Institute of Technology (VIT), Chennai",
  degree: "B.Tech – Mechatronics and Automation Engineering",
  batch: "2025–2029",
  yearLabel: "Second year",
  email: "viswadharshanwork@gmail.com",
  github: "https://github.com/viswadharshanwork",
  linkedin: "https://www.linkedin.com/in/viswa-dharshan-s-51038738b/",
  calendarRoles: [
    "AI & ML Builder",
    "Mechatronics Eng",
    "Embedded & IoT",
    "Software Dev",
    "CAD Designer",
  ],
  aboutParagraphs: [
    "I am Viswa Dharshan S, a second-year B.Tech Mechatronics and Automation Engineering student at Vellore Institute of Technology (VIT), Chennai, from the 2025–2029 batch.",
    "I am passionate about combining mechanical engineering, electronics, automation and software development to build practical and intelligent solutions. My interests span Artificial Intelligence and Machine Learning, Robotics, Embedded Systems, IoT, Mechanical Design, Web Development and Application Development.",
    "I enjoy exploring new technologies and turning ideas into functional prototypes and applications—from predictive maintenance and smart monitoring systems to machine learning fraud detection, healthcare awareness apps and solar tracking platforms. I also enjoy experimenting with AI-assisted development and vibe coding to speed up prototyping.",
    "My goal is to continuously expand my technical knowledge and build thoughtful systems that connect software with real-world engineering.",
  ],
  academicAreas: [
    "Manufacturing Processes",
    "Mechanical System Design & Analysis",
    "Intelligent Systems",
    "Embedded Systems",
    "Electronics & Automation",
    "Electric Drives & Fluid Power",
    "Machine Vision",
    "Systems & Control",
    "Sensors & Signals",
    "Linear Algebra & Integral Transforms",
    "Problem Solving Using Java",
    "Additive Manufacturing: Processes and Design",
    "Engineering Innovation and Modelling",
  ],
  additionalLearning: "German Language – A1 level",
  interests: [
    "Artificial Intelligence & Machine Learning",
    "Robotics & Automation",
    "Embedded Systems",
    "Internet of Things",
    "Mechanical Design & CAD",
    "Web Development",
    "Android Application Development",
    "Predictive Maintenance",
    "Intelligent Monitoring Systems",
    "Generative AI & AI-assisted Development",
  ],
  professionalStatement:
    "I am always interested in learning new technologies, collaborating on engineering projects and developing practical solutions that combine software, electronics, mechanical systems and intelligent automation. Feel free to connect with me for technical discussions, collaborations and project opportunities.",
} as const;

export const DISCIPLINES: DisciplineMeta[] = [
  {
    id: "ai-ml",
    doorLabel: "AI & ML",
    shortLabel: "AI & ML",
    subtitle: "INTELLIGENT SOFTWARE, AGENTS & DATA MODELS",
    tagline: "Machine learning systems, guarded AI agents, and grounded LLM applications.",
    doorColor: "#2C3E57",
    doorDark: "#223044",
    accentHex: "#5C84CA",
    highlights: [
      "ForestGuard AI: Sentinel-2 U-Net & NDVI forest change detection dashboard",
      "Odor Explorer: OpenPOM 10-model MPNN web lab across 138 scent descriptors",
      "Sentinel AI: LangGraph agent with independent security & HITL approvals",
      "Passage: Gemini + OpenStreetMap itineraries with MapLibre & OSRM",
      "Credit card fraud detection with Random Forest & SMOTE",
      "SymptoSense weighted ML-refined symptom awareness assistant",
    ],
    projectIds: [
      "fraud-detection",
      "symptosense",
      "sentinel-ai",
      "passage",
      "odor-explorer",
      "forestguard-ai",
    ],
  },
  {
    id: "embedded-iot",
    doorLabel: "Embedded & IoT",
    shortLabel: "Embedded",
    subtitle: "SENSORS, MICROCONTROLLERS & MONITORING",
    tagline: "Hardware-first prototypes connecting physical sensors with alert logic.",
    doorColor: "#4A3540",
    doorDark: "#3B2933",
    accentHex: "#B26A94",
    highlights: [
      "DeskBuddy: XIAO ESP32-S3 Sense OLED companion, CAD & simulation",
      "ESP32, Arduino UNO & STM32 prototyping",
      "Vibration & current sensing (MPU6050, ACS712)",
      "ESP32-CAM face detection door lock exploration",
      "Sleep detection & intelligent alert concepts",
    ],
    projectIds: [
      "smart-bolt",
      "fan-maintenance",
      "esp32-cam-lock",
      "sleep-detection",
      "deskbuddy",
    ],
  },
  {
    id: "robotics-energy",
    doorLabel: "Robotics & Energy",
    shortLabel: "Robotics",
    subtitle: "ENERGY-AWARE ACTUATION & CONTROL",
    tagline: "Mechatronic platforms balancing sensing, actuation, and net power gain.",
    doorColor: "#7A8670",
    doorDark: "#636D5A",
    accentHex: "#84AE68",
    highlights: [
      "Dual-axis solar panel orientation frame",
      "ESP32-S3 with dual MG996R servo control",
      "INA219 power & LDR light feedback",
      "Energy-aware positioning concept (in progress)",
    ],
    projectIds: ["solar-platform"],
  },
  {
    id: "apps-web",
    doorLabel: "Apps & Web",
    shortLabel: "Apps & Web",
    subtitle: "FULL-STACK WEB, AUDIO & MOBILE BUILDS",
    tagline: "Web Audio apps, responsive venue sites, Android tracking, and UI builds.",
    doorColor: "#A4552C",
    doorDark: "#8A4624",
    accentHex: "#E27A3A",
    highlights: [
      "EchoMark: acoustic classroom attendance with ggwave & Appwrite",
      "Aishwaryam Vivaha Mahal: responsive Next.js wedding venue site",
      "MacroFit AI Android nutrition tracker (in development)",
      "Personal practice builds & responsive frontend explorations",
    ],
    projectIds: ["macrofit-ai", "personal-websites", "echomark", "aishwaryam-mahal"],
  },
  {
    id: "mechanical-cad",
    doorLabel: "Mechanical & CAD",
    shortLabel: "CAD",
    subtitle: "SOLIDWORKS MODELLING & COMPONENT DESIGN",
    tagline: "3D mechanical assemblies, CAD visualization, and 3D printing prep.",
    doorColor: "#5D534A",
    doorDark: "#49413A",
    accentHex: "#C9A66B",
    secret: true,
    highlights: [
      "3D mechanical modelling in SolidWorks",
      "Component design & assembly visualization",
      "AutoCAD drafting & MATLAB analysis",
      "Ultimaker Cura & Meshmixer 3D printing prep",
    ],
    projectIds: ["solidworks-cad"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "fraud-detection",
    number: "01",
    publishedAt: "2026-12-22",
    title: "Online Fraud Detection Using Machine Learning",
    shortTitle: "Fraud Detection ML",
    discipline: "ai-ml",
    category: "Artificial Intelligence / Machine Learning",
    status: "Demo app runs locally",
    development: "Team project",
    summary:
      "Credit card fraud detection system classifying transactions as legitimate or potentially fraudulent on highly imbalanced historical data.",
    overview:
      "Developed a machine-learning-based credit card fraud detection system that addresses the challenge of spotting rare fraudulent transactions in a highly imbalanced dataset. Combines disciplined preprocessing, baseline comparison, SMOTE experimentation, and a tuned Random Forest model served through an interactive Streamlit interface.",
    image: "/images/portfolio/project-fraud-detection.jpg",
    imageAlt: "Abstract fraud detection analytics dashboard visualization with probability indicators",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "SMOTE",
      "Streamlit",
    ],
    features: [
      "Credit card transaction dataset analysis & exploratory data analysis",
      "Duplicate detection and removal preprocessing pipeline",
      "Logistic Regression baseline & SMOTE class-imbalance experimentation",
      "Random Forest classifier (200 estimators, balanced class weighting, 50% threshold)",
      "Hyperparameter tuning & feature importance visualization",
      "Interactive Streamlit app for fraud probability prediction & risk indication",
    ],
    contributions: [
      "Data preprocessing",
      "Model training",
      "SMOTE experimentation",
      "Random Forest development",
      "Hyperparameter tuning",
      "Streamlit application development",
    ],
    metrics: [
      { label: "Accuracy", value: "99.95%" },
      { label: "Fraud Precision", value: "94.44%" },
      { label: "Fraud Recall", value: "71.58%" },
      { label: "F1-Score", value: "81.44%" },
      { label: "ROC-AUC", value: "94.30%" },
      { label: "PR-AUC", value: "81.89%" },
    ],
    metricsNote:
      "Reported results from the project's Review 2 evaluation on its specific dataset and test split.",
    githubUrl: "https://github.com/viswadharshanwork/online-fraud-detection-ml",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "Final Project Report",
        description:
          "14-page VIT Chennai report covering preprocessing, SMOTE experiments, Random Forest evaluation, and Streamlit app design.",
        type: "report",
        url: "/documents/projects/online-fraud-detection-report.pdf",
        fileSize: "665 KB",
      },
      {
        title: "GitHub Repository",
        description:
          "Source code, model training workflow, and Streamlit application repository.",
        type: "github",
        url: "https://github.com/viswadharshanwork/online-fraud-detection-ml",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "symptosense",
    number: "02",
    publishedAt: "2026-12-22",
    title: "SymptoSense: AI Symptom Analysis Assistant",
    shortTitle: "SymptoSense AI",
    discipline: "ai-ml",
    category: "Artificial Intelligence / Healthcare Technology",
    status: "Hackathon project",
    development: "Team project",
    summary:
      "Interactive health-awareness assistant combining rule-based symptom analysis with weighted ML refinement and an AI Chat Doctor.",
    overview:
      "SymptoSense is a hackathon-built health awareness web application designed to help users understand potential health risks from selected symptoms through an explainable, accessible interface. Displays before-and-after ML refinement comparisons, precautions, and downloadable awareness reports.",
    image: "/images/portfolio/project-symptosense.jpg",
    imageAlt: "Clean health awareness assistant interface mockup on soft neutral background",
    technologies: [
      "React.js",
      "HTML5",
      "CSS",
      "Rule-Based Logic",
      "Weighted ML Refinement",
    ],
    features: [
      "Interactive symptom selection cards & manual symptom input",
      "Disease knowledge base with predefined symptom sets & severity mapping",
      "Rule-based symptom analysis with weighted ML-refined risk scoring",
      "Before-and-after ML refinement comparison view",
      "Interactive AI Chat Doctor with explanations & precautions",
      "Downloadable health reports with awareness disclaimers",
    ],
    contributions: [
      "React frontend development",
      "Symptom analysis logic",
      "ML refinement and weighted risk scoring",
      "AI Chat Doctor development",
    ],
    teamMembers: ["Fawaz Ahmed", "Santhosh", "Hishaam", "Viswa"],
    disclaimer:
      "Health-awareness application only — not a medical diagnosis system or substitute for professional healthcare advice.",
    githubUrl: "https://github.com/viswadharshanwork/symptosense-404",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "GitHub Repository",
        description:
          "React frontend, symptom analysis logic, and weighted ML refinement source code.",
        type: "github",
        url: "https://github.com/viswadharshanwork/symptosense-404",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "macrofit-ai",
    number: "03",
    publishedAt: "2026-12-22",
    title: "MacroFit AI",
    shortTitle: "MacroFit AI",
    discipline: "apps-web",
    category: "Android Application / AI / Health & Fitness",
    status: "Under development",
    development: "Independent project",
    summary:
      "Nutrition and fitness tracking Android app designed for gym users monitoring daily calories, protein, fibre, and weight-gain targets.",
    overview:
      "Independently designed and developed to help gym users stay consistent with daily food intake and nutrition goals. Currently under active development with core logging and macro tracking workflows already functioning.",
    image: "/images/portfolio/project-macrofit.jpg",
    imageAlt: "Minimalist smartphone displaying dark-mode fitness macro tracking rings on stone",
    technologies: ["Android Development", "Firebase", "Nutrition Tracking"],
    features: [
      "Food logging workflow",
      "Daily calorie tracking",
      "Protein tracking",
      "Fibre tracking",
      "Personalized weight-gain targets",
    ],
    contributions: ["Designed and developed independently"],
    deviceFrame: "mobile",
  },
  {
    id: "smart-bolt",
    number: "04",
    publishedAt: "2026-12-22",
    title: "Smart Bolt That Predicts Its Own Loosening",
    shortTitle: "Smart Bolt Monitor",
    discipline: "embedded-iot",
    category: "Embedded Systems / IoT / Intelligent Monitoring",
    status: "Physical prototype tested",
    development: "Team project",
    summary:
      "Vibration-based bolted joint monitoring prototype using ESP32 and MPU6050 to explore tight and loose condition alerts.",
    overview:
      "Built a physical smart bolt monitoring rig that applies controlled vibration to a bolted joint assembly while capturing motion data with an MPU6050 accelerometer and gyroscope. Explores peak, RMS, standard deviation, and frequency-domain features with live OLED readouts and LED/buzzer alerts.",
    image: "/images/portfolio/project-smart-bolt.jpg",
    imageAlt: "Precision stainless-steel bolt assembly with compact dark PCB vibration sensor module",
    technologies: ["ESP32", "MPU6050", "L293D", "OLED Display", "LEDs", "Buzzer"],
    hardware: [
      "ESP32 microcontroller",
      "MPU6050 accelerometer & gyroscope",
      "L293D motor driver & DC vibration motor",
      "OLED display, LEDs & buzzer",
      "Mechanical bolt assembly",
    ],
    features: [
      "Controlled vibration input & sensor-based motion tracking",
      "Vibration feature extraction (peak, RMS, std dev, frequency-domain exploration)",
      "Tight, loosening & loose condition classification concept",
      "LED, buzzer alerts & OLED status display",
    ],
    contributions: [
      "ESP32 programming",
      "MPU6050 interfacing",
      "Circuit connections",
      "Buzzer & alert logic",
      "Mechanical assembly, testing & debugging",
    ],
    disclaimer:
      "Tested under tight and loose conditions. Systematic predictive accuracy and quantitative ML validation have not yet been established.",
    resources: [
      {
        title: "Project Presentation & Technical Deck",
        description:
          "10-slide Sensors & Signals deck covering methodology, hardware roles, I2C/L293D circuit connections, signal pipeline, and prototype hardware.",
        type: "technical-doc",
        url: "/documents/projects/smart-bolt-presentation.pdf",
        fileSize: "902 KB",
      },
    ],
    deviceFrame: "hardware",
  },
  {
    id: "fan-maintenance",
    number: "05",
    publishedAt: "2026-12-22",
    title: "Embedded Predictive Maintenance System for Fan Blade Dust Accumulation",
    shortTitle: "Fan Dust Monitor",
    discipline: "embedded-iot",
    category: "Embedded Systems / Predictive Maintenance",
    status: "Experimental prototype",
    development: "Team project",
    summary:
      "Low-cost Arduino monitoring prototype exploring current and motion sensor signals associated with fan operating conditions.",
    overview:
      "Investigates how an Arduino UNO paired with ACS712 current sensing and MPU6050 motion tracking can monitor fan operating changes potentially linked to dust accumulation, providing threshold-based LED, buzzer, and Serial Monitor feedback.",
    image: "/images/portfolio/project-fan-maintenance.jpg",
    imageAlt: "Brushless cooling fan prototype wired to microcontroller and current sensor on studio desk",
    technologies: ["Arduino UNO", "ACS712", "MPU6050", "LEDs", "Buzzer"],
    hardware: [
      "Arduino UNO",
      "ACS712 current sensor",
      "MPU6050 accelerometer & gyroscope",
      "Green & red LEDs, active buzzer",
    ],
    features: [
      "Current sensor data acquisition (ACS712)",
      "Motion & acceleration monitoring (MPU6050)",
      "Threshold-based alert logic with LEDs & active buzzer",
      "Serial Monitor status output",
    ],
    contributions: [
      "Arduino programming",
      "Sensor interfacing & circuit connections",
      "Alert logic & buzzer implementation",
      "Testing, debugging & documentation",
    ],
    disclaimer:
      "Demonstrated basic sensor acquisition and alert functionality. Actual dust detection and predictive accuracy are not yet validated with controlled clean-vs-dust-loaded experiments.",
    resources: [
      {
        title: "Project Report",
        description:
          "17-page VIT Chennai report detailing the ACS712 and MPU6050 prototype, circuit setup, threshold alert logic, and validation limitations.",
        type: "report",
        url: "/documents/projects/fan-dust-predictive-maintenance-report.pdf",
        fileSize: "562 KB",
      },
    ],
    deviceFrame: "hardware",
  },
  {
    id: "solar-platform",
    number: "06",
    publishedAt: "2026-12-22",
    title: "AI-Based Solar Panel Orientation Platform",
    shortTitle: "Solar Orientation Rig",
    discipline: "robotics-energy",
    category: "Robotics / Embedded Systems / Renewable Energy",
    status: "In progress",
    development: "Team project",
    summary:
      "Dual-axis solar tracking platform exploring energy-aware positioning that weighs generated power against actuator energy consumption.",
    overview:
      "Developing an intelligent dual-axis solar panel orientation rig driven by an ESP32-S3, dual MG996R servo motors, LDR light sensors, and an INA219 voltage/current sensor. Focuses on avoiding wasteful continuous actuation by evaluating net energy benefit.",
    image: "/images/portfolio/project-solar-platform.jpg",
    imageAlt: "Miniature dual-axis solar panel tracking gimbal frame casting soft studio shadows",
    technologies: [
      "ESP32-S3",
      "MG996R Servos",
      "INA219",
      "LDR Sensors",
      "OLED Display",
    ],
    hardware: [
      "ESP32-S3 & dual-axis mechanical frame",
      "Solar panel & two MG996R servo motors",
      "INA219 voltage & current sensor",
      "LDR light sensors & OLED display",
    ],
    features: [
      "Ambient light condition sensing via LDR array",
      "Pan and tilt orientation control via MG996R servos",
      "Solar panel voltage, current & power calculation via INA219",
      "OLED live telemetry display",
    ],
    conceptFormula: "Net Benefit = Additional Solar Power − Actuator Energy Consumption",
    futureScope: [
      "TinyML integration",
      "Predictive light-position estimation",
      "Energy-aware tracking",
      "Weather-aware orientation",
    ],
    disclaimer:
      "Project is still under development. AI-based predictive control and measured efficiency gains are planned future scope, not completed features.",
    deviceFrame: "hardware",
  },
  {
    id: "esp32-cam-lock",
    number: "07",
    publishedAt: "2026-12-22",
    title: "ESP32-CAM Face Detection Door Lock",
    shortTitle: "ESP32-CAM Door Lock",
    discipline: "embedded-iot",
    category: "Embedded Systems / IoT / Security",
    status: "Hardware project",
    development: "Embedded exploration",
    summary:
      "Embedded security project exploring camera-based face detection and automated door-lock access control with an ESP32-CAM.",
    overview:
      "Focuses on integrating low-cost camera sensing with embedded microcontroller logic to trigger automated door-lock control workflows.",
    image: "/images/portfolio/project-esp32-lock.jpg",
    imageAlt: "Compact matte-black camera module inside anodized aluminum smart door lock enclosure",
    technologies: ["ESP32-CAM", "Embedded C", "Face Detection", "IoT"],
    features: [
      "Camera module interfacing on ESP32-CAM",
      "Face detection pipeline exploration",
      "Embedded hardware integration",
      "Door-lock automation logic",
    ],
    resources: [
      {
        title: "Smart Face Lock Project Report",
        description:
          "48-page B.Tech Multidisciplinary Engineering report covering system architecture, hardware wiring diagram, flowchart, UI screens, and test tables.",
        type: "report",
        url: "/documents/projects/esp32-cam-facelock-report.pdf",
        fileSize: "1.2 MB",
      },
    ],
    deviceFrame: "hardware",
  },
  {
    id: "sleep-detection",
    number: "08",
    publishedAt: "2026-12-22",
    title: "Sleep Detection System",
    shortTitle: "Sleep Detection",
    discipline: "embedded-iot",
    category: "Embedded Systems / Intelligent Monitoring",
    status: "Hardware project",
    development: "Embedded exploration",
    summary:
      "Intelligent embedded monitoring system focused on sensing sleep-related conditions and exploring alert mechanisms.",
    overview:
      "Applies sensor-based monitoring and embedded detection logic to identify sleep-related states and evaluate timely intelligent alert concepts.",
    image: "/images/portfolio/project-sleep-detection.jpg",
    imageAlt: "Minimal matte-charcoal bedside sensing module with subtle warm LED ambient ring",
    technologies: ["Embedded C", "Sensors", "Monitoring Logic", "Alerts"],
    features: [
      "Sensor-based monitoring setup",
      "Embedded detection logic",
      "Intelligent alert concepts",
    ],
    deviceFrame: "hardware",
  },
  {
    id: "solidworks-cad",
    number: "09",
    publishedAt: "2026-12-22",
    title: "SolidWorks Mechanical Designs",
    shortTitle: "SolidWorks CAD",
    discipline: "mechanical-cad",
    category: "Mechanical Engineering / CAD",
    status: "Ongoing collection",
    development: "Personal CAD work",
    summary:
      "Personal 3D modelling and mechanical component design studies built in SolidWorks.",
    overview:
      "A growing personal collection of mechanical component designs, 3D assemblies, and visual studies created in SolidWorks alongside exposure to AutoCAD and 3D printing workflows in Ultimaker Cura and Meshmixer.",
    image: "/images/portfolio/project-solidworks-cad.jpg",
    imageAlt: "Studio isometric 3D CAD render of precision planetary gear bracket assembly",
    technologies: ["SolidWorks", "3D Modelling", "CAD", "Mechanical Design"],
    features: [
      "Parametric 3D modelling in SolidWorks",
      "Mechanical component & assembly design",
      "Design visualization & print preparation",
    ],
    deviceFrame: "hardware",
  },
  {
    id: "personal-websites",
    number: "10",
    publishedAt: "2026-12-22",
    title: "Personal Website Development Projects",
    shortTitle: "Web Practice Builds",
    discipline: "apps-web",
    category: "Web Development",
    status: "Personal learning projects",
    development: "Self-directed practice",
    summary:
      "Practice and learning website concepts built for different fictional/sample organization styles to strengthen frontend and UI craft.",
    overview:
      "Built multiple responsive website demonstrations as personal learning exercises—exploring layout structure, typography, frontend components, and visual storytelling across distinct domains. These are practice projects, not commercial client engagements.",
    image: "/images/portfolio/project-web-builds.jpg",
    imageAlt: "Layered minimalist browser mockups representing coffee shop, water tech, and academy websites",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Responsive Design"],
    features: [
      "Website structure & editorial layout practice",
      "Frontend development & responsive design concepts",
      "Tailored UI design across hospitality, industrial, and education themes",
    ],
    subProjects: [
      { name: "Lara Coffee and Creamery", focus: "Café & creamery website concept" },
      { name: "HITECH AQUA", focus: "Water technology website concept" },
      { name: "Evergreen Academy", focus: "Education & academy website concept" },
    ],
    disclaimer:
      "Personal learning and practice projects — not confirmed commercial client engagements.",
    githubUrl: "https://github.com/viswadharshanwork",
    githubLabel: "Explore GitHub",
    resources: [
      {
        title: "GitHub Profile",
        description:
          "Repositories and practice web development experiments hosted under viswadharshanwork.",
        type: "github",
        url: "https://github.com/viswadharshanwork",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "sentinel-ai",
    number: "11",
    publishedAt: "2026-12-27",
    title: "Sentinel AI",
    shortTitle: "Sentinel AI",
    discipline: "ai-ml",
    category: "AI Agents / AI Security",
    status: "Open-source repository",
    development: "Independent project",
    summary:
      "LangGraph agent built with Google Gemini where an independent, deterministic security engine authorizes every tool call outside model policy.",
    overview:
      "Sentinel AI routes natural-language requests through a LangGraph workflow backed by an isolated security layer in src/sentinel_ai/security/. The permission registry, argument/path validation, workspace boundary checks, risk classification (LOW / MEDIUM / HIGH), secret redaction, and audit logging never accept model instructions as security policy. Medium-risk actions such as file creation pause at a LangGraph interrupt for exact-argument, single-use human approval before execution.",
    image: "/images/portfolio/project-sentinel-ai.svg",
    imageAlt: "Sentinel AI architecture diagram illustrating ingress validation, task planning, security gate, human approval interrupt, guarded tools, and local SQLite state",
    technologies: ["Python", "LangGraph", "Google Gemini", "SQLite"],
    features: [
      "Independent permission registry with immutable tool rules & fail-closed blocking",
      "Argument/schema validation, workspace boundary checks & secret redaction",
      "Human-in-the-loop approval via LangGraph interrupt with expiry & single-use binding",
      "Bounded JSON task planner (max 5 tasks, dependency $ref, max 3 replans)",
      "Workspace-local SQLite persistent memory with conflict flagging & expiry",
      "Structured audit logging across checkpoints-v2, approvals & memory databases",
    ],
    contributions: [
      "Sole contributor on GitHub (architecture, security engine, memory, planning & tests)",
    ],
    disclaimer:
      "Architecture diagram shown while a live CLI/dashboard screenshot is pending. File deletion, shell execution, and email sending are intentionally unavailable.",
    githubUrl: "https://github.com/viswadharshanwork/sentinel-ai",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "System Architecture Diagram",
        description:
          "Vector diagram illustrating ingress validation, task planning, security gate, human approval interrupt, guarded tools, and local SQLite state.",
        type: "architecture",
        url: "/images/portfolio/project-sentinel-ai.svg",
      },
      {
        title: "GitHub Repository",
        description:
          "LangGraph agent implementation, independent security engine, persistent memory, and tests.",
        type: "github",
        url: "https://github.com/viswadharshanwork/sentinel-ai",
      },
    ],
    deviceFrame: "hardware",
  },
  {
    id: "passage",
    number: "12",
    publishedAt: "2026-12-27",
    title: "Passage – AI Travel Planner",
    shortTitle: "Passage",
    discipline: "ai-ml",
    category: "AI / Full-stack Web Development",
    status: "Open-source repository",
    development: "Independent project",
    summary:
      "Travel planner combining bounded OpenStreetMap place discovery, Zod-validated Gemini itineraries, MapLibre vector maps, OSRM routing, and budget tracking.",
    overview:
      "Passage separates factual discovery from language generation: Photon/Nominatim autocomplete and bounded Overpass queries fetch real places across 18 categories, a deterministic 100-point rubric ranks candidates using verifiable OSM metadata (wikidata, wikipedia, heritage, proximity) without invented ratings, and Gemini generates structured multi-day itineraries grounded strictly in supplied placeIds. Works keyless via OpenFreeMap tiles and OSRM routing, with optional Google Maps/Routes integration.",
    image: "/images/portfolio/project-passage.jpg",
    imageAlt: "Coastal town destination photograph from the Passage repository used as a project cover",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini",
      "MapLibre",
      "OpenStreetMap",
      "OSRM",
    ],
    features: [
      "Destination autocomplete via Photon/Nominatim with stale-request abort handling",
      "Overpass place discovery across 18 categories with deduplication & diversity balancing",
      "Zod-validated multi-day Gemini itineraries grounded to real OSM placeIds",
      "Stop add/edit/delete/pin/reorder plus per-day or full-trip regeneration",
      "Interactive MapLibre GL + OpenFreeMap vector map with OSRM route distance/duration",
      "5-category budget breakdown separating known estimates from planning allowances",
    ],
    contributions: [
      "Sole contributor on GitHub (API routes, ranking logic, map/routing integration & UI)",
    ],
    disclaimer:
      "Shows the repository's own destination cover image (hero-coast.jpg), not a UI screenshot. Active trips persist in localStorage; no database or auth is included yet.",
    githubUrl: "https://github.com/viswadharshanwork/passage-ai-travel-planner",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "GitHub Repository",
        description:
          "Next.js API routes, OSM discovery & ranking logic, MapLibre vector map, and OSRM routing code.",
        type: "github",
        url: "https://github.com/viswadharshanwork/passage-ai-travel-planner",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "echomark",
    number: "13",
    publishedAt: "2026-12-27",
    title: "EchoMark – Sound-Based Classroom Attendance",
    shortTitle: "EchoMark",
    discipline: "apps-web",
    category: "Full-stack Development / Web Audio",
    status: "Live demo deployed",
    development: "Independent project",
    summary:
      "Acoustic attendance system where teachers broadcast rotating 6-digit codes via speaker chimes and students decode them locally in WebAssembly.",
    overview:
      "EchoMark uses vendored ggwave v0.4.0 (WebAssembly) and the Web Audio API to transmit compact 14-byte payloads (EM|<PREFIX>|<CODE>) over audible or ultrasonic audio frames. Student microphones decode frames locally on-device—raw audio is never recorded or uploaded. Verified check-ins sync live to the teacher dashboard via Appwrite TablesDB & Realtime, with a localStorage + BroadcastChannel demo fallback when Appwrite credentials are omitted.",
    image: "/images/portfolio/project-echomark.png",
    imageAlt: "EchoMark live web application home view showing acoustic classroom attendance interface",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "ggwave",
      "WebAssembly",
      "Web Audio API",
      "Appwrite",
    ],
    features: [
      "Teacher speaker broadcast with Auto-Repeat, volume scaling & protocol picker",
      "Rotating 6-digit attendance codes with 15s–60s intervals & 20s grace window",
      "On-device student microphone decoding via ggwave WebAssembly (no audio uploads)",
      "Real-time canvas waveform visualizer driven by Web Audio AnalyserNode",
      "Live attendance roster with duplicate prevention & RFC 4180 CSV export",
      "Appwrite TablesDB/Realtime sync plus Local Demo Mode via BroadcastChannel",
    ],
    contributions: [
      "Sole contributor on GitHub (audio engine, teacher/student flows & Appwrite sync)",
    ],
    githubUrl: "https://github.com/viswadharshanwork/EchoMark",
    githubLabel: "View on GitHub",
    liveUrl: "https://echomark-six.vercel.app",
    liveLabel: "Live demo",
    resources: [
      {
        title: "Live Demo",
        description:
          "Deployed acoustic classroom attendance web app with teacher broadcast and student microphone decode.",
        type: "live-demo",
        url: "https://echomark-six.vercel.app",
      },
      {
        title: "GitHub Repository",
        description:
          "ggwave WebAssembly audio engine, React/Vite UI, and Appwrite realtime sync code.",
        type: "github",
        url: "https://github.com/viswadharshanwork/EchoMark",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "aishwaryam-mahal",
    number: "14",
    publishedAt: "2026-12-27",
    title: "Aishwaryam Vivaha Mahal",
    shortTitle: "Aishwaryam Mahal",
    discipline: "apps-web",
    category: "Web Development / UI Design",
    status: "Completed frontend repository",
    development: "Independent project",
    summary:
      "Mobile-first single-page wedding venue website with centralised config, filterable lightbox gallery, Google Map directions, and validated date enquiry.",
    overview:
      "Built for Aishwaryam Vivaha Mahal in Purasaiwakkam, Chennai, with a single centralised config file (src/config/venue.ts) holding copy, gallery paths, contact actions, and explicit [PLACEHOLDER] markers for unconfirmed venue specifications so no capacity or pricing details are guessed. Includes accessible Framer Motion reveals, EventVenue JSON-LD schema, sticky mobile action bar, and a Formspree date-enquiry form with WhatsApp fallback.",
    image: "/images/portfolio/project-aishwaryam-mahal.jpg",
    imageAlt: "Wedding hall interior photograph from the Aishwaryam Vivaha Mahal repository used as a project cover",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    features: [
      "Centralised venue configuration with honest placeholders for unconfirmed specs",
      "Filterable gallery (All, Hall, Dining, Rooms, Decor) with keyboard lightbox modal",
      "Events, facilities & review sections plus embedded Google Map directions",
      "Validated Formspree date-enquiry form with pre-filled WhatsApp fallback",
      "Fixed mobile bottom action bar (Call, WhatsApp, Directions)",
      "Reduced-motion Framer Motion reveals & EventVenue JSON-LD SEO schema",
    ],
    contributions: [
      "Sole contributor on GitHub (Next.js layout, gallery lightbox, enquiry flow & config)",
    ],
    disclaimer:
      "Shows the repository's own hall hero photo (hero-hall.jpg), not a full UI screenshot. Unconfirmed venue details remain explicitly marked as placeholders in the repo.",
    githubUrl:
      "https://github.com/viswadharshanwork/Aishwaryam-Vivaha-Mahal-Website-Design",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "GitHub Repository",
        description:
          "Next.js venue layout, filterable gallery lightbox, date-enquiry flow, and centralised venue config.",
        type: "github",
        url: "https://github.com/viswadharshanwork/Aishwaryam-Vivaha-Mahal-Website-Design",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "odor-explorer",
    number: "15",
    publishedAt: "2026-12-28",
    title: "Odor Explorer",
    shortTitle: "Odor Explorer",
    discipline: "ai-ml",
    category: "AI / Cheminformatics / Full-stack Web",
    status: "Open-source repository",
    development: "Independent project",
    summary:
      "Interactive full-stack web lab to predict, compare, and reverse-search molecular odor profiles across 138 scent descriptors using OpenPOM, RDKit, FastAPI, and Next.js.",
    overview:
      "Built on top of the open-source OpenPOM 10-model Message Passing Neural Network (MPNN) ensemble (replication of Lee et al., Science 2023). Accepts any single-component SMILES string, renders a live RDKit 2D SVG with physicochemical properties, predicts 138 olfactory descriptors with ensemble ±standard deviation, compares two molecules via cosine similarity and overlaid radar charts, and reverse-searches 4,983 curated GoodScents/Leffingwell molecules using precomputed float16 vectors.",
    image: "/images/portfolio/project-odor-explorer.png",
    imageAlt:
      "Odor Explorer web lab screenshots showing SMILES prediction UI alongside the Eugenol vs Vanillin overlaid shared-notes radar chart",
    technologies: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "FastAPI",
      "Python",
      "OpenPOM",
      "PyTorch",
      "RDKit",
      "Docker",
    ],
    features: [
      "Predict view with 16 aroma presets, SMILES validation & live RDKit 2D SVG rendering",
      "Physicochemical properties (Formula, MW, LogP, TPSA, HBD/HBA, Ring Count) & LRU cache",
      "Ensemble bar chart (Top 8 / 12 / 20 / 30 with ±std deviation) & top-8 radar chart",
      "Searchable 138-descriptor table with one-click JSON / TXT copy and download",
      "Side-by-side Compare page with cosine similarity, dual radar overlay & score deltas",
      "Reverse search across 4,983 GoodScents/Leffingwell molecules + Docker Compose setup",
    ],
    contributions: [
      "Sole contributor on GitHub (FastAPI ML/RDKit backend, precomputed search index, Next.js UI & Docker setup)",
    ],
    disclaimer:
      "Independent web interface built on open-source OpenPOM pretrained weights and dataset (credit: Barsainyan et al. 2023; Lee et al., Science 2023). Runs locally or via Docker — no public deployment configured.",
    githubUrl: "https://github.com/viswadharshanwork/odor-explorer",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "Build & Verification Report",
        description:
          "6-page report covering OpenPOM 10-model inference checks, FastAPI endpoints, 4,983-molecule search index, pytest 11/11 results, Next.js routes, and Docker setup.",
        type: "report",
        url: "/documents/projects/odor-explorer-report.pdf",
        fileSize: "1.1 MB",
      },
      {
        title: "GitHub Repository",
        description:
          "FastAPI + OpenPOM/RDKit backend, Next.js 15 frontend, Docker Compose setup, tests, and real UI screenshots.",
        type: "github",
        url: "https://github.com/viswadharshanwork/odor-explorer",
      },
    ],
    deviceFrame: "desktop",
  },
  {
    id: "deskbuddy",
    number: "16",
    publishedAt: "2026-12-28",
    title: "DeskBuddy",
    shortTitle: "DeskBuddy",
    discipline: "embedded-iot",
    category: "Embedded Systems / CAD / Simulation",
    status: "Preliminary build & simulated",
    development: "Independent project",
    summary:
      "XIAO ESP32-S3 Sense desk companion combining animated OLED expressions, clock/weather/indoor pages, a 60 s timer, parametric 60 mm CAD enclosure, and a Tinkered simulation report.",
    overview:
      "Preliminary desktop companion centered on the Seeed XIAO ESP32-S3 Sense with a shared I2C bus (SSD1306 128×64 OLED + SHT40 sensor), TTP223 capacitive touch pad, momentary page button, passive piezo buzzer, and DPDT standby switch for protected 1S LiPo charging over USB-C. Includes a parametric 60 × 60 × 60 mm four-part enclosure (front shell, back cover, flush screen bezel, page plunger) exported as STEP/STL files plus a documented Tinkered simulation.",
    image: "/images/portfolio/project-deskbuddy.png",
    imageAlt:
      "DeskBuddy Tinkered simulation showing XIAO ESP32-S3 breadboard OLED countdown completion next to the 60 mm X-ray CAD fit-check assembly",
    technologies: [
      "ESP32-S3",
      "C++",
      "Arduino",
      "PlatformIO",
      "SSD1306 OLED",
      "SHT40",
      "TTP223",
      "Python CAD",
      "STEP / STL",
    ],
    hardware: [
      "Seeed XIAO ESP32-S3 Sense & 2.4 GHz U.FL antenna",
      "SSD1306 128×64 I2C OLED & SHT40 sensor (GPIO1 / GPIO2)",
      "TTP223 active-high touch pad (GPIO4) & page button (GPIO5)",
      "Passive piezo buzzer (GPIO6) & DPDT standby slide switch",
      "Protected 1S 4.2 V LiPo pack charged via USB-C",
    ],
    features: [
      "Multi-tap touch expressions (1 / 2 / 3+ taps within 600 ms → happy, surprised, angry)",
      "5 OLED pages: animated eyes, NTP clock, Open-Meteo weather, indoor SHT40 & 60 s timer",
      "Long-press timer start/cancel with piezo alert & Serial Wi-Fi setup (no embedded secrets)",
      "Dual firmware setup: Arduino sketch (DeskBuddy.ino) & PlatformIO projects (XIAO / Tinkered)",
      "Parametric 60 × 60 × 60 mm enclosure generator (CAD/generate.py) with STEP / STL exports",
      "Documented Tinkered simulation verifying OLED pages, touch grouping & countdown",
    ],
    contributions: [
      "Sole contributor on GitHub (ESP32-S3 firmware, wiring plan, parametric CAD scripts & simulation report)",
    ],
    disclaimer:
      "Preliminary build: Tinkered simulation was not rerun on physical XIAO hardware, Serial commands/night mode were blocked in simulation, and enclosure clearances must be measured before battery installation.",
    githubUrl: "https://github.com/viswadharshanwork/DeskBuddy",
    githubLabel: "View on GitHub",
    resources: [
      {
        title: "Tinkered Update Report",
        description:
          "11-page report covering the XIAO ESP32-S3 wiring table, BME280/SW1 substitutes, PlatformIO build results, simulation tests, CAD status, screenshots, and open issues.",
        type: "report",
        url: "/documents/projects/deskbuddy-tinkered-update-report.pdf",
        fileSize: "1.3 MB",
      },
      {
        title: "60 mm Enclosure CAD & Parts Guide",
        description:
          "Documentation for the 4-part parametric STEP/STL enclosure, print notes, and fit-check envelope.",
        type: "architecture",
        url: "https://github.com/viswadharshanwork/DeskBuddy/blob/main/CAD/README.md",
      },
      {
        title: "GitHub Repository",
        description:
          "Arduino & PlatformIO firmware, Python CAD scripts, STEP/STL exports, and simulation screenshots.",
        type: "github",
        url: "https://github.com/viswadharshanwork/DeskBuddy",
      },
    ],
    deviceFrame: "hardware",
  },
  {
    id: "forestguard-ai",
    number: "17",
    publishedAt: "2026-12-29",
    title: "ForestGuard AI",
    shortTitle: "ForestGuard AI",
    discipline: "ai-ml",
    category: "AI / Geospatial / Deep Learning",
    status: "Live demo deployed",
    development: "Independent project",
    summary:
      "Sentinel-2 satellite forest monitoring and change detection dashboard combining NDVI analysis, an experimental PyTorch U-Net model, and interactive Leaflet maps.",
    overview:
      "Turns pairs of Sentinel-2 observations (bundled offline Acre, Brazil imagery, live Earth Search STAC queries, or uploaded multispectral GeoTIFFs) into georeferenced disturbance candidates. Aligns rasters on a shared 10 m metric grid via Rasterio, masks cloud/shadow/invalid pixels using scene-classification data, and supports both NDVI vegetation thresholding and a CPU-capable U-Net tree-cover segmentation model trained on ESA WorldCover 2021 labels. Includes SQLite history, alert review states, swipe/side-by-side comparison, and multi-format evidence exports.",
    image: "/images/portfolio/project-forestguard-ai.png",
    imageAlt:
      "ForestGuard AI dashboard showing the Acre Sentinel-2 satellite map with potential loss polygons, coverage metrics, and observation quality panel",
    technologies: [
      "Python",
      "FastAPI",
      "PyTorch",
      "U-Net",
      "Rasterio",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Vite",
      "Leaflet",
      "Tailwind CSS",
    ],
    features: [
      "Offline Acre Sentinel-2 sample (2021 vs 2024), live Earth Search STAC search & GeoTIFF upload",
      "Dual analysis modes: NDVI vegetation thresholding & experimental PyTorch U-Net tree-cover model",
      "Cloud/shadow quality masking on a shared 10 m metric grid with patch filtering & area math",
      "Interactive Leaflet map with synchronized swipe/side-by-side views, layers & opacity controls",
      "Disturbance alert review workflow, SQLite analysis history & run compatibility checks",
      "PDF preview/download plus CSV, GeoJSON, PNG & GeoTIFF exports with light/dark/system themes",
    ],
    contributions: [
      "Sole contributor on GitHub (FastAPI geospatial backend, U-Net pipeline, React/Leaflet dashboard, tests & CI)",
    ],
    metrics: [
      { label: "Held-out IoU", value: "86.60%" },
      { label: "Dice / F1", value: "92.82%" },
      { label: "Precision", value: "93.89%" },
      { label: "Recall", value: "91.77%" },
    ],
    metricsNote:
      "Held-out pixel segmentation metrics against ESA WorldCover 2021 v200 reference labels on the Acre test crop (same acquisition). Does not establish cross-region transfer or disturbance-detection accuracy.",
    disclaimer:
      "Experimental regional model — NDVI responds broadly to green vegetation (including crops/seasonality) and independent evidence is needed to confirm deforestation. Contains modified Copernicus Sentinel data (2021, 2024); Render free-tier API may cold-start.",
    githubUrl: "https://github.com/viswadharshanwork/ForestGuard-AI",
    githubLabel: "View on GitHub",
    liveUrl: "https://forestguard-ai-rose.vercel.app/",
    liveLabel: "Live demo",
    resources: [
      {
        title: "Live Demo",
        description:
          "Deployed React dashboard backed by the FastAPI geospatial API on Render (cold-starts may take a moment).",
        type: "live-demo",
        url: "https://forestguard-ai-rose.vercel.app/",
      },
      {
        title: "Project Report",
        description:
          "Detailed methodology, Acre 2021–2024 NDVI measurements, U-Net evaluation notes, and known limitations.",
        type: "technical-doc",
        url: "https://github.com/viswadharshanwork/ForestGuard-AI/blob/main/docs/PROJECT_REPORT.md",
      },
      {
        title: "Architecture Documentation",
        description:
          "System data flow covering STAC/GeoTIFF ingestion, Rasterio alignment, U-Net inference, SQLite history, and API endpoints.",
        type: "architecture",
        url: "https://github.com/viswadharshanwork/ForestGuard-AI/blob/main/docs/ARCHITECTURE.md",
      },
      {
        title: "GitHub Repository",
        description:
          "MIT-licensed FastAPI backend, PyTorch U-Net code, React/Leaflet frontend, offline sample rasters, and CI checks.",
        type: "github",
        url: "https://github.com/viswadharshanwork/ForestGuard-AI",
      },
    ],
    deviceFrame: "desktop",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages for algorithms, embedded firmware, and interactive software.",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
      { name: "C", level: "Beginner" },
      { name: "C++", level: "Beginner" },
      { name: "JavaScript", level: "Beginner" },
    ],
  },
  {
    id: "web-app",
    label: "Web & App Development",
    description: "Frontend, backend micro-frameworks, dashboards, and mobile app tooling.",
    items: [
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Beginner" },
      { name: "React.js", level: "Beginner" },
      { name: "Flask", level: "Beginner" },
      { name: "Streamlit", level: "Beginner" },
      { name: "Firebase", level: "Intermediate" },
      { name: "Android Development", level: "Beginner" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description: "Data analysis, classical ML, deep learning foundations, and AI-assisted workflows.",
    items: [
      { name: "NumPy", level: "Intermediate" },
      { name: "Pandas", level: "Beginner" },
      { name: "Scikit-learn", level: "Beginner" },
      { name: "TensorFlow", level: "Beginner" },
      { name: "PyTorch", level: "Beginner" },
      { name: "Generative AI & AI APIs", level: "Intermediate" },
      { name: "Prompt Engineering", level: "Intermediate" },
      { name: "Vibe Coding", level: "Intermediate" },
    ],
  },
  {
    id: "embedded",
    label: "Embedded & Automation",
    description: "Microcontrollers, industrial automation controllers, sensors, and IoT systems.",
    items: [
      { name: "Arduino", level: "Advanced" },
      { name: "ESP32", level: "Advanced" },
      { name: "STM32", level: "Advanced" },
      { name: "Embedded C", level: "Intermediate" },
      { name: "Sensors & Actuators", level: "Intermediate" },
      { name: "Internet of Things", level: "Intermediate" },
      { name: "PLC & SCADA", level: "Intermediate" },
    ],
  },
  {
    id: "mechanical",
    label: "Mechanical Design",
    description: "CAD modelling, engineering computation, and additive manufacturing preparation.",
    items: [
      { name: "SolidWorks", level: "Advanced" },
      { name: "MATLAB", level: "Intermediate" },
      { name: "AutoCAD", level: "Intermediate" },
      { name: "3D Printing & Ultimaker Cura", level: "Intermediate" },
      { name: "Meshmixer", level: "Intermediate" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Everyday version control, editor, OS, and video post-production tools.",
    items: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "VS Code", level: "Advanced" },
      { name: "Linux", level: "Intermediate" },
      { name: "DaVinci Resolve", level: "Intermediate" },
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "vit-journey",
    year: "2026",
    period: "2025 — 2029",
    eyebrow: "CURRENT CHAPTER",
    title: "B.Tech, Mechatronics & Automation",
    org: "Vellore Institute of Technology (VIT), Chennai",
    location: "Chennai, Tamil Nadu, India",
    isNow: true,
    glowLight: ["rgba(226, 122, 58, 0.24)", "rgba(92, 132, 202, 0.22)"],
    glowDark: ["rgba(164, 85, 44, 0.30)", "rgba(60, 82, 120, 0.28)"],
    bullets: [
      "Second-year undergraduate combining mechanical engineering, electronics, automation, and software.",
      "Coursework spanning Manufacturing Processes, Mechanical System Design, Intelligent Systems, AI/ML, PLCs, Embedded Systems & Electronics.",
      "Also pursuing German Language (A1 level) alongside hands-on hardware and ML prototyping.",
    ],
    tags: ["VIT Chennai", "2025–2029", "German A1"],
  },
  {
    id: "nptel-iot",
    year: "2026",
    period: "JUL — OCT 2026",
    eyebrow: "CERTIFICATION · ELITE",
    title: "Introduction to Internet of Things",
    org: "NPTEL – IIT Kharagpur",
    location: "12-week course · 4 credits",
    glowLight: ["rgba(132, 174, 104, 0.24)", "rgba(92, 132, 202, 0.22)"],
    glowDark: ["rgba(122, 134, 112, 0.30)", "rgba(60, 82, 120, 0.28)"],
    bullets: [
      "Earned an Elite certificate with a final score of 78%.",
      "Achieved 25/25 in assignments and 52.5/75 in the proctored examination.",
      "Reinforced sensor networks, IoT protocols, and embedded system integration fundamentals.",
    ],
    tags: ["Elite · 78%", "IIT Kharagpur", "IoT"],
  },
  {
    id: "ipcs-plc",
    year: "2026",
    period: "30 MAY 2026",
    eyebrow: "INDUSTRIAL AUTOMATION",
    title: "Advanced PLC Program Professional",
    org: "IPCS Global",
    location: "Madurai · One-month training",
    glowLight: ["rgba(178, 106, 148, 0.22)", "rgba(226, 122, 58, 0.22)"],
    glowDark: ["rgba(74, 53, 64, 0.36)", "rgba(164, 85, 44, 0.26)"],
    bullets: [
      "Completed intensive one-month hands-on industrial automation training.",
      "Worked across Allen-Bradley PLC, Delta HMI, Delta VFD, and InTouch SCADA platforms.",
      "Bridged classroom mechatronics theory with practical industrial control logic.",
    ],
    tags: ["Allen-Bradley PLC", "Delta HMI & VFD", "InTouch SCADA"],
  },
  {
    id: "python-cert",
    year: "2025",
    period: "COMPLETED",
    eyebrow: "PROGRAMMING FOUNDATION",
    title: "Python Programming Certification",
    org: "Certificate details pending",
    glowLight: ["rgba(226, 178, 70, 0.24)", "rgba(178, 142, 132, 0.22)"],
    glowDark: ["rgba(214, 178, 110, 0.26)", "rgba(107, 92, 92, 0.30)"],
    bullets: [
      "Completed foundational Python programming certification supporting ML, scripting, and rapid prototyping.",
      "Python serves as my primary language across data preprocessing, Scikit-learn, Streamlit, and automation.",
    ],
    tags: ["Python", "Completed"],
  },
  {
    id: "sports",
    year: "2024",
    period: "ATHLETICS & COMPETITIONS",
    eyebrow: "SPORTS & ACHIEVEMENTS",
    title: "Competitive Tennis & Football",
    org: "District, State & Inter-School Levels",
    glowLight: ["rgba(226, 122, 58, 0.20)", "rgba(206, 138, 150, 0.24)"],
    glowDark: ["rgba(164, 85, 44, 0.26)", "rgba(196, 176, 176, 0.22)"],
    bullets: [
      "Tennis: Participated in district-level and state-level matches.",
      "Tennis: Won two local tennis tournaments.",
      "Football: Winner of an Under-17 Sahodaya football match.",
    ],
    tags: ["Tennis · State & District", "2× Local Winner", "U-17 Football"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-iot",
    title: "Introduction to Internet of Things",
    organization: "NPTEL – IIT Kharagpur",
    period: "July–October 2026",
    badge: "Elite · 78%",
    summary: "12-week certification covering IoT architectures, sensors, communication protocols, and embedded integration.",
    details: [
      "Final score: 78%",
      "Assignment score: 25 / 25",
      "Examination score: 52.5 / 75",
      "Recommended credits: 4",
    ],
    pdfUrl: "/certificates/nptel-iot-certificate.pdf",
    previewImage: "/certificates/previews/nptel-iot-preview.jpg",
    previewAlt: "NPTEL IIT Kharagpur Introduction to Internet of Things Elite certificate awarded to Viswa Dharshan S",
  },
  {
    id: "ipcs-plc",
    title: "Advanced PLC Program Professional",
    organization: "IPCS Global, Madurai",
    period: "30 May 2026",
    badge: "1-Month Training",
    summary: "Hands-on industrial automation certification spanning PLC programming, drives, HMIs, and SCADA supervision.",
    details: [
      "PLC – Allen-Bradley",
      "HMI – Delta",
      "VFD – Delta",
      "SCADA – InTouch",
    ],
    pdfUrl: "/certificates/plc-certificate.pdf",
    previewImage: "/certificates/previews/plc-preview.jpg",
    previewAlt: "IPCS Global Advanced PLC Program Professional certificate awarded to Viswa Dharshan S",
  },
  {
    id: "python-cert",
    title: "Python Programming Certification",
    organization: "Livewire, Madurai, Anna Nagar",
    period: "15 May – 22 Jul 2024 · Issued 09 Apr 2025",
    badge: "Completed",
    summary: "Course on Python (CADD Centre / NSDC Skill India partner) building foundations for ML, scripting, and application development.",
    details: [
      "Course title: Course on Python",
      "Student ID: CO240618Z219662",
      "Topics covered: Python Programming",
    ],
    pdfUrl: "/certificates/python-certificate.pdf",
    previewImage: "/certificates/previews/python-preview.jpg",
    previewAlt: "Livewire Course on Python completion certificate awarded to Viswa Dharshan S",
  },
];

export const SPORTS_ACHIEVEMENTS = [
  {
    sport: "Tennis",
    subtitle: "Singles & Competitive Circuit",
    items: [
      "Participated in district-level matches",
      "Participated in state-level matches",
      "Won two local tennis tournaments",
    ],
  },
  {
    sport: "Football",
    subtitle: "Team Competition",
    items: ["Winner of an Under-17 Sahodaya football match"],
  },
];
