# ArenaFlow 2026: AI-Powered Stadium Command & Fan Concierge

Welcome to **ArenaFlow 2026**, a premium, GenAI-enabled stadium operations and tournament experience platform designed for the **FIFA World Cup 2026**. 

This platform leverages Generative AI to bridge the gap between stadium operations staff (organizers, security, volunteers) and incoming tournament fans, ensuring smooth crowd flows, real-time safety dispatches, step-free accessibility routing, and gamified eco-sustainability actions.

![ArenaFlow 2026 Operational Banner](fifa_stadium_banner.jpg)

---

## 🌟 Key Features

### 1. Stadium Command Center (Operations Dashboard)
* **Interactive Live Heatmap (HTML5 Canvas)**: Renders stadium outlines and simulates real-time crowd movement using an animated particle loop. Density color-coding dynamically reflects gate congestion.
* **GenAI Operations Advisor**: A conversational decision support console. Operators can query scenarios (e.g. `"simulate gate closure"`, `"optimize volunteer layout"`, `"draft weather advisory"`) to run predictive simulations, update digital billboards, and reallocate personnel on the fly.
* **Incident Intel & Auto-Dispatch**: Interactive incident logging and volunteer matching. AI recommendations assign the closest volunteers based on target skills (e.g., first aid, language translation).
* **Predictive Wait-Time Analytics**: Built with Chart.js to visualize live queue lengths and identify potential gate bottlenecks.

### 2. Fan Concierge Hub (Spectator Assistant)
* **Multilingual AI Assistant**: An interactive voice/text concierge supporting **English, Spanish, French, German, Arabic, and Japanese** with live wave simulation.
* **Interactive Seating Wayfinder**: Generates animated paths from stadium entries to specific seating sections, adapting routes dynamically for **Step-Free Accessibility (ADA)**.
* **Queue Optimizer**: Real-time tracker for concessions and merchandise stores, sorted by proximity to the fan's location.
* **World Cup Eco-Goal Challenge**: An interactive widget where fans can drag-and-drop a photo of their cup deposited into smart recycling bins. A computer vision AI model simulates validation to award "Eco-Points" redeemable for transit passes.

---

## 🛠️ Technology Stack
* **Structure & Routing**: HTML5 (Single Page Application architecture)
* **Style & Theme**: Vanilla CSS3 (Custom design system featuring premium glassmorphism, responsive grid layouts, and custom animations)
* **Core Logic**: Modern Vanilla JavaScript
* **Data Visualization**: Chart.js (via CDN)
* **Icons**: Lucide Icons (via CDN)

---

## 📂 File Structure
* [index.html](index.html): Main application template housing the sidebar and dynamic view containers.
* [index.css](index.css): Core design tokens, gradients, animations, and responsive layouts.
* [data-store.js](data-store.js): Centralized state, telemetry logs, and high-fidelity mock AI response engines.
* [app.js](app.js): Application bootstrapper, routing control, and stadium status synchronization.
* [command-center.js](command-center.js): Map rendering, crowd particles simulation, Chart.js integrations, and dispatch controllers.
* [fan-concierge.js](fan-concierge.js): Wayfinding logic, multilingual translation filters, concessions trackers, and recycling scanner simulation.

---

## 🚀 How to Run Locally

To spin up ArenaFlow 2026 on your machine:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/sireeshdalabanjan-a11y/challenge-4.git
   cd challenge-4
   ```

2. **Start a local development server**:
   If you have Node.js installed, you can use `http-server`:
   ```bash
   npx http-server ./
   ```
   Or use any other static server plugin (like VS Code Live Server).

3. **Open in browser**:
   Navigate to the local URL (default: `http://localhost:8080`) to interact with the dashboard.
