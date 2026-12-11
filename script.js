// DOM Elements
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

// Quiz questions
const quizQuestions = [
  {
    question: "Which of the following is considered a basic human need?",
    answers: [
      { text: "Entertainment", correct: false },
      { text: "Food", correct: true },
      { text: "Transportation", correct: false },
      { text: "Communication", correct: false },
    ],
  },
  {
    question: "Why does the human body need water?",
    answers: [
      { text: "To regulate body temperature and support bodily functions", correct: true },
      { text: "To increase body weight and muscle size", correct: false },
      { text: "To provide the body with dietary fibre", correct: false },
      { text: "To replace the body's need for food", correct: false },
    ],
  },
  {
    question: "What is the primary purpose of shelter in human life?",
    answers: [
      { text: "To provide a comfortable place for social gatherings", correct: false },
      { text: "To provide storage for household belongings", correct: false },
      { text: "To protect people from weather conditions and environmental dangers", correct: true },
      { text: "To provide a permanent workplace for family members", correct: false },
    ],
  },
  {
    question: "Which personal hygiene practice helps reduce the spread of infectious diseases?",
    answers: [
      { text: "Taking a bath with clean water every morning", correct: false },
      { text: "Washing hands thoroughly with soap and clean water", correct: true },
      { text: "Changing clothes regularly throughout the day", correct: false },
      { text: "Brushing teeth after every major meal", correct: false },
    ],
  },
  {
    question: "Which combination provides a balanced source of essential nutrients?",
    answers: [
      { text: "Rice, bread and pasta", correct: false },
      { text: "Fish, meat and eggs", correct: false },
      { text: "Fruits, vegetables, whole grains and protein-rich foods", correct: true },
      { text: "Milk, cheese and butter", correct: false },
    ],
  },
  {
    question: "Which nutrient is primarily responsible for building and repairing body tissues?",
    answers: [
      { text: "Carbohydrates", correct: false },
      { text: "Proteins", correct: true },
      { text: "Vitamins", correct: false },
      { text: "Fats", correct: false },
    ],
  },
  {
    question: "What is the main function of carbohydrates in the human body?",
    answers: [
      { text: "Building bones and teeth", correct: false },
      { text: "Protecting the body against infections", correct: false },
      { text: "Providing energy for daily activities", correct: true },
      { text: "Repairing damaged skin tissues", correct: false },
    ],
  },
  {
    question: "Which of the following is the safest way to make untreated drinking water safer?",
    answers: [
      { text: "Adding table salt to the water", correct: false },
      { text: "Filtering it through ordinary cloth only", correct: false },
      { text: "Boiling it properly", correct: true },
      { text: "Allowing it to stand overnight", correct: false },
    ],
  },
  {
    question: "Why is wearing clean clothes important for personal hygiene?",
    answers: [
      { text: "It prevents all forms of skin infections", correct: false },
      { text: "It helps reduce dirt, unpleasant odours and the risk of certain skin problems", correct: true },
      { text: "It eliminates the need for regular bathing", correct: false },
      { text: "It prevents the body from losing water", correct: false },
    ],
  },
  {
    question: "Which of these is an essential component of proper oral hygiene?",
    answers: [
      { text: "Brushing teeth regularly with fluoride toothpaste", correct: true },
      { text: "Rinsing the mouth with water once a day", correct: false },
      { text: "Avoiding all foods containing natural sugars", correct: false },
      { text: "Using toothpicks after every meal", correct: false },
    ],
  },
  {
    question: "What is the primary purpose of healthcare services?",
    answers: [
      { text: "To provide financial assistance to households", correct: false },
      { text: "To prevent, diagnose and treat illnesses", correct: true },
      { text: "To provide accommodation for sick people", correct: false },
      { text: "To supply food and clothing to communities", correct: false },
    ],
  },
  {
    question: "Which of the following is an effective way to prevent malaria?",
    answers: [
      { text: "Drinking warm water every morning", correct: false },
      { text: "Taking antibiotics regularly", correct: false },
      { text: "Sleeping under an insecticide-treated mosquito net", correct: true },
      { text: "Avoiding cold drinks at night", correct: false },
    ],
  },
  {
    question: "Why is proper sanitation important in a community?",
    answers: [
      { text: "It increases the availability of household electricity", correct: false },
      { text: "It reduces environmental pollution and the spread of diseases", correct: true },
      { text: "It improves the quality of locally manufactured goods", correct: false },
      { text: "It reduces the need for healthcare facilities", correct: false },
    ],
  },
  {
    question: "Which of these is the most appropriate way to dispose of household refuse?",
    answers: [
      { text: "Dumping it into nearby drainage channels", correct: false },
      { text: "Burning all household waste in open spaces", correct: false },
      { text: "Disposing of it through approved waste collection systems", correct: true },
      { text: "Burying all refuse close to residential buildings", correct: false },
    ],
  },
  {
    question: "What is the main purpose of education in human development?",
    answers: [
      { text: "To provide individuals with knowledge, skills and critical thinking abilities", correct: true },
      { text: "To guarantee that every individual becomes wealthy", correct: false },
      { text: "To eliminate the need for practical experience", correct: false },
      { text: "To ensure that everyone chooses the same profession", correct: false },
    ],
  },
  {
    question: "Which of the following is an example of a healthy lifestyle habit?",
    answers: [
      { text: "Skipping meals to control body weight", correct: false },
      { text: "Engaging in regular physical exercise", correct: true },
      { text: "Sleeping for only four hours every night", correct: false },
      { text: "Consuming sugary drinks instead of water", correct: false },
    ],
  },
  {
    question: "Why is adequate sleep important for the human body?",
    answers: [
      { text: "It completely prevents infections", correct: false },
      { text: "It replaces the body's need for physical exercise", correct: false },
      { text: "It supports physical recovery, brain function and overall health", correct: true },
      { text: "It eliminates the need for a balanced diet", correct: false },
    ],
  },
  {
    question: "Which household practice helps prevent food contamination?",
    answers: [
      { text: "Keeping cooked food uncovered throughout the day", correct: false },
      { text: "Storing raw meat together with ready-to-eat food", correct: false },
      { text: "Washing hands and kitchen utensils before preparing food", correct: true },
      { text: "Leaving perishable food at room temperature overnight", correct: false },
    ],
  },
  {
    question: "What is the most appropriate first response to a minor burn?",
    answers: [
      { text: "Applying toothpaste directly to the affected area", correct: false },
      { text: "Cooling the burn under cool running water for about 20 minutes", correct: true },
      { text: "Covering the burn immediately with cotton wool", correct: false },
      { text: "Applying cooking oil to prevent skin dryness", correct: false },
    ],
  },
  {
    question: "Which of the following is an important measure for maintaining household safety?",
    answers: [
      { text: "Leaving electrical appliances switched on overnight", correct: false },
      { text: "Storing cleaning chemicals in beverage containers", correct: false },
      { text: "Keeping dangerous substances away from children", correct: true },
      { text: "Allowing children to operate electrical equipment unsupervised", correct: false },
    ],
  },
];

