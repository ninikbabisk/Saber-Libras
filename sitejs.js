const burger = document.getElementById('burgerBtn');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => links.classList.toggle('open'));

document.querySelectorAll('.pill').forEach(p => {
    p.addEventListener('click', () => {
        document.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
        p.classList.add('active');
    });
});

/* ---------- QUIZ ---------- */
const quizQuestions = [
    {
        q: 'Libras é a sigla para:',
        options: ['Língua Brasileira de Sinais', 'Linguagem Básica de Reabilitação Auditiva e Surdez', 'Léxico Brasileiro de Sinais'],
        correct: 0
    },
    {
        q: 'Em que ano a Libras foi reconhecida como língua oficial no Brasil?',
        options: ['1988', '2002', '2010'],
        correct: 1
    },
    {
        q: 'Libras é...',
        options: ['O português falado com as mãos', 'Uma língua com gramática e estrutura próprias', 'Igual em todos os países'],
        correct: 1
    },
    {
        q: 'O que é datilologia?',
        options: ['Um tipo de intérprete', 'Soletração de palavras com o alfabeto manual', 'Um exame de audição'],
        correct: 1
    }
];

let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
    const item = quizQuestions[quizIndex];
    document.getElementById('quizProgress').textContent = `Pergunta ${quizIndex + 1} de ${quizQuestions.length}`;
    document.getElementById('quizQuestion').textContent = item.q;
    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = item.options.map((opt, i) => `
      <button class="quiz-option" onclick="answerQuiz(${i})">${opt}</button>
    `).join('');
    document.getElementById('quizResult').style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'block';
    document.getElementById('quizQuestion').style.display = 'block';
    optionsEl.style.display = 'flex';
}

function answerQuiz(choice) {
    const item = quizQuestions[quizIndex];
    const buttons = document.querySelectorAll('#quizOptions .quiz-option');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === item.correct) btn.classList.add('correct');
        else if (i === choice) btn.classList.add('wrong');
    });
    if (choice === item.correct) quizScore++;

    setTimeout(() => {
        quizIndex++;
        if (quizIndex < quizQuestions.length) {
            renderQuiz();
        } else {
            showQuizResult();
        }
    }, 900);
}

function showQuizResult() {
    document.querySelector('.quiz-progress').style.display = 'none';
    document.getElementById('quizQuestion').style.display = 'none';
    document.getElementById('quizOptions').style.display = 'none';
    const resultEl = document.getElementById('quizResult');
    resultEl.style.display = 'block';
    document.getElementById('quizScoreTitle').textContent = `Você acertou ${quizScore} de ${quizQuestions.length}`;
    document.getElementById('quizScoreText').textContent = quizScore === quizQuestions.length
        ? 'Mandou muito bem! Que tal continuar com um curso completo?'
        : 'Bom começo! Continue estudando para saber ainda mais sobre Libras.';
}

function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
}

renderQuiz();