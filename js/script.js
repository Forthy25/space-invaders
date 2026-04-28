const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");

const gameOverScreen = document.getElementById("gameOverScreen");
const resetBtn = document.getElementById("restartBtn");
const finalScore = document.getElementById("finalScore");
const finalTime = document.getElementById("finalTime");
const scoreList = document.getElementById("scoreList");

const playerNameInput = document.getElementById("playerName");

let playerName = "";

startBtn.addEventListener("click", () => {
  startGame();
  startScreen.classList.add("hidden");
  playerName = playerNameInput.value || "Player";
  //console.log("Game started");
});

function initGameOverScreen(score, name, seconds) {
  const playerData = { score: score, name: name, seconds: seconds };

  let highscores = JSON.parse(localStorage.getItem("highscores")) || [];
  highscores.push(playerData);

  // sort and limit to top 5
  highscores.sort((a, b) => b.score - a.score);
  highscores = highscores.slice(0, 5);

  localStorage.setItem("highscores", JSON.stringify(highscores));

  scoreList.innerHTML = ""; // clear list
  highscores.forEach((score, i) => {
    const li = document.createElement("li");
    li.textContent = `Rank: ${i + 1} - Score: ${score.score} - ${score.name}`;
    scoreList.appendChild(li);
  });

  finalScore.textContent = `Score: ${score}`;
  gameOverScreen.classList.add("visible");

  resetBtn.onclick = () => location.reload();
}
