<div align="center">
  <img src="https://via.placeholder.com/150/000000/FFFFFF/?text=LeadPilot+AI" alt="LeadPilot AI Logo" width="150" height="150" style="border-radius: 20px; box-shadow: 0 4px 14px rgba(0,0,0,0.1); margin-bottom: 20px;" />
  
  <h1 style="margin: 0; font-size: 3em; font-weight: 800; letter-spacing: -1px;">LeadPilot AI 🚀</h1>
  <p style="font-size: 1.2em; color: #666;"><b>Next-Generation Intelligent Lead Management & Engagement Platform</b></p>
  
  <p>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" /></a>
    <a href="https://fastapi.tiangolo.com/"><img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi" alt="FastAPI" /></a>
    <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" /></a>
  </p>
</div>

---

## 🌟 Overview

**LeadPilot AI** is an advanced, AI-driven platform designed to supercharge your lead generation, qualification, and engagement pipelines. Built with industrial-grade architecture, it seamlessly integrates with Google Sheets, automates WhatsApp communication, and leverages Google GenAI to intelligently process and convert leads at scale.

## 🚀 Key Features

- 🧠 **AI-Powered Insights:** Automatically qualify and analyze leads using Google GenAI.
- 💬 **WhatsApp Automation:** Engage prospects instantly with intelligent WhatsApp workflows.
- 📊 **Google Sheets Sync:** Two-way synchronization with Google Sheets for effortless CRM management.
- ⚡ **High-Performance Backend:** Asynchronous processing with FastAPI and PostgreSQL.
- 🎨 **Modern Interface:** A sleek, responsive dashboard built with React, Vite, Tailwind CSS, and Framer Motion.

## 🛠️ Technology Stack

### **Frontend**
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS & Framer Motion
- **Icons:** Lucide React
- **Charts:** Recharts

### **Backend**
- **Framework:** FastAPI (Python)
- **Database:** PostgreSQL & SQLAlchemy ORM
- **AI Integration:** Google GenAI
- **Security:** Passlib, JWT (python-jose)
- **APIs:** Google Sheets API, WhatsApp API

## 📂 Project Structure

```text
LeadPilot AI/
├── backend/                  # FastAPI Backend Services
│   ├── app/                  # Core application logic
│   │   ├── api/              # API Endpoints
│   │   ├── core/             # Configuration and Security
│   │   ├── models/           # SQLAlchemy Database Models
│   │   ├── schemas/          # Pydantic Validation Schemas
│   │   └── services/         # Business Logic & Integrations
│   └── requirements.txt      # Python dependencies
└── frontend/                 # React Frontend Application
    ├── src/                  # UI Components and Pages
    ├── public/               # Static Assets
    ├── package.json          # Node dependencies
    └── tailwind.config.js    # Tailwind configuration
```

## 🏁 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- PostgreSQL Server

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Configure environment variables (create a `.env` file based on `.env.example`).
4. Start the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔐 Configuration Guides
Detailed guides for third-party integrations can be found in the backend directory:
- [Google Sheets Setup Guide](./backend/google_sheets_setup_guide.md)
- [WhatsApp Setup Guide](./backend/whatsapp_setup_guide.md)

---
<div align="center">
  <i>Designed with precision for modern sales teams.</i>
</div>
