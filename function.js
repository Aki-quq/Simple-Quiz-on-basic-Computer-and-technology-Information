//dom elem
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

//questions and answers
const quizQuestions = [
  {
    question: "What is considered the Brain of the System Unit?",
    answers: [
      { text: "Motherboard", correct: false },
      { text: "System Unit Case", correct: false },
      { text: "Central Processing Unit", correct: true },
      { text: "RAM card", correct: false },
    ],
  },
  {
    question: "What is  kind of topology does a computer network use if all devices are connected to a central hub?",
    answers: [
      { text: "Bus Topology", correct: false },
      { text: "Star Topology", correct: true },
      { text: "Ring Topology", correct: false },
      { text: "Mesh Topology", correct: false },
    ],
  },
  {
    question: "Who is considered the father of the computer?",
    answers: [
      { text: "Charles Babbage", correct: true },
      { text: "Alan Turing", correct: false },
      { text: "John von Neumann", correct: false },
      { text: "Bill Gates", correct: false },
    ],
  },
  {
    question: "Who was the first programmer in history?",
    answers: [
      { text: "Ada Lovelace", correct: true },
      { text: "Grace Hopper", correct: false },
      { text: "Katherine Johnson", correct: false },
      { text: "Margaret Hamilton", correct: false },
    ],
  },
  {
    question: "Who is considered the father of Computer Science?",
    answers: [
      { text: "Alan Turing", correct: true },
      { text: "Ma'am Nina", correct: false },
      { text: "Dastas", correct: false },
      { text: "Charles Babage", correct: false },
    ],
  },
];

//quiz stats
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//events

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {

  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active"); 

  showQuestion();
}

function showQuestion() {
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    currentQuestionSpan.textContent = currentQuestionIndex + 1
    
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    //This clears content so when we go to next question, old answers are not there
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const Button = document.createElement("button");
        Button.textContent = answer.text;
        Button.classList.add("answers-btn");

        Button.dataset.correct = answer.correct;

        Button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(Button);
    });
}

function selectAnswer(event) {

    if (answersDisabled) return;

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
});

if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
}

setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
},1000)
}

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "Congratulations! You're a computer science genius!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Thats good!";
    } else if (percentage >= 50) {
        resultMessage.textContent = "Atleast pasado?";
    } else {
        resultMessage.textContent = "Tngna bobo ampota, drop out ka na boi";   
    }    
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}