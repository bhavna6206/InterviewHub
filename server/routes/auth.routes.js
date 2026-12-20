import express from "express";
import { body } from "express-validator";
import { rateLimit } from "express-rate-limit";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";


const router = express.Router();

const authLimiter = rateLimit({

  windowMs:
    15 * 60 * 1000,

  max:
    10,

  message: {

    success: false,

    message:
      "Too many authentication attempts. Please try again later."

  },

});



// Register
router.post(

  "/register",

  authLimiter,

  [

    body("name")
      .notEmpty()
      .withMessage(
        "Name is required"
      ),


    body("email")
      .isEmail()
      .withMessage(
        "Valid email is required"
      ),


    body("password")
      .isLength({
        min: 6,
      })
      .withMessage(
        "Password must be at least 6 characters"
      ),

  ],

  registerUser

);




// Login
router.post(

  "/login",

  authLimiter,

  [

    body("email")
      .isEmail()
      .withMessage(
        "Valid email is required"
      ),


    body("password")
      .notEmpty()
      .withMessage(
        "Password is required"
      ),

  ],

  loginUser

);




// Current User
router.get(

  "/me",

  protect,

  getCurrentUser

);




// Logout
router.post(

  "/logout",

  logoutUser

);



export default router;