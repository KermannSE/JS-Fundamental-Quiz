let askedQuestions = 0;

const quizData = [{question: "What does 'DOM' stand for?", choices: ["Document Object Model", "Data Object Model", "Digital Object Model", "Desktop Object Model"], correctAnswer: 0},
                  {question: "What is a variable?", choices: ["A container for storing data", "A type of function", "A loop structure", "An operator"], correctAnswer: 0},
                  {question: "What JavaScript data type is used to represent true or false values?", choices: ["Boolean", "String", "Number", "Object"], correctAnswer: 0}];


const questions = quizData;
let currentQuestionIndex = 0;
let score = 0;

// Get element references
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const quizContainer = document.getElementById('quiz-container');
const scoreContainer = document.getElementById('score-container');
const scoreDisplay = document.getElementById('score');
const nextButton = document.getElementById('next-button');
const restartButton = document.getElementById('restart-button');
document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('next-button').addEventListener('click', showNextQuestion);
document.getElementById('question-container').style.display = 'none';
document.getElementById('options-container').style.display = 'none';
document.getElementById('next-button').style.display = 'none';

function displayQuestion() {
    // Get the current question object
    const currentQuestion = questions[currentQuestionIndex];

    // Display the question text
    questionContainer.textContent = currentQuestion.question;

    // Clear previous answer buttons
    optionsContainer.innerHTML = "";

    // Create buttons for each choice
    currentQuestion.choices.forEach((choice, index) => {
        // Create button element
        const button = document.createElement("button");
        button.textContent = choice;

        // Add click event listener
        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        // Append button to options container
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('button');

    // Disable all buttons
    allButtons.forEach(button => button.disabled = true);

    // Highlight correct answer (green)
    allButtons[currentQuestion.correctAnswer].style.backgroundColor = 'lightgreen';

    // If wrong answer, highlight it (red)
    if (selectedIndex !== currentQuestion.correctAnswer) {
        allButtons[selectedIndex].style.backgroundColor = 'lightcoral';
    } else {
        score++; // Only increase score if correct
    }

    // Show the "Next" button
    nextButton.style.display = 'block';
}

function showResults() {
    // Hide the quiz
    quizContainer.classList.add("hidden");

    // Show the score container
    scoreContainer.classList.remove("hidden");

    // Display the score
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
}

function initializeQuiz() {
    // Reset variables
    currentQuestionIndex = 0;
    score = 0;

    // Show quiz container, hide score container
    quizContainer.classList.remove("hidden");
    scoreContainer.classList.add("hidden");

    // Hide the next button initially
    nextButton.style.display = "none";

    // Display the first question
    displayQuestion();
}

function startQuiz() {
    // Hide start button, show quiz elements
    document.getElementById('start-container').style.display = 'none';
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('options-container').style.display = 'block';

    // Start the quiz
    initializeQuiz();
}

function showNextQuestion() {
    currentQuestionIndex++;

    // Hide the Next button
    nextButton.style.display = 'none';

    // Check if there are more questions
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Event listener for restart button
restartButton.addEventListener("click", () => {
    scoreContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    document.getElementById('start-container').style.display = 'block';
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('options-container').style.display = 'none';
});

