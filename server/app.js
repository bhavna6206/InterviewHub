import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import questionRoutes from "./routes/question.routes.js";
import interviewSessionRoutes from "./routes/interviewSession.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import aiFeedbackRoutes from "./routes/aiFeedback.routes.js";

import { errorHandler } from "./middleware/errorMiddleware.js";


const app = express();


app.use(helmet());

app.use(
  cors({
    origin: "*",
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


app.use(errorHandler);


export default app;