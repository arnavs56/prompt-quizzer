const quizQuestions = [
  { question: "What is the capital of India?", answer: "delhi" },
  { question: "Which language runs in the browser?", answer: "javascript" },
  { question: "How many days are in a week?", answer: "7" },
  { question: "What is 5 + 3?", answer: "8" },
  { question: "Which planet is called the Red Planet?", answer: "mars" },
  { question: "Who is known as the Father of Computers?", answer: "charles babbage" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {

    let userInput = prompt("Q" + (i + 1) + ". " + quizQuestions[i].question);

    if (userInput === null) {
      userInput = "";
    }

    userInput = userInput.toLowerCase().trim();

    if (userInput === quizQuestions[i].answer) {
      score++;
      alert("Correct! ✅");
    } else {
      alert("Wrong ❌. The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Over! Your score: " + score + " out of " + quizQuestions.length);
}

runQuiz();
