// ----------------------------------PLAYER----------------------------------------

class Player {
  constructor() {
    const image = new Image();
    image.src = "./img/spaceship.png";
    image.onload = () => {
      const scale = 0.15;
      this.image = image;
      this.width = image.width * scale;
      this.height = image.height * scale;
      this.position = {
        x: canvas.width / 2 - this.width / 2,
        y: canvas.height - 120,
      };
      this.opacity = 1;
    };
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.drawImage(
      this.image,
      this.position.x,
      this.position.y,
      this.width,
      this.height,
    );
    ctx.restore();
  }

  update() {
    player.draw();
    if (this.image) {
      if (mouse.x !== undefined) {
        // LERP interpolation
        const targetX = mouse.x - this.width / 2;
        const factorX = 0.1; // movement factor
        this.position.x += (targetX - this.position.x) * factorX;

        // clamp position to canvas
        if (this.position.x < 0) {
          this.position.x = 0;
        } else if (this.position.x + this.width > canvas.width) {
          this.position.x = canvas.width - this.width;
        }
      }
    }
  }
}

class Laser {
  constructor(position, velocity) {
    this.position = position;
    this.velocity = velocity;
    this.width = 4;
    this.height = 30;
  }

  draw() {
    const x = this.position.x - this.width / 2;
    const y = this.position.y - this.height;

    const gradient = ctx.createLinearGradient(0, y, 0, y + this.height);

    gradient.addColorStop(0, "lime");
    gradient.addColorStop(1, "white");

    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, this.width, this.height);
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
  }
}

// ----------------------------------INVADER----------------------------------------

class InvaderLaser {
  constructor(position, velocity) {
    this.position = position;
    this.velocity = velocity;
    this.width = 4;
    this.height = 20;
  }

  draw() {
    ctx.fillStyle = "red";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
  }
}

class Invader {
  constructor({ position, hp = 1 }) {
    this.velocity = {
      x: 0,
      y: 0,
    };
    this.hp = hp;

    const scale = 0.12;

    this.greenAlien = new Image();
    this.greenAlien.src = "./img/green-alien.png";

    this.redAlien = new Image();
    this.redAlien.src = "./img/red-alien.png";

    this.purpleAlien = new Image();
    this.purpleAlien.src = "./img/purple-alien.png";

    this.blackAlien = new Image();
    this.blackAlien.src = "./img/black-alien.png";

    if (hp === 1) this.image = this.greenAlien;
    if (hp === 2) this.image = this.greenAlien;
    if (hp === 3) this.image = this.purpleAlien;
    if (hp === 4) this.image = this.blackAlien;

    this.image.onload = () => {
      this.width = this.image.width * scale;
      this.height = this.image.height * scale;
      this.position = {
        x: position.x,
        y: position.y,
      };
    };
  }

  draw() {
    ctx.drawImage(
      this.image,
      this.position.x,
      this.position.y,
      this.width,
      this.height,
    );
  }

  update({ velocity }) {
    if (this.image) {
      this.draw();
      this.position.x += velocity.x;
      this.position.y += velocity.y;
    }
  }

  shoot(allInvaderLaser) {
    allInvaderLaser.push(
      new InvaderLaser(
        {
          x: this.position.x + this.width / 2,
          y: this.position.y + this.height,
        },
        {
          x: 0,
          y: 3,
        },
      ),
    );
  }

  takeDamage() {
    this.hp -= 1;

    if (this.hp === 3) this.image = this.purpleAlien;
    if (this.hp === 2) this.image = this.greenAlien;
    if (this.hp === 1) this.image = this.redAlien;
  }
}

const xmodifier = 75; // spacing modifier for aliens X axis!
const ymodifier = 65; // spacing modifier for aliens Y axis!

class Grid {
  constructor(wave) {
    this.position = {
      x: 0,
      y: 0,
    };

    this.direction = 1;
    this.hasMovedDown = false;

    this.invaders = [];

    const columns = Math.floor(Math.random() * 5 + 3);
    const rows = Math.floor(Math.random() * 3 + 3);

    this.width = columns * xmodifier;

    let invaderHp = 1;
    if (wave >= 7) invaderHp = 2;
    if (wave >= 17) invaderHp = 3;
    if (wave >= 27) invaderHp = 4;

    //columns
    for (let x = 0; x < columns; x++) {
      // rows
      for (let y = 0; y < rows; y++) {
        this.invaders.push(
          new Invader({
            position: {
              x: x * xmodifier,
              y: y * ymodifier,
            },
            hp: invaderHp,
          }),
        );
      }
    }
  }
  update() {
    const speed = 1 + invaderWave * 0.08; // difficulty (invader speed)

    this.position.x += speed * this.direction;

    this.velocity = { x: speed * this.direction, y: 0 };

    // change direction and move down
    if (this.position.x + this.width >= canvas.width || this.position.x <= 0) {
      if (!this.hasMovedDown) {
        this.direction = -this.direction;
        this.velocity.y = ymodifier;
        this.hasMovedDown = true; // bug fix: prevents multiple downward movements
      }
    } else {
      this.hasMovedDown = false; // reset flag when grid is away from edge
    }
  }
}

// ----------------------------------PARTICLE----------------------------------------

class Particle {
  constructor({ position, velocity, color, fades }) {
    this.position = position;
    this.velocity = {
      x:
        velocity && velocity.x !== undefined
          ? velocity.x
          : Math.random() * 2 - 1,

      y:
        velocity && velocity.y !== undefined
          ? velocity.y
          : Math.random() * 2 - 1,
    };
    this.radius = Math.random() * 2 + 1;
    this.color = color;
    this.opacity = 1;
    this.fades = fades;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity; // to enable fading effect
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
    ctx.restore();
  }
  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
    if (this.fades) {
      this.opacity -= 0.01;
    }
  }
}

// ----------------------------------POWERUP----------------------------------------

class PowerUp {
  constructor(type) {
    this.type = type;

    const image = new Image();
    if (type === "attackSpeed") {
      image.src = "./img/attackSpeed.png";
    } else if (type === "doubleShot") {
      image.src = "./img/powerUp.png";
    }

    image.onload = () => {
      const scale = 0.13;
      this.image = image;
      this.width = image.width * scale;
      this.height = image.height * scale;
      this.position = {
        x: Math.random() * (canvas.width - this.width),
        y: canvas.height - 140,
      };
    };
  }

  draw() {
    ctx.drawImage(
      this.image,
      this.position.x,
      this.position.y,
      this.width,
      this.height,
    );
  }

  update() {
    if (this.image) {
      this.draw();
    }
  }

  applyEffect() {
    if (this.type === "attackSpeed") {
      attackSpeed = attackSpeed * 0.9; // attack speed buff strength
      restartShootInterval();
    } else if (this.type === "doubleShot") {
      doubleShotActive = true;
      restartShootInterval();

      setTimeout(() => {
        doubleShotActive = false;
        restartShootInterval();
      }, 7000); // deactivates after 7 seconds
    }
  }
}
