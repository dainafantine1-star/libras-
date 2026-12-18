const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const button of document.querySelectorAll("[data-carousel]")) {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.carousel);
    const card = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: (card.getBoundingClientRect().width + gap) * Number(button.dataset.direction),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
}

const questions = [
  {
    prompt: "O que é Libras?",
    options: ["Uma língua com estrutura própria", "Um conjunto universal de gestos", "Uma versão do português falado"],
    answer: 0,
    explanation: "Libras é a Língua Brasileira de Sinais. Ela tem gramática própria.",
  },
  {
    prompt: "Para que serve o alfabeto manual?",
    options: ["Para substituir todos os sinais", "Para indicar quando uma frase é uma pergunta", "Para soletrar nomes e outras palavras"],
    answer: 2,
    explanation: "O alfabeto manual representa letras e pode ser usado para soletrar nomes e outras palavras.",
  },
  {
    prompt: "O que você pode observar além das mãos?",
    options: ["Só o movimento dos lábios", "Expressões do rosto e movimentos do corpo", "Apenas o que está escrito"],
    answer: 1,
    explanation: "Expressões faciais e movimentos do corpo também fazem parte da comunicação em Libras.",
  },
];

const quizForm = document.querySelector("#quiz-form");
const quizQuestion = document.querySelector("#quiz-question");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizProgress = document.querySelector("#quiz-progress");
const quizSubmit = document.querySelector("#quiz-submit");
let questionIndex = 0;
let correctAnswers = 0;
let answered = false;

function showQuestion({ focus = true } = {}) {
  const question = questions[questionIndex];
  const legend = document.createElement("legend");
  legend.textContent = question.prompt;

  const choices = question.options.map((option, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.required = true;
    label.append(input, option);
    return label;
  });

  quizQuestion.replaceChildren(legend, ...choices);
  quizQuestion.hidden = false;
  quizProgress.textContent = `Pergunta ${questionIndex + 1} de ${questions.length}`;
  quizFeedback.textContent = "";
  quizSubmit.textContent = "Ver resposta";
  quizSubmit.disabled = false;
  answered = false;
  if (focus) quizQuestion.querySelector("input").focus();
}

function resetQuiz() {
  questionIndex = 0;
  correctAnswers = 0;
  showQuestion();
}

quizForm.addEventListener("submit", event => {
  event.preventDefault();

  if (questionIndex === questions.length) {
    resetQuiz();
    return;
  }

  if (!answered) {
    const question = questions[questionIndex];
    const selected = new FormData(quizForm).get("answer");
    if (selected === null) return;
    const correct = Number(selected) === question.answer;
    if (correct) correctAnswers += 1;
    for (const radio of quizQuestion.querySelectorAll("input")) radio.disabled = true;
    quizFeedback.textContent = `${correct ? "Isso mesmo!" : "Confira a explicação."} ${question.explanation}`;
    quizSubmit.textContent = questionIndex === questions.length - 1 ? "Ver resultado" : "Próxima pergunta";
    quizFeedback.focus();
    answered = true;
    return;
  }

  questionIndex += 1;
  if (questionIndex < questions.length) {
    showQuestion();
    return;
  }

  quizQuestion.hidden = true;
  quizProgress.textContent = "Atividade concluída";
  quizFeedback.textContent = `Você acertou ${correctAnswers} de ${questions.length} perguntas.`;
  quizSubmit.textContent = "Fazer novamente";
  quizFeedback.focus();
});

document.querySelector("#quiz-reset").addEventListener("click", resetQuiz);
showQuestion({ focus: false });

const copy = document.querySelector("#copy-comment");
const comment = document.querySelector("#comment-text");
const copyStatus = document.querySelector("#copy-status");

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(comment.textContent);
    copyStatus.textContent = "Mensagem copiada. Cole na conversa do Instagram.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(comment);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "A mensagem está selecionada. Use a opção de copiar do seu aparelho.";
  }
});
copy.hidden = false;
