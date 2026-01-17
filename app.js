let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const progressFill = document.getElementById('progressFill');
const scoreContainer = document.getElementById('scoreContainer');
const resultOverlay = document.getElementById('resultOverlay');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');
const restartBtn = document.getElementById('restartBtn');

// Load questions
async function loadQuestions() {
    try {
        const response = await fetch('questions.json');
        questions = await response.json();
        shuffleArray(questions);
        startQuiz();
    } catch (error) {
        console.error('Sorular yüklenemedi:', error);
        questionText.textContent = 'Sorular yüklenirken bir hata oluştu.';
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultOverlay.classList.add('hidden');
    showQuestion();
}

function showQuestion() {
    answered = false;
    const q = questions[currentQuestionIndex];
    questionText.textContent = q.question;
    optionsGrid.innerHTML = '';
    
    scoreContainer.textContent = `Soru: ${currentQuestionIndex + 1}/${questions.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Shuffle options
    const options = [...q.options];
    shuffleArray(options);

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => handleAnswer(option, btn);
        optionsGrid.appendChild(btn);
    });
}

function handleAnswer(selected, btn) {
    if (answered) return;
    answered = true;

    const correct = questions[currentQuestionIndex].answer;
    const allButtons = optionsGrid.querySelectorAll('.option-btn');

    if (selected === correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        // Show correct answer
        allButtons.forEach(b => {
            if (b.textContent === correct) {
                b.classList.add('correct');
            }
        });
    }

    // Disable all buttons
    allButtons.forEach(b => b.disabled = true);

    // Wait and go to next
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 2000);
}

function showResult() {
    resultOverlay.classList.remove('hidden');
    const percentage = (score / questions.length) * 100;
    
    if (percentage === 100) {
        resultTitle.textContent = "Mükemmel!";
    } else if (percentage >= 70) {
        resultTitle.textContent = "Harika!";
    } else if (percentage >= 50) {
        resultTitle.textContent = "İyi Deneme!";
    } else {
        resultTitle.textContent = "Tekrar Çalışmalısın!";
    }
    
    resultText.textContent = `Toplam ${questions.length} soruda ${score} doğru yaptınız.`;
}

restartBtn.onclick = startQuiz;

// Initialize
loadQuestions();
