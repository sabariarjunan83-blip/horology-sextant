const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// HUD Elements
const novaCountEl = document.getElementById('nova-count');
const novaTotalEl = document.getElementById('nova-total');
const laneDotEl = document.getElementById('lane-dot');
const laneTextEl = document.getElementById('lane-text');
const sliderLeft = document.getElementById('slider-left');
const sliderRight = document.getElementById('slider-right');
const angleLeftVal = document.getElementById('angle-left-val');
const angleRightVal = document.getElementById('angle-right-val');
const alignmentFill = document.getElementById('alignment-fill');
const alignmentLabel = document.getElementById('alignment-label');

// Chamber Geometry
const CHAMBER = {
  cx: 480,
  cy: 290,
  radius: 230,
  chasmLeft: 435,
  chasmRight: 525,
  laneTop: 255,
  laneBottom: 325,
};

// Sextant State (Two-Side Nod Mechanism)
const sextant = {
  leftAngle: -25,   // Index Mirror (degrees)
  rightAngle: 30,   // Horizon Mirror (degrees)
  targetLeft: 15,
  targetRight: -15,
  tolerance: 4,
  aligned: false,
  alignmentPct: 0,
};

// Player State
const player = {
  x: 330,
  y: 290,
  radius: 13,
  speed: 210,
  vx: 0,
  vy: 0,
};

// Nova Collectibles
const novas = [
  { x: 330, y: 190, collected: false, pulse: 0 },
  { x: 480, y: 290, collected: false, pulse: 1.5 }, // Inside the Safe Sea Lane
  { x: 630, y: 290, collected: false, pulse: 3.0 }, // Across on the East Deck
];
let novaCount = 0;
novaTotalEl.textContent = novas.length;

// Particles for collection & alignment
const particles = [];

// Input State
const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
});
window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

// HUD Slider & Button Listeners
sliderLeft.addEventListener('input', (e) => {
  sextant.leftAngle = Number(e.target.value);
});
sliderRight.addEventListener('input', (e) => {
  sextant.rightAngle = Number(e.target.value);
});
document.getElementById('left-dec').addEventListener('click', () => adjustMirror('left', -2));
document.getElementById('left-inc').addEventListener('click', () => adjustMirror('left', 2));
document.getElementById('right-dec').addEventListener('click', () => adjustMirror('right', -2));
document.getElementById('right-inc').addEventListener('click', () => adjustMirror('right', 2));

function adjustMirror(side, delta) {
  if (side === 'left') {
    sextant.leftAngle = Math.max(-60, Math.min(60, sextant.leftAngle + delta));
    sliderLeft.value = sextant.leftAngle;
  } else {
    sextant.rightAngle = Math.max(-60, Math.min(60, sextant.rightAngle + delta));
    sliderRight.value = sextant.rightAngle;
  }
}

function spawnParticles(x, y, color, count = 18) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const speed = 50 + Math.random() * 110;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color,
      size: 2 + Math.random() * 3,
    });
  }
}

// Check if a position is walkable
function isWalkable(nx, ny) {
  // Must be inside the circular pocketwatch chamber
  const dx = nx - CHAMBER.cx;
  const dy = ny - CHAMBER.cy;
  if (Math.hypot(dx, dy) > CHAMBER.radius - player.radius - 6) {
    return false;
  }

  // Check Astral Sea Chasm
  const inChasmX = nx + player.radius > CHAMBER.chasmLeft && nx - player.radius < CHAMBER.chasmRight;
  if (inChasmX) {
    // Only walkable if Safe Sea Lane is aligned AND player is within lane Y bounds
    const inLaneY = ny - player.radius >= CHAMBER.laneTop && ny + player.radius <= CHAMBER.laneBottom;
    if (!sextant.aligned || !inLaneY) {
      return false;
    }
  }
  return true;
}

let lastTime = performance.now();
let clockTime = 0;