// QUIZ STATE VARIABLES
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
let feedbackTimer = null;

// Cache the additional interface elements once, rather than querying them repeatedly.
const coffeeButton = document.getElementById("coffee-btn");
const coffeeModal = document.getElementById("coffee-modal");
const closeCoffeeModalButton = document.getElementById("close-coffee-modal");
const doneCoffeeModalButton = document.getElementById("done-coffee-modal");
const copyStatus = document.getElementById("copy-status");
const resultMeterFill = document.getElementById("result-meter-fill");
const progressTrack = document.querySelector(".progress-track");
const feedbackLink = document.getElementById("feedback-link");

// Keep the WhatsApp message useful while allowing the visitor to edit it.
const whatsappMessage = encodeURIComponent("Hello Jalixon, I would like to share feedback about your quiz project.");
feedbackLink.href = `https://wa.me/2348055141240?text=${whatsappMessage}`;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENT LISTENERS
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
coffeeButton.addEventListener("click", openCoffeeModal);
closeCoffeeModalButton.addEventListener("click", closeCoffeeModal);
doneCoffeeModalButton.addEventListener("click", closeCoffeeModal);

// Close the dialog when the visitor clicks the shaded area or presses Escape.
coffeeModal.addEventListener("click", (event) => {
  if (event.target === coffeeModal) closeCoffeeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !coffeeModal.hidden) closeCoffeeModal();
});

// Delegate copy actions from the modal's account buttons.
coffeeModal.addEventListener("click", async (event) => {
  const copyButton = event.target.closest("[data-copy]");
  if (!copyButton) return;

  const accountNumber = copyButton.dataset.copy;
  try {
    await copyText(accountNumber);
    copyStatus.textContent = `${accountNumber} copied to clipboard.`;
    copyButton.textContent = "Copied";
  } catch (error) {
    copyStatus.textContent = `Copy was unavailable. Please select and copy ${accountNumber}.`;
  }
});

function startQuiz() {
  // Reset all quiz state so a new attempt always starts cleanly.
  clearTimeout(feedbackTimer);
  currentQuestionIndex = 0;
  score = 0;
  answerDisabled = false;
  scoreSpan.textContent = score;
  progressBar.style.width = "0%";
  progressTrack.setAttribute("aria-valuenow", "0");

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round(progressPercent)));
  questionText.textContent = currentQuestion.question;
  answersContainer.replaceChildren();

  // Build answer buttons with textContent to avoid interpreting question text as HTML.
  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.theCorrectAnswer = String(answer.correct);
    button.setAttribute("aria-label", `Option ${index + 1}: ${answer.text}`);
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // Prevent rapid clicks from scoring more than once for the same question.
  if (answerDisabled) return;
  answerDisabled = true;

  const selectedButton = event.currentTarget;
  const isCorrect = selectedButton.dataset.theCorrectAnswer === "true";

  // Reveal the right answer and mark the visitor's selection accurately.
  Array.from(answersContainer.children).forEach((button) => {
    button.disabled = true;
    if (button.dataset.theCorrectAnswer === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  feedbackTimer = window.setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 900);
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;

  const scorePercentage = Math.round((score / quizQuestions.length) * 100);
  resultMeterFill.style.width = `${scorePercentage}%`;

  if (scorePercentage === 100) {
    resultMessage.textContent = "Perfect score! You are a quiz master.";
  } else if (scorePercentage >= 80) {
    resultMessage.textContent = "Excellent work! You have a strong grasp of the material.";
  } else if (scorePercentage >= 60) {
    resultMessage.textContent = "Good job! Keep practising and building your knowledge.";
  } else if (scorePercentage >= 40) {
    resultMessage.textContent = "A good start. Review what you missed and try again.";
  } else {
    resultMessage.textContent = "Keep going. Every attempt is a chance to learn and improve.";
  }
}

function restartQuiz() {
  startQuiz();
}

function openCoffeeModal() {
  coffeeModal.hidden = false;
  copyStatus.textContent = "";
  coffeeModal.querySelector(".copy-button").focus();
}

function closeCoffeeModal() {
  coffeeModal.hidden = true;
  coffeeButton.focus();
}

// Clipboard API requires a secure context on most browsers; include a safe fallback.
async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = value;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "absolute";
  temporaryInput.style.left = "-9999px";
  document.body.appendChild(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();
  if (!copied) throw new Error("Clipboard copy failed");
}
