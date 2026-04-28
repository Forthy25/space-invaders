const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const resultDisplay = document.querySelector("#score");
const timerDisplay = document.querySelector("#time");

canvas.width = 1300;
canvas.height = 1000;

const mouse = {
  x: undefined,
};

canvas.addEventListener("mousemove", function (event) {
  mouse.x = event.offsetX;
});

// ----------------------------------VARIABLES----------------------------------------

const player = new Player();
const allLaser = [];
const grids = [new Grid(1)];
const allInvaderLaser = [];
const particles = [];
const powerUps = [];

let attackSpeed = 250; // fire every 250ms
const maxAttackSpeed = 60; // maximum fire speed
let doubleShotActive = false; // power-up collected
let isShootingActive = false; // track if currently shooting
let shooting; // interval variable

// ----------------------------------SHOOT FUNCTIONS-----------------------------------

function startShootInterval() {
  if (!doubleShotActive) {
    shooting = setInterval(
      () => {
        allLaser.push(
          new Laser(
            {
              x: player.position.x + player.width / 2,
              y: player.position.y,
            },
            {
              x: 0,
              y: -5,
            },
          ),
        );
      },
      Math.max(maxAttackSpeed, attackSpeed),
    );
  } else {
    // double shot active
    shooting = setInterval(
      () => {
        allLaser.push(
          new Laser(
            {
              x: player.position.x + player.width / 2 + 30,
              y: player.position.y,
            },
            {
              x: 0,
              y: -5,
            },
          ),
        );
        allLaser.push(
          new Laser(
            {
              x: player.position.x + player.width / 2 - 30,
              y: player.position.y,
            },
            {
              x: 0,
              y: -5,
            },
          ),
        );
      },
      Math.max(maxAttackSpeed, attackSpeed * 0.9),
    );
  }
}

function restartShootInterval() {
  if (isShootingActive) {
    clearInterval(shooting);
    startShootInterval();
  }
}

// ----------------------------------EVENT LISTENERS------------------------------------

canvas.addEventListener("mousedown", function () {
  if (game.over) return;
  isShootingActive = true;
  startShootInterval();
});

document.addEventListener("mouseup", function () {
  clearInterval(shooting);
  isShootingActive = false;
});

// ------------------------------------PARTICLES----------------------------------------

// starfield background
for (let i = 0; i < 100; i++) {
  particles.push(
    new Particle({
      position: {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
      },
      velocity: {
        x: 0,
        y: 1,
      },
      color: "white",
      fades: false,
    }),
  );
}

function createParticles({ count, object, color }) {
  for (let i = 0; i < count; i++) {
    particles.push(
      new Particle({
        position: {
          x: object.position.x + object.width / 2,
          y: object.position.y + object.height / 2,
        },
        color: color,
        fades: true,
      }),
    );
  }
}

// ----------------------------------VARIABLES----------------------------------------

let frames = 0;
let nextInvaderWave = 800; // new wave after 800 frames
let invaderWave = 1;
let lastPowerUpTime = 0;

let game = {
  over: false,
  active: false,
};
let gameOverTriggered = false;
let score = 0;
let seconds = 0;

let timerId;
let timerStarted = false;

// ----------------------------------FUNCTIONS----------------------------------------

