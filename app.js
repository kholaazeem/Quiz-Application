const questions = [
  {
    question: "5 + 3 = ?",
    options: ["6", "7", "8", "9"],
    answer: 2
  },
  {
    question: "10 - 4 = ?",
    options: ["5", "6", "7", "8"],
    answer: 1
  },
  {
    question: "6 × 2 = ?",
    options: ["10", "11", "12", "14"],
    answer: 2
  },
  {
    question: "12 ÷ 3 = ?",
    options: ["3", "4", "5", "6"],
    answer: 1
  },
  {
    question: "9 + 7 = ?",
    options: ["14", "15", "16", "17"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".btn");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const progress = document.getElementById("progress");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  let q = questions[currentQuestion];
  questionElement.textContent = q.question;
  progress.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  optionButtons.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.style.background = "#007bff";
    btn.disabled = false;
  });

  nextButton.style.display = "none";
  restartBtn.style.display = "none";
}

function checkAnswer(selected) {
  let correct = questions[currentQuestion].answer;

  if (selected === correct) {
    score++;
    optionButtons[selected].style.background = "green";
  } else {
    optionButtons[selected].style.background = "red";
    optionButtons[correct].style.background = "green";
  }

  optionButtons.forEach(btn => btn.disabled = true);
  nextButton.style.display = "block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionElement.textContent = "🎉 Quiz Completed!";
    progress.textContent = "";
    scoreDisplay.textContent = `Your Score: ${score} / ${questions.length}`;
    document.querySelector(".options").style.display = "none";
    nextButton.style.display = "none";
    restartBtn.style.display = "inline-block";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  scoreDisplay.textContent = "";
  document.querySelector(".options").style.display = "grid";
  loadQuestion();
}

loadQuestion();
