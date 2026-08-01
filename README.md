# ⚡ ShaktiScribe — Smart Descriptor & Variation Engine

A fully responsive, mobile-first web application that leverages Google's Gemini AI framework to instantly transform raw manufacturing specifications into platform-optimized, copy-pasteable marketing descriptions for regional grassroots micro-enterprises (such as Himalayan food processing units).

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7)
![License](https://img.shields.io/badge/License-MIT-blue)
---

## 📚 Table of Contents

- [🌐 Live Application Deployment](#-live-application-deployment)
- [🛠️ Tech Stack Summary](#️-tech-stack-summary)
- [✨ Features](#-features)
- [📂 Project Structure](#-project-structure)
- [🔑 Environment Variables](#-environment-variables)
- [🚀 Running Locally](#-running-locally)
- [🧠 Prompt Engineering](#-prompt-engineering)
- [🗄️ Database Integration & Schema Architecture](#️-database-integration--schema-architecture)
- [🔒 Enterprise Security & Access Control Architecture](#-enterprise-security--access-control-architecture)
- [⚠️ Known Limitations](#️-known-limitations-on-free-tier-infrastructure)
- [🚀 Deployment & Cloud Infrastructure](#-deployment--cloud-infrastructure)
- [📄 License](#-license--attribution)
---

# 🌐 Live Application Deployment

- **Frontend (Vercel):** https://shaktiscribe.vercel.app
- **Backend API (Render):** https://shaktiscribe-backend.onrender.com

---

## 🛠️ Tech Stack Summary

- **Frontend:** React 18, Vite, React Router DOM (v6)
- **Styling & UI:** Tailwind CSS, Custom UI Component System (Buttons, Cards, Toasts, Modals, Loaders)
- **Backend Runtime:** Node.js with Express.js
- **Database Layer:** MongoDB Atlas with Mongoose ODM
- **Authentication:** JSON Web Tokens (JWT), BcryptJS, Passport.js (Google OAuth 2.0)
- **AI Engine:** Google GenAI (`gemini-3.1-flash-lite`)
- **Validation & Security:** Zod Schema Validation, Express Rate Limit, CORS
- **Deployment & Hosting:** Vercel (Frontend SPA Routing) & Render (Backend Web Service)

---

# ✨ Features

- 🤖 AI-powered product description generation
- 🎯 Dynamic prompt variation to reduce repetitive AI responses
- 🔐 JWT Authentication + Google OAuth Login
- 👤 Complete user data isolation
- 📝 Full CRUD operations on saved descriptions
- 📋 One-click copy to clipboard
- 🔍 Search and filter previous descriptions
- 🌙 Dark / Light theme support
- 📱 Fully responsive mobile-first interface
- 🛡️ Input validation using Zod
- 🚦 Authentication rate limiting
- ⚡ Modern reusable UI component system

---

# 📂 Project Structure

```text
ShaktiScribe-Smart-Descriptor-and-Variation-Engine/
│
├── backend/
│   ├── models/
│   │   ├── Description.js
│   │   ├── Message.js
│   │   └── User.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Dashboard.jsx
│   │   ├── History.jsx
│   │   ├── Home.jsx
│   │   └── Login.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── PROMPTS.md
├── schema-diagram.png
└── README.md
```

---

# 🔑 Environment Variables

To run the application locally or deploy it to cloud infrastructure, you need to configure environment variables for both the backend and frontend.

## Backend (`backend/.env`)

```env
# Server
PORT=5000

# MongoDB Atlas
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/shaktiscribe?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# Express Session
SESSION_SECRET=your_session_secret_key_here

# Gemini API
GEMINI_API_KEY=your_google_gemini_api_key

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret

# URLs
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:5000
```

### Where to obtain the Required Keys

*MONGO_URI*: Register at MongoDB Atlas, build a free cluster, and click Connect -> Connect your application.

*GEMINI_API_KEY*: Obtain for free at Google AI Studio.

*GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET*: Generated in the Google Cloud Console Credentials Page by creating an OAuth 2.0 Web Client.

---

## Frontend (`frontend/.env`)
Create a .env file in the frontend/ directory (or configure via Vercel Dashboard):

```env
VITE_API_URL=http://localhost:5000
```

### Production

```env
VITE_API_URL=https://shaktiscribe-backend.onrender.com
```
Production Note: On Vercel, set VITE_API_URL to your live Render backend URL: https://shaktiscribe-backend.onrender.com.

---

# 🚀 Running Locally

## 1️⃣ Backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create environment file

```bash
cp .env.example .env
```

Run the development server

```bash
npm run dev
```

The server engine will initialize and log

```text
🏁 [ShaktiScribe Secure Database Node] -> Connected to MongoDB successfully!

🚀 [ShaktiScribe Engine Room Running Securely on Port 5000]
```

---

## 2️⃣ Frontend

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run Vite

```bash
npm run dev
```

Application URL

```text
http://localhost:5173
```

---

## 🧠 Prompt Engineering

Prompt variations, evaluation results, and the final production prompt used with the Gemini API are documented in PROMPTS.md

---

## 🗄️ Database Integration & Schema Architecture 

### 📌 Database Choice: MongoDB Atlas (NoSQL Document Store)

For the **ShaktiScribe** application ecosystem, we selected **MongoDB NoSQL** integrated via the **Mongoose ODM (Object Data Modeling)** framework. This architectural decision was made because:

- **Schema Flexibility:** Product copy requirements for varied grassroots MSME sectors (like the *HimShakti Food Processing Unit*) contain highly dynamic parameters, variable layout options, and structural tags that naturally favor NoSQL's flexible, JSON-like document syntax over rigid SQL tables.
- **Rapid Scale Adaptability:** As the underlying generative context models expand, fields can be appended immediately to collection documents without introducing structural migration disruptions or runtime pipeline locks.

---

## 📊 Schema Configuration Blueprint Diagram

The following schema diagram illustrates the application's core MongoDB collection: *Descriptions*.

![ShaktiScribe MongoDB Schema](./schema-diagram.png)
---

## ⚙️ Setting Up the Cloud Database Connection

Provision a shared cluster instance sandbox using the **MongoDB Atlas Cloud Free M0 Tier**. Whitelist a sandbox network firewall mask rule (`0.0.0.0/0`) under cluster configuration.

Formulate an administrative alphanumeric password pair, construct a secure access path connection string, and drop it locally inside your secret environment configuration layout:

```env
MONGO_URI=mongodb+srv://shakti_admin:<password>@cluster0.xxxx.mongodb.net/shaktiscribe?retryWrites=true&w=majority
```

Boot up the local Node.js application process environment terminal loop (`npm run dev`) to bind active connections straight to the operational database.

## Database Models

- **User**
  - Authentication
  - Profile
  - OAuth Information

- **Description**
  - Product Information
  - Generated Marketing Copy
  - Owner Reference

- **Message**
  - Contact Form Submissions

---

# 🔒 Enterprise Security & Access Control Architecture

The platform enforces a multi-layered security strategy designed to protect user privacy, guard API endpoints, and ensure data integrity across production environments:

- **JWT Authentication:** Stateless token-based session management.
- **Google OAuth 2.0:** Secure third-party identity verification.
- **Password Hashing:** Salted password encryption using `bcryptjs`.
- **Protected Routes:** Express middleware guarding sensitive API endpoints.
- **Data Isolation:** User-level authorization restricting database access.
- **Input Validation:** Strict schema parsing and sanitation via `Zod`.
- **Rate Limiting:** IP-based flood protection on authentication routes.
- **CORS Policies:** Restricted domain origin access control.
- **Environment Security:** Secret key obfuscation via `.env` configuration.
---

## ⚠️ Known Limitations on Free Tier Infrastructure

Because **ShaktiScribe** is hosted on free-tier web hosting services, please keep the following operational constraints in mind:

1. **Render Backend Cold Starts (Inactivity Sleep):**
   * Render puts free web services to sleep after **15 minutes of inactivity**.
   * The first request (e.g., logging in or loading history) after the backend has been idle takes **30 to 60 seconds** while Render boots up the container instance.
   * *Mitigation:* The frontend application includes active loading states and button spinners (`"Connecting to Server..."`) to provide immediate feedback while the server wakes up.

2. **MongoDB Atlas Connection Limits:**
   * The free M0 MongoDB Atlas cluster supports a maximum of **500 concurrent connections**.

3. **Google Gemini API Rate Limits:**
   * The free-tier Gemini API key enforces a limit of **15 Requests Per Minute (RPM)**. Exceeding this limit will cause the backend to return a friendly `503 Service Unavailable` error prompting the user to wait a moment.
---

## 🚀 Deployment & Cloud Infrastructure

| Layer | Technology / Service | Deployment Platform |
| :--- | :--- | :--- |
| **Frontend UI** | React 18 + Vite + Tailwind CSS | **Vercel** |
| **Backend API** | Node.js + Express.js | **Render** |
| **Database** | MongoDB Atlas (Cloud NoSQL) | **MongoDB Cloud** |
| **AI Integration** | Google Gemini 3.1 Flash Lite API | **Google AI Studio** |
| **Authentication** | Passport.js (Google OAuth 2.0) + JWT | **Google Cloud Console** |

---

## 📄 License & Attribution

This project was developed as part of the **Technology Business Incubator (TBI) GUI Internship Program**. 

Licensed under the MIT License.

---


