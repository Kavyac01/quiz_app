const questionBank = [
    {q:"HTML stands for?", options:["Hyper Text Markup Language","High Text","None","Tool"], answer:0},
    {q:"CSS used for?", options:["Styling","Structure","DB","Server"], answer:0},
    {q:"JS is?", options:["Programming Language","Styling","DB","None"], answer:0},
    {q:"Which tag is paragraph?", options:["<p>","<h1>","<div>","<span>"], answer:0},
    {q:"CSS property for color?", options:["color","bg","font","style"], answer:0},
    {q:"JS output method?", options:["console.log()","print()","echo()","write()"], answer:0},
    {q:"HTML tag for link?", options:["<a>","<link>","<href>","<url>"], answer:0},
    {q:"CSS layout system?", options:["Flexbox","Loop","Function","Class"], answer:0},
    {q:"JS variable keyword?", options:["let","int","varible","define"], answer:0},
    {q:"HTML heading?", options:["<h1>","<p>","<div>","<span>"], answer:0},
    {q:"CSS unit?", options:["px","kg","sec","m"], answer:0},
    {q:"JS array index starts?", options:["0","1","-1","2"], answer:0},
    {q:"Event click?", options:["onclick","onhover","onrun","onstart"], answer:0},
    {q:"HTML image tag?", options:["<img>","<image>","<pic>","<src>"], answer:0},
    {q:"CSS display flex?", options:["flex","block","inline","none"], answer:0},
    {q:"JS typeof?", options:["typeOf","typeof","kindOf","varType"], answer:1},
    {q:"HTML list?", options:["<ul>","<ol>","Both","None"], answer:2},
    {q:"CSS margin?", options:["space outside","inside","border","none"], answer:0},
    {q:"JS function keyword?", options:["function","fun","define","method"], answer:0},
    {q:"HTML form?", options:["<form>","<input>","<button>","<data>"], answer:0}
];

const pages = {
  register: document.getElementById('register-page'),
  login: document.getElementById('login-page'),
  quiz: document.getElementById('quiz-page'),
  score: document.getElementById('score-page'),
};

function showPage(name) {
  Object.values(pages).forEach(p => p.classList.add('hidden'));
  pages[name].classList.remove('hidden');
}

// ---------- Register ----------
document.getElementById('register-btn').addEventListener('click', () => {
  const u = document.getElementById('register-username').value.trim();
  const p = document.getElementById('register-password').value.trim();
  const msg = document.getElementById('register-message');
  if (!u || !p) {
    msg.textContent = 'Please fill in all fields.';
    msg.className = 'message';
    return;
  }
  localStorage.setItem('quiz_user', JSON.stringify({ username: u, password: p }));
  msg.textContent = 'Registered successfully! Redirecting to login...';
  msg.className = 'message success';
  setTimeout(() => {
    document.getElementById('register-username').value = '';
    document.getElementById('register-password').value = '';
    msg.textContent = '';
    showPage('login');
  }, 900);
});

document.getElementById('go-login').addEventListener('click', () => showPage('login'));
document.getElementById('go-register').addEventListener('click', () => showPage('register'));

// ---------- Login ----------
document.getElementById('login-btn').addEventListener('click', () => {
  const u = document.getElementById('login-username').value.trim();
  const p = document.getElementById('login-password').value.trim();
  const msg = document.getElementById('login-message');
  const stored = JSON.parse(localStorage.getItem('quiz_user') || 'null');
  if (!u || !p) {
    msg.textContent = 'Please fill in all fields.';
    return;
  }
  if (!stored) {
    msg.textContent = 'No registered user. Please register first.';
    return;
  }
  if (stored.username === u && stored.password === p) {
    msg.textContent = '';
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    startQuiz();
  } else {
    msg.textContent = 'Invalid username or password.';
  }
});

// ---------- Quiz ----------
let currentIndex = 0;
let score = 0;
let timerId = null;
let timeLeft = 20;
let answered = false;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showPage('quiz');
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  timeLeft = 20;
  const q = questionBank[currentIndex];
  document.getElementById('question-number').textContent = `${currentIndex + 1}/${questionBank.length}`;
  document.getElementById('timer').textContent = `${timeLeft}s`;
  document.getElementById('question-text').textContent = q.q;

  const container = document.getElementById('options-container');
  container.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(i, btn));
    container.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      if (!answered) {
        revealAnswer(null);
        setTimeout(nextQuestion, 1500);
      }
    }
  }, 1000);
}

function selectOption(i, btn) {
  if (answered) return;
  answered = true;
  clearInterval(timerId);
  const q = questionBank[currentIndex];
  if (i === q.answer) {
    score++;
    btn.classList.add('correct');
  } else {
    btn.classList.add('wrong');
  }
  revealAnswer(i);
  setTimeout(nextQuestion, 1500);
}

function revealAnswer(selectedIndex) {
  const buttons = document.querySelectorAll('.option-btn');
  const correct = questionBank[currentIndex].answer;
  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (idx === correct) b.classList.add('correct');
    else if (idx === selectedIndex) b.classList.add('wrong');
  });
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questionBank.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  showPage('score');
  document.getElementById('score-text').textContent = `You scored ${score}/${questionBank.length}`;
}

document.getElementById('restart-btn').addEventListener('click', () => {
  startQuiz();
});

// Initial page
showPage('register');
