export const evaluateAnswer = async (
  question,
  answer
) => {

  if (!answer || answer.trim().length === 0) {

    return {

      score: 0,

      feedback:
        "No answer provided.",

      strength:
        "No response submitted.",

      improvement:
        "Attempt every interview question.",

    };

  }


  const questionText =
    typeof question === "string"
      ? question.toLowerCase()
      : question.question?.toLowerCase() || "";


  const answerText =
    answer.toLowerCase();



  let score = 5;


  const keywords =
    questionText
      .split(" ")
      .filter(
        word => word.length > 4
      );


  let matchedKeywords = 0;


  keywords.forEach((keyword) => {

    if (
      answerText.includes(keyword)
    ) {

      matchedKeywords++;

    }

  });



  if (matchedKeywords > 0) {

    score += 2;

  }


  if (answer.length > 100) {

    score += 2;

  }


  if (answer.length > 250) {

    score += 1;

  }


  if (score > 10) {

    score = 10;

  }



  let feedback = "";

  let strength = "";

  let improvement = "";



  if (score >= 8) {

    feedback =
      "Strong answer with good explanation.";

    strength =
      "Good technical understanding and detailed explanation.";

    improvement =
      "Try adding real project examples and edge cases.";

  }

  else if (score >= 5) {

    feedback =
      "Average answer. More details can improve it.";

    strength =
      "Basic understanding of the concept is demonstrated.";

    improvement =
      "Explain the approach, working process and technical reasoning.";

  }

  else {

    feedback =
      "Answer needs improvement.";

    strength =
      "Attempt was made to answer the question.";

    improvement =
      "Revise the concept and provide a clearer explanation.";

  }



  return {

    score,

    feedback,

    strength,

    improvement,

  };

};