function update(dt) {
  clockTime += dt;

  // Sextant keyboard controls (Q/E for Left Nod, Z/C for Right Nod)
  const nodSpeed = 45 * dt;
  if (keys['q']) adjustMirror('left', -nodSpeed);
  if (keys['e']) adjustMirror('left', nodSpeed);
  if (keys['z']) adjustMirror('right', -nodSpeed);
  if (keys['c']) adjustMirror('right', nodSpeed);

  // Update Sextant Alignment
  const errLeft = Math.abs(sextant.leftAngle - sextant.targetLeft);
  const errRight = Math.abs(sextant.rightAngle - sextant.targetRight);
  const totalErr = errLeft + errRight;
  sextant.alignmentPct = Math.max(0, Math.min(100, 100 - (totalErr / 60) * 100));

  const wasAligned = sextant.aligned;
  sextant.aligned = errLeft <= sextant.tolerance && errRight <= sextant.tolerance;

  if (sextant.aligned && !wasAligned) {
    spawnParticles(CHAMBER.cx, CHAMBER.cy, '#2ec4b6', 24);
  }

  // Sync HUD
  angleLeftVal.textContent = `${Math.round(sextant.leftAngle)}°`;
  angleRightVal.textContent = `${Math.round(sextant.rightAngle)}°`;
  alignmentFill.style.width = `${sextant.alignmentPct}%`;

  if (sextant.aligned) {
    laneDotEl.classList.add('aligned');
    laneTextEl.textContent = 'SAFE SEA LANE: ACTIVE';
    alignmentLabel.textContent = 'HORIZON ALIGNED';
    alignmentLabel.style.color = '#2ec4b6';
  } else {
    laneDotEl.classList.remove('aligned');
    laneTextEl.textContent = 'SEA LANE: UNALIGNED';
    alignmentLabel.textContent = `ALIGN HORIZON MIRRORS (${Math.round(sextant.alignmentPct)}%)`;
    alignmentLabel.style.color = '#a89878';
  }

  // Player Movement (WASD or Arrow Keys)
  let mx = 0;
  let my = 0;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;

  if (mx !== 0 || my !== 0) {
    const len = Math.hypot(mx, my);
    mx /= len;
    my /= len;

    const nextX = player.x + mx * player.speed * dt;
    const nextY = player.y + my * player.speed * dt;

    if (isWalkable(nextX, player.y)) player.x = nextX;
    if (isWalkable(player.x, nextY)) player.y = nextY;
  }

  // Nova Collection
  for (const nova of novas) {
    nova.pulse += dt * 3;
    if (!nova.collected) {
      const dist = Math.hypot(player.x - nova.x, player.y - nova.y);
      if (dist < player.radius + 14) {
        nova.collected = true;
        novaCount++;
        novaCountEl.textContent = novaCount;
        spawnParticles(nova.x, nova.y, '#ffd166', 22);
      }
    }
  }

  // Update Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt * 1.6;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function drawGear(x, y, radius, teeth, rotation, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? radius : radius - 7;
    const a = (i * Math.PI) / teeth;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawChamber() {
  const { cx, cy, radius } = CHAMBER;

  // Outer Pocketwatch Crown (top)
  ctx.fillStyle = '#8a6a3e';
  ctx.fillRect(cx - 16, cy - radius - 26, 32, 22);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy - radius - 34, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Chamber Floor
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, radius);
  grad.addColorStop(0, '#1c2233');
  grad.addColorStop(1, '#101420');
  ctx.fillStyle = grad;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Subtle Clockwork Gears in background
  drawGear(cx - 110, cy - 60, 65, 14, clockTime * 0.25, 'rgba(212, 163, 89, 0.12)');
  drawGear(cx + 115, cy + 55, 75, 16, -clockTime * 0.2, 'rgba(212, 163, 89, 0.12)');
  drawGear(cx, cy, 120, 24, clockTime * 0.08, 'rgba(212, 163, 89, 0.07)');

  // Astral Sea Chasm (divides West & East Decks)
  ctx.fillStyle = '#07090e';
  ctx.fillRect(CHAMBER.chasmLeft, cy - radius, CHAMBER.chasmRight - CHAMBER.chasmLeft, radius * 2);

  // Chasm energy ripples
  ctx.strokeStyle = 'rgba(230, 57, 70, 0.28)';
  ctx.lineWidth = 1.5;
  for (let y = cy - radius; y < cy + radius; y += 22) {
    const offset = Math.sin(clockTime * 2 + y * 0.05) * 6;
    ctx.beginPath();
    ctx.moveTo(CHAMBER.chasmLeft + 6, y + offset);
    ctx.lineTo(CHAMBER.chasmRight - 6, y - offset);
    ctx.stroke();
  }

  // First Safe Sea Lane (when Horizon Mirrors are aligned)
  if (sextant.aligned) {
    const laneGrad = ctx.createLinearGradient(CHAMBER.chasmLeft, 0, CHAMBER.chasmRight, 0);
    laneGrad.addColorStop(0, 'rgba(46, 196, 182, 0.35)');
    laneGrad.addColorStop(0.5, 'rgba(46, 196, 182, 0.65)');
    laneGrad.addColorStop(1, 'rgba(46, 196, 182, 0.35)');
    ctx.fillStyle = laneGrad;
    ctx.fillRect(
      CHAMBER.chasmLeft - 4,
      CHAMBER.laneTop,
      CHAMBER.chasmRight - CHAMBER.chasmLeft + 8,
      CHAMBER.laneBottom - CHAMBER.laneTop
    );

    ctx.strokeStyle = '#2ec4b6';
    ctx.lineWidth = 2;
    ctx.strokeRect(
      CHAMBER.chasmLeft - 4,
      CHAMBER.laneTop,
      CHAMBER.chasmRight - CHAMBER.chasmLeft + 8,
      CHAMBER.laneBottom - CHAMBER.laneTop
    );
  }

  ctx.restore();

  // Brass Bezel
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Hour Ticks
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const x1 = cx + Math.cos(a) * (radius - 14);
    const y1 = cy + Math.sin(a) * (radius - 14);
    const x2 = cx + Math.cos(a) * (radius - 4);
    const y2 = cy + Math.sin(a) * (radius - 4);
    ctx.strokeStyle = '#d4a359';
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
}

