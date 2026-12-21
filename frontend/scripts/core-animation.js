/* ==========================================
   NEXUS LIQUID METAL ANIMATION
========================================== */

let coreEnergy = 0;
let targetEnergy = 0;
let speechActivity = 0;
let morphSeed = 0;
let currentSides = 9;
let targetSides = 9;
let lastSideChange = 0;

function smoothNoise(t, seed) {
  return (
    Math.sin(t * 1.3 + seed) * .45 +
    Math.sin(t * 2.1 + seed * 1.7) * .27 +
    Math.cos(t * .7 + seed * .8) * .28
  );
}

function polygonPoints(w, h, time, radius, sides, energy, layer = 0) {
  const points = [];

  for (let i = 0; i < sides; i++) {
    const angle = Math.PI * 2 * i / sides;

    const noise = smoothNoise(
      time * .8 + i * .65 + layer * 2,
      morphSeed + i * .9
    );

    const ripple = Math.sin(time * 2.1 + i * 1.4 + layer) * .035;
    const deformation = noise * (.10 + energy * .18) + ripple;
    const r = radius * (1 + deformation);

    points.push({
      x: w / 2 + Math.cos(angle) * r,
      y: h / 2 + Math.sin(angle) * r
    });
  }

  return points;
}

function drawSmoothPolygon(ctx, points) {
  if (points.length < 3) return;

  ctx.beginPath();

  const mid = {
    x: (points[0].x + points[1].x) / 2,
    y: (points[0].y + points[1].y) / 2
  };

  ctx.moveTo(mid.x, mid.y);

  for (let i = 1; i <= points.length; i++) {
    const p = points[i % points.length];
    const n = points[(i + 1) % points.length];

    ctx.quadraticCurveTo(
      p.x, p.y,
      (p.x + n.x) / 2,
      (p.y + n.y) / 2
    );
  }

  ctx.closePath();
}

function drawOneCore(canvas, t, energy) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = rect.width;
  const h = rect.height;

  if (
    canvas.width !== Math.round(w * dpr) ||
    canvas.height !== Math.round(h * dpr)
  ) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const radius = Math.min(w, h) * .34;

  const glow = ctx.createRadialGradient(
    w / 2, h / 2, 1,
    w / 2, h / 2, radius * 2.1
  );

  glow.addColorStop(0, `rgba(27,165,220,${.13 + energy * .12})`);
  glow.addColorStop(.55, "rgba(12,78,120,.05)");
  glow.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const count = Math.max(12, Math.floor(24 + energy * 22));

  for (let i = 0; i < count; i++) {
    const a = i * 2.399 + t * (.15 + energy * .5);
    const orbit = radius * (1.1 + .15 * Math.sin(t + i));

    const x = w / 2 + Math.cos(a) * orbit;
    const y = h / 2 + Math.sin(a) * orbit;

    ctx.beginPath();
    ctx.arc(x, y, .65 + energy * .7, 0, Math.PI * 2);
    ctx.fillStyle =
      `rgba(90,220,255,${.12 + .3 * Math.abs(Math.sin(t * 1.8 + i))})`;
    ctx.fill();
  }

  const sides = Math.round(currentSides);

  const outer = polygonPoints(
    w, h, t, radius * 1.16, sides + 3, energy, 2
  );

  drawSmoothPolygon(ctx, outer);
  ctx.strokeStyle = `rgba(69,210,255,${.2 + energy * .3})`;
  ctx.lineWidth = .8;
  ctx.shadowColor = "#38cfff";
  ctx.shadowBlur = 8 + energy * 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  const pts = polygonPoints(w, h, t, radius, sides, energy, 0);
  drawSmoothPolygon(ctx, pts);

  const metal = ctx.createRadialGradient(
    w * .39, h * .34, 1,
    w * .53, h * .54, radius * 1.4
  );

  metal.addColorStop(0, "#f2ffff");
  metal.addColorStop(.12, "#8eeaff");
  metal.addColorStop(.27, "#426c83");
  metal.addColorStop(.43, "#162e40");
  metal.addColorStop(.58, "#8bb7c5");
  metal.addColorStop(.72, "#172b39");
  metal.addColorStop(.88, "#315a70");
  metal.addColorStop(1, "#08131e");

  ctx.fillStyle = metal;
  ctx.shadowColor = "#21b9ed";
  ctx.shadowBlur = 10 + energy * 17;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.save();
  drawSmoothPolygon(ctx, pts);
  ctx.clip();

  const shine = ctx.createLinearGradient(w * .2, h * .1, w * .8, h * .9);
  shine.addColorStop(0, "rgba(255,255,255,.45)");
  shine.addColorStop(.2, "rgba(110,235,255,.12)");
  shine.addColorStop(.5, "rgba(0,0,0,.12)");
  shine.addColorStop(.75, "rgba(80,210,255,.16)");
  shine.addColorStop(1, "rgba(255,255,255,.3)");

  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, w, h);

  const rx = w * (.5 + .23 * Math.sin(t * .65));
  const ry = h * (.5 + .2 * Math.cos(t * .83));

  const reflection = ctx.createRadialGradient(
    rx, ry, 1, rx, ry, radius * .85
  );

  reflection.addColorStop(0, `rgba(190,250,255,${.2 + energy * .18})`);
  reflection.addColorStop(.35, "rgba(45,180,220,.1)");
  reflection.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  const inner = polygonPoints(
    w, h, t * 1.35, radius * .62, sides + 2, energy, 4
  );

  drawSmoothPolygon(ctx, inner);
  ctx.strokeStyle = `rgba(105,230,255,${.18 + energy * .32})`;
  ctx.lineWidth = .8;
  ctx.shadowColor = "#54dfff";
  ctx.shadowBlur = 6;
  ctx.stroke();
  ctx.shadowBlur = 0;

  const nr = radius * (.16 + energy * .035);

  const nucleus = ctx.createRadialGradient(
    w / 2 - 2, h / 2 - 2, 1,
    w / 2, h / 2, nr
  );

  nucleus.addColorStop(0, "#fff");
  nucleus.addColorStop(.25, "#9df0ff");
  nucleus.addColorStop(.65, "#1789bd");
  nucleus.addColorStop(1, "rgba(10,50,80,.1)");

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, nr, 0, Math.PI * 2);
  ctx.fillStyle = nucleus;
  ctx.shadowColor = "#4ce0ff";
  ctx.shadowBlur = 9 + energy * 14;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function animateCores(ms) {
  const t = ms * .001;

  coreEnergy += (targetEnergy - coreEnergy) * .045;
  targetEnergy *= .985;
  speechActivity *= .94;

  if (t - lastSideChange > 4.5) {
    targetSides = 7 + Math.floor(Math.random() * 8);
    lastSideChange = t;
  }

  currentSides += (targetSides - currentSides) * .025;

  const energy = Math.min(1, coreEnergy + speechActivity);

  document.querySelectorAll(".nexus-core-canvas")
    .forEach(c => drawOneCore(c, t, energy));

  requestAnimationFrame(animateCores);
}

requestAnimationFrame(animateCores);

function coreStimulus(amount) {
  targetEnergy = Math.min(1, targetEnergy + amount);
  speechActivity = Math.min(1, speechActivity + amount * .55);
}


