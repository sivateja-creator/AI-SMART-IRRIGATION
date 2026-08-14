# AI-Powered Smart Irrigation & Plant Health Prediction System
**B.Tech Artificial Intelligence & Data Science — Tinkering Lab Practicum**

A complete, responsive web application for demonstrating an innovative AI-powered smart irrigation and plant health prediction prototype using simulated IoT sensor telemetry, machine learning classification, automated water pump control, and water conservation analytics.

---

## 🌟 Key Features

1. **Interactive Live AI Demonstration Station**:
   - Real-time simulated sensor cluster: **Soil Moisture (VWC %)**, **Ambient Temperature (°C)**, **Relative Humidity (% RH)**, and **Plant Health Risk Score**.
   - Dynamic botanical SVG bio-twin with responsive wilting states, active water droplet flow, and soil saturation indicators.
   - 5V optocoupled relay and mini DC submersible pump actuation with live flow indicators.
   - Explainable AI (XAI) diagnosis card with real-time reasoning and Decision Tree logic trace.

2. **Automated 25–30s Project Demo Cycle**:
   - One-click end-to-end guided presentation running through:
     1. Baseline soil condition
     2. High temperature & rapid moisture depletion
     3. Decision Tree classification (`IRRIGATION REQUIRED`)
     4. ESP32 relay trigger
     5. DC pump active water delivery
     6. Soil hydration recovery & automatic shutoff
     7. Water conservation tally and celebration.

3. **Judges & Faculty Presentation Mode**:
   - Dedicated high-contrast presentation overlay featuring:
     - Executive Problem & Solution summary
     - Live synchronized sensor telemetry & AI decision HUD
     - Target Hardware Budget (< ₹1,500)
     - Viva Q&A Cheat Sheet with technical answers to common lab questions.

4. **Multi-Channel Time-Series Telemetry Charts**:
   - Chart.js real-time rolling graph tracking Soil Moisture, Ambient Temperature, Humidity, and AI Trigger Threshold line with channel toggles and pause/resume.

5. **Machine Learning Model & Agronomy Dataset**:
   - 20-row sample training dataset with search, target filter, pagination, and CSV export.
   - Supervised classification metrics: **92.4% Accuracy**, **90.8% Precision**, **91.5% Recall**, **90.9% F1-Score**.
   - Interactive $2 \times 2$ Confusion Matrix and visual CART Decision Tree logic.
   - Python FastAPI and ESP32 MicroPython connection code snippets.

6. **Hardware Schematics & BOM (Bill of Materials)**:
   - Interactive circuit explorer for ESP32, Capacitive Soil Moisture Sensor v1.2, DHT11, 5V Relay, Mini Submersible Pump, and Power Source.
   - Itemized budget table totaling **₹1,320** against target budget under **₹1,500**.

7. **Tinkering Lab & Project Team Showcase**:
   - Core learning pillars (Innovation, IoT, ML, Teamwork, Sustainability).
   - 4 editable team member profile cards.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation & Local Run
```bash
# Navigate to the project directory
cd smart-irrigation-ai

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Open your browser at `http://localhost:5173` to explore the application!

### Production Build
```bash
npm run build
```

---

## 🛠️ Tech Stack
- **Frontend Framework**: React 18+ / React 19
- **Bundler & Dev Server**: Vite
- **Styling**: Vanilla CSS Design Tokens, Glassmorphism, CSS Animations
- **Charts & Visualization**: Chart.js & React-Chartjs-2
- **Icons**: Lucide React
- **Celebration Effects**: Canvas Confetti & Web Audio API Synthesizer

---

## 📋 Hardware Bill of Materials (BOM)

| Component | Role | Est. Cost (₹) |
| :--- | :--- | :---: |
| ESP32 NodeMCU Board | Dual-core Wi-Fi/BLE Microcontroller | ₹350 |
| Capacitive Soil Moisture Sensor v1.2 | Corrosion-Resistant Soil Dielectric Probe | ₹250 |
| DHT11 Sensor | Digital Ambient Temp & Humidity Sensor | ₹50 |
| 5V 1-Channel Relay Module | Optocoupled High-Current Switch | ₹70 |
| 3-6V Mini Submersible DC Pump | Drip Irrigation Water Delivery | ₹150 |
| Flexible Silicone Drip Tubing (1.5m) | Hydraulic Conduit | ₹50 |
| Breadboard + DuPont Jumper Wires (40 pcs) | Prototyping Interconnects | ₹150 |
| Status LEDs & Active Piezo Buzzer | Audio/Visual Diagnostics | ₹50 |
| 5V 2A Regulated Power Supply / USB | Power Source | ₹100 |
| Pot Chassis, Base & Reservoir | Mounting Rig | ₹100 |
| **Total Estimated Budget** | **Target: Under ₹1,500** | **~₹1,320** |

---

## 🎓 Academic Lab Credits
- **Program**: Bachelor of Technology (B.Tech) in Artificial Intelligence & Data Science
- **Course**: Tinkering & Innovation Laboratory Practicum
- **Project Title**: *AI-Powered Smart Irrigation & Plant Health Prediction System*
