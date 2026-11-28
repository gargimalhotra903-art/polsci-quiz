const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());          // allows the frontend (different domain) to call this API
app.use(express.json());  // lets us read JSON sent from the frontend

const questions = [
  { id: 1, q: "Who is called the 'Father of the Indian Constitution'?", options: ["Mahatma Gandhi", "B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"], answer: 1 },
  { id: 2, q: "How many Fundamental Rights are there in the Indian Constitution?", options: ["5", "6", "7", "8"], answer: 1 },
  { id: 3, q: "Which body conducts elections in India?", options: ["Supreme Court", "Parliament", "Election Commission", "NITI Aayog"], answer: 2 },
  { id: 4, q: "Who wrote 'The Prince'?", options: ["Plato", "Aristotle", "Machiavelli", "Hobbes"], answer: 2 },
  { id: 5, q: "What is the minimum voting age in India?", options: ["16", "18", "21", "25"], answer: 1 },
  { id: 6, q: "Separation of powers into legislature, executive and judiciary was popularised by?", options: ["Montesquieu", "Locke", "Rousseau", "Marx"], answer: 0 }
];

const leaderboard = []; // stored in memory (resets when server restarts)

app.get("/", (req, res) => res.send("PoliSci Quiz API is running"));

// Send questions WITHOUT the answers
app.get("/api/questions", (req, res) => {
  res.json(questions.map(({ answer, ...rest }) => rest));
});

// Receive answers, calculate score
app.post("/api/submit", (req, res) => {
  const { name, answers } = req.body; // answers: { "1": 1, "2": 0, ... }
  if (!name || !answers) return res.status(400).json({ error: "name and answers required" });

  let score = 0;
  questions.forEach(q => { if (answers[q.id] === q.answer) score++; });

  leaderboard.push({ name, score, total: questions.length });
  leaderboard.sort((a, b) => b.score - a.score);
  res.json({ score, total: questions.length });
});

app.get("/api/leaderboard", (req, res) => res.json(leaderboard.slice(0, 10)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
