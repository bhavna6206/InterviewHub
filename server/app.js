import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import questionRoutes from "./routes/question.routes.js";
import interviewSessionRoutes from "./routes/interviewSession.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import aiFeedbackRoutes from "./routes/aiFeedback.routes.js";
import resumeAIRoutes from "./routes/resumeAI.routes.js";

import errorHandler from "./middleware/error.middleware.js";


const app = express();

// Security Headers
app.use(
  helmet()
);


// Prevent NoSQL Injection
app.use(
  mongoSanitize()
);


// Rate Limiting
const limiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  max: 100,

  message: {

    success: false,

    message:
      "Too many requests, please try again later",

  },

});


app.use(limiter);


app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);


app.use(express.json());

app.use(cookieParser());

app.use(morgan("dev"));



app.get("/", (req, res) => {

  res.json({
    message: "InterviewHub API is running 🚀",
  });

});


app.use(
  "/api/health",
  healthRoutes
);


app.use(
  "/api/auth",
  authRoutes
);


app.use(
  "/api/profile",
  profileRoutes
);


app.use(
  "/api/profile/resume",
  resumeRoutes
);

app.use(
  "/api/questions",
  questionRoutes
);

app.use(
  "/api/interviews",
  interviewSessionRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/feedback",
  aiFeedbackRoutes
);

app.use(
  "/api/resume-ai",
  resumeAIRoutes
);


app.use((req, res, next) => {

  const error = new Error(
    `Cannot ${req.method} ${req.originalUrl}`
  );

  error.statusCode = 404;

  next(error);

});


app.use(errorHandler);


export default app;