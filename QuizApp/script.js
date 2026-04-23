let user = null;
let questions = [];
let index = 0;
let score = 0;
let timer;
let time = 10;


// LOGIN
function login(){
  let name = document.getElementById("userName").value;
  if(name === "") return alert("Enter name");

  user = name;

  document.getElementById("login-screen").style.display="none";
  document.getElementById("start-screen").style.display="block";
}

// QUESTION BANK
const bank = {
  easy: [
{q:"HTML stands for?", o:["Hyper Text Markup Language","High Text","Hyper Tool","None"], a:"Hyper Text Markup Language"},
{q:"CPU full form?", o:["Central Processing Unit","Control Unit","Core Unit","None"], a:"Central Processing Unit"},
{q:"RAM is?", o:["Memory","Storage","CPU","Disk"], a:"Memory"},
{q:"JS runs in?", o:["Browser","CPU","RAM","OS"], a:"Browser"},
{q:"CSS used for?", o:["Styling","Logic","Database","AI"], a:"Styling"},
{q:"WWW means?", o:["World Wide Web","Web World","Wide Web","None"], a:"World Wide Web"},
{q:"Which is browser?", o:["Chrome","Python","C++","Linux"], a:"Chrome"},
{q:"File extension JS?", o:[".js",".java",".py",".html"], a:".js"},
{q:"Input device?", o:["Keyboard","Monitor","Speaker","Printer"], a:"Keyboard"},
{q:"Output device?", o:["Monitor","Mouse","Keyboard","Scanner"], a:"Monitor"},
{q:"OS example?", o:["Windows","HTML","CSS","JS"], a:"Windows"},
{q:"Binary of 1?", o:["1","10","0","11"], a:"1"},
{q:"Mouse is?", o:["Input","Output","Storage","CPU"], a:"Input"},
{q:"1 byte = ?", o:["8 bits","4 bits","16 bits","2 bits"], a:"8 bits"},
{q:"Keyboard used for?", o:["Input","Output","Process","Store"], a:"Input"}
],
  medium: [
    {q:"SQL used for?", o:["Database","UI"], a:"Database"},
    {q:"JS framework?", o:["React","Word"], a:"React"}
  ],
  hard: [
    {q:"Stack follows?", o:["FIFO","LIFO"], a:"LIFO"},
    {q:"Binary search?", o:["O(log n)","O(n)"], a:"O(log n)"}
  ]
};

// START QUIZ
function startQuiz(level){
  questions = bank[level].sort(()=>Math.random()-0.5);
  index = 0;
  score = 0;

  document.getElementById("start-screen").style.display="none";
  document.getElementById("quiz-screen").style.display="block";

  loadQuestion();
}

// LOAD QUESTION
function loadQuestion(){
  hintUsed = false;

// show all options again
document.querySelectorAll(".option").forEach(opt=>{
  opt.style.display = "block";
});
  clearInterval(timer);
  time = 10;

  let q = questions[index];

  document.getElementById("question").innerText = q.q;

  let opt = document.getElementById("options");
  opt.innerHTML = "";

  q.o.forEach(o=>{
    opt.innerHTML += `
      <label class="option">
        <input type="radio" name="opt" value="${o}"> ${o}
      </label>
    `;
  });

  updateProgress();
  startTimer();
}

// TIMER
function startTimer(){
  clearInterval(timer);

  timer = setInterval(()=>{
    document.getElementById("timer").innerText = time;
    time--;

    if(time < 0){
      clearInterval(timer);
      nextQuestion();
    }
  },1000);
}

// NEXT
function nextQuestion(){

  clearInterval(timer);

  let selected = document.querySelector('input[name="opt"]:checked');
  let correct = questions[index].a;

  if(selected && selected.value === correct){
    score++;
    streak++;   // 🔥 increase streak
  } else {
    lives--;    // 🔥 decrease life
    streak = 0; // 🔥 reset streak
  }

  // update UI
  document.getElementById("streak").innerText = streak;
  document.getElementById("lives").innerText = lives;

  // bonus life
  if(streak === 5){
    lives++;
  }

  index++;

  if(index >= questions.length || lives <= 0){
    showResult();
    return;
  }

  loadQuestion();
}

