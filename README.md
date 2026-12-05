# Dnyandip Nehete — Personal Portfolio

> Premium, futuristic, production-ready full-stack portfolio engineered for **Dnyandip Subhash Nehete** (Full Stack Developer & MERN Architect).

---

## 🌟 Highlights & Features

- **Dark Luxury Aesthetic**: Deep navy/black palette (`#050814`) with electric purple (`#8B5CF6`) and neon cyan (`#06B6D4`) ambient accents.
- **Interactive Three.js 3D Core**: Rotating geometric polyhedral crystal core and particle constellation with a graceful CSS/SVG fallback.
- **Modern Bento Grid Layouts**: High-end glassmorphism cards with dynamic backdrop blurs and subtle micro-interactions.
- **Dedicated Excel & Power BI Showcase**: Highlights dynamic models, PivotTables, Power Query transformations, and academic KPI metrics.
- **Verified Data Integrity**: Zero fake skills, percentages, or unverified accomplishments. All details extracted from official Resume.
- **Full-Stack REST Backend**: Node.js & Express.js with MongoDB Atlas & Mongoose schemas on port `5001`.
- **Spam-Protected Contact Form**: Client validation via React Hook Form, honeypot bot trap, rate limiting, and email dispatch via Nodemailer.
- **Seamless Local & Database Fallback**: Frontend gracefully functions offline using local verified datasets if MongoDB is not yet running.

---

## 📁 Port Mapping

| Service | Port | Local URL |
|---|---|---|
| **Frontend Web App** | `3000` | `http://localhost:3000` |
| **Backend Express API** | `5001` | `http://localhost:5001` |
| **API Health Check** | `5001` | `http://localhost:5001/api/health` |

---

## 🚀 Quick Start Guide

### 1. Run Development Servers
From the root directory:
```bash
npm run dev
```
*This concurrently starts the Express backend on `http://localhost:5001` and the React frontend on `http://localhost:3000`.*

Or start them individually:
- **Client (Frontend)**: `npm run client` (or `cd client && npm run dev`) → `http://localhost:3000`
- **Server (Backend)**: `npm run server` (or `cd server && npm run dev`) → `http://localhost:5001`

---

### 2. Database Seeding & Verification
Test MongoDB Atlas connection:
```bash
npm run test:db
```

Seed verified portfolio data into MongoDB Atlas:
```bash
npm run seed
```

---

### 3. Production Build
```bash
npm run build
```
Generates optimized bundles into `client/dist/`.
