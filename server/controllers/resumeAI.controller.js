import User from "../models/user.model.js";

import GeneratedQuestion from "../models/generatedQuestion.model.js";

import {
  generateResumeQuestions,
} from "../services/resumeAI.service.js";



// Generate AI Resume Questions
export const generateAIQuestions = async (
  req,
  res
) => {

  try {

    const user = await User.findById(
      req.user._id
    );


    if (!user) {

      return res.status(404).json({

        success:false,

        message:"User not found",

      });

    }


    if (!user.resumeText) {

      return res.status(400).json({

        success:false,

        message:"Please upload resume first",

      });

    }


    const questions =
      await generateResumeQuestions(
        user.resumeText
      );


    const savedQuestions =
      await GeneratedQuestion.insertMany(

        questions.map((question) => ({

          user: user._id,

          question,

          source:"resume",

        }))

      );


    return res.status(200).json({

      success:true,

      message:
        "AI questions generated successfully",

      questions:
        savedQuestions,

    });


  } catch(error) {

    return res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};