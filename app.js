const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const coolingEl = document.getElementById("cooling");
const windEl = document.getElementById("wind");
const spawnEl = document.getElementById("spawn");
const autoBtn = document.getElementById("auto");
const clearBtn = document.getElementById("clear");

let particles = [];
let auto = false;
let t = 0;
const pointer = { x: canvas.width * 0.5, y: canvas.height * 0.8, active: false };

function spawn(x, y, count) {
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: x + (Math.random() - 0.5) * 32,
      y: y + (Math.random() - 0.5) * 14,
      vx: (Math.random() - 0.5) * 1.8,
      vy: -1.2 - Math.random() * 2.8,
      life: 1,
      size: 2 + Math.random() * 4
    });
  }
  if (particles.length > 2800) particles = particles.slice(-2800);
}

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = (e.clientX - rect.left) * (canvas.width / rect.width);
  pointer.y = (e.clientY - rect.top) * (canvas.height / rect.height);
  pointer.active = true;
  spawn(pointer.x, pointer.y, Number(spawnEl.value));
});

canvas.addEventListener("pointerleave", () => {
  pointer.active = false;
});

autoBtn.addEventListener("click", () => {
  auto = !auto;
  autoBtn.textContent = `Auto: ${auto ? "On" : "Off"}`;
});

clearBtn.addEventListener("click", () => {
  particles = [];
  ctx.fillStyle = "#120a07";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

function animate() {
  ctx.fillStyle = "rgba(18, 10, 7, 0.17)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (auto) {
    const x = canvas.width * 0.5 + Math.sin(t * 0.012) * canvas.width * 0.28;
    const y = canvas.height * 0.82 + Math.cos(t * 0.02) * 35;
    spawn(x, y, Number(spawnEl.value));
  }

  const cooling = Number(coolingEl.value);
  const wind = Number(windEl.value);

  particles.forEach((p) => {
    p.vx += wind * 0.003;
    p.x += p.vx;
    p.y += p.vy;
    p.life *= cooling;

    const heat = Math.max(0, p.life);
    const hue = 15 + heat * 45;
    const light = 20 + heat * 55;

    ctx.fillStyle = `hsla(${hue}, 98%, ${light}%, ${Math.max(0, p.life)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (0.4 + p.life), 0, Math.PI * 2);
    ctx.fill();
  });

  particles = particles.filter((p) => p.life > 0.02 && p.y > -30 && p.x > -30 && p.x < canvas.width + 30);
  t += 1;
  requestAnimationFrame(animate);
}

ctx.fillStyle = "#120a07";
ctx.fillRect(0, 0, canvas.width, canvas.height);
animate();
