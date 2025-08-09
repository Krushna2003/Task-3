// ===== QUIZ =====
const quizData = [
  {
    question: "What does CSS stand for?",
    choices: ["Cascading Style Sheets", "Colorful Style Sheets", "Creative Style Syntax"],
    answer: 0
  },
  {
    question: "Which HTML tag is used for JavaScript?",
    choices: ["<js>", "<javascript>", "<script>"],
    answer: 2
  },
  {
    question: "What keyword declares a variable in JavaScript?",
    choices: ["var", "int", "declare"],
    answer: 0
  }
];

let currentQ = 0;
let score = 0;

const qText = document.getElementById("qText");
const choicesList = document.getElementById("choicesList");
const quizResult = document.getElementById("quizResult");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  const q = quizData[currentQ];
  qText.textContent = q.question;
  choicesList.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => {
      if (i === q.answer) score++;
      nextBtn.style.display = "inline-block";
    };
    const li = document.createElement("li");
    li.appendChild(btn);
    choicesList.appendChild(li);
  });
}

nextBtn.onclick = () => {
  currentQ++;
  if (currentQ < quizData.length) {
    loadQuestion();
  } else {
    quizResult.textContent = `You scored ${score} out of ${quizData.length}`;
    quizResult.style.display = "block";
    nextBtn.style.display = "none";
  }
};

restartBtn.onclick = () => {
  currentQ = 0;
  score = 0;
  quizResult.style.display = "none";
  nextBtn.style.display = "inline-block";
  loadQuestion();
};

loadQuestion();

// ===== CAROUSEL =====
const slides = document.getElementById("slides");
const slideCount = slides.children.length;
let index = 0;
let playing = true;
let carouselInterval = setInterval(nextSlide, 3000);

function showSlide(i) {
  slides.style.transform = `translateX(${-i * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % slideCount;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slideCount) % slideCount;
  showSlide(index);
}

document.getElementById("next").onclick = nextSlide;
document.getElementById("prev").onclick = prevSlide;
document.getElementById("playPause").onclick = () => {
  if (playing) {
    clearInterval(carouselInterval);
    playing = false;
  } else {
    carouselInterval = setInterval(nextSlide, 3000);
    playing = true;
  }
};

// ===== API CALL =====
document.getElementById("getJoke").onclick = async () => {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("apiOutput").textContent = `${data.setup} — ${data.punchline}`;
};
