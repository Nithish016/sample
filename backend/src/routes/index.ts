import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createAccessToken } from "../utils/jwt.js";
import { env } from "../config/env.js";

export const api = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(72)
});
const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(72)
});

api.get("/health", (_req, res) => res.json({ status: "ok", service: "pragya-ai-api", timestamp: new Date().toISOString() }));
api.get("/health/db", asyncHandler(async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ status: "ok", database: "connected" });
}));

api.post("/auth/register", asyncHandler(async (req, res) => {
  const input = registerSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      gamification: { create: {} }
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });
  const token = createAccessToken(user.id);
  res.status(201).json({ user, token });
}));

api.post("/auth/login", asyncHandler(async (req, res) => {
  const input = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    return res.status(401).json({ error: "Email or password is incorrect" });
  }
  const token = createAccessToken(user.id);
  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token
  });
}));

api.get("/auth/me", requireAuth, asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true, gamification: true }
  });
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user });
}));

api.get("/dashboard", requireAuth, asyncHandler(async (req, res) => {
  const userId = req.userId!;
  const [user, completedLessons, attempts, activeCourses, recentXp] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, gamification: true } }),
    prisma.lessonProgress.count({ where: { userId } }),
    prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, include: { quiz: { select: { title: true } } } }),
    prisma.enrollment.findMany({ where: { userId }, include: { course: { include: { lessons: { select: { id: true } } } } } }),
    prisma.xPTransaction.findMany({ where: { profile: { userId } }, orderBy: { createdAt: "desc" }, take: 7 })
  ]);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({
    user,
    stats: { completedLessons, quizAttempts: await prisma.quizAttempt.count({ where: { userId } }), activeCourses: activeCourses.length },
    activeCourses: activeCourses.map(({ course }) => ({ id: course.id, title: course.title, totalLessons: course.lessons.length })),
    recentAttempts: attempts,
    recentXp
  });
}));

api.get("/courses", asyncHandler(async (_req, res) => {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { title: "asc" },
    include: { _count: { select: { lessons: true, enrollments: true } } }
  });
  res.json({ courses });
}));

api.get("/courses/:courseId", asyncHandler(async (req, res) => {
  const course = await prisma.course.findUnique({
    where: { id: req.params.courseId },
    include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, description: true, type: true, order: true, xpReward: true, videoUrl: true } } }
  });
  if (!course || !course.published) return res.status(404).json({ error: "Course not found" });
  res.json({ course });
}));

api.post("/courses/:courseId/enroll", requireAuth, asyncHandler(async (req, res) => {
  const course = await prisma.course.findUnique({ where: { id: req.params.courseId, published: true } });
  if (!course) return res.status(404).json({ error: "Course not found" });
  const enrollment = await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: req.userId!, courseId: course.id } },
    create: { userId: req.userId!, courseId: course.id },
    update: {}
  });
  res.status(200).json({ enrollment });
}));

api.post("/lessons/:lessonId/complete", requireAuth, asyncHandler(async (req, res) => {
  const lesson = await prisma.lesson.findUnique({ where: { id: req.params.lessonId } });
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });
  const userId = req.userId!;
  const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId: lesson.courseId } } });
  if (!enrollment) return res.status(403).json({ error: "Enroll in this course before completing lessons" });

  const result = await prisma.$transaction(async (tx) => {
    const existing = await tx.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId: lesson.id } } });
    if (existing) return { alreadyCompleted: true, xpAwarded: 0 };
    await tx.lessonProgress.create({ data: { userId, lessonId: lesson.id } });
    const profile = await tx.gamificationProfile.upsert({
      where: { userId }, create: { userId, xp: lesson.xpReward }, update: { xp: { increment: lesson.xpReward } }
    });
    await tx.xPTransaction.create({ data: { profileId: profile.id, amount: lesson.xpReward, reason: `Completed lesson: ${lesson.title}` } });
    await tx.gamificationProfile.update({ where: { userId }, data: { level: Math.floor((profile.xp + lesson.xpReward) / 500) + 1 } });
    return { alreadyCompleted: false, xpAwarded: lesson.xpReward };
  });
  res.json(result);
}));

api.get("/quizzes", asyncHandler(async (_req, res) => {
  const quizzes = await prisma.quiz.findMany({
    orderBy: { title: "asc" },
    select: { id: true, title: true, description: true, xpReward: true, _count: { select: { questions: true } } }
  });
  res.json({ quizzes });
}));

api.get("/quizzes/:quizId", asyncHandler(async (req, res) => {
  const quiz = await prisma.quiz.findUnique({
    where: { id: req.params.quizId },
    include: { questions: { orderBy: { order: "asc" }, select: { id: true, prompt: true, choices: true, order: true } } }
  });
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  res.json({ quiz });
}));

