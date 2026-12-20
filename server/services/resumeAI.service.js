export const generateResumeQuestions = async (
  resumeText
) => {

  const questions = [];


  if (
    resumeText.toLowerCase()
      .includes("react")
  ) {

    questions.push(
      "Explain your experience with React and component architecture."
    );

  }


  if (
    resumeText.toLowerCase()
      .includes("node")
  ) {

    questions.push(
      "Explain how you built backend APIs using Node.js."
    );

  }


  if (
    resumeText.toLowerCase()
      .includes("mongodb")
  ) {

    questions.push(
      "Explain your MongoDB schema design decisions."
    );

  }


  questions.push(
    "Explain your most challenging project and how you solved it."
  );


  return questions;

};