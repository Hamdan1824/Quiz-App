const quizData = [
  {
    question: "What is the output of: console.log(2 + '2')?",
    options: ["4", "22", "NaN", "Error"],
    answer: 1,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["int", "var", "let", "both var and let"],
    answer: 3,
  },
  {
    question: "How do you write a comment in JavaScript?",
    options: ["/* comment */", "// comment", "** comment **","None"],
    answer: 2,
  },
  {
    question: "Which operator is used to compare both value and type?",
    options: ["==", "!=", "===", "="],
    answer: 2,
  },
  {
    question: "What is the correct way to call a function named myFunc?",
    options: ["call.myFunc", "myFunc()", "run(myFunc)", "myFunc;"],
    answer: 1,
  },
];

let current = 0;
let score = 0;
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

function loadQuestion() {
  const q = quizData[current];
  quiz.innerHTML = `
    <h3>${current + 1}. ${q.question}</h3>
    <div class="options">
      ${q.options
        .map(
          (opt, i) =>
            `<label><input type="radio" name="answer" value="${i}"> ${opt}</label>`
        )
        .join("")}
    </div>
  `;
  result.textContent = "";
  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === quizData.length - 1 ? "Submit" : "Next";
}

function nextOrSubmit() {
  const selected = document.querySelector("input[name='answer']:checked");
  if (!selected) {
    Swal.fire({
      icon: "warning",
      title: "Oops...",
      text: "Please Select An Answer",
    });
    return;
  }
  const answer = parseInt(selected.value);
  if (answer === quizData[current].answer) score++;

  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}

function showResult() {
  quiz.innerHTML = "";
  document.getElementById("controls").style.display = "none";
  result.innerHTML = `🎉 You scored <b>${score}</b> out of <b>${quizData.length}</b>`;
}

loadQuestion();