// PROGRESS
function updateProgress(){
  let p = (index/questions.length)*100;
  document.getElementById("progress").style.width = p+"%";
}

// RESULT
function showResult(){
  function showAnalysis(){

  let percent = (score / questions.length) * 100;

  let msg = "";

  if(percent > 80){
    msg = "Excellent understanding!";
  } else if(percent > 50){
    msg = "Good, but needs improvement.";
  } else {
    msg = "Practice more concepts.";
  }

  document.getElementById("analysis").innerText = msg;
}
  function getBadge(score,total){

  let percent = (score/total)*100;
let badge = getBadge(score, questions.length);
document.getElementById("score").innerText =
  score + "/" + questions.length + " " + badge;
  if(percent === 100) return "🏆 Master";
  if(percent > 70) return "🥇 Pro";
  if(percent > 40) return "🥈 Learner";
  return "🥉 Beginner";
}
  document.getElementById("quiz-screen").style.display="none";
  document.getElementById("result-screen").style.display="block";

  document.getElementById("score").innerText = score + "/" + questions.length;

  simulatePlayers();
  loadBoard();
}

// SAVE SCORE
function saveScore(){
  let board = JSON.parse(localStorage.getItem("board")) || [];

  board.push({
    id: Date.now(),
    name: user,
    score: score
  });

  localStorage.setItem("board", JSON.stringify(board));
  loadBoard();
}

// LOAD BOARD
function loadBoard(){
  let board = JSON.parse(localStorage.getItem("board")) || [];

  board.sort((a,b)=>b.score-a.score);

  let list = document.getElementById("board");
  list.innerHTML = "";

  board.forEach(b=>{
    list.innerHTML += `
      <li>
        ${b.name} - ${b.score}
        <button onclick="deleteScore(${b.id})">❌</button>
      </li>
    `;
  });
}

// DELETE
function deleteScore(id){
  let board = JSON.parse(localStorage.getItem("board")) || [];
  board = board.filter(x => x.id !== id);

  localStorage.setItem("board", JSON.stringify(board));
  loadBoard();
}

// MULTIPLAYER SIMULATION
function simulatePlayers(){


  let board = JSON.parse(localStorage.getItem("board")) || [];

  fake.forEach(name=>{
    board.push({
      id: Date.now()+Math.random(),
      name,
      score: Math.floor(Math.random()*5)
    });
  });

  localStorage.setItem("board", JSON.stringify(board));
}
async function generateAIQuiz(){

  let topic = document.getElementById("topic").value;

  if(!topic){
    alert("Enter a topic");
    return;
  }

  try {

    let res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `Generate 5 multiple choice questions on ${topic}.
            Format strictly as JSON:
            [
              { "q": "", "o": ["","","",""], "a": "" }
            ]`
          }
        ]
      })
    });

    let data = await res.json();

    let text = data.choices[0].message.content;
let aiQuestions = safeParse(text);

    questions = aiQuestions;
    index = 0;
    score = 0;

    document.getElementById("start-screen").style.display="none";
    document.getElementById("quiz-screen").style.display="block";

    loadQuestion();

  } catch (err) {
    console.log(err);
    alert("AI failed, using fallback questions");
    startQuiz("easy");
  }
}function safeParse(text){
  try {
    return JSON.parse(text);
  } catch {
    let cleaned = text.substring(text.indexOf("["), text.lastIndexOf("]")+1);
    return JSON.parse(cleaned);
  }
}
let lives = 3;
let streak = 0;
let hintUsed = false;

function useHint(){

  if(hintUsed){
    alert("Hint already used!");
    return;
  }

  let options = document.querySelectorAll(".option");
  let correct = questions[index].a;

  let wrongOptions = [];

  options.forEach(opt => {
    let text = opt.innerText.trim();

    if(text !== correct){
      wrongOptions.push(opt);
    }
  });

  // remove 2 wrong options randomly
  wrongOptions.sort(() => Math.random() - 0.5);

  wrongOptions.slice(0,2).forEach(opt => {
    opt.style.display = "none";
  });

  hintUsed = true;
}
function toggleTheme(){
  document.body.classList.toggle("dark");
}if(streak === 5){
  lives++; // reward
}