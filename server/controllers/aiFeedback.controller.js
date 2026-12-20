import AIFeedback from "../models/aiFeedback.model.js";


// Get AI Feedback
export const getFeedback = async (req, res) => {

  try {

    const feedback = await AIFeedback.findOne({
      interviewSession: req.params.sessionId,
      user: req.user._id,
    })
    .lean();


    if (!feedback) {

      return res.status(404).json({
        success: false,
        message: "Feedback not found",
      });

    }


    return res.status(200).json({

      success: true,

      feedback,

    });


  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};