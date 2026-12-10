import InterviewSession from "../models/interviewSession.model.js";
import Question from "../models/question.model.js";
import AIFeedback from "../models/aiFeedback.model.js";
import {
  generateAIInterviewFeedback,
} from "../services/ai.service.js";


// Start Interview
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

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No questions found",
      });
    }

    const session = await InterviewSession.create({
      user: req.user._id,
      category,
      difficulty,
      totalQuestions: questions.length,
      questions: questions.map((q) => ({
        question: q._id,
      })),
    });

    return res.status(201).json({
      success: true,
      message: "Interview started successfully",
      sessionId: session._id,
      questions,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Submit Interview
export const submitInterview = async (req, res) => {
  try {
    const { answers } = req.body;

    const session = await InterviewSession.findById(
      req.params.sessionId
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Interview session not found",
      });
    }


    let score = 0;


    session.questions = session.questions.map((item) => {

      const submittedAnswer = answers.find(
        (ans) =>
          ans.questionId.toString() ===
          item.question.toString()
      );


      if (submittedAnswer) {

        item.userAnswer = submittedAnswer.answer;

        item.timeTaken =
          submittedAnswer.timeTaken || 0;


        // Temporary scoring logic
        // AI evaluation will replace this later
        if (
          submittedAnswer.answer &&
          submittedAnswer.answer.trim().length > 0
        ) {
          item.isCorrect = true;
          score++;
        }

      }


      return item;

    });


    session.score = score;

    session.status = "Completed";

    session.completedAt = new Date();


    await session.save();

    const aiResult =
        await generateAIInterviewFeedback(
            session.questions
        );


        const feedback =
        await AIFeedback.create({

            user: req.user._id,

            interviewSession: session._id,

            overallScore:
            aiResult.overallScore,

            strengths:
            aiResult.strengths,

            weaknesses:
            aiResult.weaknesses,

            suggestions:
            aiResult.suggestions,

        });

    return res.status(200).json({
      success: true,
      message: "Interview submitted successfully",
      score,
      totalQuestions: session.totalQuestions,
      session,
      feedback,
    });


  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get Interview History
export const getInterviewHistory = async (req, res) => {
  try {

    const interviews = await InterviewSession.find({
      user: req.user._id,
    })
      .sort({
        createdAt: -1,
      })
      .populate(
        "questions.question",
        "title category difficulty"
      );


    return res.status(200).json({
      success: true,
      count: interviews.length,
      interviews,
    });


  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};