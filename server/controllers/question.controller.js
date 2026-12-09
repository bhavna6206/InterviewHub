import Question from "../models/question.model.js";



// Get All Questions
export const getQuestions = async (req, res) => {

  try {

    const {
      category,
      difficulty,
      company,
      search
    } = req.query;


    let filter = {};



    if (category) {

      filter.category = category;

    }



    if (difficulty) {

      filter.difficulty = difficulty;

    }



    if (company) {

      filter.company = company;

    }



    if (search) {

      filter.$or = [

        {
          title: {
            $regex: search,
            $options: "i"
          }
        },

        {
          topic: {
            $regex: search,
            $options: "i"
          }
        }

      ];

    }



    const questions = await Question.find(filter)
      .sort({
        createdAt: -1
      });



    return res.status(200).json({

      success: true,

      count: questions.length,

      questions

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message

    });

  }

};





// Get Single Question
export const getQuestionById = async (req, res) => {

  try {


    const question = await Question.findById(
      req.params.id
    );



    if (!question) {

      return res.status(404).json({

        success: false,

        message: "Question not found"

      });

    }



    return res.status(200).json({

      success: true,

      question

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message

    });

  }

};







// Create Question
export const createQuestion = async (req, res) => {

  try {


    const question = await Question.create({

      ...req.body,

      createdBy: req.user._id

    });



    return res.status(201).json({

      success: true,

      message: "Question created successfully",

      question

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message

    });

  }

};



// Update Question
export const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    const updatedQuestion = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Question updated successfully",
      question: updatedQuestion,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




// Delete Question
export const deleteQuestion = async (req, res) => {

  try {


    const question = await Question.findById(
      req.params.id
    );



    if (!question) {

      return res.status(404).json({

        success: false,

        message: "Question not found"

      });

    }



    await question.deleteOne();



    return res.status(200).json({

      success: true,

      message: "Question deleted successfully"

    });



  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message

    });

  }

};