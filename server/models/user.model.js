import mongoose from "mongoose";


const userSchema = new mongoose.Schema(

  {

    name: {

      type: String,

      required: true,

      trim: true,

    },


    email: {

      type: String,

      required: true,

      unique: true,

      lowercase: true,

      trim: true,

    },


    password: {

      type: String,

      required: true,

      minlength: 6,

      select: false,

    },


    avatar: {

      type: String,

      default: "",

    },


    bio: {

      type: String,

      default: "",

      maxlength: 500,

    },


    skills: [

      {

        type: String,

        trim: true,

      }

    ],



    education: [

      {

        degree: {

          type: String,

          default: "",

        },


        institution: {

          type: String,

          default: "",

        },


        year: {

          type: String,

          default: "",

        },

      }

    ],



    experience: [

      {

        company: {

          type: String,

          default: "",

        },


        role: {

          type: String,

          default: "",

        },


        duration: {

          type: String,

          default: "",

        },

      }

    ],



    resume: {

      type: String,

      default: "",

    },

    resumeText: {
      type: String,
      default: "",
    },


    profileCompletion: {

      type: Number,

      default: 0,

    },


    role: {

      type: String,

      enum: [
        "user",
        "candidate",
        "interviewer",
        "admin"
      ],

      default: "user",

    },


  },

  {

    timestamps: true,

  }

);



const User = mongoose.model(
  "User",
  userSchema
);

console.log(
  "ROLE ENUM:",
  userSchema.path("role").enumValues
);


export default User;