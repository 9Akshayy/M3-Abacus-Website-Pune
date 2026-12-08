# M3 Abacus Academy Website 🧮✨

A full-stack web application for **M3 Abacus Academy** built with **React.js**, **Node.js (Express)**, and **Tailwind CSS**. Designed with high-conversion educational aesthetics, neuroscience-grounded curriculum details, an interactive Japanese Soroban simulator, children-centric student dashboard, real-time enquiry booking with confetti celebrations, an AI chatbot, and instant WhatsApp integration.

---

## 🌟 Key Features

1. **Brand Identity & Educational Theme**
   - Deep Royal Indigo (`#1e3a8a`), Golden Amber (`#f59e0b`), Emerald Teal (`#10b981`), and crisp Slate backgrounds.
   - Typography powered by Google Fonts: *Outfit* (display headlines) and *Plus Jakarta Sans* (body).
   - High-resolution imagery of children learning, holding abacus frames, and celebrating medals.

2. **Interactive Virtual Soroban Abacus (Live Playable Tool)**
   - 5-Rod Japanese Soroban with authentic 1 upper bead (Heaven bead, value 5) and 4 lower beads (Earth beads, value 1 each).
   - Clickable beads that slide to and from the reckoning beam.
   - Dynamic real-time calculation display.
   - Preset number buttons and interactive target challenges with confetti celebration!

3. **Cognitive Neuroscience & Brain Development**
   - Left Brain (Logic, Linear Math) vs. Right Brain (Photographic Memory, 3D Bead Visualization, Anzan).
   - Authentic pedagogical information detailing the 8 levels of Soroban arithmetic.
   - Comprehensive comparison between traditional rote school math and the M3 Abacus method.

4. **Interactive Student & Parent Learning Portal**
   - Interactive profile switcher with cheerful children photos (Aarav, Diya, Kabir).
   - Performance metrics: Mental Math Speed (seconds/sum), Accuracy, Daily Streak (🔥), and Total Sums Solved.
   - Flash Anzan Speed Sprint simulator with instant score feedback.
   - Honors & Badges showcase, upcoming live batch schedule, and cognitive mastery bars.

5. **Full-Featured Enquiry & Demo Class Booking Form**
   - Fields: Parent's Name, Child's Name, Age (4-14), Phone/WhatsApp, Email, Mode (Online Live vs. Offline Center), Preferred Slot, and Notes.
   - Validated on frontend & backend (`POST /api/enquiries`).
   - Persists data to `server/data/enquiries.json`.
   - On submission: triggers confetti burst, issues unique Booking Pass ID (e.g., `M3-ENQ-8203`), and generates an instant 1-click WhatsApp confirmation link.
   - Academy Staff Admin modal to view all submitted inquiries in real-time.

6. **Interactive AI Chatbot (AbacusGenie)**
   - Cheerful assistant available 24/7 in the bottom-right corner.
   - Intelligent FAQ responses covering fees, age criteria, curriculum levels, online/offline batches, and demo classes.
   - Quick suggested question pills and seamless WhatsApp escalation.

7. **Floating & Integrated WhatsApp Support**
   - Pulsing beacon floating WhatsApp badge in bottom-left corner.
   - Pre-filled message generator for quick inquiries across Hero, Courses, Enquiry Form, and Footer.

8. **Structured 8-Level Curriculum & Starter Kit**
   - Level 0 (Foundation) to Level 8 (Grandmaster Olympiad).
   - Details of physical student kit: 17-rod Soroban, 4 workbooks, flashcards, bag, timer pencil, and digital simulator app access.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Tailwind CSS, Lucide React Icons, Canvas Confetti, Vite.
- **Backend**: Node.js, Express, CORS, JSON file-based persistence.
- **Tools**: Concurrently (for unified dev workflow).

---

## 🚀 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Development Mode
Runs both the Express API server (port `5000`) and the Vite client (port `5173`) concurrently:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build & Execution
Build the optimized React frontend and serve via Node.js Express:
```bash
npm run build
npm start
```
Open [http://localhost:5000](http://localhost:5000) in your browser.

---

## 📡 API Endpoints

- `GET  /api/health` — Server health status.
- `GET  /api/courses` — Full list of academy courses and syllabus highlights.
- `GET  /api/testimonials` — Real parent reviews and ratings.
- `GET  /api/centers` — Academy learning centers (Online Global + Offline Campuses).
- `POST /api/enquiries` — Book a Free Demo Class and register parent inquiry.
- `GET  /api/enquiries` — Retrieve list of all registered student inquiries (for Academy Staff).
- `POST /api/chat` — AI Chatbot response engine with Abacus knowledge base.

---

© 2026 M3 Abacus Academy. All rights reserved.
