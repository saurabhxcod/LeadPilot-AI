<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/rocket.svg" width="80" alt="LeadPilot AI Logo">
  
  <h1 align="center">LeadPilot AI</h1>

  <p align="center">
    <strong>An intelligent, autonomous lead management system engineered for high-performance sales teams.</strong>
  </p>

  <p align="center">
    <a href="#features">Features</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#tech-stack">Tech Stack</a>
  </p>
  
  <p align="center">
    <img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi" alt="FastAPI" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white" alt="Google GenAI" />
  </p>
</div>

---

## ✦ Vision

LeadPilot AI bridges the gap between raw data and actionable sales intelligence. Built with modern industrial design principles—**minimalism, function, and performance**—it orchestrates complex workflows across Google Sheets, WhatsApp, and internal CRMs using advanced generative AI.

## ✦ Key Features

| Capability | Description |
| :--- | :--- |
| **🤖 AI-Powered Intelligence** | Leverages Google GenAI to analyze leads, synthesize context, and propose next actions autonomously. |
| **📱 Omnichannel Comms** | Built-in WhatsApp and Email orchestration, ensuring leads are engaged where they are most active. |
| **📊 Sheets Synchronization** | Bidirectional real-time syncing with Google Sheets. Edit your sheet, update your CRM; edit your CRM, update your sheet. |
| **⚡ Real-Time Dashboard** | A buttery-smooth, framer-motion powered React interface giving you instantaneous insights into your pipeline. |
| **🔒 Enterprise Security** | Full OAuth2 + JWT implementation, bcrypt hashing, and rigid role-based access controls via FastAPI. |

## ✦ Architecture

Our stack is decoupled to ensure horizontal scalability and maintain absolute separation of concerns.

```mermaid
graph TD;
    Client[Client UI / React & Tailwind] -->|REST API| Gateway(FastAPI Gateway)
    Gateway --> Auth[Auth & Security]
    Gateway --> AI[GenAI Engine]
    Gateway --> Integrations[Third-Party Orchestrator]
    
    Integrations --> Sheets[(Google Sheets)]
    Integrations --> WhatsApp[(WhatsApp API)]
    
    AI -.-> Gemini(Google Gemini API)
    Auth --> DB[(PostgreSQL Database)]
```

## ✦ Tech Stack

**Frontend (The Glass Interface):**
*   **Core:** React 19 + TypeScript + Vite
*   **Styling:** Tailwind CSS + PostCSS
*   **Animation & Visualization:** Framer Motion + Recharts
*   **Icons:** Lucide React

**Backend (The Engine):**
*   **Framework:** FastAPI (Python)
*   **ORM & Database:** SQLAlchemy + PostgreSQL
*   **Authentication:** JWT (Python-Jose) + Passlib
*   **Integrations:** Google GenAI, Google API Client

## ✦ Quick Start

### 1. Clone & Core Setup

```bash
git clone https://github.com/your-username/leadpilot-ai.git
cd leadpilot-ai
```

### 2. Ignite the Engine (Backend)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
*(Ensure you have configured `.env`, `sheets_service_account.json` as per the setup guides).*

### 3. Launch the Interface (Frontend)

```bash
cd frontend
npm install
npm run dev
```

## ✦ Documentation

For deep-dives into specific modules, refer to our internal guides:
- [Google Sheets Integration Guide](backend/google_sheets_setup_guide.md)
- [WhatsApp Setup Architecture](backend/whatsapp_setup_guide.md)

---
<div align="center">
  <sub>Designed & Engineered for the Future of Sales.</sub>
</div>
