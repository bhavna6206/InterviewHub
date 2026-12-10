import express from "express";

import { protect } from "../middleware/auth.middleware.js";

import {
  getFeedback,
} from "../controllers/aiFeedback.controller.js";


const router = express.Router();


// Get AI Feedback
router.get(
  "/:sessionId",
  protect,
  getFeedback
);


export default router;