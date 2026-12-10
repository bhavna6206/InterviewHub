export const generateAIInterviewFeedback = async (
  answers
) => {

  let score = 0;

  let strengths = [];

  let weaknesses = [];

  let suggestions = [];


  answers.forEach((answer) => {

    if (
      answer.userAnswer &&
      answer.userAnswer.trim().length > 20
    ) {

      score += 10;

      strengths.push(
        "Provided a detailed explanation"
      );

    } 
    else {

      weaknesses.push(
        "Answer needs more explanation"
      );

    }

  });


  if (score >= 70) {

    suggestions.push(
      "Keep practicing advanced interview problems"
    );

  } 
  else {

    suggestions.push(
      "Focus on explaining your approach clearly"
    );

    suggestions.push(
      "Practice more mock interviews"
    );

  }


  return {

    overallScore: score,

    strengths,

    weaknesses,

    suggestions,

  };

};