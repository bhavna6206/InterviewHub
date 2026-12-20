import mongoose from "mongoose";


const answerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "questionType",
      required: true,
    },

    questionType: {
      type: String,
      enum: [
        "Question",
        "GeneratedQuestion",
      ],
      default: "Question",
    },

    userAnswer: {
      type: String,
      default: "",
    },

    isCorrect: {
      type: Boolean,
      default: false,
    },

    timeTaken: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  }
);


const interviewSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },


    category: {
      type: String,
      enum: [
        "DSA",
        "CS",
        "HR",
      ],
      required: true,
    },


    difficulty: {
      type: String,
      enum: [
        "Easy",
        "Medium",
        "Hard",
      ],
      required: true,
    },


    questions: [
      answerSchema
    ],


    totalQuestions: {
      type: Number,
      required: true,
    },


    score: {
      type: Number,
      default: 0,
    },


    status: {
      type: String,
      enum: [
        "In Progress",
        "Completed",
      ],
      default: "In Progress",
    },


    startedAt: {
      type: Date,
      default: Date.now,
    },


    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index to quickly find all interview sessions of a user
interviewSessionSchema.index({
  user: 1,
});

// Index to quickly find a user's sessions by status
interviewSessionSchema.index({
  user: 1,
  status: 1,
});


const InterviewSession = mongoose.model(
  "InterviewSession",
  interviewSessionSchema
);


export default InterviewSession;