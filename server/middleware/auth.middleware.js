import jwt from "jsonwebtoken";
import User from "../models/user.model.js";


export const protect = async (req, res, next) => {

  try {
    console.log("Protect middleware reached");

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
    if (
      !token &&
      req.cookies &&
      req.cookies.token
    ) {

      token = req.cookies.token;

    }


    if (!token) {

      return res.status(401).json({

        success: false,

        message:
          "Authentication required. Please login.",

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
          "User account not found.",

      });

    }


    req.user = user;


    next();


  } catch (error) {


    if (
      error.name === "TokenExpiredError"
    ) {

      return res.status(401).json({

        success: false,

        message:
          "Session expired. Please login again.",

      });

    }


    if (
      error.name === "JsonWebTokenError"
    ) {

      return res.status(401).json({

        success: false,

        message:
          "Invalid authentication token.",

      });

    }


    return res.status(401).json({

      success: false,

      message:
        "Authentication failed.",

    });


  }

};