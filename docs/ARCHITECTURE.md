# Architecture & Technical Design

## Overview
This project is an enterprise-grade, production-ready portfolio engineered specifically for **Dnyandip Subhash Nehete** (Full Stack Developer & MERN Architect).

## Frontend Architecture
- **Framework**: React 18 + Vite for high-speed HMR and lightweight bundle sizes.
- **Styling**: Tailwind CSS with custom theme extensions (Electric Purple `#8B5CF6`, Neon Cyan `#06B6D4`, Emerald `#10B981`, Deep Navy `#050814`).
- **Typography**: Space Grotesk (headings) and Inter (body).
- **Interactive 3D**: Three.js + React Three Fiber + Drei, featuring an animated geometric polyhedral crystal core and particle constellation with graceful CSS/SVG fallback when WebGL is unavailable.
- **Micro-Interactions & Transitions**: Framer Motion for scroll reveal triggers, interactive modals, and subtle layout transitions.
- **Client State & Context**:
  - `ThemeContext`: Enables dynamic user accent customization.
  - `api.js`: Unified service layer with automatic fallback to verified local datasets when the database is offline or unseeded.

## Backend Architecture
- **Server Framework**: Node.js + Express.js with modular ESM architecture (`type: "module"`).
- **Database**: MongoDB Atlas with Mongoose ODM schemas.
- **Security**:
  - `helmet`: Security HTTP headers.
  - `cors`: Strict origin validation against client URL.
  - `express-rate-limit`: General API rate limiting (300 req / 15 min) and spam-proof contact endpoint limiting (10 req / hour).
- **Spam Defense**: Honeypot field in contact forms silently traps bot automation.
- **File Serving**: Direct public serving of resume PDF (`/resume/Dnyandip_Nehete_Resume.pdf`).

## MongoDB Schemas
1. **Project**: Full details for MERN, Full Stack, and Excel Dashboard projects.
2. **Skill**: Categorized technical competencies with icon mappings and proficiency indicators.
3. **Experience**: Verified professional timeline records with responsibilities and stack tags.
4. **Education**: Formal degrees, institutions, years, and grades.
5. **Certification**: Verified credential titles, issuers, dates, and verification links.
6. **ContactMessage**: Inbound inquiries with read/unread statuses, client IP, and timestamps.
7. **VisitorAnalytics**: Privacy-friendly pageview, referrer, and device classification.
8. **Profile**: Personal summary, headline, social links, and public resume display flags.
