import express from "express";
import { body } from "express-validator";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";


const router = express.Router();



// Register
router.post(

  "/register",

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