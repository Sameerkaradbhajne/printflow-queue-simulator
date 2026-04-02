<div align="center">
  <img src="public/images/logo.png" alt="PrintFlow Logo" width="120" />
  
  # 🖨️ PrintFlow Queue Simulator

  <p align="center">
    <strong>A high-fidelity visualization of the FIFO (First-In-First-Out) data structure, brilliantly disguised as a modern, premium Print Job Manager.</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-18.0-blue.svg?style=for-the-badge&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/Vite-5.0-646CFF.svg?style=for-the-badge&logo=vite" alt="Vite" />
    <img src="https://img.shields.io/badge/CSS3-Vanilla-1572B6.svg?style=for-the-badge&logo=css3" alt="Vanilla CSS" />
    <img src="https://img.shields.io/badge/License-MIT-success.svg?style=for-the-badge" alt="License" />
  </p>
  
  <br>

  ## 🌐 Live Access

  To view the PrintFlow Simulator directly in your browser:
  ### 🔗 **[Click Here for the Live Website Demonstration](https://printflow-queue-simulator.vercel.app/)**
</div>

---

## 📖 Table of Contents
1. [Overview](#-overview)
2. [Elite Features](#-elite-features)
3. [The Core Logic (FIFO)](#-the-core-logic-fifo)
4. [Component Architecture](#-component-architecture)
5. [Installation & Setup](#-installation--setup)
6. [Usage Guide](#-usage-guide)
7. [Future Roadmap](#-future-roadmap)

---

## 🔭 Overview

**PrintFlow** bridges the gap between abstract computer science concepts and tangible, frontend UI/UX design. Instead of a standard, academic array demonstration, PrintFlow packages the **First-In, First-Out (FIFO)** logic into a realistic, enterprise-grade virtual dashboard. 

It serves beautifully as a tool for students learning data structures, or as an inspiration piece for developers looking to build clean, modern React interfaces without relying on heavy CSS frameworks like Tailwind or Bootstrap.

---

## ✨ Elite Features

* **⏱️ Strict FIFO Engine:** True Enqueue (push to rear) and Dequeue (shift from front) operations managed by a custom `useQueue` React hook.
* **🎨 NaviStack-Inspired UI:** A premium white/green aesthetic featuring persistent sidebar navigation, CSS grid-based analytics, and highly polished, interactive states.
* **⚡ Dual-Action Processing:** Choose between manual dequeuing or the **Auto-Print Mode**, which simulates an asynchronous mechanical printer with a 1.5s delay ticker.
* **🔊 Auditory Feedback:** Zero-dependency synthetic notification chimes generated entirely via the native browser `Web Audio API`.
* **📁 Comprehensive Logs:** Completed queue items are systematically transferred to a permanent historical log record.
* **🌙 Dynamic Theming:** Instant, flicker-free toggling between Light and deep Dark Mode using CSS variables.
* **⌨️ Power-User Shortcuts:** Keyboard mapping for `Alt+A` (Add Job Focus) and `Alt+P` (Print Next Item).

---

## 🧠 The Core Logic (FIFO)

At the heart of the application is a custom React hook that mathematically enforces queue rules. Here is a high-level visualization of the flow:

```mermaid
graph LR
    A[New Job] -->|Enqueue| B(Rear of Queue)
    B --> C{Current Queue Array}
    C -->|Dequeue| D(Front of Queue)
    D --> E[Simulated Printer]
    E --> F[Completed Logs]

    classDef default fill:#f7f8fa,stroke:#166534,stroke-width:2px,color:#111827;
    classDef print fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;
    class E print;
```

* **Enqueue (Add Job):** `setQueue(prev => [...prev, newJob])` ensures items enter only from the back.
* **Dequeue (Print Job):** `setQueue(prev => prev.slice(1))` permanently excises the object at index `0`, returning it to the active printer component. 

---

## 🏗️ Component Architecture

PrintFlow is designed to be lightweight and fast. It intentionally avoids component bloat by utilizing a monolithic but highly structured approach.

```text
📦 printflow-simulator
 ┣ 📂 public
 ┃ ┗ 📂 images           # Generated logo and 3D idle states
 ┣ 📂 src
 ┃ ┣ 📂 hooks
 ┃ ┃ ┗ 📜 useQueue.js    # The mathematical FIFO data structure
 ┃ ┣ 📜 App.jsx          # Main UI view, state routing, and SVG icons
 ┃ ┣ 📜 index.css        # The complete, vanilla CSS Design System
 ┃ ┗ 📜 main.jsx         # React application entry point
 ┗ 📜 README.md
```

> [!TIP]
> **Why Vanilla CSS?** By dodging utility classes, the `index.css` file acts as a centralized design system. Changing `--primary-hover` instantly updates the aesthetic rules for the entire app.

---

## 🚀 Installation & Setup

Get PrintFlow running locally in under 60 seconds.

**Prerequisites:** Node.js (v18+)

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/printflow-simulator.git

# 2. Navigate into the directory
cd printflow-simulator

# 3. Install dependencies
npm install

# 4. Boot up the Vite dev server
npm run dev
```

Visit `http://localhost:5173` in your browser to interact with the frontend.

---

## 🖱️ Usage Guide

1. **Add a Job:** Type a document name (e.g., `Financial_Report.pdf`) into the Job Input field and click "Add to Queue". Watch the UI auto-assign a priority level.
2. **Print Manual:** Click the **Print Next (Dequeue)** button to process the chronologically oldest job. 
3. **Auto-Pilot:** Click **Auto-Print**. The system will now automatically listen for queued jobs and process them with a realistic delay until the queue hits 0.
4. **View History:** Navigate to the `Log Records` tab on the sidebar to view the timestamped list of all processed executions.

---

## 🔮 Future Roadmap

- [ ] Implement `localStorage` to persist queue state across browser reloads.
- [ ] Add drag-and-drop file upload simulation.
- [ ] Integrate an interactive chart library (like Recharts) into the Analytics tab.

<br>

<div align="center">
  <i>Developed with precision and design-focus. <br> Sameer Karadbhajne • 2026</i>
</div>
