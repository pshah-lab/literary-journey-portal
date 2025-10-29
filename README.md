# 📚 Literary Journey

A modern React + TypeScript web app for discovering books, viewing details, and writing reviews — featuring a clean UI, smooth animations, and modular architecture.

⸻

🚀 Overview

Literary Journey offers an elegant front-end experience for book lovers. Users can browse featured titles, search by author, ISBN, or title, view detailed book info, and manage reviews through a responsive, animated interface.
(Currently uses mocked APIs for local development.)

⸻

✨ Features
•🔍 Search & Filter — Search books by title, author, or ISBN (URL-synced queries).
•📖 Book Details — View book metadata, categories, and user reviews.
•✏️ Review System — Add, edit, and delete reviews (mocked).
•🔐 Mock Authentication — Simple login/register with token stored in localStorage.
•💫 Modern UI — Built with Tailwind CSS + shadcn/ui and animated using Framer Motion.
•⚡ Smooth Performance — Powered by Vite, React Query, and efficient component design.

⸻

🧰 Tech Stack
•Frontend: React 18, TypeScript, Vite 5
•Styling: Tailwind CSS, shadcn/ui (Radix primitives)
•Routing: React Router v6
•State & Data: TanStack Query, Axios
•Animations: Framer Motion

⸻

🛠️ Getting Started

Prerequisites
•Node.js v18+ (v20+ recommended)
•npm, pnpm, or bun

Installation

npm install        # or pnpm install / bun install

Run Development Server

npm run dev

Build for Production

npm run build

Preview Production Build

npm run preview

Lint

npm run lint

⸻

📂 Project Structure

.
├─ public/
│  ├─ favicon.ico
│  └─ placeholder.svg
├─ src/
│  ├─ components/
│  │  ├─ ui/                # shadcn/ui components
│  │  ├─ AuthForms.tsx
│  │  ├─ BookCard.tsx
│  │  ├─ Navbar.tsx
│  │  ├─ ReviewCard.tsx
│  │  └─ SearchBar.tsx
│  ├─ pages/
│  │  ├─ BookDetails.tsx
│  │  ├─ Index.tsx
│  │  ├─ Login.tsx
│  │  ├─ Profile.tsx
│  │  └─ Register.tsx
│  ├─ services/
│  │  ├─ api.ts             # Axios instance
│  │  └─ bookService.ts     # Mocked data services
│  ├─ hooks/
│  │  ├─ use-mobile.tsx
│  │  └─ use-toast.ts
│  ├─ lib/utils.ts
│  ├─ index.css
│  ├─ App.tsx
│  └─ main.tsx
├─ tailwind.config.ts
├─ vite.config.ts
└─ tsconfig.json

⸻

⚙️ Configuration
•Aliases: @ → ./src
•Port: Dev server runs on 8080
•Tailwind Theme: Configured via tailwind.config.ts and src/index.css

⸻

🧪 Mock API & Auth
•All book and review data is mocked in src/services/bookService.ts.
•Authentication is simulated — login/register sets a fake token (bookapp_token) in localStorage.
•API calls use a shared Axios instance (src/services/api.ts) with a placeholder URL.

🔧 To connect a real backend later, replace mocked functions in bookService.ts with live endpoints.

⸻

📝 Notes

This project currently focuses on the front-end architecture and UX flow.
It can easily integrate with a backend for real authentication and persistent data.
