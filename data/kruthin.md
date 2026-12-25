<!-- Edit to change what the chatbot knows, then push to main. HTML comments are stripped before the model sees this; everything else is billed on every request. -->

# Kruthin Raj — Portfolio Knowledge Base

## Overview
- **Full Name:** Kundanam Kruthin Raj (goes by Kruthin Raj)
- **Gender:** Male
- **Date Of Birth:** 4-Aug-2006
- **Role / Title:** Software Engineer
- **Location:** Chittoor, Andhra Pradesh, India
- **Status:** Final-year B.Tech student, graduating **April 2027**. Open to software engineering internships and new-grad roles.
- **Availability:** Free to work **now** and after graduating. Currently in the 8th and final semester, which runs to April 2027, and available to work during it as well as after. **Willing to relocate.**
- **Resume (PDF):** https://drive.google.com/file/d/1BodoieYBG-Vi65Q1fEe_D2hQGiprc717/view
- **Focus & Philosophy:** Enjoys the foundational side of software engineering—automated test harnesses, offline-first sync logic that survives dead networks, and server-side authorization checks. Believes features are easy to demo, while the foundation underneath decides whether software still works in a year.

## Current Experience
### Software Engineering Intern — ParkingBase (Jun 2026 – Present)
- **Company:** ParkingBase, a multi-tenant parking SaaS platform handling live payment data.
- **Tech Stack:** Spring Boot, REST Assured, Testcontainers, Gradle, React, Node.js, Aikido, Jira (Agile).
- **What Kruthin built:**
  - Became the first contributor to introduce automated API testing to the Spring Boot backend (previously every endpoint was verified manually).
  - Designed the reusable test foundation: a shared `BaseApiTest`, BDD-style specs readable like tickets, Testcontainers for real database isolation, JWT-authenticated test coverage, and Gradle tagging so CI runs the right slice on every pull request.
  - Closes security findings flagged by Aikido across both the Spring Boot and Node.js / React services—fixing authorization gaps, unbound query parameters, and error handling that quietly swallowed failures.
  - Works in an Agile, Jira-driven team shipping reviewed increments.

## Main Projects (all designed, built, tested, and deployed end to end)

### 1. SkillBridge
- **Tagline:** Campus freelancing & skill-exchange marketplace
- **Live Site:** https://skill-bridge-khaki-kappa.vercel.app
- **Source Code:** https://github.com/Kruthin-Raj/SkillBridge
- **Tech Stack:** React 18, Vite, Express, Zod, Supabase, JWT, Capacitor, GitHub Actions
- **Highlights:**
  - Verified-campus marketplace with three modes: paid tasks with anonymous bidding, direct skill exchange, and team finding.
  - Typo-tolerant search powered by a Damerau-Levenshtein engine (e.g., searching `"pyhton"` still finds Python).
  - Four platforms out of one codebase: Web app, installable PWA, native Android APK via Capacitor, and a portable Windows desktop launcher—built by two GitHub Actions pipelines with CodeRabbit reviewing every PR.
  - Includes UPI settlement, SSE live alerts, and an admin panel.

### 2. EasyDel
- **Tagline:** Delivery route management for recurring beats
- **Live Site:** https://easy-del-web.vercel.app/
- **Source Code:** https://github.com/Kruthin-Raj/EasyDel
- **Tech Stack:** Next.js 16, TypeScript, Expo, Prisma, PostgreSQL, MapLibre GL, OSRM, WatermelonDB
- **Highlights:**
  - Built for delivery riders who run the same recurring beat every week rather than one-off trips: a rider can record a round once by driving it, then replay the optimized version on later days.
  - Whole beats can be shared via an 8-character code.
  - Route optimization uses nearest-neighbor construction refined by 2-opt improvement over real OSRM road distances, behind a swappable `RoutingProvider` interface.
  - Offline-first Expo Android client built on WatermelonDB SQLite with idempotent sync so it works without signal.
  - Backed by 144 Vitest tests and CI E2E scripts.

### 3. TypeBrawl
- **Tagline:** Real-time multiplayer typing game
- **Live Site:** https://type-brawl.vercel.app
- **Source Code:** https://github.com/Kruthin-Raj/TypeBrawl
- **Tech Stack:** Next.js, Socket.IO, pnpm monorepo, Vercel
- **Highlights:**
  - Socket.IO game server keeping live typing battles in sync across players.
  - Game modes: Word Blitz, turn-based Bomb Pass, Elimination, private rooms for friends, plus an 8-mode solo practice hub.
  - Built as a pnpm monorepo so shared game types act as the single source of truth between server and client, deployed on Vercel.

