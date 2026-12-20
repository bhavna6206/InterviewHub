import fs from "fs";
import User from "../models/user.model.js";
import {
  extractResumeText,
} from "../services/pdf.service.js";


// Upload Resume
export const uploadResume = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        success: false,

        message: "Please upload a resume",

      });

    }


    const user = await User.findById(
      req.user._id
    );


    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User not found",

      });

    }


    user.resume = req.file.path;


    const resumeText =
      await extractResumeText(
        req.file.path
      );


    user.resumeText = resumeText;


    await user.save();


    return res.status(200).json({

      success: true,

      message: "Resume uploaded successfully",

      resume: user.resume,
      resumeTextLength:
      user.resumeText.length,

    });


  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};





// Delete Resume
export const deleteResume = async (req, res) => {

  try {

    const user = await User.findById(
      req.user._id
    );


    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User not found",

      });

    }



    if (user.resume) {

      if (fs.existsSync(user.resume)) {

        fs.unlinkSync(user.resume);

      }

    }



    user.resume = "";


    await user.save();



    return res.status(200).json({

      success: true,

      message: "Resume deleted successfully",

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};