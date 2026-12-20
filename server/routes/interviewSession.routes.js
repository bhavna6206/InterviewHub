import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { 
    startInterview,
    submitInterview,
    getInterviewHistory,
    startResumeInterview

 } from "../controllers/interviewSession.controller.js";

const router = express.Router();

// Start Interview
router.post(
  "/start",
  protect,
  startInterview
);

// Submit Interview
router.post(
  "/:sessionId/submit",
  protect,
  submitInterview
);

// Get Interview History
router.get(
  "/history",
  protect,
  getInterviewHistory
);

router.post(
  "/resume/start",
  protect,
  startResumeInterview
);

export default router;