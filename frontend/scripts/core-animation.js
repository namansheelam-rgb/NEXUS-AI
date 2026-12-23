/* ==========================================
   NEXUS LIQUID TITANIUM CORE ANIMATION
   ========================================== */

let coreEnergy = 0;
let targetEnergy = 0;
let speechActivity = 0;
let morphSeed = 0;
let currentSides = 9;
let targetSides = 9;
let lastSideChange = 0;

function getCorePalette() {
  const root = document.documentElement;
  const theme = root.getAttribute("data-theme") || "obsidian";
  const accent = root.getAttribute("data-accent") || "titanium";
  const isLight = theme === "light";

  const accents = {
    titanium: { rgb: "212, 220, 228", glow: "rgba(212, 220, 228, 0.28)", hi: "#f8fafc", mid: "#9aa5b2", dark: "#2b3038", deep: "#111317" },
    glacier:  { rgb: "149, 189, 219", glow: "rgba(149, 189, 219, 0.32)", hi: "#f2f8fc", mid: "#7da6c4", dark: "#243544", deep: "#0e151c" },
    champagne:{ rgb: "216, 200, 176", glow: "rgba(216, 200, 176, 0.30)", hi: "#fcf8f1", mid: "#b8a78c", dark: "#3b342b", deep: "#171410" },
    sage:     { rgb: "159, 192, 175", glow: "rgba(159, 192, 175, 0.30)", hi: "#f3f9f6", mid: "#85a896", dark: "#283830", deep: "#101613" }
  };

  const p = accents[accent] || accents.titanium;

  if (isLight) {
    return {
      isLight: true,
      rgb: "55, 68, 82",
      glow: p.glow,
      hi: "#ffffff",
      mid: p.mid,
      dark: p.dark,
      deep: "#424b57"
    };
  }

  return { isLight: false, ...p };
}

