import mongoose from "mongoose";


const generatedQuestionSchema =
  new mongoose.Schema(
    {

      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },


      question: {
        type: String,
        required: true,
      },


      source: {
        type: String,
        default: "resume",
      },

    },
    {
      timestamps: true,
    }
  );

  // Index for fetching user's generated questions
generatedQuestionSchema.index({
  user: 1,
});


// Index for filtering question source per user
generatedQuestionSchema.index({
  user: 1,
  source: 1,
});


const GeneratedQuestion =
  mongoose.model(
    "GeneratedQuestion",
    generatedQuestionSchema
  );


export default GeneratedQuestion;