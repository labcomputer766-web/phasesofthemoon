// Quiz functionality for quiz.html
const questions = [
    {
        question: "What is the first phase of the moon in a lunar cycle?",
        options: ["Full Moon", "New Moon", "Waxing Gibbous", "Waning Crescent"],
        answer: 1
    },
    {
        question: "During which phase is the moon fully illuminated as seen from Earth?",
        options: ["New Moon", "Full Moon", "Quarter Moon", "Crescent"],
        answer: 1
    },
    {
        question: "What causes the phases of the moon?",
        options: ["Earth's rotation", "The moon's orbit around Earth", "Sun's position", "All of the above"],
        answer: 1
    },
    {
        question: "How long does a full lunar cycle take?",
        options: ["7 days", "14 days", "29.5 days", "365 days"],
        answer: 2
    },
    {
        question: "What is a 'blue moon'?",
        options: ["A moon that appears blue", "The second full moon in a month", "A rare phase", "None of the above"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const resultEl = document.getElementById('result');
    resultEl.textContent = '';

    if (currentQuestion < questions.length) {
        questionEl.textContent = questions[currentQuestion].question;
        optionsEl.innerHTML = '';
        questions[currentQuestion].options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.onclick = () => checkAnswer(index);
            optionsEl.appendChild(button);
        });
    } else {
        showResult();
    }
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    loadQuestion();
}

function showResult() {
    const resultEl = document.getElementById('result');
    resultEl.textContent = `Quiz Complete! Your score: ${score}/${questions.length}`;
    document.getElementById('options').innerHTML = '<button onclick="restartQuiz()">Restart Quiz</button>';
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

// Load the first question on page load
document.addEventListener('DOMContentLoaded', loadQuestion);