function drawSextantMirrors() {
  const leftMirror = { x: 265, y: 120 };
  const rightMirror = { x: 695, y: 120 };

  // Draw light ray from Left Nod -> Right Nod -> Horizon Target
  const leftRad = (sextant.leftAngle * Math.PI) / 180;
  const rightRad = (sextant.rightAngle * Math.PI) / 180;

  // Ray 1: From Left Mirror toward Right Mirror (deflected by leftAngle - targetLeft)
  const errL = (sextant.leftAngle - sextant.targetLeft) * 0.03;
  const midX = rightMirror.x;
  const midY = rightMirror.y + Math.sin(errL) * 260;

  // Ray 2: From Right Mirror down toward Chamber Center
  const errR = (sextant.rightAngle - sextant.targetRight) * 0.03;
  const endX = CHAMBER.cx + Math.sin(errR + errL) * 180;
  const endY = CHAMBER.cy;

  ctx.save();
  ctx.strokeStyle = sextant.aligned ? 'rgba(46, 196, 182, 0.85)' : 'rgba(255, 209, 102, 0.55)';
  ctx.lineWidth = sextant.aligned ? 3 : 2;
  ctx.setLineDash(sextant.aligned ? [] : [6, 6]);
  ctx.beginPath();
  ctx.moveTo(leftMirror.x, leftMirror.y);
  ctx.lineTo(midX, midY);
  ctx.lineTo(endX, endY);
  ctx.stroke();
  ctx.restore();

  // Draw Mirror Nodes
  [
    { pos: leftMirror, rad: leftRad, label: 'INDEX' },
    { pos: rightMirror, rad: rightRad, label: 'HORIZON' },
  ].forEach(({ pos, rad, label }) => {
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(rad);
    ctx.fillStyle = '#2ec4b6';
    ctx.strokeStyle = '#e8dcc4';
    ctx.lineWidth = 2;
    ctx.fillRect(-20, -4, 40, 8);
    ctx.strokeRect(-20, -4, 40, 8);
    ctx.restore();

    ctx.fillStyle = '#a89878';
    ctx.font = '10px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText(label, pos.x, pos.y - 16);
  });
}

function drawNovas() {
  for (const nova of novas) {
    if (nova.collected) continue;
    const scale = 1 + Math.sin(nova.pulse) * 0.15;
    ctx.save();
    ctx.translate(nova.x, nova.y);
    ctx.scale(scale, scale);

    // Glow
    ctx.shadowColor = '#ffd166';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffd166';

    // 4-point star
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? 12 : 4;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawPlayer() {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.shadowColor = '#64dfdf';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#e8dcc4';
  ctx.strokeStyle = '#2ec4b6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawParticles() {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawChamber();
  drawSextantMirrors();
  drawNovas();
  drawPlayer();
  drawParticles();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
