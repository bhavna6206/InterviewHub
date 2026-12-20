import InterviewSession from "../models/interviewSession.model.js";
import Question from "../models/question.model.js";
import AIFeedback from "../models/aiFeedback.model.js";
import {
  generateAIInterviewFeedback,
} from "../services/ai.service.js";
import GeneratedQuestion from "../models/generatedQuestion.model.js";
import {
  evaluateAnswer,
} from "../services/answerEvaluation.service.js";


// Start Normal Interview
export const startInterview = async (req, res) => {

  try {

    const {
      category,
      difficulty,
      totalQuestions,
    } = req.body;


    if (!category || !difficulty) {

      return res.status(400).json({
        success: false,
        message: "Category and difficulty are required",
      });

    }


    const limit = totalQuestions || 10;


    const questions = await Question.aggregate([
      {
        $match: {
          category,
          difficulty,
        },
      },
      {
        $sample: {
          size: limit,
        },
      },
    ]);


    if (!questions.length) {

      return res.status(404).json({
        success: false,
        message: "No questions found",
      });

    }


    const session =
      await InterviewSession.create({

        user: req.user._id,

        category,

        difficulty,

        totalQuestions:
          questions.length,

        questions:
          questions.map((q) => ({
            question: q._id,
            questionType: "Question",
          })),

      });



    return res.status(201).json({

      success: true,

      message:
        "Interview started successfully",

      sessionId:
        session._id,

      questions,

    });


  } catch(error) {

    console.error(error);

    return res.status(500).json({

      success:false,

      message:error.message,

    });

  }

};



// Submit Interview
export const submitInterview = async (
  req,
  res
) => {

  try {

    const {
      answers = [],
    } = req.body;



    const session =
      await InterviewSession.findById(
        req.params.sessionId
      )
      .populate(
        "questions.question"
      );



    if (!session) {

      return res.status(404).json({

        success:false,

        message:
          "Interview session not found",

      });

    }



    let score = 0;



    session.questions =
      await Promise.all(

        session.questions.map(
          async (item) => {


            const questionId =
              item.question._id
                ? item.question._id.toString()
                : item.question.toString();



            const submittedAnswer =
              answers.find(
                (ans) =>
                  ans.questionId.toString()
                  === questionId
              );



            if (submittedAnswer) {


              item.userAnswer =
                submittedAnswer.answer;



              item.timeTaken =
                submittedAnswer.timeTaken || 0;



              const evaluation =
                await evaluateAnswer(

                  item.question,

                  submittedAnswer.answer

                );



              item.isCorrect =
                evaluation.score >= 7;



              if(item.isCorrect){

                score++;

              }


            }



            return item;


          }

        )

      );




    session.score =
      score;


    session.status =
      "Completed";


    session.completedAt =
      new Date();



    await session.save();



    const populatedSession =
      await InterviewSession.findById(
        session._id
      )
      .populate(
        "questions.question"
      )
      .lean();



    const aiResult =
      await generateAIInterviewFeedback(
        populatedSession.questions
      );



    const feedback =
      await AIFeedback.create({

        user:
          req.user._id,


        interviewSession:
          session._id,


        overallScore:
          aiResult.overallScore,

        accuracyPercentage:
          aiResult.accuracyPercentage,

        performance: 
          aiResult.performance,


        strengths:
          aiResult.strengths,


        weaknesses:
          aiResult.weaknesses,


        suggestions:
          aiResult.suggestions,


      });



    return res.status(200).json({

      success:true,

      message:
        "Interview submitted successfully",

      score,

      totalQuestions:
        session.totalQuestions,

      session,

      feedback,

    });



  } catch(error) {


    return res.status(500).json({

      success:false,

      message:error.message,

    });


  }

};



// Get Interview History
export const getInterviewHistory = async (
  req,
  res
) => {

  try {

    console.log("History API started");

    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const skip =
      (page - 1) * limit;
    

    const total =
      await InterviewSession.countDocuments({
        user: req.user._id,
      });


    const interviews =
      await InterviewSession.find({
        user:req.user._id,
      })
      .sort({
        createdAt:-1,
      })
      .skip(skip)
      .limit(limit)
      .select(
        "category difficulty score status totalQuestions completedAt createdAt"
      )
      .lean();


    console.log("History API completed");
    return res.status(200).json({

      success:true,

      page,

      limit,

      total,

      totalPages:
        Math.ceil(total / limit),

      count:
        interviews.length,

      interviews,

    });



  } catch(error) {


    return res.status(500).json({

      success:false,

      message:error.message,

    });


  }

};



// Start Resume Interview
export const startResumeInterview = async (
  req,
  res
) => {


  try {


    const {
      category,
      difficulty,
    } = req.body;



    const questions =
      await GeneratedQuestion.find({

        user:req.user._id,

      })
      .lean();



    if(!questions.length){

      return res.status(404).json({

        success:false,

        message:
          "No generated resume questions found. Generate them first.",

      });

    }




    const session =
      await InterviewSession.create({

        user:req.user._id,


        category:
          category || "HR",


        difficulty:
          difficulty || "Medium",


        totalQuestions:
          questions.length,


        questions:

          questions.map((q)=>({

            question:
              q._id,


            questionType:
              "GeneratedQuestion",


            userAnswer:
              "",


            isCorrect:
              false,


            timeTaken:
              0,

          })),


        status:
          "In Progress",


      });




    return res.status(201).json({

      success:true,


      message:
        "Resume interview started successfully",


      session,


    });



  } catch(error){


    return res.status(500).json({

      success:false,

      message:error.message,

    });


  }


};