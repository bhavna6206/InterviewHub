import express from "express";

import {

  getQuestions,

  getQuestionById,

  createQuestion,

  updateQuestion,

  deleteQuestion,

} from "../controllers/question.controller.js";


import { protect } from "../middleware/auth.middleware.js"
import authorize from "../middleware/role.middleware.js";;



const router = express.Router();



// Get all questions
router.get(

  "/",

  getQuestions

);



// Get single question
router.get(

  "/:id",

  getQuestionById

);



// Create question
router.post(

  "/",

  protect,

  createQuestion

);


router.put(
  "/:id",
  protect,
  authorize("admin", "interviewer"),
  updateQuestion
);


// Delete question
router.delete(

  "/:id",

  protect,

  deleteQuestion

);



export default router;