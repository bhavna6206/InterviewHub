import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";

import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";



const sendTokenCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite:
      process.env.NODE_ENV === "production" ? "none" : "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};



// Register User
export const registerUser = async (req, res) => {

  try {

    const errors = validationResult(req);


    if (!errors.isEmpty()) {

      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });

    }


    const {
      name,
      email,
      password,
    } = req.body;



    const existingUser =
      await User.findOne({ email });



    if (existingUser) {

      return res.status(400).json({

        success: false,

        message: "User already exists",

      });

    }



    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );



    const user = await User.create({

      name,

      email,

      password: hashedPassword,

    });



    const token =
      generateToken(user._id);



    sendTokenCookie(
      res,
      token
    );



    return res.status(201).json({

      success: true,

      message:
        "User registered successfully",

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

      },

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};





// Login User
export const loginUser = async (req, res) => {

  try {
    console.log("LOGIN CONTROLLER REACHED");

    const errors =
      validationResult(req);



    if (!errors.isEmpty()) {

      return res.status(400).json({

        success: false,

        errors: errors.array(),

      });

    }



    const {
      email,
      password,
    } = req.body;



    const user =
      await User.findOne({
        email,
      }).select("+password");



    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid email or password",

      });

    }



    const isPasswordCorrect =
      await bcrypt.compare(
        password,
        user.password
      );



    if (!isPasswordCorrect) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid email or password",

      });

    }



    const token =
      generateToken(user._id);



    sendTokenCookie(
      res,
      token
    );



    return res.status(200).json({

      success: true,

      message:
        "Login successful",

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

      },

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};





// Get Current User
export const getCurrentUser = async (req, res) => {

  try {

    return res.status(200).json({

      success: true,

      user: req.user,

    });


  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};





// Logout User
export const logoutUser = async (req, res) => {

  try {

    res.cookie(
      "token",
      "",
      {
        httpOnly: true,
        expires: new Date(0),
      }
    );


    return res.status(200).json({

      success: true,

      message:
        "Logout successful",

    });


  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};