import jwt from "jsonwebtoken";
import User from "../models/user.model.js";


export const protect = async (req, res, next) => {

  try {

    let token;


    // Check Authorization Header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {

      token =
        req.headers.authorization.split(" ")[1];

    }


    // Check Cookie
    if (!token && req.cookies.token) {

      token = req.cookies.token;

    }



    if (!token) {

      return res.status(401).json({

        success: false,

        message:
          "Not authorized, token missing",

      });

    }



    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );



    const user =
      await User.findById(
        decoded.id
      ).select("-password");



    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "User not found",

      });

    }



    req.user = user;


    next();



  } catch (error) {

    return res.status(401).json({

      success: false,

      message:
        "Not authorized, invalid token",

    });

  }

};