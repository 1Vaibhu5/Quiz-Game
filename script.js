const questions = [
 {
question:"Which HTML element is used to define semantic navigation links?",
answers:[
{text:"<nav>",correct:true},
{text:"<navigation>",correct:false},
{text:"<menu>",correct:false},
{text:"<header>",correct:false}
]
},

{
question:"Which HTML attribute specifies alternative text for an image?",
answers:[
{text:"alt",correct:true},
{text:"title",correct:false},
{text:"src",correct:false},
{text:"description",correct:false}
]
},

{
question:"Which CSS property creates rounded corners?",
answers:[
{text:"border-radius",correct:true},
{text:"corner-radius",correct:false},
{text:"border-style",correct:false},
{text:"radius",correct:false}
]
},

{
question:"Which CSS layout module is best for 2D layouts?",
answers:[
{text:"Grid",correct:true},
{text:"Flexbox",correct:false},
{text:"Float",correct:false},
{text:"Position",correct:false}
]
},

{
question:"Which CSS property controls stacking order?",
answers:[
{text:"z-index",correct:true},
{text:"position",correct:false},
{text:"layer",correct:false},
{text:"stack-order",correct:false}
]
},

{
question:"Which JavaScript keyword prevents variable reassignment?",
answers:[
{text:"const",correct:true},
{text:"let",correct:false},
{text:"var",correct:false},
{text:"static",correct:false}
]
},

{
question:"Which array method returns a new array?",
answers:[
{text:"map()",correct:true},
{text:"forEach()",correct:false},
{text:"push()",correct:false},
{text:"pop()",correct:false}
]
},

{
question:"Which method removes last element from array?",
answers:[
{text:"pop()",correct:true},
{text:"shift()",correct:false},
{text:"slice()",correct:false},
{text:"splice()",correct:false}
]
},

{
question:"What does DOM stand for?",
answers:[
{text:"Document Object Model",correct:true},
{text:"Data Object Management",correct:false},
{text:"Digital Ordinance Model",correct:false},
{text:"Document Oriented Method",correct:false}
]
},

{
question:"Which operator checks value and type?",
answers:[
{text:"===",correct:true},
{text:"==",correct:false},
{text:"=",correct:false},
{text:"!===",correct:false}
]
},

{
question:"Which JavaScript function converts string to integer?",
answers:[
{text:"parseInt()",correct:true},
{text:"Number()",correct:false},
{text:"toString()",correct:false},
{text:"convert()",correct:false}
]
},

{
question:"Which event occurs when user clicks mouse?",
answers:[
{text:"onclick",correct:true},
{text:"onchange",correct:false},
{text:"onhover",correct:false},
{text:"onsubmit",correct:false}
]
},

{
question:"React is primarily used for?",
answers:[
{text:"Building UI",correct:true},
{text:"Database management",correct:false},
{text:"Server scripting",correct:false},
{text:"Operating systems",correct:false}
]
},

{
question:"Which hook is used for side effects?",
answers:[
{text:"useEffect()",correct:true},
{text:"useState()",correct:false},
{text:"useRef()",correct:false},
{text:"useMemo()",correct:false}
]
},

{
question:"Which hook returns a stateful value?",
answers:[
{text:"useState()",correct:true},
{text:"useEffect()",correct:false},
{text:"useContext()",correct:false},
{text:"useCallback()",correct:false}
]
},

{
question:"JSX allows writing ___ inside JavaScript?",
answers:[
{text:"HTML",correct:true},
{text:"CSS",correct:false},
{text:"SQL",correct:false},
{text:"Python",correct:false}
]
},

{
question:"Which method renders React element to DOM?",
answers:[
{text:"ReactDOM.createRoot()",correct:true},
{text:"render()",correct:false},
{text:"React.mount()",correct:false},
{text:"ReactDOM.attach()",correct:false}
]
},

{
question:"Props in React are?",
answers:[
{text:"Read-only",correct:true},
{text:"Mutable",correct:false},
{text:"Hooks",correct:false},
{text:"Functions",correct:false}
]
},

{
question:"Which lifecycle phase replaces componentDidMount in hooks?",
answers:[
{text:"useEffect()",correct:true},
{text:"useState()",correct:false},
{text:"useRef()",correct:false},
{text:"useReducer()",correct:false}
]
},

{
question:"Which CSS property makes element flexible?",
answers:[
{text:"display:flex",correct:true},
{text:"display:block",correct:false},
{text:"display:grid",correct:false},
{text:"position:absolute",correct:false}
]
},

{
question:"Which JavaScript method filters array?",
answers:[
{text:"filter()",correct:true},
{text:"map()",correct:false},
{text:"reduce()",correct:false},
{text:"slice()",correct:false}
]
},

{
question:"Which method converts object to JSON string?",
answers:[
{text:"JSON.stringify()",correct:true},
{text:"JSON.parse()",correct:false},
{text:"JSON.convert()",correct:false},
{text:"JSON.object()",correct:false}
]
},

{
question:"Which keyword creates class in ES6?",
answers:[
{text:"class",correct:true},
{text:"constructor",correct:false},
{text:"object",correct:false},
{text:"function",correct:false}
]
},

{
question:"Which CSS property hides overflow content?",
answers:[
{text:"overflow",correct:true},
{text:"hidden",correct:false},
{text:"clip",correct:false},
{text:"display:none",correct:false}
]
},

{
question:"Which HTML5 tag defines footer?",
answers:[
{text:"<footer>",correct:true},
{text:"<bottom>",correct:false},
{text:"<end>",correct:false},
{text:"<section>",correct:false}
]
},

{
question:"Which React hook improves performance?",
answers:[
{text:"useMemo()",correct:true},
{text:"useState()",correct:false},
{text:"useEffect()",correct:false},
{text:"useRef()",correct:false}
]
},

{
question:"Which JS method merges arrays?",
answers:[
{text:"concat()",correct:true},
{text:"merge()",correct:false},
{text:"combine()",correct:false},
{text:"push()",correct:false}
]
},

{
question:"Which CSS property sets transparency?",
answers:[
{text:"opacity",correct:true},
{text:"visibility",correct:false},
{text:"transparent",correct:false},
{text:"display",correct:false}
]
}
];

