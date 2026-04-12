# MessMate — Mess Management System

A full-stack hostel mess management web app (**Byte Verse Hackathon**). It connects **students**, **wardens**, and **mess incharges** with shared menus, issue tracking, meal-skip reporting, and announcements—aimed at reducing waste and improving communication.

---

## Tech stack

| Layer | Technology |
|--------|------------|
| **Frontend & API** | [Next.js](https://nextjs.org/) 16 (App Router), React 19 |
| **Styling** | Tailwind CSS 4 |
| **Auth** | [NextAuth.js](https://next-auth.js.org/) v4 (Credentials provider, JWT sessions) |
| **Database** | [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) |
| **AI (health tool)** | Google Gemini API (`gemini-2.5-flash`) |
| **Shelter search** | Google Custom Search JSON API |

There is **no separate backend repository**: HTTP APIs live under `app/api/*` and run in the same Node process as the UI.

---

## Features

### Authentication & roles

- **Sign up** with name, email, password, and role: `student`, `warden`, or `mess_incharge`.
- **Login** with email/password; sessions are JWT-based.
- **Route protection** via middleware for `/student/*`, `/warden/*`, and `/mess-incharge/*` (must be signed in).
- **Home (`/`)** redirects logged-in users to the correct dashboard by role; guests are sent to the landing page (`/HomePage`).

### Student

- **Dashboard** — role home.
- **Report issues** — categories: Food, Hygiene, Staff, Infrastructure, Other; food issues can include day, meal, and food-specific details.
- **My issues** — list of the student’s submitted issues and status.
- **Skip meal** — mark skipping the **current** meal slot (Breakfast / Lunch / Dinner) during open windows (Asia/Kolkata); one skip per meal per day.
- **Menu** — view the weekly mess menu.
- **Guidelines** — mess guidelines content.
- **Notifications** — read announcements from staff.

### Warden

- **Dashboard**, **issues** (view/update status, delete issues), **menu** (manage items with mess incharge), **notifications** — create broadcasts to students (title + message).

### Mess incharge

- **Dashboard**, **skip data** — see skip counts and trends vs total students.
- **Issues** — view and **update issue status** (with warden).
- **Menu** — add/remove menu items by day and meal time.
- **NGO / shelter connect** — search for orphanages, old age homes, and shelters by **city** (Google Custom Search) to support surplus food donation.

### Health analyzer (AI)

- **Form** at `/health-analyzer`: age, weight, height, gender, goals, activity, diet, allergies, etc.
- Computes **BMI**, **BMR/TDEE**, then calls **Gemini** for Indian hostel–style **meal plans**, macros, hydration, and a short summary.

### Public pages

- **Landing** (`/HomePage`), **About** (`/about`), **Login** (`/login`), **Sign up** (`/signup`).

---

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- A **MongoDB** database (Atlas or self-hosted)
- Optional API keys for full feature parity:
  - **Gemini** — health analyzer
  - **Google Custom Search** — shelter/NGO search

---

## Environment variables

Create a file named **`.env.local`** in the project root (`Mess-Management-System/`).

| Variable | Required | Purpose |
|----------|----------|---------|
| `MONGODB_URI` | **Yes** | MongoDB connection string |
| `NEXTAUTH_SECRET` | **Yes** | Secret for signing JWT sessions (generate a long random string) |
| `NEXTAUTH_URL` | Recommended in production | App URL, e.g. `http://localhost:3000` locally or your deployed origin |
| `GEMINI_API_KEY` | For health analyzer | Google AI Studio / Gemini API key |
| `GOOGLE_SEARCH_KEY` | For shelter search | Google API key with Custom Search API enabled |
| `GOOGLE_SEARCH_CX` | For shelter search | Programmable Search Engine ID (cx) |

Example (do not commit real secrets):

```env
MONGODB_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/messmate
NEXTAUTH_SECRET=your-long-random-secret
NEXTAUTH_URL=http://localhost:3000
GEMINI_API_KEY=
GOOGLE_SEARCH_KEY=
GOOGLE_SEARCH_CX=
```

---

## Install & run

All commands below assume your current directory is **`Mess-Management-System`** (where `package.json` lives).

### 1. Install dependencies

```bash
npm install
```

### 2. Development (frontend + API together)

One process serves the Next.js UI and `app/api` routes:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (default port).

### 3. Production build

```bash
npm run build
npm run start
```

Set `NEXTAUTH_URL` to your public URL when deploying.

### 4. Lint

```bash
npm run lint
```

---

## Project structure (overview)

- `app/` — Pages (App Router) and **`app/api/`** backend routes
- `components/` — Shared React components
- `lib/` — DB connection (`mongodb.js`), helpers
- `models/` — Mongoose schemas (`User`, `Menu`, `Issue`, `SkipMeal`, `Notification`, etc.)
- `middleware.js` — Auth gate for role-based sections

---

## License

Private project (`"private": true` in `package.json`). Adjust as needed for your team or hackathon submission.
