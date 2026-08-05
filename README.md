<div align="center">

# Cense0

### AI-Powered GitHub Code Review Platform

Review Pull Requests with AI, sync repositories automatically, and streamline your development workflow using GitHub Apps, OpenRouter LLMs, Inngest, Pinecone, and Next.js.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?logo=postgresql)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

---

# Overview

Cense0 is an AI-powered GitHub code review platform that automatically reviews Pull Requests using Large Language Models. Developers install the GitHub App, connect their repositories, and receive intelligent feedback on every PR.

The platform combines GitHub webhooks, asynchronous background processing, vector search, and modern web technologies to provide fast, scalable, and automated code reviews.

---

# Features

- GitHub OAuth Authentication
- GitHub App Integration
- Repository Management Dashboard
- Automatic Pull Request Reviews
- AI-powered review generation using OpenRouter
- Repository synchronization
- Background job processing with Inngest
- PostgreSQL database using Prisma ORM
- Pinecone vector database integration
- Responsive modern dashboard built with Next.js
- Secure authentication using Better Auth

---

# Tech Stack

## Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Query

## Backend

- Next.js Route Handlers
- Prisma ORM
- PostgreSQL
- Better Auth

## AI

- OpenRouter AI SDK
- AI SDK

## Integrations

- GitHub App
- GitHub Webhooks
- Octokit
- Pinecone

## Background Processing

- Inngest

---

# Architecture

```
                    GitHub
                       │
             Pull Request Opened
                       │
                       ▼
                GitHub Webhook
                       │
                       ▼
               Next.js API Routes
                       │
              Store PR Metadata
                       │
                       ▼
                Inngest Background Job
                       │
        ┌──────────────┴──────────────┐
        ▼                             ▼
 Repository Sync                AI Review Engine
        │                             │
        ▼                             ▼
 Pinecone Vector DB           OpenRouter LLM
        │                             │
        └──────────────┬──────────────┘
                       ▼
              Review Stored in PostgreSQL
                       │
                       ▼
               Dashboard Displays Results
```

---

# Project Structure

```
app/
│
├── api/
│   ├── github/
│   ├── inngest/
│   └── auth/
│
├── dashboard/
│
components/
│
features/
│
lib/
│
hooks/
│
prisma/
│
public/
```

---

# Getting Started

## Clone Repository

```bash
git clone https://github.com/Jayam07/Cense0.git

cd Cense0
```

---

## Install Dependencies

```bash
npm install
```

or

```bash
bun install
```

---

## Environment Variables

Create a `.env` file.

```env
DATABASE_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

GITHUB_APP_ID=
GITHUB_PRIVATE_KEY=
GITHUB_WEBHOOK_SECRET=

OPENROUTER_API_KEY=

PINECONE_API_KEY=
PINECONE_INDEX=

INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
```

---

## Database

Generate Prisma Client

```bash
npx prisma generate
```

Run migrations

```bash
npx prisma migrate dev
```

---

## Start Development Server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

# Workflow

1. User signs in with GitHub.
2. User installs the GitHub App.
3. Repository becomes available in the dashboard.
4. Pull Request is opened.
5. GitHub sends a webhook.
6. Inngest triggers an asynchronous job.
7. Repository is synchronized.
8. AI reviews the Pull Request.
9. Review is stored in PostgreSQL.
10. Results appear on the dashboard.

---

# Database

The application stores:

- Users
- Sessions
- GitHub Installations
- Pull Requests
- Repository Sync Status
- Authentication Accounts

using Prisma ORM with PostgreSQL.

---

# Security

- Better Auth authentication
- GitHub OAuth
- Secure session management
- GitHub Webhook verification
- Server-side API routes
- Protected dashboard routes

---

# Future Improvements

- Multi-model AI support
- Inline GitHub review comments
- Review history analytics
- Team workspaces
- Repository insights dashboard
- Code quality scoring
- Slack/Discord notifications
- CI/CD integrations

---

# Screenshots

> Add screenshots here.

```
/screenshots/dashboard.png

/screenshots/repositories.png

/screenshots/review.png
```

---

# Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# License

This project is licensed under the MIT License.

---

# Author

**Jayam Amin**

- GitHub: https://github.com/Jayam07
- LinkedIn: https://www.linkedin.com/in/jayam-amin-software-engineer/

---

⭐ If you found this project useful, consider giving it a star.
