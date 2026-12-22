# Viswa Dharshan S — Personal Portfolio

Personal portfolio website of **Viswa Dharshan S**, a second-year B.Tech **Mechatronics and Automation Engineering** student at **Vellore Institute of Technology (VIT), Chennai** (2025–2029), exploring AI/ML, robotics, embedded systems, automation, and software development.

**Live Website:** [https://viswa-dharshan.vercel.app/](https://viswa-dharshan.vercel.app/)  
**GitHub Repository:** [https://github.com/viswadharshanwork/my-portfolio](https://github.com/viswadharshanwork/my-portfolio)

---

## Features

- **Responsive Design:** Tailored layouts across desktop, tablet, and mobile viewports with zero horizontal overflow.
- **Interactive Discipline Rooms:** Five architectural 3D doors (`AI & ML`, `Embedded & IoT`, `Robotics & Energy`, `Apps & Web`, and `Mechanical & CAD`) that filter projects inline or open dedicated room routes (`/projects/[discipline]`).
- **Project Showcases & Case Studies:** Stacked editorial project cards with expandable detail modals, real evaluation metrics, hardware lists, honest prototype disclaimers, and GitHub links.
- **Light & Dark Modes:** Persistent theme switching featuring a physics-driven pull cord on desktop/tablet and a compact header toggle on mobile.
- **Interactive Profile Card:** 3D tiltable and flippable engineer pass highlighting academic background, interests, and links.
- **Story Timeline:** Sticky odometer year timeline covering education, certifications, and sports achievements.
- **Skills & Certifications:** Interactive category tabs (without meaningless percentage bars) and three certificate cards with actual rendered previews and full PDF viewing in a new tab.
- **Contact Section & Modal:** Direct email copy button, topic selector, draft email composer (`mailto:`), GitHub, LinkedIn, and live local time (IST).

---

## Featured Projects

1. **Online Fraud Detection Using Machine Learning** — Credit card transaction classification using Python, NumPy, Pandas, Scikit-learn, SMOTE, tuned Random Forest, and an interactive Streamlit interface.
2. **SymptoSense: AI Symptom Analysis Assistant** — Hackathon health-awareness assistant built with React.js, rule-based logic, weighted ML refinement, and an AI Chat Doctor *(health-awareness tool, not a medical diagnosis system)*.
3. **MacroFit AI** — Independently developed Android nutrition and fitness tracking app *(under development)* for food logging, calories, protein, fibre, and weight-gain targets.
4. **Smart Bolt That Predicts Its Own Loosening** — Vibration-based bolted joint monitoring prototype built with ESP32, MPU6050, L293D, OLED display, LEDs, and buzzer.
5. **Embedded Predictive Maintenance System** — Arduino UNO, ACS712, and MPU6050 prototype exploring fan operating condition monitoring associated with dust accumulation.
6. **AI-Based Solar Panel Orientation Platform** — In-progress dual-axis solar tracking rig using ESP32-S3, MG996R servos, INA219, LDR sensors, and OLED display focused on net energy benefit.
7. **Additional Engineering, CAD & Web Builds:**
   - **ESP32-CAM Face Detection Door Lock** — Embedded security & access-control exploration.
   - **Sleep Detection System** — Sensor-based intelligent monitoring concept.
   - **SolidWorks Mechanical Designs** — Personal 3D modelling and CAD component studies.
   - **Personal Website Development Projects** — Practice builds including *Lara Coffee and Creamery*, *HITECH AQUA*, and *Evergreen Academy*.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router, Turbopack)
- **Library:** [React](https://react.dev/) 19
- **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 & CSS custom properties
- **Icons:** [Lucide React](https://lucide.dev/) & custom inline brand SVGs
- **Typography:** Onest & Geist Mono (`next/font/google`)
- **Deployment:** [Vercel](https://vercel.com/)

---

## Local Setup

Prerequisites: **Node.js 24+** and **npm**.

```bash
git clone https://github.com/viswadharshanwork/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Verification Commands

```bash
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking (tsc --noEmit)
npm run build      # Create a production build
npm run check      # Run lint, typecheck, and build together
```

---

## Contact

- **Email:** [viswadharshanwork@gmail.com](mailto:viswadharshanwork@gmail.com)
- **GitHub:** [https://github.com/viswadharshanwork](https://github.com/viswadharshanwork)
- **LinkedIn:** [https://www.linkedin.com/in/viswa-dharshan-s-51038738b/](https://www.linkedin.com/in/viswa-dharshan-s-51038738b/)

---

## Credits

This project started from [JCodesMore's AI Website Cloner Template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT License), used as the initial Next.js starter framework and website inspection workflow during development. All portfolio identity, content, project documentation, generated project visuals, portrait photography, certificate PDF integrations, and custom components belong to Viswa Dharshan S.

Licensed under the [MIT License](LICENSE).
