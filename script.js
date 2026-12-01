const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const questions = [
  {
    question: "O que fazer ao receber um link inesperado prometendo um prêmio?",
    answers: [
      "Clicar rápido para não perder",
      "Conferir a origem e não clicar se parecer suspeito",
      "Enviar para todos os contatos"
    ],
    correct: 1,
    explanation: "Isso mesmo! Mensagens com prêmios e urgência podem ser tentativas de golpe."
  },
  {
    question: "Qual atitude ajuda a proteger suas contas?",
    answers: [
      "Usar a mesma senha em tudo",
      "Compartilhar a senha com amigos",
      "Criar senhas fortes e ativar a verificação em duas etapas"
    ],
    correct: 2,
    explanation: "Boa! Senhas diferentes e verificação em duas etapas aumentam a proteção."
  },
  {
    question: "Que tipo de informação devemos evitar publicar para qualquer pessoa?",
    answers: [
      "Endereço e documentos pessoais",
      "Uma opinião sobre um filme",
      "O nome de um jogo"
    ],
    correct: 0,
    explanation: "Correto! Dados pessoais podem ser usados de forma indevida."
  },
  {
    question: "O que fazer se uma mensagem pedir um código de verificação?",
    answers: [
      "Enviar o código para confirmar a conta",
      "Não compartilhar e confirmar por um canal oficial",
      "Publicar o código nas redes sociais"
    ],
    correct: 1,
    explanation: "Exatamente! Códigos de verificação são pessoais e não devem ser compartilhados."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionCount = document.getElementById("questionCount");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const progressBar = document.getElementById("progressBar");

function renderQuestion() {

  const item = questions[currentQuestion];

  answered = false;

  questionCount.textContent =
    `PERGUNTA ${currentQuestion + 1} DE ${questions.length}`;

  questionText.textContent = item.question;

  progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  feedback.textContent = "";

  nextButton.disabled = true;

  nextButton.innerHTML =
    currentQuestion === questions.length - 1
      ? "Ver resultado ✓"
      : 'Próxima pergunta <span>→</span>';

  answersContainer.innerHTML = "";

  item.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.className = "answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      chooseAnswer(index);
    });

    answersContainer.appendChild(button);

  });

}

function chooseAnswer(selected) {

  if (answered) return;

  answered = true;

  const item = questions[currentQuestion];

  const buttons =
    [...answersContainer.querySelectorAll("button")];

  buttons.forEach((button, index) => {

    button.disabled = true;

    if (index === item.correct) {
      button.classList.add("correct");
    }

    if (index === selected && selected !== item.correct) {
      button.classList.add("wrong");
    }

  });

  if (selected === item.correct) {

    score++;

    feedback.textContent =
      `✓ ${item.explanation}`;

  } else {

    feedback.textContent =
      `Quase! ${item.explanation}`;

  }

  nextButton.disabled = false;

}

nextButton.addEventListener("click", () => {

  if (!answered) return;

  if (currentQuestion < questions.length - 1) {

    currentQuestion++;

    renderQuestion();

  } else {

    showResult();

  }

});

function showResult() {

  questionCount.textContent = "RESULTADO FINAL";

  questionText.textContent =
    `Você acertou ${score} de ${questions.length} perguntas!`;

  answersContainer.innerHTML = "";

  feedback.textContent =
    score === questions.length
      ? "Mandou bem! Você está atento aos cuidados digitais."
      : "Continue praticando: segurança digital se aprende com informação e bons hábitos.";

  progressBar.style.width = "100%";

  nextButton.disabled = false;

  nextButton.textContent = "Refazer quiz ↻";

  nextButton.onclick = () => {

    currentQuestion = 0;
    score = 0;

    nextButton.onclick = null;

    renderQuestion();

  };

}

renderQuestion();