import mongoose from "mongoose";


const questionSchema = new mongoose.Schema(

  {

    title: {

      type: String,

      required: true,

      trim: true,

    },


    description: {

      type: String,

      required: true,

    },


    category: {

      type: String,

      enum: [

        "DSA",
        "CS",
        "HR"

      ],

      required: true,

    },


    topic: {

      type: String,

      required: true,

      trim: true,

    },


    difficulty: {

      type: String,

      enum: [

        "Easy",
        "Medium",
        "Hard"

      ],

      default: "Easy",

    },


    company: {

      type: String,

      default: "",

      trim: true,

    },


    tags: [

      {

        type: String,

        trim: true,

      }

    ],


    solution: {

      type: String,

      default: "",

    },


    createdBy: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

    },


  },

  {

    timestamps: true,

  }

);



const Question = mongoose.model(

  "Question",

  questionSchema

);



export default Question;