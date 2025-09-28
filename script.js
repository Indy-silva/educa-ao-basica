const totalLevels = 10;
const questionsPerLevel = 5;

let level = 1;
let questionNumber = 0;
let score = 0;
let currentAnswer;
let characterEl = document.getElementById('character');

const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const levelEl = document.getElementById('level-info');
const medalEl = document.getElementById('medal');

const btnSubmit = document.getElementById('submit');
const btnNext = document.getElementById('next');
const btnRestart = document.getElementById('restart');

function generateQuestion() {
    if (questionNumber >= questionsPerLevel) {
        nextLevel();
        return;
    }

    const ops = ['+', '-', '*'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;

    currentAnswer = op === '+' ? num1 + num2 : op === '-' ? num1 - num2 : num1 * num2;
    questionEl.textContent = `Pergunta ${questionNumber+1}: ${num1} ${op} ${num2} = ?`;
    answerEl.value = '';
    feedbackEl.textContent = '';
}

function checkAnswer() {
    const userAnswer = parseInt(answerEl.value);
    if (isNaN(userAnswer)) {
        feedbackEl.textContent = 'Digite um número!';
        feedbackEl.style.color = 'red';
        return;
    }

    if (userAnswer === currentAnswer) {
        feedbackEl.textContent = '✅ Correto!';
        feedbackEl.style.color = 'green';
        score++;
        moveCharacter();
    } else {
        feedbackEl.textContent = `❌ Errado! Resposta correta: ${currentAnswer}`;
        feedbackEl.style.color = 'red';
    }
    scoreEl.textContent = `Pontuação: ${score}`;
    questionNumber++;
}

function moveCharacter() {
    const trackWidth = document.querySelector('.track').offsetWidth - 50;
    const step = trackWidth / questionsPerLevel;
    characterEl.style.left = `${step * questionNumber}px`;
}

function nextLevel() {
    if (level >= totalLevels) {
        endGame();
        return;
    }
    level++;
    questionNumber = 0;
    levelEl.textContent = `Nível: ${level}`;
    characterEl.style.left = '0px';
    generateQuestion();
}

function endGame() {
    questionEl.textContent = '🎉 Fim do Jogo!';
    btnSubmit.disabled = true;
    btnNext.disabled = true;

    if (score >= totalLevels * questionsPerLevel / 2) {
        medalEl.textContent = '🏅 Parabéns! Você ganhou uma medalha!';
        medalEl.classList.add('show');
    } else {
        medalEl.textContent = '😢 Tente novamente para ganhar a medalha!';
        medalEl.classList.add('show');
    }
    btnRestart.style.display = 'inline-block';
}

function restartGame() {
    level = 1;
    questionNumber = 0;
    score = 0;
    levelEl.textContent = `Nível: ${level}`;
    scoreEl.textContent = `Pontuação: ${score}`;
    characterEl.style.left = '0px';
    medalEl.textContent = '';
    medalEl.classList.remove('show');
    btnSubmit.disabled = false;
    btnNext.disabled = false;
    btnRestart.style.display = 'none';
    generateQuestion();
}

btnSubmit.addEventListener('click', checkAnswer);
btnNext.addEventListener('click', generateQuestion);
btnRestart.addEventListener('click', restartGame);
