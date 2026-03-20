const BIRTHDAY = "2026-03-20T21:15:25";
const targetDate = new Date(BIRTHDAY).getTime();

const body = document.getElementById("body");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const happyText = document.getElementById("happy");
const cinderella = document.getElementById("cinderella");
const cakeContainer = document.getElementById("cake-container");
const video = document.getElementById("birthdayVideo");

let fireworksActive = false;
let startTime = 0;
const FIREWORKS_DURATION = 10000; // 10 seconds
let particles = [];

// Video source (short happy birthday fireworks animation MP4)
// Find free one e.g. from Pixabay or Pexels
const VIDEO_URL = "video.mp4";

// Redirect URL after video ends (change to your real website)
const REDIRECT_URL = "http://127.0.0.1:5500/index.html"; // ← CHANGE THIS!!!

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ─── Fireworks code (same as before) ────────────────────────────────────────
function randomColor() {
  const hues = [0, 30, 60, 120, 180, 240, 300];
  return `hsl(${hues[Math.floor(Math.random()*hues.length)]}, 100%, 60%)`;
}

function createExplosion(x, y) { /* same as before */
  const particleCount = 60 + Math.random() * 50;
  const color = randomColor();
  for (let i = 0; i < particleCount; i++) {
    const angle = (Math.PI * 2 / particleCount) * i + (Math.random() - 0.5) * 0.4;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2 + Math.random() * 3,
      color,
      alpha: 1,
      decay: 0.015 + Math.random() * 0.01,
      gravity: 0.08
    });
  }
}

function drawParticles() { /* same as before */
  ctx.fillStyle = "rgba(0,0,0,0.12)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= p.decay;
    p.size *= 0.98;
    if (p.alpha <= 0 || p.size < 0.3) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function spawnFireworks() {
  if (Math.random() < 0.08) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.7);
    createExplosion(x, y);
  }
}

function animateFireworks(timestamp) {
  if (!fireworksActive) return;
  if (timestamp - startTime > FIREWORKS_DURATION) {
    fireworksActive = false;
    canvas.style.opacity = "0";
    // After fireworks → play video
    video.src = VIDEO_URL;
    video.style.opacity = "1";
    video.play();
    return;
  }
  spawnFireworks();
  drawParticles();
  requestAnimationFrame(animateFireworks);
}

// ─── When video ends → redirect ────────────────────────────────
video.addEventListener("ended", () => {
  window.location.href = REDIRECT_URL;
});

// ─── Countdown ─────────────────────────────────────────────────
function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("days").textContent    = "00";
    document.getElementById("hours").textContent   = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
   if (!fireworksActive) {
  fireworksActive = true;
  startTime = performance.now();

  // Activate birthday mode
  body.classList.add("birthday-mode");
  canvas.style.opacity = "1";
  happyText.style.opacity = "1";  // show Happy Birthday text
  cinderella.style.opacity = "0.7"; 
  cakeContainer.style.opacity = "1";

  requestAnimationFrame(animateFireworks);
}
    if (!fireworksActive) {
      fireworksActive = true;
      startTime = performance.now();

      // Activate birthday mode
      body.classList.add("birthday-mode");
      canvas.style.opacity = "1";
      happyText.style.opacity = "1";
      cinderella.style.opacity = "0.7";           // show Cinderella
      cakeContainer.style.opacity = "1";          // show cake
      requestAnimationFrame(animateFireworks);
    }
    return;
  }

  const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent    = String(days).padStart(2, "0");
  document.getElementById("hours").textContent   = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
