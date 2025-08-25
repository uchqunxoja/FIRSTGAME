// 20 ta savol
const quizData = [
  {
    q: "Cristiano Ronaldo qachon tug‘ilgan?",
    options: ["1985", "1987", "1983"],
    answer: "1985"
  },
  {
    q: "Lionel Messi 2022-yilda qaysi jamoa bilan Jahon Chempionligini qo‘lga kiritdi?",
    options: ["Argentina", "Fransiya", "Braziliya"],
    answer: "Argentina"
  },
  {
    q: "2015-yilgi UCL Finalida kim g‘olib chiqqan?",
    options: ["Barcelona", "Juventus", "Real Madrid"],
    answer: "Barcelona"
  },
  {
    q: "Kylian Mbappé qaysi davlatdan?",
    options: ["Fransiya", "Ispaniya", "Portugaliya"],
    answer: "Fransiya"
  },
  {
    q: "Neymar 2017-yilda qaysi klubga 222 mln € evaziga o‘tdi?",
    options: ["PSG", "Barcelona", "Chelsea"],
    answer: "PSG"
  },
  {
    q: "Real Madrid 2014-yilda La Décima — 10-chi UCLni kimga qarshi yutgan?",
    options: ["Atletico Madrid", "Juventus", "Bayern"],
    answer: "Atletico Madrid"
  },
  {
    q: "Vinícius Jr qaysi davlatdan?",
    options: ["Braziliya", "Argentina", "Fransiya"],
    answer: "Braziliya"
  },
  {
    q: "2010-yilgi FIFA Jahon Chempioni kim bo‘lgan?",
    options: ["Ispaniya", "Germaniya", "Niderlandiya"],
    answer: "Ispaniya"
  },
  {
    q: "2018-yilgi Jahon Chempioni qaysi jamoa?",
    options: ["Fransiya", "Kroatiya", "Belgiya"],
    answer: "Fransiya"
  },
  {
    q: "Messi qaysi klubda 2021-yilgacha o‘ynagan?",
    options: ["Barcelona", "PSG", "Inter Miami"],
    answer: "Barcelona"
  },
  {
    q: "Karim Benzema 2022-yilda qaysi mukofotni oldi?",
    options: ["Ballon d'Or", "The Best", "Golden Boot"],
    answer: "Ballon d'Or"
  },
  {
    q: "2013-yilda Bayern Munich kimni yutib UCLni oldi?",
    options: ["Borussia Dortmund", "Chelsea", "Barcelona"],
    answer: "Borussia Dortmund"
  },
  {
    q: "Mbappé PSGga qaysi klubdan kelgan?",
    options: ["Monaco", "Lille", "Lyon"],
    answer: "Monaco"
  },
  {
    q: "2012-yilda UCLni qaysi ingliz klubi yutdi?",
    options: ["Chelsea", "Man City", "Man United"],
    answer: "Chelsea"
  },
  {
    q: "Xavi va Iniesta qaysi davlat terma jamoasida o‘ynagan?",
    options: ["Ispaniya", "Braziliya", "Italiya"],
    answer: "Ispaniya"
  },
  {
    q: "Ramos Real Madridni qachon tark etdi?",
    options: ["2021", "2019", "2020"],
    answer: "2021"
  },
  {
    q: "Modric 2018-yilda qaysi mukofotni oldi?",
    options: ["Ballon d'Or", "Golden Boy", "UEFA Best"],
    answer: "Ballon d'Or"
  },
  {
    q: "2020-yilgi UCLni qaysi klub yutgan?",
    options: ["Bayern Munich", "PSG", "Liverpool"],
    answer: "Bayern Munich"
  },
  {
    q: "Suarez 2014-yilda qaysi klubga o‘tgan?",
    options: ["Barcelona", "Liverpool", "Ajax"],
    answer: "Barcelona"
  },
  {
    q: "2022-yilda Vinícius Jr qaysi finalda gol urdi?",
    options: ["UCL Final", "Copa del Rey Final", "Supercopa Final"],
    answer: "UCL Final"
  }
];

let current = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const checkBtn = document.getElementById("check");
const nextBtn = document.getElementById("next");

// Savolni ko‘rsatish
function loadQuestion() {
  let qData = quizData[current];
  questionEl.innerText = (current+1) + "-savol: " + qData.q;
  optionsEl.innerHTML = "";
  qData.options.forEach(opt => {
    let li = document.createElement("li");
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("answer");
    btn.onclick = () => selectAnswer(btn);
    li.appendChild(btn);
    optionsEl.appendChild(li);
  });
  resultEl.innerText = "";
  selected = null;
}

function selectAnswer(btn) {
  selected = btn.innerText;
  document.querySelectorAll(".answer").forEach(b => b.style.background = "orange");
  btn.style.background = "green";
}

checkBtn.addEventListener("click", () => {
  if (!selected) {
    resultEl.innerText = "Avval javobni tanla!";
    resultEl.style.color = "yellow";
    return;
  }
  if (selected === quizData[current].answer) {
    resultEl.innerText = "To‘g‘ri ✅";
    resultEl.style.color = "lime";
  } else {
    resultEl.innerText = "Noto‘g‘ri ❌ To‘g‘ri javob: " + quizData[current].answer;
    resultEl.style.color = "red";
  }
});

nextBtn.addEventListener("click", () => {
  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Quiz tugadi 🎉";
    optionsEl.innerHTML = "";
    checkBtn.style.display = "none";
    nextBtn.style.display = "none";
    resultEl.innerText = "👏 Siz barcha savollarga javob berdingiz!";
  }
});

// start
loadQuestion();
