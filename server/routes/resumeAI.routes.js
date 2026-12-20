import express from "express";

import {
  generateAIQuestions,
} from "../controllers/resumeAI.controller.js";

import {
  protect,
} from "../middleware/auth.middleware.js";


const router = express.Router();


router.post(
  "/generate",
  protect,
  generateAIQuestions
);


export default router;