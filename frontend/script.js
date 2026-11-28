let questions = [];
let playerName = "";

async function startQuiz() {
  playerName = document.getElementById("name").value.trim();
  if (!playerName) return alert("Please enter your name");

  try {
    const res = await fetch(API_URL + "/api/questions");   // call backend
    questions = await res.json();
  } catch (e) {
    return alert("Could not reach the backend. It may be waking up, try again in 30 seconds.");
  }

  const quiz = document.getElementById("quiz");
  quiz.innerHTML = questions.map(q => `
    <div class="question">
      <b>${q.id}. ${q.q}</b>
      ${q.options.map((o, i) => `<label><input type="radio" name="q${q.id}" value="${i}"> ${o}</label>`).join("")}
    </div>`).join("") + `<button onclick="submitQuiz()">Submit</button>`;

  document.getElementById("start").classList.add("hidden");
  quiz.classList.remove("hidden");
}

async function submitQuiz() {
  const answers = {};
  questions.forEach(q => {
    const picked = document.querySelector(`input[name="q${q.id}"]:checked`);
    if (picked) answers[q.id] = Number(picked.value);
  });

  const res = await fetch(API_URL + "/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: playerName, answers })
  });
  const data = await res.json();

  document.getElementById("quiz").classList.add("hidden");
  const result = document.getElementById("result");
  result.textContent = `${playerName}, you scored ${data.score} / ${data.total}`;
  result.classList.remove("hidden");
  loadLeaderboard();
}

async function loadLeaderboard() {
  try {
    const res = await fetch(API_URL + "/api/leaderboard");
    const list = await res.json();
    document.getElementById("board").innerHTML =
      list.map(p => `<li>${p.name} - ${p.score}/${p.total}</li>`).join("");
  } catch (e) {}
}

loadLeaderboard();
