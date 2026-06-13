const compliments = [
  "You are my favorite thought, even on the busiest day.",
  "I would choose you in every mood, every season, every version of life.",
  "Your sleepy voice is still the cutest sound in the world.",
  "I hope this fever gets jealous of how loved you are and leaves.",
  "You do not have to be cheerful to be adored. Just be here.",
  "I am sending forehead kisses, warm blankets, and my whole heart.",
];

const complimentButton = document.querySelector("#complimentButton");
const complimentText = document.querySelector("#complimentText");
let complimentIndex = 0;

complimentButton.addEventListener("click", () => {
  complimentIndex = (complimentIndex + 1) % compliments.length;
  complimentText.textContent = compliments[complimentIndex];
});

document.querySelectorAll(".reason-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-glowing");
  });
});

const canvas = document.querySelector("#heartCanvas");
const context = canvas.getContext("2d");
const hearts = [];
const colors = ["#c94561", "#ff8aa5", "#8d2743", "#f2b84b"];

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function addHeart() {
  hearts.push({
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + 24,
    size: 8 + Math.random() * 16,
    speed: 0.45 + Math.random() * 0.85,
    drift: -0.35 + Math.random() * 0.7,
    alpha: 0.14 + Math.random() * 0.28,
    color: colors[Math.floor(Math.random() * colors.length)],
  });
}

function drawHeart(x, y, size, color, alpha) {
  context.save();
  context.translate(x, y);
  context.scale(size / 18, size / 18);
  context.beginPath();
  context.moveTo(0, 6);
  context.bezierCurveTo(-18, -6, -10, -18, 0, -8);
  context.bezierCurveTo(10, -18, 18, -6, 0, 6);
  context.closePath();
  context.globalAlpha = alpha;
  context.fillStyle = color;
  context.fill();
  context.restore();
}

function animate() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  if (hearts.length < 34 && Math.random() > 0.82) {
    addHeart();
  }

  for (let index = hearts.length - 1; index >= 0; index -= 1) {
    const heart = hearts[index];
    heart.y -= heart.speed;
    heart.x += heart.drift;
    drawHeart(heart.x, heart.y, heart.size, heart.color, heart.alpha);

    if (heart.y < -40) {
      hearts.splice(index, 1);
    }
  }

  requestAnimationFrame(animate);
}

resizeCanvas();
Array.from({ length: 18 }, addHeart);
animate();
window.addEventListener("resize", resizeCanvas);