let index = 0;
let score = 0;
let time = 15;
let timer;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const next = document.getElementById("next");
const scoreText = document.getElementById("score");
const correctText = document.getElementById("correct-text");
const timeText = document.getElementById("time");

function start() {
  showQuestion();
}

function showQuestion() {
  reset();
  startTimer();

  question.innerText = questions[index].question;

  questions[index].answers.forEach(a => {
    const btn = document.createElement("button");
    btn.innerText = a.text;
    btn.dataset.correct = a.correct;
    btn.onclick = selectAnswer;
    answers.appendChild(btn);
  });
}

function reset() {
  clearInterval(timer);
  time = 15;
  timeText.innerText = time;
  answers.innerHTML = "";
  correctText.innerText = "";
}

function startTimer() {
  timer = setInterval(() => {
    time--;
    timeText.innerText = time;
    if (time === 0) {
      clearInterval(timer);
      revealCorrectAnswer();
    }
  }, 1000);
}

function selectAnswer(e) {
  clearInterval(timer);

  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.style.background = "green";
    correctText.innerText = "✅ Correct Answer!";
    score++;
  } else {
    selectedBtn.style.background = "red";
    correctText.innerText = "❌ Wrong! Correct answer highlighted below.";
  }

  Array.from(answers.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.style.background = "green";
    }
    button.disabled = true;
  });

  scoreText.innerText = score;
}

function revealCorrectAnswer() {
  correctText.innerText = "⏳ Time's Up! Correct answer highlighted.";

  Array.from(answers.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.style.background = "green";
    }
    button.disabled = true;
  });
}

next.onclick = () => {
  index++;
  if (index < questions.length) {
    showQuestion();
  } else {
    question.innerText = "🎉 Quiz Finished!";
    answers.innerHTML = "";
    correctText.innerText = "Final Score: " + score;
    next.style.display = "none";
  }
};

start();
