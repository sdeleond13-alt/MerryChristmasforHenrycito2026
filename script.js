// ========== NIEVE ==========
function createSnow() {
  const snowContainer = document.getElementById('snow');
  for (let i = 0; i < 60; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.innerHTML = '❄';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
    flake.style.animationDelay = Math.random() * 5 + 's';
    flake.style.opacity = Math.random() * 0.7 + 0.3;
    flake.style.fontSize = (Math.random() * 12 + 8) + 'px';
    snowContainer.appendChild(flake);
  }
}
createSnow();

// ========== LUCES DEL ÁRBOL ==========
function addLights() {
  const container = document.querySelector('.tree-container');
  const colors = ['#ff4d6d', '#ffd700', '#4dabf7', '#ff922b', '#be4bdb', '#20c997', '#ff6b6b'];
  
  const positions = [
    {top: 55, left: 40}, {top: 55, left: 60},
    {top: 95, left: 30}, {top: 95, left: 50}, {top: 95, left: 70},
    {top: 140, left: 25}, {top: 140, left: 45}, {top: 140, left: 65}, {top: 140, left: 80},
    {top: 190, left: 20}, {top: 190, left: 40}, {top: 190, left: 55}, {top: 190, left: 70}, {top: 190, left: 85},
    {top: 240, left: 15}, {top: 240, left: 35}, {top: 240, left: 50}, {top: 240, left: 65}, {top: 240, left: 85}
  ];

  positions.forEach((pos, i) => {
    const light = document.createElement('div');
    light.className = 'light';
    light.style.top = pos.top + 'px';
    light.style.left = pos.left + '%';
    light.style.background = colors[i % colors.length];
    light.style.color = colors[i % colors.length];
    light.style.animationDelay = (Math.random() * 1.5) + 's';
    container.appendChild(light);
  });
}
addLights();

// ========== CONFETI ==========
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

const confettiPieces = [];
const confettiColors = ['#ff4d6d', '#ffd700', '#4dabf7', '#20c997', '#be4bdb', '#ff922b', '#ffffff'];

function createConfetti() {
  for (let i = 0; i < 120; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      speed: Math.random() * 3 + 1.5,
      angle: Math.random() * 360,
      spin: Math.random() * 8 - 4
    });
  }
}

function drawConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach(p => {
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.angle * Math.PI / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    confettiCtx.restore();

    p.y += p.speed;
    p.angle += p.spin;
    if (p.y > confettiCanvas.height) {
      p.y = -20;
      p.x = Math.random() * confettiCanvas.width;
    }
  });
  requestAnimationFrame(drawConfetti);
}
createConfetti();
drawConfetti();

// ========== FUEGOS ARTIFICIALES ==========
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
fwCanvas.width = window.innerWidth;
fwCanvas.height = window.innerHeight;

let fireworks = [];
let particles = [];

function Firework() {
  this.x = Math.random() * fwCanvas.width;
  this.y = fwCanvas.height;
  this.targetY = Math.random() * (fwCanvas.height * 0.4) + 50;
  this.speed = Math.random() * 3 + 4;
  this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
  this.exploded = false;
}

Firework.prototype.update = function() {
  this.y -= this.speed;
  if (this.y <= this.targetY && !this.exploded) {
    this.explode();
    this.exploded = true;
  }
};

Firework.prototype.explode = function() {
  for (let i = 0; i < 40; i++) {
    particles.push(new Particle(this.x, this.y, this.color));
  }
};

Firework.prototype.draw = function() {
  if (!this.exploded) {
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    fwCtx.fillStyle = this.color;
    fwCtx.fill();
  }
};

function Particle(x, y, color) {
  this.x = x;
  this.y = y;
  this.color = color;
  this.vx = (Math.random() - 0.5) * 8;
  this.vy = (Math.random() - 0.5) * 8;
  this.alpha = 1;
  this.decay = Math.random() * 0.02 + 0.01;
}

Particle.prototype.update = function() {
  this.x += this.vx;
  this.y += this.vy;
  this.vy += 0.05;
  this.alpha -= this.decay;
};

Particle.prototype.draw = function() {
  fwCtx.globalAlpha = this.alpha;
  fwCtx.beginPath();
  fwCtx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
  fwCtx.fillStyle = this.color;
  fwCtx.fill();
  fwCtx.globalAlpha = 1;
};

function animateFireworks() {
  fwCtx.fillStyle = 'rgba(10, 10, 42, 0.15)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  if (Math.random() < 0.04) {
    fireworks.push(new Firework());
  }

  fireworks.forEach((fw, i) => {
    fw.update();
    fw.draw();
    if (fw.exploded) fireworks.splice(i, 1);
  });

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animateFireworks);
}
animateFireworks();

// ========== BOTÓN PRINCIPAL ==========
document.getElementById('btnPress').addEventListener('click', function() {
  // Ocultar intro y árbol
  document.getElementById('intro').style.display = 'none';
  document.getElementById('tree').style.display = 'none';
  this.style.display = 'none';
  document.getElementById('messages').classList.add('show');

  // Activar la música automáticamente
  const music = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  
  music.play().catch(() => {});
  musicBtn.classList.add('playing');
  musicBtn.innerHTML = '❚❚';

  // Más confeti al abrir los mensajes
  for (let i = 0; i < 80; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20,
      w: Math.random() * 12 + 6,
      h: Math.random() * 7 + 4,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      speed: Math.random() * 4 + 2,
      angle: Math.random() * 360,
      spin: Math.random() * 10 - 5
    });
  }
});

// ========== MÚSICA ==========
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    musicBtn.innerHTML = '♪';
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.classList.add('playing');
    musicBtn.innerHTML = '❚❚';
  }
  isPlaying = !isPlaying;
});

// Redimensionar canvas al cambiar tamaño de pantalla
window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
});