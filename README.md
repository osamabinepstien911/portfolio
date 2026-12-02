# MD Minhaj — Personal Portfolio

[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.0_(Rolldown)-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL_Raymarching-black?logo=threejs)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15_ScrollTrigger-88CE02?logo=greensock&logoColor=black)](https://greensock.com/gsap/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-Edge_Runtime-F38020?logo=cloudflare)](https://workers.cloudflare.com/)
[![Lenis Scroll](https://img.shields.io/badge/Lenis-Smooth_Scroll-black)](https://github.com/darkroomengineering/lenis)

The personal portfolio of **MD Minhaj Uddin** — a Class 11 student at Gangni Pre Cadet and High School, working toward HSC 2028. It keeps the original black-hole portfolio design and uses it to share his education, interests and learning journey.

**Live site:** [osamabinepstien911.github.io/portfolio](https://osamabinepstien911.github.io/portfolio/)

---

## 🌟 Visual Tour & Interface Highlights

### 1. Raymarched Event Horizon & 3D Wireframe Globe
A custom GPU raymarched black hole accretion disk with relativistic Doppler beaming, dynamic inclination mouse parallax, and an interactive 3D Orbit exploration mode.
![3D Event Horizon Hero](public/screenshots/01-hero-accels.png)

### 2. About & Current Activity Deck
A personal introduction, education details and a three-card activity deck covering current focus, GitHub and interests.
![About & Current Activity](public/screenshots/02-engineering-telemetry.png)

### 3. Learning Journey & Interactive 2D Canvas Visualizers
A four-stage roadmap covering Class 11 foundations, everyday technology, deep space and science, and the road to HSC 2028.
![Learning Journey Roadmap](public/screenshots/03-evolution-roadmap.png)

### 4. Featured Explorations & Detail Views
Three interest areas—computers and technology, deep space and science, and gaming and digital creativity—presented in the original featured-work layout.
![Featured Explorations](public/screenshots/04-case-study-overview.png)

### 5. Learning Path & Principles
Each exploration opens into a step-by-step learning path, guiding principles and an honest snapshot of the current stage.
![Learning Path](public/screenshots/05-distributed-architecture.png)

### 6. 360° Cylindrical Capabilities Deck
A trigonometric 3D orbital cylinder displaying interests and learning areas, with continuous auto-rotation and touch/wheel drag navigation.
![360 Degree Interests Cylinder](public/screenshots/06-skills-360-deck.png)

### 7. Cosmic Monolith Message Beacon & Flight Sequencer
A glassmorphic contact form with a signal-integrity gauge and a rocket-launch send sequence.
![Cosmic Monolith Transponder](public/screenshots/07-contact-monolith.png)

---

## ⚡ Core Engineering Capabilities & Innovations

### 🪐 1. Raymarched WebGL Accretion Disk (`ThreeBackground.jsx`)
- **Custom GLSL Shader Pipeline:** Volumetric raymarching for black hole gravitational lensing, dynamic Doppler color shifting, differential accretion disk rotation, and procedural starlight dust.
- **Hardware-Adaptive Performance:** Adjusts raymarching steps based on `navigator.hardwareConcurrency` and `navigator.deviceMemory`.
- **Zero-Overhead Viewport Throttling:** Pauses the render loop when the hero is off screen.
- **Interactive OrbitControls Mode:** Double-click to enter an orbit camera mode with bloom post-processing.

### 📐 2. Editorial Detail Modal (`ProjectModal.jsx`)
- **Three-Tab Layout:** Overview and gallery, learning path, and current status.
- **Accessibility & Focus Trapping:** Keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), ARIA modal semantics, and Lenis scroll-lock prevention.

### 🌐 3. Cloudflare Edge Serverless Worker (`src/worker.js`)
- **Unified Edge Runtime:** Serves static assets and API routes from one Worker.
- **Resend Email Endpoint (`/api/send-email`):** Validates payloads, sanitizes HTML and dispatches messages through Resend. The recipient is configured with the `CONTACT_EMAIL` environment variable.
- **GitHub Telemetry (`/api/github-stats`):** Edge-cached GitHub profile stats with rate-limit fallbacks.

### 🌀 4. 360° Cylindrical Interests Deck (`Skills.jsx`)
- **Trigonometric Orbit Math:** Cards are positioned along a virtual cylinder using `X = sin(θ)`, `Z = cos(θ)`.
- **Dynamic Depth Hierarchy:** Front cards stay sharp while background cards scale down and blur.
- **Multi-Input Controls:** Supports touch drag, mouse dragging, trackpad wheel and auto-rotation.

### 🔊 5. Procedural Audio Synthesis (`useAudio.js`)
- **Zero External Audio Assets:** Uses the Web Audio API for hover and click sounds.
- **Autoplay Compliance:** Audio starts only after the first user gesture.

### 📜 6. Virtual Momentum Scroll & Section Snapping
- **Lenis + GSAP Sync:** Lenis smooth scrolling is driven by GSAP's ticker.
- **GSAP Observer Snapping (`usePageTransitions.js`):** Section-to-section navigation with cooldown locks.

---

## 🛠️ Technology Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19.2** | Component tree and UI state |
| **Build Tooling** | **Vite 8.0 (Rolldown)** | Dev server and production bundling |
| **Edge Infrastructure** | **Cloudflare Workers** | Static assets and serverless endpoints |
| **3D & Shaders** | **Three.js (r184)** | GLSL raymarching and post-processing |
| **Motion & Dynamics** | **GSAP 3.15 + Observer** | Reveals and route transitions |
| **Smooth Scrolling** | **Lenis 1.3** | Virtual momentum scrolling |
| **Typography & Icons** | **Inter & Space Mono** | Editorial typography and inline SVGs |
| **Email Gateway** | **Resend API** | Contact form delivery |

---

## 📂 Repository Structure

```text
portfolio/
├── public/                        # Static edge assets
│   ├── screenshots/               # UI documentation screenshots
│   ├── MD_Minhaj_Uddin_Resume.pdf # Personal resume
│   ├── favicon.svg                # Vector brand favicon
│   └── og-image.jpg               # OpenGraph social share card
├── src/
│   ├── assets/                    # Exploration visuals & portrait
│   ├── components/
│   │   ├── About.jsx              # Bio & activity section
│   │   ├── Contact.jsx            # Contact form & flight animation
│   │   ├── CustomCursor.jsx       # Lunar phase cursor
│   │   ├── EngineeringTelemetry.jsx# Current activity & profile cards
│   │   ├── Footer.jsx             # Footer links
│   │   ├── Hero.jsx               # Hero typography & globe trigger
│   │   ├── HeroGlobeButton.jsx    # Holographic canvas globe
│   │   ├── Layout.jsx             # Shell, canvases & reveals
│   │   ├── MaskedTitle.jsx        # Laser-wipe headline
│   │   ├── Navbar.jsx             # Glass dock navigation
│   │   ├── Preloader.jsx          # System initialization HUD
│   │   ├── ProjectModal.jsx       # Exploration detail modal
│   │   ├── Skills.jsx             # 360° interests orbital deck
│   │   ├── ThreeBackground.jsx    # GLSL black hole
│   │   ├── ThreeStarfield.jsx     # Twinkling 3D starfield
│   │   ├── Timeline.jsx           # Learning journey carousel
│   │   ├── TimelineVisualizers.jsx# 2D canvas visualizers
│   │   ├── Work.jsx               # Featured explorations grid
│   │   └── shaders.js             # GLSL raymarching code
│   ├── hooks/                     # Audio, scroll and transition hooks
│   ├── styles/                    # Modular CSS architecture
│   ├── worker.js                  # Cloudflare Worker entry point
│   ├── App.jsx                    # React Router configuration
│   ├── index.css                  # Master stylesheet orchestrator
│   └── main.jsx                   # React 19 root bootstrap
├── wrangler.jsonc                 # Cloudflare Worker configuration
└── vite.config.js                 # Vite and local API configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v20.0.0` or higher (Node 22 LTS recommended)
- **npm**: `v10.0.0` or higher
- **Cloudflare Wrangler** (optional, for local edge preview)

### Installation

```bash
git clone https://github.com/osamabinepstien911/portfolio.git
cd portfolio
npm install
```

### Environment Configuration
Create a `.dev.vars` file for local email testing:

```env
RESEND_API_KEY=re_your_resend_api_key_here
CONTACT_EMAIL=your_recipient_email_here
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Production Build & Edge Deployment

```bash
npm run build
```

This generates:
- `dist/portfolio/index.js` (compiled Worker with `/api/*` routes)
- `dist/client/` (chunked React application and static assets)

Preview and deploy with Wrangler:

```bash
npm run preview
npm run deploy
```

Set the contact recipient and Resend key as Cloudflare secrets/environment variables:

```bash
wrangler secret put RESEND_API_KEY
wrangler secret put CONTACT_EMAIL
```

---

## 👤 About

**MD Minhaj Uddin**
*Class 11 Student • HSC 2028*

- **School:** Gangni Pre Cadet and High School
- **Location:** Gangni, Meherpur, Bangladesh
- **Interests:** Technology, computers, deep space, science, gaming and digital creativity
- **GitHub:** [@osamabinepstien911](https://github.com/osamabinepstien911)

---

<div align="center">
  <sub>© 2026 MD Minhaj. Built with curiosity and a love of learning.</sub>
</div>