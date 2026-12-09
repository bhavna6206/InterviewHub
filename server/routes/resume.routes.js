import express from "express";

import {
  uploadResume,
  deleteResume,
} from "../controllers/resume.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import upload from "../middleware/upload.middleware.js";


const router = express.Router();



// Upload Resume
router.post(

  "/",

  protect,

  upload.single("resume"),

  uploadResume

);



// Delete Resume
router.delete(

  "/",

  protect,

  deleteResume

);



export default router;