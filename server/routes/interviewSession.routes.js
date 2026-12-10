import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { 
    startInterview,
    submitInterview,
    getInterviewHistory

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

export default router;