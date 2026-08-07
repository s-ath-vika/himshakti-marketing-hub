# ⚡ ShaktiScribe — Smart Descriptor & Variation Engine

A fully responsive, mobile-first web application that leverages Google's Gemini AI framework to instantly transform raw manufacturing specifications into platform-optimized, copy-pasteable marketing descriptions for regional grassroots micro-enterprises.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7)

---

## 🔗 Live Application & Repository Links

- **Live Public Application (Vercel):** [https://shaktiscribe.vercel.app](https://shaktiscribe.vercel.app)
- **GitHub Source Code Repository:** [https://github.com/s-ath-vika/ShaktiScribe-Smart-Descriptor-and-Variation-Engine](https://github.com/s-ath-vika/ShaktiScribe-Smart-Descriptor-and-Variation-Engine)
- **Live Backend API (Render):** [https://shaktiscribe-backend.onrender.com](https://shaktiscribe-backend.onrender.com)
---
## 📸 Application Screenshots & Key Workflows

### 1. Login Portal (Authentication Gate)
![Login Portal Page](./screenshots/login-portal.png)
*Figure 1: Authentication Gate supporting dual-mode verification via local JWT credentials and 1-Click Google OAuth 2.0 integration.*

### 2. Operations Dashboard Workspace
![Operations Dashboard](./screenshots/dashboard-workspace.png)
*Figure 2: Primary operator workspace featuring dynamic product attribute parameters, SKU specifications, and marketing context tone selectors.*

### 3. AI Product Description Generation
![AI Product Description Output](./screenshots/ai-generation-output.png)
*Figure 3: Live execution of the Google Gemini AI copywriting pipeline generating market-ready, variation-seeded copy for HimShakti product lines.*


### 4. Saved Logs (User-Isolated Historical Ledger)
![Saved Brand Catalogs History](./screenshots/saved-logs-history.png)
*Figure 4: Historical ledger displaying user-isolated saved descriptions, localized Indian date formatting, clipboard copy utilities, and full CRUD operations.*

---

## ✨ Key Features & Capabilities

- **AI-Powered E-Commerce Copy Generation:** Integrates Google's Gemini LLM engine to transform raw ingredient lists and manufacturing specs into platform-optimized Amazon/marketplace listing descriptions tailored for HimShakti micro-enterprises.
- **Dynamic Contextual Tone Selector:** Offers a 3-tier brand positioning selector (**Premium**, **Traditional**, and **Health-Focused**) to adjust the narrative hook and vocabulary according to target audience segments.
- **Variation Seed Engine:** Employs dynamic generation seeds to guarantee non-repetitive, unique outputs on every compilation cycle for the same product inputs.
- **In-Place Output Editing & Live Recompilation:** Allows operators to directly refine and edit the AI-generated copywriting text inside an interactive workspace before saving.
- **Editable Redirect from Saved Logs:** Provides an **"Edit Copy"** action on saved historical logs that pre-fills the Dashboard workspace, letting users modify, regenerate, and update existing entries effortlessly.
- **User-Isolated Database Architecture:** Enforces strict multi-tenant user isolation where each logged-in operator can exclusively view, manage, search, and delete their own saved catalog records.
- **Full CRUD Catalog Ledger:** Enables seamless creating, reading, updating, searching, and safe deletion (with confirmation modal dialogs) of catalog assets stored in MongoDB Atlas.
- **Multi-Method Authentication Gate:** Supports standard email/password registration alongside 1-Click **Google OAuth 2.0** verification for fast, passwordless staff onboarding.
- **Home Page Sample & Feature Showcase:** Allows users to preview sample HimShakti catalog copy directly from the home landing page and redirect them seamlessly into editing workflows.
- **Dynamic Theme Mode Switcher:** Features a smooth, custom toggle switch to swap instantly between Dark and Light visual layout modes across desktop and mobile devices.
- **Responsive Mobile-First Interface:** Optimized layout with smooth hamburger navigation, Toast feedback notifications, and active connection loading spinners during server cold-starts.

---

## 🛠️ Tech Stack & Architecture Rationale

### 1. Frontend Layer
* **Technologies:** React 18, Vite, Tailwind CSS, React Router DOM (v6).
* **Why Chosen:** * **Vite + React:** Provides lightning-fast Hot Module Replacement (HMR) and optimized build bundling for a seamless Single Page Application (SPA) experience.
  * **Tailwind CSS:** Enables rapid, utility-first styling with built-in dark/light mode support, ensuring full mobile responsiveness without heavy CSS overhead.
  * **React Router DOM:** Powers client-side routing, protected routes, and seamless page transitions without full browser reloads.

### 2. Backend Layer
* **Technologies:** Node.js, Express.js, JWT, BcryptJS, Passport.js (Google OAuth 2.0), Zod, Express Rate Limit.
* **Why Chosen:**
  * **Node.js & Express:** Lightweight, asynchronous event-driven runtime ideal for handling concurrent I/O requests between the frontend, MongoDB, and Gemini AI.
  * **JWT & BcryptJS:** Ensures secure, stateless session authentication with salted password hashing.
  * **Zod & Express Rate Limit:** Enforces strict server-side request payload validation and protects authentication endpoints against brute-force attacks.

### 3. Database Layer
* **Technology:** MongoDB Atlas (NoSQL Cloud Database) with Mongoose ODM.
* **Why Chosen:**
  * **Schema Flexibility:** E-commerce catalog descriptions contain dynamic specifications, variable layout options, and structural tags that naturally favor JSON-like document syntax over rigid relational tables.
  * **Rapid Scale Adaptability:** Fields can be appended or modified on the fly without database migration downtimes.

#### 🗄️ Collections Structure (3 Dedicated Collections):
1. **`users` Collection:** Stores registered staff credentials (`username`, `fullName`, `email`, `password`) for authentication and session management.
2. **`descriptions` Collection:** Primary catalog ledger storing generated marketing copy (`name`, `ingredients`, `weight`, `features`, `tone`, `generatedText`) linked directly to the creator via `createdBy` (`User` ObjectId) for strict user data isolation.
3. **`messages` Collection:** Stores user contact inquiries (`name`, `email`, `message`) submitted through the platform's support channel.

### 4. Artificial Intelligence (AI) Layer
* **Technology:** Google GenAI SDK (`gemini-3.1-flash-lite`).
* **Why Chosen:**
  * High-speed, cost-effective LLM inference capable of generating highly creative, keyword-rich e-commerce listing copy tailored to specific regional brand contexts (HimShakti).
  * Supports dynamic variation seeds to eliminate repetitive outputs across sequential generations.

### 5. Hosting & Deployment Infrastructure
* **Technologies:** Vercel (Frontend SPA) & Render (Backend Web Service).
* **Why Chosen:**
  * **Vercel:** Optimized for React SPA hosting with automated Edge CDN deployments directly from GitHub pushes and client-side route rewrites.
  * **Render:** Provides containerized Node.js environment hosting with seamless environment variable management and automatic continuous integration (CI/CD) pipelines.

---

## ⚙️ Local Setup & Installation Guide

Follow these step-by-step instructions to clone the repository, configure local environment variables, and run both the frontend and backend servers simultaneously on your local machine.

### 1. Prerequisites
Ensure you have the following tools installed locally:
* **Node.js** (v18.x or higher)
* **npm** (v9.x or higher)
* **Git**

### 2. Clone the Repository
Open your terminal and clone the repository to your local workspace:

```bash
git clone https://github.com/s-ath-vika/ShaktiScribe-Smart-Descriptor-and-Variation-Engine.git
cd ShaktiScribe-Smart-Descriptor-and-Variation-Engine
```
### 3. Environment Variables Configuration 
Both the `backend` and `frontend` directories contain `.env.example` template files. You need to copy these templates to create your active `.env` files.

#### A. Backend Environment Setup (`backend/.env`)
Navigate into the `backend/` directory and create your `.env` file from the provided blueprint:

```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and fill in your private service credentials:

- **`MONGO_URI`**: Obtain from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (*Database → Connect → Drivers*).
- **`JWT_SECRET`**: Replace with custom secret phrases for session encryption.
- **`GEMINI_API_KEY`**: Obtain for free from [Google AI Studio](https://aistudio.google.com/?authuser=1).
- **`GOOGLE_CLIENT_ID`** **&** **`GOOGLE_CLIENT_SECRET`**: Obtain from [Google Cloud Console](https://console.cloud.google.com/?authuser=1) under *APIs & Services → Credentials* (OAuth 2.0 Web Client).

#### B. Frontend Environment Setup (`frontend/.env`)
Open a second terminal window, navigate into the `frontend/` directory, and create your `.env` file:

```bash
cd frontend
cp .env.example .env
```
The default `VITE_API_URL=http://localhost:5000` inside `frontend/.env` is pre-configured for local testing and requires no changes for local development.

### 4. Running the System Locally
Run both the backend API server and frontend Vite client simultaneously in separate terminal windows.

#### Step 1: Start the Backend Server

In your first terminal window (inside `backend/`):

```bash
# Install backend dependencies
npm install

# Start the Node/Express server with hot reload
npm run dev
```

*The server will start and output:*

```bash
🏁 [ShaktiScribe Secure Database Node] -> Connected to MongoDB successfully!
🚀 [ShaktiScribe Engine Room Running Securely on Port 5000]
```

#### Step 2: Start the Frontend Portal
In your second terminal window (inside `frontend/`):

```bash
# Install frontend dependencies
npm install

# Start the Vite development server
npm run dev
```
*Vite will compile and serve the web interface locally at:*

```bash
http://localhost:5173
```

### 5. Verifying Local Setup

1. Open `http://localhost:5173` in your web browser.
2. Register a new staff account or sign in with Google OAuth.
3. Generate a sample product description on the Dashboard to test the Gemini AI integration and MongoDB database persistence.

---

## 🔌 REST API Documentation

Base API URL: `https://shaktiscribe-backend.onrender.com/api`  
*Protected endpoints require an `Authorization: Bearer <token>` header.*

### 1. Authentication Endpoints

#### `POST /auth/register` — Register User
* **Access:** Public *(Rate-limited: 5 req / 15 mins)*
* **Request Body:**
  ```json
  {
    "username": "sath123",
    "fullName": "Sathvika Kolamudi",
    "email": "sathvika@example.com",
    "password": "securePassword123"
  }
  ```
* **Response (201 Created):**
  ```JSON
  { "message": "Staff user account initialized successfully!" }
  ```
  
#### `POST /auth/login` — User Authentication
* **Access:** Public (Rate-limited: 5 req / 15 mins)
* **Request Body:**
  ```JSON
  {
  "email": "sathvika@example.com",
  "password": "securePhbcweyurd123"
  }
  ```
* **Response (200 OK):**
  ```JSON
  {
  "message": "Authentication success.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "user": {
    "id": "66b3f...",
    "username": "sath123",
    "fullName": "Sathvika Kolamudi",
    "email": "sathvika@example.com"
    }
  }
  ```
  
#### `GET /auth/google` — Google OAuth 2.0 Entry
* **Access:** Public
* **Description:** Redirects user to Google OAuth consent screen for 1-click authentication.

#### `GET /auth/google/callback` — Google OAuth Callback
* **Access:** Public
* **Description:** Handles Google OAuth authorization code exchange, signs a JWT token, and redirects back to the frontend with session URL parameters.

### 2. AI Generation Endpoint

#### `POST /ai/generate-description` — Generate AI Product Description
* **Access:** Protected (Bearer Token)
* **Request Body:**
  ```JSON
  {
    "name": "Himalayan Pink Salt",
    "ingredients": "Raw Organic Pink Rock Salt",
    "weight": "500g",
    "features": "Pure mountain mineral rich",
    "tone": "Premium"
  }
  ```
* **Response (200 OK):**
  ```JSON
  {
    "text": "Elevate your culinary creations with HimShakti's Himalayan Pink Salt. Hand-harvested from pristine mountain rocks, this mineral-rich salt offers a delicate flavor profile..."
  }
  ```

### 3. Catalog Ledger CRUD Endpoints

#### `GET /descriptions` — Get User Saved Catalogs
* **Access:** Protected (Bearer Token)
* **Description:** Retrieves all saved brand asset records belonging exclusively to the authenticated user.
* **Response (200 OK):**
  ```JSON
  [
    {
      "_id": "66b4a...",
      "name": "Himalayan Pink Salt",
      "tone": "Premium",
      "generatedText": "Elevate your culinary creations...",
      "createdBy": "66b3f...",
      "createdAt": "2026-08-07T14:30:00.000Z"
    }
  ]
  ```
 
#### `GET /descriptions/:id` — Get Single Catalog Record
* **Access:** Protected (Bearer Token)
* **Description:** Fetches a specific catalog document matching the target MongoDB ObjectId.
* **Response (200 OK):** Returns single document object or 404 Not Found. 

#### `POST /descriptions` — Save New Catalog Asset
* **Access:** Protected (Bearer Token)
* **Request Body:**
  ```JSON
  {
    "name": "Himalayan Pink Salt",
    "ingredients": "Raw Organic Pink Rock Salt",
    "weight": "500g",
    "features": "Pure mountain mineral rich",
    "tone": "Premium",
    "generatedText": "Elevate your culinary creations..."
  }
  ```
* **Response (201 Created):** Returns the newly created Mongoose document object.

#### `PUT /descriptions/:id` — Update Saved Catalog Asset
* **Access:** Protected (Bearer Token)
* **Request Body:** Object containing updated field key-value pairs.
* **Response (200 OK):* Returns the modified document.

#### `DELETE /descriptions/:id` — Delete Catalog Asset
* **Access:** Protected (Bearer Token)
* **Response (204 No Content):** Empty body confirming successful removal.

#### `GET /descriptions/search?q=keyword` — Search User Catalogs
* **Access:** Protected (Bearer Token)
* **Description:** Case-insensitive regex search matching product name or ingredients across user's records.
* **Response (200 OK):** Array of matching user records filtered by name or ingredients.

### 4. Public Support Endpoint

#### `POST /messages` — Submit Inquiry
* **Access:** Public
* **Request Body:**
  ```JSON
  {
  "name": "Visitor",
  "email": "visitor@example.com",
  "message": "Inquiry text..."
  }
  ```
* **Response (201 Created):**
  ```JSON
  {
  "message": "Inquiry dispatches forwarded cleanly!"
  }
  ```

---

## 📂 Architecture & Folder Structure

The repository is organized into a clean full-stack decoupling with separate `backend/` and `frontend/` service boundaries.

```text
ShaktiScribe-Smart-Descriptor-and-Variation-Engine/
│
├── backend/                        # Node.js / Express REST API Service (Deployed on Render)
│   ├── models/                     # Mongoose Schema Definitions
│   │   ├── Description.js          # Catalog ledger model with user isolation fields
│   │   ├── Message.js              # Support contact inquiry model
│   │   └── User.js                 # User identity & credential model
│   ├── .env.example                # Backend environment blueprint template
│   ├── package-lock.json               
│   ├── package.json
│   └── server.js                   # Central Express REST API routes, AI engine & auth middleware
│
├── frontend/                       # React 18 / Vite SPA Client (Deployed on Vercel)
│   ├── src/
│   │   ├── components/             # Modular UI Design System
│   │   │   ├── ui/                 # Reusable UI primitives
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Toast.jsx
│   │   │   │   └── index.js
│   │   │   ├── ErrorBoundary.jsx   # Error containment boundary wrapper
│   │   │   ├── Card.jsx            # Reusable card component
│   │   │   ├── Footer.jsx          # Live stack & footer navigation
│   │   │   ├── Hero.jsx            # Home landing hero section
│   │   │   └── Navbar.jsx          # Theme switch toggle & dynamic green @username badge
│   │   ├── pages/                  # Page-level route views
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Dashboard.jsx       # Interactive AI generator workspace
│   │   │   ├── History.jsx         # User-isolated saved brand catalog ledger
│   │   │   ├── Home.jsx
│   │   │   └── Login.jsx           # Portal login / registration gate
│   │   ├── App.jsx                 # Client SPA routes & state authorization provider
│   │   └── main.jsx
│   ├── .env.example                # Frontend environment blueprint template
│   ├── vercel.json                 # Vercel SPA routing rewrite configuration
│   └── vite.config.js
│
├── screenshots/                    # Documentation UI flow screenshots
│   ├── login-portal.png
│   ├── dashboard-workspace.png
│   ├── ai-generation-output.png
│   └── saved-logs-history.png
│
├── PROMPTS.md                      # AI prompt engineering templates & generation constraints
├── schema-diagram.png              # MongoDB entity-relationship schema visual diagram
└── README.md                       # Comprehensive capstone documentation
```

### 🧱 Architectural Highlights
* **Decoupled Frontend / Backend Separation:** The React frontend SPA (`frontend/`) and the Express REST API backend (`backend/`) run as independent web services, allowing isolated CI/CD deployments on Vercel and Render.
* **Dedicated Client SPA Rewrites:** Client-side routing is handled via `frontend/vercel.json` rewrites, ensuring browser reloads on protected pages (like `/history` or `/dashboard`) resolve smoothly without triggering `404 Not Found` errors.
* **Multi-Tenant User Isolation:** Database queries enforce ownership verification using JWT tokens, linking saved catalog entries directly to the `createdBy` `User` ObjectId.

---

## ⚠️ Known Limitations & Future Roadmap

### 1. Free-Tier Infrastructure Constraints
Because **ShaktiScribe** is deployed on free-tier cloud infrastructure, please keep the following operational constraints in mind:

* **Render Backend Cold Starts (Inactivity Sleep):**
  * Render puts free web services to sleep after **15 minutes of inactivity**.
  * The first request (e.g., logging in or loading history) after the server has been idle takes **30 to 60 seconds** while Render spins up the container instance.
  * *Mitigation:* The frontend client includes active loading states and button spinners (`"Connecting to Server..."`) to provide immediate visual feedback while the server wakes up.
* **MongoDB Atlas Connection Pool Limits:**
  * The free M0 MongoDB Atlas cluster supports a maximum of **500 concurrent connections**.
* **Google Gemini API Rate Limits:**
  * The free-tier Gemini API key enforces a limit of **15 Requests Per Minute (RPM)**. Exceeding this threshold triggers a graceful `503 Service Unavailable` error prompting the user to wait briefly before retrying.

---

### 2. Current Features Not Yet Built (Planned Roadmap)
* **Direct Amazon / E-Commerce API Export:** Automatically publishing compiled marketing descriptions directly to Amazon Seller Central or Shopify stores via official seller APIs.
* **Multilingual Translation Engine:** Generating product copy in regional languages (e.g., Hindi, Garhwali, Pahari) to cater to local Indian distribution channels.
* **Bulk SKU CSV Import / Batch Generation:** Allowing enterprise operators to upload a CSV file containing hundreds of product attributes and generate descriptions in batch.
* **Image-to-Description Vision Processing:** Incorporating Gemini Vision to automatically extract product attributes directly from uploaded product packaging images.

---

## 👏 Credits & Acknowledgements

### 🏫 Academic & Internship Guidance
* **Technology Business Incubator — Graphic Era University (TBI-GEU):** Special gratitude to the mentorship team and coordinators of the Summer Internship Program (SIP 2026) for laying out the MSME project briefs, SOP guidelines, and technical curriculum.

### 🤖 AI Tools & Development Assistance
In alignment with TBI-GEU's Academic Integrity & AI Policy, AI tools were utilized transparently throughout the development process:
* **Google Gemini AI (`gemini-3.1-flash-lite`):** Integrated into the backend architecture as the core copywriting engine to compile product parameters into structured marketing copy.
* **Google Gemini / ChatGPT:** Utilized as an interactive debugging and architectural pair-programmer to troubleshoot CORS origin rules, port blockage issues, Passport.js OAuth 2.0 callback redirections, and Vercel Single Page Application (`vercel.json`) rewrite rules.

### 📚 Learning Resources & Documentation Referenced
* **React & Vite Documentation:** [Vite Official Docs](https://vitejs.dev/) & [React Router DOM v6](https://reactrouter.com/)
* **Express & Security Architecture:** [Express.js API Reference](https://expressjs.com/), [Passport.js Google Strategy](http://www.passportjs.org/packages/passport-google-oauth20/), and [Full Stack Open (University of Helsinki)](https://fullstackopen.com/en/)
* **Database & Cloud Hosting Guides:** [Mongoose ODM Documentation](https://mongoosejs.com/), [Vercel SPA Deployment Rules](https://vercel.com/docs), and [Render Web Services Deployment SOP](https://render.com/docs)
