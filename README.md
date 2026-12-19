# Likho

Likho is a responsive notes application for writing, finding, and organizing personal notes. It includes a violet-accented interface, account management, and a notes workspace with folders, favorites, pins, and search.

## Screenshots

<p align="center">
  <img src="docs/images/screenshots/landing.png" alt="Likho home page" width="100%" />
</p>

| Login | Create account |
| --- | --- |
| <img src="docs/images/screenshots/login.png" alt="Likho login form" width="560" /> | <img src="docs/images/screenshots/register.png" alt="Likho registration form" width="560" /> |

## Features

- Create, edit, and delete notes.
- Organize notes into folders, and pin or favorite important notes.
- Search notes and revisit recent searches.
- Browse notes with pagination and dedicated pinned and favorite views.
- Manage account details and choose a light, dark, or system theme.
- Use responsive navigation and layouts on desktop and mobile.

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page |
| `/login` | Sign in |
| `/register` | Create an account |
| `/notes` | Browse and organize notes |
| `/notes/add` | Create a note |
| `/notes/[singleNotes]` | View or edit a note |
| `/notes/favourite` | Browse favorite notes |
| `/notes/pinned` | Browse pinned notes |
| `/notes/search` | Search notes |
| `/user` | Account and theme settings |

## Tech stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS and Radix UI
- Redux Toolkit Query for backend data and user state
- Zustand for local editor and search state

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm
- A compatible Likho backend API

### Install and configure

```bash
npm install
```

Create a `.env.local` file in the project root and set the backend base URL:

```env
NEXT_PUBLIC_BACKEND_URL=https://your-backend-host
```

Use the backend origin without an `/api` suffix; the application appends `/api` to this URL. This `NEXT_PUBLIC_` value is exposed to the browser, so do not put credentials or secrets in it.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run Biome checks |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

```text
app/                         App Router pages and layouts
components/auth/             Login, registration, and account UI
components/notes/            Notes, editor, collections, and search UI
components/global-layout/    Shared navigation, theme, and app providers
src/store/redux-toolkit/     API services and authenticated user state
src/store/zustand/           Local note editor and search state
src/types/                   Shared TypeScript types
src/utils/                   Validation and common utilities
docs/images/screenshots/     README screenshots
```
