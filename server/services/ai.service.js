const removeDuplicates = (array) => {
  return [...new Set(array)];
};


export const generateAIInterviewFeedback = async (answers) => {

  const totalQuestions = answers.length;

  const answeredQuestions = answers.filter(
    (answer) =>
      answer.userAnswer &&
      answer.userAnswer.trim().length > 0
  ).length;

  const correctAnswers = answers.filter(
    (answer) => answer.isCorrect
  ).length;

  const accuracyPercentage =
    totalQuestions > 0
      ? Math.round(
          (correctAnswers / totalQuestions) * 100
        )
      : 0;

  const completionPercentage =
    totalQuestions > 0
      ? Math.round(
          (answeredQuestions / totalQuestions) * 100
        )
      : 0;

  const answerAccuracy =
    totalQuestions > 0
      ? (correctAnswers / totalQuestions) * 10
      : 0;

  const completionScore =
    completionPercentage / 10;

  let overallScore = Math.round(
    (answerAccuracy * 0.7) +
    (completionScore * 0.3)
  );

  if (overallScore > 10) {
    overallScore = 10;
  }

  const strengths = [];
  const weaknesses = [];
  const suggestions = [];

  if (answeredQuestions === totalQuestions) {
    strengths.push("Completed all interview questions");
  } else {
    weaknesses.push(
      `Answered ${answeredQuestions} out of ${totalQuestions} questions`
    );
    suggestions.push(
      "Attempt all interview questions to improve your overall score"
    );
  }

  if (correctAnswers > 0) {
    strengths.push(
      `${correctAnswers} answer(s) were evaluated as correct`
    );
  }

  if (correctAnswers < totalQuestions) {
    weaknesses.push(
      "Some answers need better technical explanation"
    );
    suggestions.push(
      "Explain your reasoning with more technical details"
    );
  }

  if (overallScore >= 8) {
    suggestions.push(
      "Excellent performance. Continue practicing advanced interview questions."
    );
  } else if (overallScore >= 5) {
    suggestions.push(
      "Good progress. Improve answer depth and consistency."
    );
  } else {
    suggestions.push(
      "Practice more mock interviews and strengthen core concepts."
    );
  }


  let performance = "";

  if (overallScore >= 9) {
    performance = "Excellent";
  } else if (overallScore >= 7) {
    performance = "Good";
  } else if (overallScore >= 5) {
    performance = "Average";
  } else {
    performance = "Needs Improvement";
  }

  return {
    overallScore,

    performance,

    accuracyPercentage,

    completionPercentage,

    answeredQuestions,

    totalQuestions,

    strengths:
      removeDuplicates(strengths),

    weaknesses:
      removeDuplicates(weaknesses),

    suggestions:
      removeDuplicates(suggestions),
  };

};