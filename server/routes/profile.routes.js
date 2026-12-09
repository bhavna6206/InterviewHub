import express from "express";

import {
  getProfile,
  updateProfile,
} from "../controllers/profile.controller.js";

import { protect } from "../middleware/auth.middleware.js";


const router = express.Router();



// Get Profile
router.get(

  "/",

  protect,

  getProfile

);



// Update Profile
router.put(

  "/",

  protect,

  updateProfile

);



export default router;