function isMotionReduced() {
  const pref = document.documentElement.getAttribute("data-reduce-motion");
  if (pref === "true") return true;
  if (pref === "false") return false;
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function smoothNoise(t, seed) {
  return (
    Math.sin(t * 1.25 + seed) * 0.45 +
    Math.sin(t * 2.0 + seed * 1.7) * 0.27 +
    Math.cos(t * 0.65 + seed * 0.8) * 0.28
  );
}

function polygonPoints(w, h, time, radius, sides, energy, layer = 0) {
  const points = [];

  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides;
    const noise = smoothNoise(time * 0.72 + i * 0.65 + layer * 2, morphSeed + i * 0.9);
    const ripple = Math.sin(time * 1.9 + i * 1.4 + layer) * 0.03;
    const deformation = noise * (0.09 + energy * 0.16) + ripple;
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
    ctx.quadraticCurveTo(p.x, p.y, (p.x + n.x) / 2, (p.y + n.y) / 2);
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

  const pal = getCorePalette();
  const radius = Math.min(w, h) * 0.34;

  // Soft ambient halo (fades cleanly to 0 before canvas bounds)
  const glow = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, radius * 1.44);
  glow.addColorStop(0, `rgba(${pal.rgb}, ${pal.isLight ? 0.14 + energy * 0.08 : 0.16 + energy * 0.12})`);
  glow.addColorStop(0.58, `rgba(${pal.rgb}, 0.04)`);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle orbital dust particles
  const count = Math.max(10, Math.floor(18 + energy * 18));
  for (let i = 0; i < count; i++) {
    const a = i * 2.399 + t * (0.12 + energy * 0.4);
    const orbit = radius * (1.16 + 0.14 * Math.sin(t * 0.8 + i));
    const x = w / 2 + Math.cos(a) * orbit;
    const y = h / 2 + Math.sin(a) * orbit;

    ctx.beginPath();
    ctx.arc(x, y, 0.7 + energy * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${pal.rgb}, ${0.14 + 0.24 * Math.abs(Math.sin(t * 1.5 + i))})`;
    ctx.fill();
  }

  const sides = Math.round(currentSides);

  // Outer precision contour ring
  const outer = polygonPoints(w, h, t, radius * 1.15, sides + 3, energy, 2);
  drawSmoothPolygon(ctx, outer);
  ctx.strokeStyle = `rgba(${pal.rgb}, ${0.22 + energy * 0.28})`;
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Primary liquid mercury/titanium body
  const pts = polygonPoints(w, h, t, radius, sides, energy, 0);
  drawSmoothPolygon(ctx, pts);

  const metal = ctx.createRadialGradient(
    w * 0.37, h * 0.32, 2,
    w * 0.52, h * 0.54, radius * 1.38
  );

  if (pal.isLight) {
    metal.addColorStop(0, "#ffffff");
    metal.addColorStop(0.20, pal.mid);
    metal.addColorStop(0.45, "#747f8d");
    metal.addColorStop(0.68, "#d5dbe3");
    metal.addColorStop(0.88, "#586270");
    metal.addColorStop(1, "#2f3640");
  } else {
    metal.addColorStop(0, pal.hi);
    metal.addColorStop(0.14, `rgba(${pal.rgb}, 0.92)`);
    metal.addColorStop(0.32, "#59626f");
    metal.addColorStop(0.50, pal.dark);
    metal.addColorStop(0.66, pal.mid);
    metal.addColorStop(0.82, "#22262e");
    metal.addColorStop(1, pal.deep);
  }

  ctx.fillStyle = metal;
  ctx.shadowColor = pal.glow;
  ctx.shadowBlur = 14 + energy * 18;
  ctx.fill();
  ctx.shadowBlur = 0;

  // Specular metallic sheen inside clipped body
  ctx.save();
  drawSmoothPolygon(ctx, pts);
  ctx.clip();

  const shine = ctx.createLinearGradient(w * 0.18, h * 0.12, w * 0.82, h * 0.88);
  shine.addColorStop(0, "rgba(255, 255, 255, 0.38)");
  shine.addColorStop(0.28, `rgba(${pal.rgb}, 0.10)`);
  shine.addColorStop(0.52, "rgba(0, 0, 0, 0.18)");
  shine.addColorStop(0.78, `rgba(${pal.rgb}, 0.16)`);
  shine.addColorStop(1, "rgba(255, 255, 255, 0.24)");
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, w, h);

  const rx = w * (0.5 + 0.22 * Math.sin(t * 0.6));
  const ry = h * (0.5 + 0.18 * Math.cos(t * 0.78));
  const reflection = ctx.createRadialGradient(rx, ry, 1, rx, ry, radius * 0.85);
  reflection.addColorStop(0, `rgba(255, 255, 255, ${0.22 + energy * 0.18})`);
  reflection.addColorStop(0.38, `rgba(${pal.rgb}, 0.08)`);
  reflection.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Inner refractive contour
  const inner = polygonPoints(w, h, t * 1.25, radius * 0.62, sides + 2, energy, 4);
  drawSmoothPolygon(ctx, inner);
  ctx.strokeStyle = `rgba(${pal.rgb}, ${0.20 + energy * 0.26})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Luminous titanium nucleus
  const nr = radius * (0.14 + energy * 0.04);
  const nucleus = ctx.createRadialGradient(
    w / 2 - 2, h / 2 - 2, 1,
    w / 2, h / 2, nr
  );
  nucleus.addColorStop(0, "#ffffff");
  nucleus.addColorStop(0.38, `rgba(${pal.rgb}, 0.9)`);
  nucleus.addColorStop(1, `rgba(${pal.rgb}, 0.05)`);

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, nr, 0, Math.PI * 2);
  ctx.fillStyle = nucleus;
  ctx.shadowColor = pal.glow;
  ctx.shadowBlur = 10 + energy * 14;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function animateCores(ms) {
  const reduced = isMotionReduced();
  const t = reduced ? 1.2 : ms * 0.001;

  coreEnergy += (targetEnergy - coreEnergy) * 0.045;
  targetEnergy *= 0.985;
  speechActivity *= 0.94;

  if (!reduced && t - lastSideChange > 5.0) {
    targetSides = 7 + Math.floor(Math.random() * 7);
    lastSideChange = t;
  }

  currentSides += (targetSides - currentSides) * 0.025;
  const energy = Math.min(1, coreEnergy + speechActivity);

  document.querySelectorAll(".nexus-core-canvas")
    .forEach(c => drawOneCore(c, t, energy));

  requestAnimationFrame(animateCores);
}

requestAnimationFrame(animateCores);

function coreStimulus(amount) {
  targetEnergy = Math.min(1, targetEnergy + amount);
  speechActivity = Math.min(1, speechActivity + amount * 0.55);
}
