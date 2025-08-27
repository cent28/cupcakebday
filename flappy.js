const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let width = 320;
let height = 480;

canvas.width = width;
canvas.height = height;

const birdImg = new Image();
birdImg.src = "images/birdpprin.png";  // Make sure this is correct

birdImg.onload = () => {
  // Only start drawing the game after the bird image loads
};


const pipeImg = new Image();
pipeImg.src = "images/pipe.png";

let bird = {
  x: 50,
  y: 150,
  width: 30,
  height: 30,
  velocity: 0,
  gravity: 0.6,
  jump: -10,
};

let pipes = [];
let pipeGap = 150;
let pipeWidth = 50;
let pipeSpeed = 1;
let score = 0;
let gameOver = false;
let gameStarted = false;

let finishLineX = 1500; // Distance to finish line


const countdownEl = document.getElementById("countdown");
const failMessage = document.getElementById("failMessage");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const winModal = document.getElementById("winModal");

function resetGame() {
  bird.y = 150;
  bird.velocity = 0;
  pipes = [];
  score = 0;
  gameOver = false;
  gameStarted = true;
  restartBtn.style.display = "none";
  winModal.style.display = "none";
  failMessage.style.display = "none"; // ⬅ Hide fail text instantl
  finishLineX = 1500;
  update();
}

function createPipe() {
  let topHeight = Math.floor(Math.random() * (height - pipeGap - 100)) + 30;
  pipes.push({
    x: width,
    top: topHeight,
    bottom: topHeight + pipeGap
  });
}

function drawBird() {
  if (birdImg.complete) {
    ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
  }
}

function drawPipes() {
  pipes.forEach(pipe => {
    pipe.x -= pipeSpeed;

    // Draw top pipe (flipped vertically)
    ctx.save();
    ctx.translate(pipe.x + pipeWidth / 2, pipe.top); // move to center top
    ctx.scale(1, -1); // flip vertically
    ctx.drawImage(pipeImg, -pipeWidth / 2, 0, pipeWidth, height);
    ctx.restore();

    // Draw bottom pipe
    ctx.drawImage(pipeImg, pipe.x, pipe.bottom, pipeWidth, height);
  });
}


function drawFinishLine() {
  finishLineX -= pipeSpeed;
  ctx.fillStyle = "red";
  ctx.fillRect(finishLineX, 0, 5, height);
}

function update() {
  if (!gameStarted || gameOver) return;

  ctx.clearRect(0, 0, width, height);

  bird.velocity += bird.gravity;
  bird.y += bird.velocity;

  if (bird.y + bird.height > height || bird.y < 0) {
    return endGame();
  }

  pipes.forEach(pipe => {
    pipe.x -= pipeSpeed;

    if (
      bird.x < pipe.x + pipeWidth &&
      bird.x + bird.width > pipe.x &&
      (bird.y < pipe.top || bird.y + bird.height > pipe.bottom)
    ) {
      return endGame();
    }
  });

  if (pipes.length && pipes[0].x + pipeWidth < 0) {
    pipes.shift();
  }

  drawBird();
  drawPipes();
  drawFinishLine();

  // Check if bird passed finish line
  if (bird.x > finishLineX) {
    return winGame();
  }

  requestAnimationFrame(update);
}

function jump() {
  if (!gameStarted || gameOver) return;
  bird.velocity = bird.jump;
}

function endGame() {
  gameOver = true;
  failMessage.style.display = "block";
  failMessage.classList.remove("fail-animate"); // reset animation
  void failMessage.offsetWidth; // force reflow to restart animation
  failMessage.classList.add("fail-animate");

  restartBtn.style.display = "block";
}


function winGame() {
  gameOver = true;
  winModal.style.display = "flex";
}

document.addEventListener("keydown", jump);
canvas.addEventListener("click", jump);
canvas.addEventListener("touchstart", jump);

function startCountdown(callback) {
  let count = 3;
  countdownEl.style.display = "block";

  function nextNumber() {
    if (count > 0) {
      countdownEl.textContent = count;
    } else {
      countdownEl.textContent = "GO!";
    }

    countdownEl.classList.remove("countdown-animate");
    void countdownEl.offsetWidth; // restart animation
    countdownEl.classList.add("countdown-animate");

    if (count >= 0) {
      setTimeout(() => {
        count--;
        nextNumber();
      }, 1000);
    } else {
      countdownEl.style.display = "none";
      callback(); // start the game
    }
  }

  nextNumber();
}

startBtn.addEventListener("click", () => {
  startBtn.style.display = "none";
  startCountdown(() => {
    resetGame();
  });
});

restartBtn.addEventListener("click", () => {
  failMessage.style.display = "none"; // hide fail text
  restartBtn.style.display = "none";
  startCountdown(() => {
    resetGame();
  });
});



document.getElementById("nextPageBtn").addEventListener("click", () => {
  window.location.href = "lastcupcake.html";
});

setInterval(() => {
  if (!gameOver && gameStarted) createPipe();
}, 1500);


const skipBtn = document.getElementById("skipBtn");
const passwordModal = document.getElementById("passwordModal");
const passwordInput = document.getElementById("passwordInput");
const checkPasswordBtn = document.getElementById("checkPasswordBtn");
const passwordError = document.getElementById("passwordError");

// Show password modal on skip
skipBtn.addEventListener("click", () => {
  skipBtn.classList.add("skip-animate");
  setTimeout(() => {
    passwordModal.classList.add("modal-crack");
    passwordModal.style.display = "flex";
    // Remove so animation can replay next time
    setTimeout(() => {
      skipBtn.classList.remove("skip-animate");
      passwordModal.classList.remove("modal-crack");
    }, 600);
  }, 400);
});


// Check password on submit
checkPasswordBtn.addEventListener("click", () => {
  const entered = passwordInput.value;
  const correctPassword = "2829"; // Change this to whatever number you want

  if (entered === correctPassword) {
    window.location.href = "lastcupcake.html";
  } else {
    passwordError.style.display = "block";
  }
});



const closePasswordModal = document.getElementById("closePasswordModal");

closePasswordModal.addEventListener("click", () => {
  passwordModal.style.display = "none";
  passwordError.style.display = "none"; // reset error
  passwordInput.value = ""; // clear input
});

