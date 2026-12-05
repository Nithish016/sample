# PRAGYA AI Backend

Express + TypeScript REST API for the PRAGYA AI gamified computer-science learning platform.

## Stack

- Node.js 20+
- Express 4 + TypeScript
- PostgreSQL 16 + Prisma ORM
- JWT access-token authentication + bcrypt password hashing
- Zod validation, Helmet, CORS, and API rate limiting
- Optional Google Gemini API for the AI Mentor

## Local setup (Windows PowerShell)

1. Install Node.js 20+ and Docker Desktop.
2. Open a terminal in the repository's `backend` folder.
3. Install packages and create your local environment file:

   ```powershell
   npm install
   Copy-Item .env.example .env
   ```

4. Start PostgreSQL:

   ```powershell
   docker compose up -d
   ```

5. Generate Prisma Client, create the database tables, and seed starter content:

   ```powershell
   npm run db:generate
   npm run db:migrate -- --name init
   npm run db:seed
   ```

6. Start the API:

   ```powershell
   npm run dev
   ```

API base URL: `http://localhost:4000/api`

Health check: `GET http://localhost:4000/api/health`

Set a strong random `JWT_SECRET` in `.env`. Add `GEMINI_API_KEY` to enable the AI Mentor. Never commit `.env` or expose these secrets in Vite/frontend variables.

## API routes

| Method | Route | Auth | Purpose |
|---|---|---:|---|
| GET | `/health` | No | API health |
| GET | `/health/db` | No | Database health |
| POST | `/auth/register` | No | Create student account |
| POST | `/auth/login` | No | Sign in |
| GET | `/auth/me` | Yes | Current user |
| GET | `/dashboard` | Yes | Student dashboard data |
| GET | `/courses` | No | Published courses |
| GET | `/courses/:courseId` | No | Course and lessons |
| POST | `/courses/:courseId/enroll` | Yes | Enroll in course |
| POST | `/lessons/:lessonId/complete` | Yes | Complete lesson and award XP once |
| GET | `/quizzes` | No | Quiz catalogue |
| GET | `/quizzes/:quizId` | No | Quiz without answer keys |
| POST | `/quizzes/:quizId/attempts` | Yes | Grade attempt and award XP |
| GET | `/leaderboard` | No | Top 50 students |
| GET | `/stories/progress` | Yes | Current student's story progress |
| PUT | `/stories/:storySlug/progress` | Yes | Save story chapter |
| GET | `/resources` | No | Study resources |
| POST | `/support/tickets` | Yes | Create support ticket |
| GET | `/support/tickets` | Yes | List own tickets |
| POST | `/ai/chat` | Yes | Ask the Gemini AI Mentor |
| GET | `/ai/history` | Yes | Own chat history |

Protected routes require `Authorization: Bearer <token>`.

## Example requests

Register:

```http
POST /api/auth/register
Content-Type: application/json

{ "name": "Student Name", "email": "student@example.com", "password": "a-strong-password" }
```

Login:

```http
POST /api/auth/login
Content-Type: application/json

{ "email": "student@example.com", "password": "a-strong-password" }
```

Complete a lesson:

```http
POST /api/lessons/LESSON_ID/complete
Authorization: Bearer YOUR_TOKEN
```

Submit a quiz:

```http
POST /api/quizzes/QUIZ_ID/attempts
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{ "answers": { "QUESTION_ID": 1 } }
```

## Notes

- The API is additive: it lives under `backend/` and does not replace the React/Vite app.
- Course and quiz content is seeded by `npm run db:seed`.
- Quiz answer keys are never included in the quiz-fetch endpoint.
- XP is awarded transactionally and duplicate lesson completion does not award XP again.
- JWT authentication is stateless for this MVP. Add refresh-token rotation and email verification before a public production launch.
- Upload storage is intentionally not wired to a provider yet; use a private object-storage service before accepting user uploads.
- Update `WEB_ORIGIN` to the exact deployed frontend origin when deploying.
