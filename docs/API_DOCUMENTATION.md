# REST API Documentation

Base URL: `http://localhost:5001/api`

## Health Check
- **GET `/api/health`**
  - Returns server health status, current timestamp, environment, and MongoDB connection status.

## Profile Information
- **GET `/api/profile`**
  - Returns verified professional profile details for Dnyandip Subhash Nehete.

## Projects
- **GET `/api/projects`**
  - Query Params: `category` (`all`, `fullstack`, `data-analytics`), `featured` (`true`)
  - Returns array of projects sorted by priority order.
- **GET `/api/projects/:idOrSlug`**
  - Returns a single project by MongoDB `_id` or unique URL `slug`.

## Skills
- **GET `/api/skills`**
  - Query Params: `category`, `featured`
  - Returns categorized list of verified skills (Frontend, Backend, Database, Data Analytics).

## Experience
- **GET `/api/experience`**
  - Returns verified professional internships and development experience.

## Education
- **GET `/api/education`**
  - Returns academic background (B.Tech in Artificial Intelligence & Data Science, G. H. Raisoni College of Engineering and Management).

## Certifications
- **GET `/api/certifications`**
  - Returns verified technical certifications.

## Contact Inquiries
- **POST `/api/contact`** (Public, Rate-Limited)
  - Body: `{ "name": "...", "email": "...", "subject": "...", "message": "...", "_honeypot": "" }`
  - Saves inquiry to MongoDB and optionally triggers Nodemailer notification.
  - Features anti-spam honeypot bot trap and IP rate limiting.

## Visitor Analytics
- **POST `/api/analytics/visit`** (Public)
  - Body: `{ "path": "/", "referrer": "...", "deviceType": "desktop" }`
  - Logs page visit and visitor analytics to MongoDB.