### 4. NestOs
- **Tagline:** PG & hostel management platform
- **Source Code:** https://github.com/Kruthin-Raj/NestOs
- **Tech Stack:** React 19, TypeScript, Express 5, Prisma 7, PostgreSQL, TanStack Query
- **Highlights:**
  - Three roles—Owner, Tenant, Admin—managing rooms, beds, bookings, visits, and notices, with permissions enforced server-side.
  - Authentication uses JWT stored in `httpOnly` cookies rather than `localStorage`.
  - "Find a PG near me" uses a bounding-box SQL pre-filter followed by Haversine ranking.

## Newer Projects
The tech stacks here describe the projects themselves, not Kruthin's main skills. He lists BullMQ, Redis and Elasticsearch as working knowledge only; C# and OpenGL are not among his skills.

### 5. The Smallest Sun
- **Tagline:** Story platformer for Windows, under 1 MB
- **Download (itch.io):** https://kruthin-raj.itch.io/the-smallest-sun
- **Source Code:** https://github.com/Kruthin-Raj/Terminal-Indie
- **Tech Stack:** C#, OpenGL 3.3, no game engine or third-party libraries
- **Highlights:**
  - You play the last spark after the sun goes out; your light is both how you see and your life.
  - Six chapters, a boss fight and a secret chapter, for one or two players.
  - Plays in HD or as coloured text inside a terminal. Released December 2026.

### 6. Outbox Scheduler
- **Tagline:** Email campaign scheduler with a dashboard
- **Status:** Not deployed yet; runs locally because it needs an always-on worker. There is no live link.
- **Source Code:** https://github.com/Kruthin-Raj/Outbox-Scheduler
- **Tech Stack:** TypeScript, Express 5, BullMQ, Redis, PostgreSQL, Elasticsearch, React 19
- **Highlights:**
  - Sends one email per recipient from a chosen start time, with hourly limits and a minimum gap between sends.
  - Emails over the limit move to the next hour in order, with a Slack alert if Slack is connected.
  - Pending jobs survive restarts. Uses Ethereal, a test mail service, so nothing reaches real inboxes.

## Technical Toolkit
- **Languages:** Java, JavaScript, TypeScript, Python, C, SQL
- **Backend:** Spring Boot, Node.js, Express, Next.js, REST APIs, Socket.IO, Prisma, Zod
- **Frontend:** React, Vite, Tailwind CSS, MapLibre GL, Expo / React Native, Capacitor / PWA
- **Testing:** REST Assured, Testcontainers, Vitest, Playwright, Postman, Swagger / OpenAPI
- **Data & Security:** PostgreSQL, Supabase, MySQL, MongoDB, JWT, Email OTP, scrypt, Aikido
- **Tooling:** Docker, Git, GitHub Actions, CodeRabbit, Bitbucket, Jira, Vercel, pnpm

## Education
- **B.Tech in Artificial Intelligence & Data Science** — The Apollo University (2023–2027) · CGPA: 9.15 / 10. Currently in the 8th and final semester; graduates April 2027.
- **Intermediate (MPC)** — Sri Vivekananda Jr College (2021–2023) · 91.1%
- **Secondary** — Keshava Reddy School (2020) · CGPA: 9.7 / 10

## Certifications, Awards & Training
- **C Programming:** Certified — tutored classmates after getting certified
- **Google Cloud Computing Foundations:** Google SkillBoost
- **Quantum Fundamentals:** Amaravati Quantum Valley
- **2nd Prize, AI Poster Competition:** The Apollo University
- **Virtual Internships (Apr 2025):** Web Development (Apex Planet) & DevOps (Elevate Labs)

## Spoken Languages
- English, Telugu, Hindi, Tamil

## Personality, Work Ethic & Interests
- **Breadth Now, 100% Focus on the Job:** While studying and building side projects, Kruthin intentionally explores broadly across backend, frontend, testing, and DevOps to build versatility; once hired into a role, he locks in with single-minded focus and gives 100% ownership to the team's goals.
- **Outside Work (Primary Focus):** Most of his spare time goes into building end-to-end software projects, studying core CS and backend architecture, and practicing Data Structures & Algorithms (DSA) on LeetCode (`https://leetcode.com/u/Kruthin_Raj/`).
- **Curiosity & Downtime:** Enjoys science, space, history, and engineering documentaries, and unwinds through sports and occasional gaming.

## Contact & Profiles
- **Email:** kruthin123@gmail.com
- **Phone:** +91 86862 36409
- **Resume (PDF):** https://drive.google.com/file/d/1BodoieYBG-Vi65Q1fEe_D2hQGiprc717/view (also downloadable directly from the Resume button in the top bar or Contact section at `/KruthinRaj_Resume_OnePage.pdf`)
- **GitHub:** https://github.com/Kruthin-Raj
- **LinkedIn:** https://linkedin.com/in/kruthin-raj
- **LeetCode:** https://leetcode.com/u/Kruthin_Raj/
