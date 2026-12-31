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
  roleLine: "Intelligent Systems Builder | Mechatronics, Applied AI & Software",
  headline: "Engineering across hardware, intelligence, and code.",
  supportingText:
    "Second-year B.Tech Mechatronics, Robotics, and Automation student at VIT Chennai building systems across applied AI, embedded hardware, and software.",
  location: "Tamil Nadu, India",
  campus: "Vellore Institute of Technology (VIT), Chennai",
  degree: "B.Tech – Mechatronics, Robotics, and Automation Engineering",
  batch: "2025–2029",
  yearLabel: "Second year",
  email: "viswadharshanwork@gmail.com",
  github: "https://github.com/viswadharshanwork",
  linkedin: "https://www.linkedin.com/in/viswa-dharshan-s",
  calendarRoles: [
    "Applied AI & ML",
    "Mechatronics Eng",
    "Embedded & IoT",
    "Software Dev",
    "CAD & Robotics",
  ],
  aboutParagraphs: [
    "I am Viswa Dharshan S, a second-year B.Tech Mechatronics, Robotics, and Automation Engineering student at Vellore Institute of Technology (VIT), Chennai (2025–2029).",
    "I build at the intersection of hardware, applied AI, and software engineering—combining mechanical design, embedded microcontrollers, sensors, and full-stack web tooling to turn engineering ideas into demonstrable projects.",
    "Recent work includes ForestGuard AI (Sentinel-2 NDVI and experimental U-Net forest monitoring), Odor Explorer (full-stack interface over pretrained OpenPOM models), Sentinel AI (experimental LangGraph agent with deterministic tool controls), DeskBuddy (XIAO ESP32-S3 firmware and CadQuery enclosure), EchoMark, Passage, and a balanced Random Forest fraud-detection prototype.",
    "Alongside coursework and software builds, I have completed industrial automation training in PLC, HMI, VFD, and SCADA systems, IoT certification through NPTEL, and academic SolidWorks CAD modelling. I am open to internships, research opportunities, and technical collaborations.",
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
    "Mechatronics & Automation",
    "Applied AI & Machine Learning",
    "Embedded Systems & IoT",
    "Software Engineering",
    "Robotics & Mechanical Design",
    "Computer Vision & Geospatial ML",
    "Predictive Maintenance",
    "Full-stack Web Development",
    "CAD & Parametric Modelling",
    "Industrial Automation Training",
  ],
  professionalStatement:
    "I am open to internships, research opportunities, and technical collaborations across mechatronics, applied AI, embedded systems, and software engineering.",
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
      "ForestGuard AI: Sentinel-2 U-Net & NDVI forest change detection demo",
      "Odor Explorer: full-stack web lab over pretrained OpenPOM models",
      "Sentinel AI: experimental LangGraph agent with deterministic tool controls",
      "Passage: Gemini + OpenStreetMap itineraries with MapLibre & OSRM",
      "Fraud detection: balanced Random Forest (SMOTE evaluated separately)",
      "SymptoSense weighted ML-refined symptom awareness prototype",
    ],
    projectIds: [
      "fraud-detection",
      "symptosense",
      "sentinel-ai",
      "passage",
      "odor-explorer",
      "forestguard-ai",
      "resq-neural",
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
      "DeskBuddy: XIAO ESP32-S3 firmware, CadQuery enclosure & Tinkered sim",
      "ESP32, Arduino UNO & STM32 prototyping",
      "Vibration & current sensing (MPU6050, ACS712)",
      "ESP32-CAM face detection door lock documentation",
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
      "Five academic SolidWorks CAD designs (Sep–Nov 2025)",
      "Multi-part assemblies, 2D drawings, sectional views & BOMs",
      "CadQuery parametric enclosure scripts & AutoCAD drafting",
      "Ultimaker Cura & Meshmixer 3D printing preparation",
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
      "ML prototype classifying credit card transactions using exact duplicate removal, stratified 60/20/20 splitting, and a balanced 200-tree Random Forest.",
    overview:
      "Developed a credit card fraud detection prototype addressing rare fraudulent transactions under severe class imbalance. Applies exact duplicate removal (drop_duplicates) and stratified 60/20/20 train/validation/test splitting. The final saved model is a balanced 200-tree Random Forest served through a local Streamlit interface; earlier SMOTE oversampling experiments were evaluated separately and are not used in the final model.",
    image: "/images/portfolio/project-fraud-detection.jpg",
    imageAlt: "Abstract fraud detection analytics dashboard visualization with probability indicators",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Streamlit",
    ],
    features: [
      "Exact duplicate removal and exploratory transaction analysis",
      "Stratified 60/20/20 train/validation/test splitting (random_state=42)",
      "Logistic Regression baseline & separate SMOTE oversampling experiments",
      "Final balanced Random Forest (200 trees, no SMOTE, 50% threshold)",
      "Feature importance inspection and threshold evaluation",
      "Local Streamlit interface for transaction risk screening",
    ],
    contributions: [
      "Data preprocessing & duplicate removal",
      "Stratified split & baseline evaluation",
      "Separate SMOTE experiments",
      "Final balanced Random Forest training",
      "Local Streamlit application development",
    ],
    metrics: [
      { label: "PR-AUC", value: "81.89%" },
      { label: "Fraud Recall", value: "71.58%" },
      { label: "Fraud Precision", value: "94.44%" },
      { label: "F1-Score", value: "81.44%" },
      { label: "ROC-AUC", value: "94.30%" },
    ],
    metricsNote:
      "Repository-reported holdout split metrics (notebooks/08_proper_final_model.py, random_state=42). Raw accuracy (99.95%) is omitted due to extreme class imbalance; dataset is not committed in the repo.",
    disclaimer:
      "Local ML prototype and Streamlit UI (no public deployment verified). Final saved model uses balanced Random Forest without SMOTE; predicted probabilities are uncalibrated.",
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
    status: "Hackathon frontend prototype",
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
    status: "Early-stage documentation",
    development: "Embedded exploration",
    summary:
      "Embedded security concept exploring camera-based face detection and automated door-lock access control with an ESP32-CAM.",
    overview:
      "Documents integrating low-cost camera sensing with embedded microcontroller logic for automated door-lock control workflows.",
    image: "/images/portfolio/project-esp32-lock.jpg",
    imageAlt: "Compact matte-black camera module inside anodized aluminum smart door lock enclosure",
    technologies: ["ESP32-CAM", "Embedded C", "Face Detection", "IoT"],
    features: [
      "Camera module interfacing on ESP32-CAM",
      "Face detection pipeline exploration",
      "Embedded hardware integration",
      "Door-lock automation logic",
    ],
    disclaimer:
      "Documented project concept — no standalone verified GitHub repository or independent physical benchmark log published yet.",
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
    status: "Early-stage concept",
    development: "Embedded exploration",
    summary:
      "Intelligent embedded monitoring concept focused on sensing sleep-related conditions and exploring alert mechanisms.",
    overview:
      "Explores sensor-based monitoring and embedded detection logic to identify sleep-related states and evaluate timely alert concepts.",
    image: "/images/portfolio/project-sleep-detection.jpg",
    imageAlt: "Minimal matte-charcoal bedside sensing module with subtle warm LED ambient ring",
    technologies: ["Embedded C", "Sensors", "Monitoring Logic", "Alerts"],
    features: [
      "Sensor-based monitoring setup",
      "Embedded detection logic",
      "Intelligent alert concepts",
    ],
    disclaimer:
      "Early-stage concept — physical validation and quantitative detection testing have not yet been published.",
    deviceFrame: "hardware",
  },
  {
    id: "solidworks-cad",
    number: "09",
    publishedAt: "2026-12-22",
    title: "SolidWorks Mechanical Designs",
    shortTitle: "SolidWorks CAD",
    discipline: "mechanical-cad",
    category: "Mechanical Engineering / CAD Coursework",
    status: "Completed academic coursework",
    development: "Academic CAD coursework",
    summary:
      "Five academic SolidWorks mechanical designs (Sep–Nov 2025) covering multi-part assemblies, 2D drawings, sectional views, flat patterns, and BOMs.",
    overview:
      "Completed five academic SolidWorks CAD designs between September and November 2025: Plummer Block, Caster Wheel, Pipe Flange, Belt Roller Support, and a Sheet Metal Component. Includes multi-part assemblies, dimensioned 2D orthographic and sectional views, bend allowances, flat-pattern development, and bills of materials, alongside exposure to AutoCAD, Ultimaker Cura, and Meshmixer.",
    image: "/images/portfolio/project-solidworks-cad.jpg",
    imageAlt: "Studio isometric 3D CAD render of precision planetary gear bracket assembly",
    technologies: ["SolidWorks", "3D Assemblies", "2D Drawings", "Sheet Metal", "BOMs"],
    features: [
      "Plummer Block, Caster Wheel & Pipe Flange modelling and drawings",
      "Belt Roller Support multi-part assembly & bill of materials",
      "Sheet Metal Component with bend allowances & flat-pattern export",
      "Dimensioned orthographic and sectional views following drafting conventions",
    ],
    disclaimer:
      "Academic CAD coursework (Sep–Nov 2025) — not physically manufactured assemblies.",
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
    category: "AI Agents / Experimental Prototype",
    status: "Experimental local prototype",
    development: "Independent project",
    summary:
      "Experimental LangGraph AI agent prototype exploring deterministic tool-authorization controls, SQLite audit logs, and human-in-the-loop approvals.",
    overview:
      "Routes natural-language requests through a LangGraph workflow paired with a standalone deterministic policy module. Permission rules, argument and path validation, workspace boundary checks, risk classification (LOW / MEDIUM / HIGH), secret redaction, and audit logging are designed outside model instructions. Medium-risk actions such as file creation pause at a LangGraph interrupt for exact-argument, single-use human approval before execution.",
    image: "/images/portfolio/project-sentinel-ai.svg",
    imageAlt: "Sentinel AI architecture diagram illustrating ingress validation, task planning, security gate, human approval interrupt, guarded tools, and local SQLite state",
    technologies: ["Python", "LangGraph", "Google Gemini", "SQLite"],
    features: [
      "Standalone permission registry with immutable tool rules & fail-closed checks",
      "Argument/schema validation, workspace boundary checks & secret redaction",
      "Human-in-the-loop approval via LangGraph interrupt with expiry & single-use binding",
      "Bounded JSON task planner (max 5 tasks, dependency $ref, max 3 replans)",
      "Workspace-local SQLite persistent memory with conflict flagging & expiry",
      "Structured SQLite audit logging across checkpoints, approvals & memory",
    ],
    contributions: [
      "Sole contributor on GitHub (architecture, policy engine, memory, planning & tests)",
    ],
    disclaimer:
      "Experimental prototype — not production-hardened and makes no absolute security guarantees. File deletion, shell execution, and email sending are intentionally unavailable.",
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
    status: "Local prototype",
    development: "Independent project",
    summary:
      "Working local travel-planner prototype combining OpenStreetMap place discovery, Zod-validated Gemini itineraries, MapLibre maps, OSRM routing, and budget tracking.",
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
      "Shows the repository's own destination cover image (hero-coast.jpg), not a UI screenshot. Local prototype: active trips persist in localStorage with no database, auth, or live hosted URL.",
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
    disclaimer:
      "Deployed web application demonstrating acoustic broadcast and on-device decoding; multi-room and noisy classroom field testing is still planned.",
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
    status: "Local Docker web app",
    development: "Independent project",
    summary:
      "Full-stack web lab integrating pretrained OpenPOM models with FastAPI, RDKit 2D rendering, Next.js, and Docker to predict, compare, and search 138 scent descriptors.",
    overview:
      "Application layer built around upstream pretrained OpenPOM 10-model MPNN ensemble weights (replication of Lee et al., Science 2023; no original MPNN training claimed). Accepts single-component SMILES strings, renders RDKit 2D SVGs with physicochemical descriptors, surfaces ensemble ±std deviation, compares pairs via cosine similarity and dual radar charts, and reverse-searches 4,983 GoodScents/Leffingwell molecules using precomputed float16 vectors.",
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
      "Sole contributor on GitHub (FastAPI integration, RDKit SVG & properties, cosine search index, Next.js UI & Docker Compose)",
    ],
    disclaimer:
      "Application integration over upstream pretrained OpenPOM models and dataset (credit: Barsainyan et al. 2023; Lee et al., Science 2023). Runs locally or via Docker — no public hosted URL.",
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
    category: "Embedded Systems / CadQuery / Simulation",
    status: "Preliminary build · bench test pending",
    development: "Independent project",
    summary:
      "Preliminary XIAO ESP32-S3 firmware and 60 mm CadQuery enclosure with a 20-part fit-check assembly and prior DevKit simulation in Tinkered.",
    overview:
      "Preliminary desktop companion built around the Seeed XIAO ESP32-S3 Sense with shared-I2C SSD1306 128×64 OLED and SHT40 sensor interfacing, TTP223 capacitive touch pad, momentary page button, passive piezo buzzer, and DPDT standby switch for protected 1S LiPo charging over USB-C. Includes a parametric 60 × 60 × 60 mm CadQuery enclosure (four printable parts plus a 20-part fit-check assembly) and a prior DevKit simulation recorded in Tinkered.",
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
      "CadQuery",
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
      "Parametric 60 × 60 × 60 mm CadQuery enclosure & 20-part fit-check STEP assembly",
      "Prior DevKit simulation in Tinkered verifying OLED pages, taps & countdown",
    ],
    contributions: [
      "Sole contributor on GitHub (ESP32-S3 firmware, sensor interfacing, CadQuery scripts & simulation report)",
    ],
    disclaimer:
      "Preliminary build — physical XIAO ESP32-S3 bench testing is pending. Prior simulation ran on a DevKit snapshot in Tinkered (not rerun on XIAO hardware); measure clearances before battery installation.",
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
      "Held-out pixel segmentation metrics against ESA WorldCover 2021 v200 labels on a test crop from the same July 2021 Acre, Brazil acquisition — not general deforestation detection accuracy or cross-region generalization.",
    disclaimer:
      "Deployed research demo (experimental regional model). GitHub Actions CI runs offline pytest and frontend build only; 7,429 browser contrast checks ran separately locally. Contains modified Copernicus Sentinel data (2021, 2024); Render free-tier API may cold-start.",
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
  {
    id: "resq-neural",
    number: "18",
    publishedAt: "2026-12-31",
    title: "ResQ Neural",
    shortTitle: "ResQ Neural",
    discipline: "ai-ml",
    category: "AI / GIS / Intelligent Systems",
    status: "Live demo deployed",
    development: "Independent project",
    summary:
      "AI-assisted emergency-response simulation platform combining eight coordinated agents, multilingual incident intake, GIS-based routing, and simulated traffic signal prioritization across San Francisco and Madurai.",
    overview:
      "ResQ Neural integrates multi-agent orchestration, OpenStreetMap road networks, Dijkstra routing, dynamic ambulance dispatch, simulated emergency green corridors, and hospital coordination. Optional local Qwen3 and Whisper integration supports multilingual incident processing with structured validation and offline fallback.",
    image: "/images/portfolio/project-resq-neural.png",
    imageAlt:
      "ResQ Neural command center screenshot showing San Francisco OpenStreetMap routing, active incident INC-001, ambulance AMB-12 recommendation, and simulated green corridor controls",
    technologies: [
      "React",
      "TypeScript",
      "GIS",
      "OpenStreetMap",
      "Ollama",
      "Qwen3",
      "Python",
      "Dijkstra",
      "Vercel",
    ],
    features: [
      "Eight coordinated software agents spanning intake, assessment, fleet filtering, routing, dispatch ranking, signal priority, hospital transfer, and analytics",
      "Bounded OpenStreetMap directed road networks for San Francisco (14,484 edges) and Madurai (40,856 edges) with 2,244 simulated signals",
      "Multilingual incident intake across English, Tamil, Romanized Tamil, and mixed reports with operator review and offline deterministic fallback",
      "Optional local Qwen3 4B inference (Ollama) and local Whisper Base speech recognition validated with Zod schemas",
      "Dijkstra routing, dynamic rerouting, simulated emergency green corridors, hospital capacity handoff, replay, and 14 reproducible scenarios",
    ],
    contributions: [
      "Sole contributor on GitHub (React/TypeScript command center, Web Worker engine, OSM graph pipeline, local AI integration, CI & 74 tests)",
    ],
    metrics: [
      { label: "Coordinated Agents", value: "8" },
      { label: "Supported Cities", value: "2" },
      { label: "Directed Road Edges", value: "55,340" },
      { label: "Reproducible Scenarios", value: "14" },
      { label: "Passing Tests", value: "74" },
      { label: "Max Sim Reduction", value: "22.7%" },
    ],
    metricsNote:
      "Default Seed 42 simulation results: San Francisco 265 s → 212 s (53 s saved, 20.0%); Madurai 247 s → 191 s (56 s saved, 22.7%). Simulated educational outcomes only.",
    disclaimer:
      "Educational simulation only — no real emergency services, ambulances, or traffic signals are connected. Public demo uses deterministic multilingual rules; Qwen3/Whisper require optional local services. Tamil speech recognition remains a documented limitation. Map data © OpenStreetMap contributors (ODbL 1.0).",
    githubUrl: "https://github.com/viswadharshanwork/ResQ-Neural",
    githubLabel: "View on GitHub",
    liveUrl: "https://resq-neural.vercel.app/",
    liveLabel: "Live demo",
    resources: [
      {
        title: "Live Demo",
        description:
          "Public Vercel deployment of the ResQ Neural v1.4.0 simulator supporting San Francisco and Madurai.",
        type: "live-demo",
        url: "https://resq-neural.vercel.app/",
      },
      {
        title: "Release v1.4.0",
        description:
          "GitHub release notes, benchmark summaries, and verification artifacts.",
        type: "results",
        url: "https://github.com/viswadharshanwork/ResQ-Neural/releases/tag/v1.4.0",
      },
      {
        title: "GitHub Repository",
        description:
          "React/TypeScript source code, OpenStreetMap build scripts, architecture documentation, CI workflow, and 74 automated tests.",
        type: "github",
        url: "https://github.com/viswadharshanwork/ResQ-Neural",
      },
    ],
    deviceFrame: "desktop",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages used across ML pipelines, embedded firmware, and web applications.",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "C++", level: "Intermediate" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "Java", level: "Intermediate" },
      { name: "C", level: "Beginner" },
      { name: "JavaScript", level: "Intermediate" },
    ],
  },
  {
    id: "web-app",
    label: "Web & App Development",
    description: "Full-stack APIs, interactive dashboards, modern React frontends, and app tooling.",
    items: [
      { name: "FastAPI", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
      { name: "Next.js", level: "Intermediate" },
      { name: "REST APIs", level: "Intermediate" },
      { name: "HTML & CSS", level: "Intermediate" },
      { name: "Streamlit", level: "Beginner" },
      { name: "Firebase", level: "Intermediate" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description: "Applied ML, computer vision, satellite imagery analysis, and LLM integration.",
    items: [
      { name: "Applied ML", level: "Intermediate" },
      { name: "PyTorch", level: "Intermediate" },
      { name: "Scikit-learn", level: "Intermediate" },
      { name: "Computer Vision", level: "Intermediate" },
      { name: "NumPy", level: "Intermediate" },
      { name: "Pandas", level: "Beginner" },
      { name: "TensorFlow", level: "Beginner" },
      { name: "Generative AI & AI APIs", level: "Intermediate" },
    ],
  },
  {
    id: "embedded",
    label: "Embedded & Automation",
    description: "Microcontrollers, sensor interfacing, IoT fundamentals, and industrial automation training.",
    items: [
      { name: "ESP32", level: "Intermediate" },
      { name: "Arduino", level: "Intermediate" },
      { name: "STM32", level: "Beginner" },
      { name: "Embedded C", level: "Intermediate" },
      { name: "Sensor Interfacing", level: "Intermediate" },
      { name: "Internet of Things", level: "Intermediate" },
      { name: "PLC, HMI, VFD & SCADA (Training)", level: "Intermediate" },
    ],
  },
  {
    id: "mechanical",
    label: "Mechanical Design",
    description: "Academic CAD modelling, parametric enclosure scripts, and 3D printing preparation.",
    items: [
      { name: "SolidWorks", level: "Advanced" },
      { name: "CadQuery", level: "Intermediate" },
      { name: "MATLAB", level: "Intermediate" },
      { name: "AutoCAD", level: "Intermediate" },
      { name: "3D Printing & Ultimaker Cura", level: "Intermediate" },
      { name: "Meshmixer", level: "Intermediate" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Version control, containerization, developer environments, and media tools.",
    items: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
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
    title: "B.Tech, Mechatronics, Robotics & Automation",
    org: "Vellore Institute of Technology (VIT), Chennai",
    location: "Chennai, Tamil Nadu, India",
    isNow: true,
    glowLight: ["rgba(226, 122, 58, 0.24)", "rgba(92, 132, 202, 0.22)"],
    glowDark: ["rgba(164, 85, 44, 0.30)", "rgba(60, 82, 120, 0.28)"],
    bullets: [
      "Second-year undergraduate combining mechanical design, electronics, automation, and software.",
      "Coursework spanning Manufacturing Processes, Mechanical System Design, Intelligent Systems, Embedded Systems, Machine Vision, Systems & Control, and Sensors & Signals.",
      "Also studying German Language (A1 level) alongside applied AI, embedded, and CAD projects.",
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
    eyebrow: "INDUSTRIAL AUTOMATION TRAINING",
    title: "Advanced PLC Program Professional",
    org: "IPCS Global",
    location: "Madurai · One-month training",
    glowLight: ["rgba(178, 106, 148, 0.22)", "rgba(226, 122, 58, 0.22)"],
    glowDark: ["rgba(74, 53, 64, 0.36)", "rgba(164, 85, 44, 0.26)"],
    bullets: [
      "Completed one-month hands-on industrial automation training (not plant employment).",
      "Trained across Allen-Bradley PLC, Delta HMI, Delta VFD, and InTouch SCADA platforms.",
      "Connected classroom mechatronics theory with industrial control logic concepts.",
    ],
    tags: ["Allen-Bradley PLC", "Delta HMI & VFD", "InTouch SCADA"],
  },
  {
    id: "python-cert",
    year: "2024",
    period: "MAY — JUL 2024 · ISSUED APR 2025",
    eyebrow: "PROGRAMMING FOUNDATION",
    title: "Python Programming Certification",
    org: "Livewire, Madurai, Anna Nagar",
    glowLight: ["rgba(226, 178, 70, 0.24)", "rgba(178, 142, 132, 0.22)"],
    glowDark: ["rgba(214, 178, 110, 0.26)", "rgba(107, 92, 92, 0.30)"],
    bullets: [
      "Completed Course on Python (CADD Centre / NSDC Skill India partner) covering core programming fundamentals.",
      "Python serves as my primary language across ML pipelines, FastAPI backends, Scikit-learn, and automation.",
    ],
    tags: ["Python", "Livewire", "Completed"],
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
    summary: "One-month industrial automation training (not plant employment) spanning PLC programming, drives, HMIs, and SCADA supervision.",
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