function formatTime(sec) {
  const min = Math.floor(sec / 60);
  const s = sec % 60;
  return `${min.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function isColliding(a, b) {
  if (!a.position || !b.position) return false; // prevent error: check if position exists first

  return (
    a.position.x < b.position.x + b.width &&
    a.position.x + a.width > b.position.x &&
    a.position.y < b.position.y + b.height &&
    a.position.y + a.height > b.position.y
  );
}

// ----------------------------------GAME-LOOP----------------------------------------

function gameLoop() {
  if (!game.active) return;
  requestAnimationFrame(gameLoop);

  // Start timer
  if (!timerStarted) {
    timerId = setInterval(() => {
      seconds++;
      timerDisplay.textContent = formatTime(seconds);
    }, 1000);
    timerStarted = true;
  }

  // clear canvas
  ctx.fillStyle = "rgb(5, 5, 10)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  player.update();

  particles.forEach((particle, i) => {
    // move starfield background
    if (particle.position.y + particle.radius >= canvas.height) {
      particle.position.x = Math.random() * canvas.width;
      particle.position.y = 0;
    }

    // remove particle if opacity is 0
    if (particle.opacity <= 0) {
      particles.splice(i, 1);
    } else {
      particle.update();
    }
  });

  allInvaderLaser.forEach((invaderLaser, i) => {
    // remove invader laser if outside screen
    if (invaderLaser.position.y + invaderLaser.height > canvas.height) {
      allInvaderLaser.splice(i, 1);
    } else {
      invaderLaser.update();
    }

    // hit detection: invader laser vs player
    if (isColliding(invaderLaser, player)) {
      createParticles({ count: 30, object: player, color: "white" });
      createParticles({ count: 20, object: player, color: "#a3e9e9" });
      allInvaderLaser.splice(i, 1);
      player.opacity = 0; // hide player on hit
      game.over = true;
      clearInterval(timerId); // stop timer
      setTimeout(() => {
        game.active = false;
      }, 1000); // game stops after 1000ms (one second)
    }
  });

  allLaser.forEach((laser, i) => {
    // remove laser if outside screen
    if (laser.position.y - laser.height <= 0) {
      allLaser.splice(i, 1);
    } else {
      laser.update();
    }
  });

  grids.forEach((grid) => {
    grid.update();
    grid.invaders.forEach((invader) => {
      invader.update({ velocity: grid.velocity });
    });

    // let enemies shoot (every 250 frames)
    if (frames % 250 === 0 && grid.invaders.length > 0) {
      grid.invaders[Math.floor(Math.random() * grid.invaders.length)].shoot(
        allInvaderLaser,
      );
    }

    // hit detection: laser vs invader
    // backwards loop to prevent comparison bugs
    for (let i = grid.invaders.length - 1; i >= 0; i--) {
      const invader = grid.invaders[i];

      for (let j = allLaser.length - 1; j >= 0; j--) {
        const laser = allLaser[j];

        if (isColliding(laser, invader)) {
          invader.takeDamage();
          allLaser.splice(j, 1);

          if (invader.hp <= 0) {
            grid.invaders.splice(i, 1);
            createParticles({ count: 10, object: invader, color: "#27b427" });
            createParticles({ count: 10, object: invader, color: "#98f033" });
            createParticles({ count: 20, object: invader, color: "#b32f1e" });
          }

          score += 100;
          resultDisplay.textContent = score;

          // update grid width
          if (grid.invaders.length > 0) {
            const firstInvader = grid.invaders[0];
            const lastInvader = grid.invaders[grid.invaders.length - 1];
            grid.position.x = firstInvader.position.x;

            grid.width =
              lastInvader.position.x -
              firstInvader.position.x +
              lastInvader.width;
          } else {
            grids.splice(grids.indexOf(grid), 1);
            invaderWave++;

            // spawn attack speed power-up
            if (invaderWave % 2 === 0 && attackSpeed > maxAttackSpeed) {
              powerUps.push(new PowerUp("attackSpeed"));
            }
          }
          break;
        }
      }
    }
  });

  // hit detection: invader vs player
  grids.forEach((grid) => {
    grid.invaders.forEach((invader) => {
      if (invader.image && player.image && isColliding(invader, player)) {
        game.over = true;
        clearInterval(timerId);
        game.active = false;
      }
    });
  });

  // spawn new enemy wave
  if (frames === nextInvaderWave) {
    grids.push(new Grid(invaderWave));
    frames = 0;
    //invaderWave++;

    nextInvaderWave = Math.max(500, nextInvaderWave - 7); // increase difficulty (wave interval)
  }

  // spawn double shot power-up
  if (seconds - lastPowerUpTime >= 45) {
    powerUps.push(new PowerUp("doubleShot"));
    lastPowerUpTime = seconds;
  }

  // power-up controller
  powerUps.forEach((powerUp, i) => {
    powerUp.update();

    // apply power-up and remove it
    if (isColliding(player, powerUp)) {
      createParticles({ count: 40, object: powerUp, color: "yellow" });
      powerUp.applyEffect();
      powerUps.splice(i, 1);
    }
  });

  // trigger game over screen

  if (game.over && !gameOverTriggered) {
    gameOverTriggered = true;
    setTimeout(() => {
      initGameOverScreen(score, playerName, seconds);
    }, 1000);
  }

  frames++;
}

function startGame() {
  game.active = true;
  game.over = false;
  score = 0;
  seconds = 0;

  gameLoop();
}
