import InterviewSession from "../models/interviewSession.model.js";


// Get Dashboard Statistics
export const getDashboardStats = async (req, res) => {
  try {

    const userId = req.user._id;


    const totalInterviews =
      await InterviewSession.countDocuments({
        user: userId,
      });


    const completedInterviews =
      await InterviewSession.countDocuments({
        user: userId,
        status: "Completed",
      });


    const scoreData =
      await InterviewSession.aggregate([
        {
          $match: {
            user: userId,
            status: "Completed",
          },
        },
        {
          $group: {
            _id: null,
            averageScore: {
              $avg: "$score",
            },
            bestScore: {
              $max: "$score",
            },
          },
        },
      ]);


    const categoryPerformance =
      await InterviewSession.aggregate([
        {
          $match: {
            user: userId,
            status: "Completed",
          },
        },
        {
          $group: {
            _id: "$category",
            averageScore: {
              $avg: "$score",
            },
          },
        },
      ]);

    const recentInterviews =
      await InterviewSession.find({
        user: userId,
      })
        .sort({
          createdAt: -1,
        })
        .limit(5)
        .select(
          "category difficulty score status completedAt"
        )
        .lean();


    const progressTrend =
    await InterviewSession.find({
        user: userId,
        status: "Completed",
    })
        .sort({
        createdAt: 1,
        })
        .select(
        "score createdAt"
        )
        .lean();


    return res.status(200).json({

      success: true,

      dashboard: {

        totalInterviews,

        completedInterviews,

        averageScore:
          scoreData[0]?.averageScore || 0,

        bestScore:
          scoreData[0]?.bestScore || 0,

        categoryPerformance,
        recentInterviews,
        progressTrend,

      },

    });


  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};