api.post("/quizzes/:quizId/attempts", requireAuth, asyncHandler(async (req, res) => {
  const schema = z.object({ answers: z.record(z.string(), z.number().int().nonnegative()) });
  const { answers } = schema.parse(req.body);
  const quiz = await prisma.quiz.findUnique({ where: { id: req.params.quizId }, include: { questions: true } });
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  if (quiz.questions.length === 0) return res.status(400).json({ error: "This quiz has no questions yet" });

  const review = quiz.questions.map((question) => ({
    questionId: question.id,
    selectedAnswer: answers[question.id] ?? null,
    correct: answers[question.id] === question.correctAnswer,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation
  }));
  const score = review.filter((item) => item.correct).length;
  const xpEarned = score === quiz.questions.length ? quiz.xpReward : Math.round((score / quiz.questions.length) * quiz.xpReward);
  const attempt = await prisma.$transaction(async (tx) => {
    const created = await tx.quizAttempt.create({
      data: { userId: req.userId!, quizId: quiz.id, score, total: quiz.questions.length, xpEarned, answers }
    });
    if (xpEarned > 0) {
      const profile = await tx.gamificationProfile.upsert({
        where: { userId: req.userId! }, create: { userId: req.userId!, xp: xpEarned },
        update: { xp: { increment: xpEarned } }
      });
      await tx.xPTransaction.create({ data: { profileId: profile.id, amount: xpEarned, reason: `Quiz completed: ${quiz.title}` } });
      await tx.gamificationProfile.update({ where: { userId: req.userId! }, data: { level: Math.floor((profile.xp + xpEarned) / 500) + 1 } });
    }
    return created;
  });
  res.status(201).json({ attempt, score, total: quiz.questions.length, xpEarned, review });
}));

api.get("/leaderboard", asyncHandler(async (_req, res) => {
  const leaders = await prisma.gamificationProfile.findMany({
    orderBy: [{ xp: "desc" }, { updatedAt: "asc" }],
    take: 50,
    select: { xp: true, level: true, user: { select: { id: true, name: true } } }
  });
  res.json({ leaderboard: leaders.map((item, index) => ({ rank: index + 1, ...item })) });
}));

api.put("/stories/:storySlug/progress", requireAuth, asyncHandler(async (req, res) => {
  const input = z.object({ currentChapter: z.number().int().min(1).max(100), completed: z.boolean().optional() }).parse(req.body);
  const progress = await prisma.storyProgress.upsert({
    where: { userId_storySlug: { userId: req.userId!, storySlug: req.params.storySlug } },
    create: { userId: req.userId!, storySlug: req.params.storySlug, currentChapter: input.currentChapter, completed: input.completed ?? false },
    update: { currentChapter: input.currentChapter, ...(input.completed === undefined ? {} : { completed: input.completed }) }
  });
  res.json({ progress });
}));

api.get("/stories/progress", requireAuth, asyncHandler(async (req, res) => {
  const progress = await prisma.storyProgress.findMany({ where: { userId: req.userId! }, orderBy: { updatedAt: "desc" } });
  res.json({ progress });
}));

api.get("/resources", asyncHandler(async (req, res) => {
  const subject = typeof req.query.subject === "string" ? req.query.subject : undefined;
  const resources = await prisma.studyResource.findMany({ where: subject ? { subject } : undefined, orderBy: { createdAt: "desc" } });
  res.json({ resources });
}));

api.post("/support/tickets", requireAuth, asyncHandler(async (req, res) => {
  const input = z.object({ subject: z.string().trim().min(4).max(120), message: z.string().trim().min(10).max(3000) }).parse(req.body);
  const ticket = await prisma.helpTicket.create({ data: { ...input, userId: req.userId! } });
  res.status(201).json({ ticket });
}));

api.get("/support/tickets", requireAuth, asyncHandler(async (req, res) => {
  const tickets = await prisma.helpTicket.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: "desc" } });
  res.json({ tickets });
}));

api.post("/ai/chat", requireAuth, asyncHandler(async (req, res) => {
  const input = z.object({ message: z.string().trim().min(1).max(4000) }).parse(req.body);
  if (!env.GEMINI_API_KEY) return res.status(503).json({ error: "AI Mentor is not configured. Add GEMINI_API_KEY to backend/.env." });
  const history = await prisma.chatMessage.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: "desc" }, take: 12 });
  const contents = [...history.reverse(), { role: "user", content: input.message }].map((item) => ({
    role: item.role === "assistant" ? "model" : "user",
    parts: [{ text: item.content }]
  }));
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL}:generateContent?key=${env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: "You are PRAGYA AI, a supportive computer-science learning mentor. Explain concepts clearly, use small examples, encourage the learner, and never claim a student completed work you have not verified." }] }, contents, generationConfig: { temperature: 0.5, maxOutputTokens: 900 } })
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("Gemini request failed:", detail);
    return res.status(502).json({ error: "The AI Mentor could not generate a response right now." });
  }
  const data = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  const reply = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
  if (!reply) return res.status(502).json({ error: "The AI Mentor returned an empty response." });
  await prisma.chatMessage.createMany({
    data: [{ userId: req.userId!, role: "user", content: input.message }, { userId: req.userId!, role: "assistant", content: reply }]
  });
  res.json({ reply });
}));

api.get("/ai/history", requireAuth, asyncHandler(async (req, res) => {
  const messages = await prisma.chatMessage.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: "asc" }, take: 100, select: { id: true, role: true, content: true, createdAt: true } });
  res.json({ messages });
}));
