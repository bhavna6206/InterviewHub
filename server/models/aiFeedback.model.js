import mongoose from "mongoose";


const aiFeedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    interviewSession: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewSession",
      required: true,
    },

    overallScore: {
      type: Number,
      default: 0,
    },

    accuracyPercentage: {
      type: Number,
      default: 0,
    },

    performance: {
      type: String,
      enum: [
        "Excellent",
        "Good",
        "Average",
        "Needs Improvement",
      ],
    },

    strengths: [
      {
        type: String,
      },
    ],

    weaknesses: [
      {
        type: String,
      },
    ],

    suggestions: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for fetching feedback by user
aiFeedbackSchema.index({
  user: 1,
});


// Index for fetching feedback by interview session
aiFeedbackSchema.index({
  interviewSession: 1,
});


const AIFeedback = mongoose.model(
  "AIFeedback",
  aiFeedbackSchema
);


export default AIFeedback;