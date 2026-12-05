import type { ErrorRequestHandler } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { env } from "../config/env.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ error: "Validation failed", details: error.flatten() });
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return res.status(409).json({ error: "A record with this value already exists" });
  }
  if (env.NODE_ENV !== "production") console.error(error);
  return res.status(500).json({
    error: "Internal server error",
    ...(env.NODE_ENV !== "production" && error instanceof Error ? { message: error.message } : {})
  });
};
