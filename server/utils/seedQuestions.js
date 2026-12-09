import mongoose from "mongoose";
import dotenv from "dotenv";

import Question from "../models/question.model.js";


dotenv.config();



const questions = [

  {
    title: "Two Sum",

    description:
      "Given an array of integers and a target, return indices of two numbers that add up to the target.",

    category: "DSA",

    topic: "Arrays",

    difficulty: "Easy",

    company: "Google",

    tags: [
      "Array",
      "Hashing"
    ],

    solution:
      "Use HashMap to store visited numbers and check target - current value."
  },


  {
    title: "Reverse String",

    description:
      "Reverse a string in-place using constant extra space.",

    category: "DSA",

    topic: "Strings",

    difficulty: "Easy",

    company: "Amazon",

    tags: [
      "Two Pointer",
      "String"
    ],

    solution:
      "Use two pointers from both ends and swap characters."
  },


  {
    title: "Merge Intervals",

    description:
      "Merge all overlapping intervals from a given collection of intervals.",

    category: "DSA",

    topic: "Intervals",

    difficulty: "Medium",

    company: "Microsoft",

    tags: [
      "Sorting",
      "Intervals"
    ],

    solution:
      "Sort intervals by start time and merge overlapping ranges."
  },


  {
    title: "What is OOP?",

    description:
      "Explain Object Oriented Programming concepts.",

    category: "CS",

    topic: "OOP",

    difficulty: "Easy",

    company: "",

    tags: [
      "Java",
      "Programming"
    ],

    solution:
      "OOP is based on objects and concepts like inheritance, encapsulation, polymorphism and abstraction."
  },


  {
    title: "Process vs Thread",

    description:
      "Explain the difference between process and thread.",

    category: "CS",

    topic: "Operating System",

    difficulty: "Medium",

    company: "",

    tags: [
      "OS"
    ],

    solution:
      "Process is an independent program execution unit while thread is a lightweight execution unit inside a process."
  },


  {
    title: "Tell me about yourself",

    description:
      "Common HR interview introduction question.",

    category: "HR",

    topic: "Introduction",

    difficulty: "Easy",

    company: "",

    tags: [
      "HR"
    ],

    solution:
      "Answer with your background, skills, projects and career goals."
  }

];




const seedQuestions = async () => {

  try {

    await mongoose.connect(
      process.env.MONGO_URI
    );


    await Question.deleteMany();


    await Question.insertMany(
      questions
    );


    console.log(
      "Questions seeded successfully"
    );


    process.exit();


  } catch (error) {

    console.log(
      error.message
    );

    process.exit(1);

  }

};



seedQuestions();