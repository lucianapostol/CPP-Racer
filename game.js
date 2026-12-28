// C++ Circuit — Racing Track Canvas Engine & Gameplay Controller
// Depends on LEVELS defined in questions.js

(() => {
  const POINTS_PER_CORRECT = 10;
  const LAP_TARGET = 100;
  const OPTION_LETTERS = ["A", "B", "C", "D"];

  // Normalized closed-loop spline control points for each circuit (0..1 space)
  const TRACK_SHAPES = {
    oval: [
      [0.24, 0.22], [0.50, 0.18], [0.76, 0.22], [0.88, 0.50],
      [0.76, 0.78], [0.50, 0.82], [0.24, 0.78], [0.12, 0.50]
    ],
    chicane: [
      [0.20, 0.20], [0.54, 0.18], [0.84, 0.24], [0.86, 0.52],
      [0.64, 0.56], [0.56, 0.78], [0.24, 0.82], [0.13, 0.54]
    ],
    street: [
      [0.18, 0.20], [0.46, 0.18], [0.82, 0.22], [0.86, 0.42],
      [0.66, 0.46], [0.78, 0.76], [0.44, 0.82], [0.16, 0.72], [0.26, 0.48]
    ],
    grandprix: [
      [0.18, 0.24], [0.42, 0.15], [0.72, 0.18], [0.88, 0.34],
      [0.74, 0.50], [0.84, 0.74], [0.56, 0.84], [0.36, 0.66],
      [0.16, 0.76], [0.12, 0.46]
    ],
    championship: [
      [0.18, 0.22], [0.38, 0.15], [0.60, 0.28], [0.82, 0.18],
      [0.89, 0.46], [0.72, 0.62], [0.80, 0.82], [0.50, 0.84],
      [0.32, 0.66], [0.15, 0.78], [0.12, 0.48]
    ]
  };

  // Game State
  const state = {
    levelIndex: 0,
    completedLevels: new Set(),
    lapPoints: 0,
    totalPoints: 0,
    streak: 0,
    bestLapStreak: 0,
    lapCorrect: 0,
    lapAttempts: 0,
    totalCorrect: 0,
    totalAttempts: 0,
    penaltyMode: false, // false = 0 pts on wrong, true = -10 pts on wrong
    soundEnabled: true,
    lapStartTime: performance.now(),
    questionDeck: [],
    currentQuestion: null,
    currentShuffledOptions: [],
    answered: false,
    lapFinished: false,

    // Track & car physics state
    trackSamples: [],
    trackTotalLen: 1,
    carProgress: 0,       // 0..1 visual position along lap
    targetProgress: 0,    // 0..1 target position (lapPoints / 100)
    carSpeedKmh: 0,
    boostTimer: 0,
    spinTimer: 0,
    particles: [],
    floatingTexts: [],
    confetti: []
  };

  // DOM References
  const el = {
    canvas: document.getElementById("trackCanvas"),
    levelStrip: document.getElementById("levelStrip"),
    penaltyBtn: document.getElementById("penaltyBtn"),
    soundBtn: document.getElementById("soundBtn"),
    restartBtn: document.getElementById("restartBtn"),
    difficultyTag: document.getElementById("difficultyTag"),
    trackName: document.getElementById("trackName"),
    trackSubtitle: document.getElementById("trackSubtitle"),
    lapPointsLabel: document.getElementById("lapPointsLabel"),
    segmentsBar: document.getElementById("segmentsBar"),
    statSpeed: document.getElementById("statSpeed"),
    statStreak: document.getElementById("statStreak"),
    statAccuracy: document.getElementById("statAccuracy"),
    statTimer: document.getElementById("statTimer"),
    qType: document.getElementById("qType"),
    qCounter: document.getElementById("qCounter"),
    qPrompt: document.getElementById("qPrompt"),
    qCode: document.getElementById("qCode"),
    optionsList: document.getElementById("optionsList"),
    feedbackBox: document.getElementById("feedbackBox"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackExpl: document.getElementById("feedbackExpl"),
    nextBtn: document.getElementById("nextBtn"),
    overlay: document.getElementById("lapOverlay"),
    modalKicker: document.getElementById("modalKicker"),
    modalTitle: document.getElementById("modalTitle"),
    modalDesc: document.getElementById("modalDesc"),
    modalStats: document.getElementById("modalStats"),
    modalReplayBtn: document.getElementById("modalReplayBtn"),
    modalNextBtn: document.getElementById("modalNextBtn")
  };

  // Lightweight Web Audio synthesizer (no external audio files)
  let audioCtx = null;
  function getAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freqStart, freqEnd, duration, type = "triangle", gainVal = 0.08) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playCorrectSfx() {
    playTone(340, 680, 0.16, "triangle", 0.09);
    setTimeout(() => playTone(520, 880, 0.18, "sine", 0.07), 70);
  }

  function playWrongSfx() {
    playTone(210, 95, 0.24, "sawtooth", 0.07);
  }

  function playLapWinSfx() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playTone(n, n * 1.02, 0.22, "triangle", 0.09), idx * 95);
    });
  }

  // Fisher-Yates shuffle
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Lightweight C++ syntax highlighter (safe HTML escaping first)
  const CPP_KEYWORDS = new Set([
    "include", "int", "double", "char", "bool", "void", "const", "constexpr",
    "return", "if", "else", "for", "while", "do", "switch", "case", "break",
    "continue", "class", "struct", "public", "private", "protected", "virtual",
    "override", "new", "delete", "nullptr", "true", "false", "auto", "template",
    "typename", "static", "inline", "mutable", "using", "namespace"
  ]);
  const CPP_TYPES = new Set([
    "std", "cout", "cin", "string", "vector", "map", "unordered_map",
    "unique_ptr", "shared_ptr", "weak_ptr", "optional", "pair",
    "make_unique", "sort", "move", "lock_guard", "mutex", "Car", "Bike",
    "Vehicle", "Engine", "Track"
  ]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightCpp(code) {
    const escaped = escapeHtml(code);
    // Tokenize comments, strings, preprocessor, blanks, numbers, identifiers
    const tokenRe = /(\/\/[^\n]*|&quot;[^&]*&quot;|"[^"\n]*"|'[^'\n]*'|#include\b|____|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
    return escaped.replace(tokenRe, (tok) => {
      if (tok.startsWith("//")) return `<span class="tok-cm">${tok}</span>`;
      if (tok.startsWith('"') || tok.startsWith("'")) return `<span class="tok-str">${tok}</span>`;
      if (tok === "#include") return `<span class="tok-pp">${tok}</span>`;
      if (tok === "____") return `<span class="tok-blank">????</span>`;
      if (/^\d/.test(tok)) return `<span class="tok-num">${tok}</span>`;
      if (CPP_KEYWORDS.has(tok)) return `<span class="tok-kw">${tok}</span>`;
      if (CPP_TYPES.has(tok)) return `<span class="tok-type">${tok}</span>`;
      return tok;
    });
  }

  // Closed Catmull-Rom Spline sampling for smooth circuits
  function buildTrackGeometry(trackType, width, height) {
    const pts = TRACK_SHAPES[trackType] || TRACK_SHAPES.oval;
    const padX = Math.max(38, width * 0.08);
    const padY = Math.max(34, height * 0.1);
    const usableW = Math.max(100, width - padX * 2);
    const usableH = Math.max(100, height - padY * 2);

    const scaled = pts.map(([nx, ny]) => ({
      x: padX + nx * usableW,
      y: padY + ny * usableH
    }));

    const n = scaled.length;
    const stepsPerSeg = 60;
    const samples = [];
    let cumLen = 0;

    for (let i = 0; i < n; i++) {
      const p0 = scaled[(i - 1 + n) % n];
      const p1 = scaled[i];
      const p2 = scaled[(i + 1) % n];
      const p3 = scaled[(i + 2) % n];

      for (let s = 0; s < stepsPerSeg; s++) {
        const t = s / stepsPerSeg;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (
          (2 * p1.x) +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
        );
        const y = 0.5 * (
          (2 * p1.y) +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
        );
        if (samples.length > 0) {
          const prev = samples[samples.length - 1];
          cumLen += Math.hypot(x - prev.x, y - prev.y);
        }
        samples.push({ x, y, len: cumLen });
      }
    }

    // Close loop seamlessly
    if (samples.length > 1) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      cumLen += Math.hypot(first.x - last.x, first.y - last.y);
      samples.push({ x: first.x, y: first.y, len: cumLen });
    }

    state.trackSamples = samples;
    state.trackTotalLen = Math.max(1, cumLen);
  }

  function sampleTrack(u) {
    const samples = state.trackSamples;
    if (!samples.length) return { x: 0, y: 0, angle: 0 };
    const wrapped = ((u % 1) + 1) % 1;
    const targetLen = wrapped * state.trackTotalLen;

    let lo = 0;
    let hi = samples.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].len <= targetLen) lo = mid;
      else hi = mid;
    }

    const a = samples[lo];
    const b = samples[hi];
    const segLen = Math.max(0.0001, b.len - a.len);
    const frac = (targetLen - a.len) / segLen;
    const x = a.x + (b.x - a.x) * frac;
    const y = a.y + (b.y - a.y) * frac;
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    return { x, y, angle };
  }

  // Particle & Canvas FX Helpers
  function spawnParticles(u, count, colors, speedRange) {
    const pos = sampleTrack(u);
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 1.4;
      const dir = pos.angle + Math.PI + spread;
      const spd = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);
      state.particles.push({
        x: pos.x,
        y: pos.y,
        vx: Math.cos(dir) * spd,
        vy: Math.sin(dir) * spd,
        life: 1,
        decay: 0.02 + Math.random() * 0.025,
        radius: 2.5 + Math.random() * 3.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function spawnFloatingText(u, text, color) {
    const pos = sampleTrack(u);
    state.floatingTexts.push({
      x: pos.x,
      y: pos.y - 18,
      text,
      color,
      life: 1
    });
  }

  function spawnConfetti() {
    const rect = el.canvas.getBoundingClientRect();
    const colors = ["#10b981", "#f59e0b", "#e11d48", "#38bdf8", "#ffffff"];
    for (let i = 0; i < 65; i++) {
      state.confetti.push({
        x: rect.width * (0.15 + Math.random() * 0.7),
        y: rect.height * 0.25 + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 5,
        vy: -2.5 - Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        w: 6 + Math.random() * 4,
        h: 4 + Math.random() * 3,
        life: 1,
        color: colors[i % colors.length]
      });
    }
  }

  // Render Track & Car on Canvas
  function getCanvasPalette() {
    const isLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    return isLight
      ? {
          grass: "#e6edf3",
          infield: "#dce6ef",
          curbA: "#e11d48",
          curbB: "#ffffff",
          asphalt: "#334155",
          asphaltInner: "#475569",
          dash: "rgba(255,255,255,0.35)",
          progress: "#10b981",
          markerBg: "#ffffff",
          markerText: "#0f172a",
          markerDoneBg: "#10b981",
          markerDoneText: "#ffffff"
        }
      : {
          grass: "#141a22",
          infield: "#10161d",
          curbA: "#e11d48",
          curbB: "#e2e8f0",
          asphalt: "#273140",
          asphaltInner: "#1f2835",
          dash: "rgba(226,232,240,0.22)",
          progress: "#10b981",
          markerBg: "#171d25",
          markerText: "#cbd5e1",
          markerDoneBg: "#10b981",
          markerDoneText: "#052e16"
        };
  }

  let lastFrameTime = performance.now();

  function renderLoop(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    // Smoothly advance car toward targetProgress
    const diff = state.targetProgress - state.carProgress;
    if (Math.abs(diff) > 0.0005) {
      const step = diff * Math.min(1, dt * 6.5);
      state.carProgress += step;
      const baseSpd = 120 + state.levelIndex * 24 + state.streak * 12;
      state.carSpeedKmh = Math.round(Math.min(340, baseSpd + Math.abs(diff) * 900));
      if (diff > 0.004 && Math.random() < 0.65) {
        spawnParticles(state.carProgress, 1, ["#f59e0b", "#fb923c", "#10b981"], [1.0, 2.5]);
      }
    } else {
      state.carProgress = state.targetProgress;
      state.carSpeedKmh = Math.max(0, Math.round(state.carSpeedKmh * (1 - dt * 5)));
    }

    if (state.boostTimer > 0) state.boostTimer = Math.max(0, state.boostTimer - dt);
    if (state.spinTimer > 0) state.spinTimer = Math.max(0, state.spinTimer - dt);

    // Update telemetry speed & timer
    el.statSpeed.textContent = `${state.carSpeedKmh} km/h`;
    if (!state.lapFinished) {
      const elapsedSec = Math.floor((now - state.lapStartTime) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = String(elapsedSec % 60).padStart(2, "0");
      el.statTimer.textContent = `${mins}:${secs}`;
    }

    drawTrack();
    requestAnimationFrame(renderLoop);
  }

  function drawTrack() {
    const canvas = el.canvas;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      buildTrackGeometry(LEVELS[state.levelIndex].trackType, rect.width, rect.height);
    }

    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const pal = getCanvasPalette();
    const samples = state.trackSamples;

    // Background infield
    ctx.fillStyle = pal.grass;
    ctx.fillRect(0, 0, w, h);

    if (samples.length > 2) {
      const trackWidth = Math.max(28, Math.min(44, Math.min(w, h) * 0.125));

      const traceTrackPath = () => {
        ctx.beginPath();
        ctx.moveTo(samples[0].x, samples[0].y);
        for (let i = 1; i < samples.length; i++) {
          ctx.lineTo(samples[i].x, samples[i].y);
        }
        ctx.closePath();
      };

      // Outer red/white curbs
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      traceTrackPath();
      ctx.strokeStyle = pal.curbB;
      ctx.lineWidth = trackWidth + 10;
      ctx.stroke();

      traceTrackPath();
      ctx.setLineDash([12, 12]);
      ctx.strokeStyle = pal.curbA;
      ctx.lineWidth = trackWidth + 10;
      ctx.stroke();
      ctx.setLineDash([]);

      // Asphalt base
      traceTrackPath();
      ctx.strokeStyle = pal.asphalt;
      ctx.lineWidth = trackWidth;
      ctx.stroke();

      // Inner racing surface
      traceTrackPath();
      ctx.strokeStyle = pal.asphaltInner;
      ctx.lineWidth = trackWidth - 6;
      ctx.stroke();

      // Dashed centerline
      traceTrackPath();
      ctx.setLineDash([8, 10]);
      ctx.strokeStyle = pal.dash;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Completed lap progress trail
      if (state.carProgress > 0.002) {
        const endLen = Math.min(1, state.carProgress) * state.trackTotalLen;
        ctx.beginPath();
        ctx.moveTo(samples[0].x, samples[0].y);
        for (let i = 1; i < samples.length; i++) {
          if (samples[i].len <= endLen) {
            ctx.lineTo(samples[i].x, samples[i].y);
          } else {
            break;
          }
        }
        const tip = sampleTrack(Math.min(0.9999, state.carProgress));
        ctx.lineTo(tip.x, tip.y);
        ctx.strokeStyle = pal.progress;
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Start / Finish checkered gantry at u = 0
      const startPos = sampleTrack(0);
      ctx.save();
      ctx.translate(startPos.x, startPos.y);
      ctx.rotate(startPos.angle);
      const halfW = trackWidth / 2;
      const sq = 5;
      const rows = Math.floor(trackWidth / sq);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < 2; c++) {
          ctx.fillStyle = (r + c) % 2 === 0 ? "#ffffff" : "#0f172a";
          ctx.fillRect(-sq + c * sq, -halfW + r * sq, sq, sq);
        }
      }
      ctx.restore();

      // Checkpoint nodes (10..90 pts)
      ctx.font = "700 12px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let cp = 1; cp <= 9; cp++) {
        const u = cp / 10;
        const pt = sampleTrack(u);
        const passed = state.lapPoints >= cp * 10;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2);
        ctx.fillStyle = passed ? pal.markerDoneBg : pal.markerBg;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = passed ? "#ffffff" : "rgba(148,163,184,0.45)";
        ctx.stroke();

        ctx.fillStyle = passed ? pal.markerDoneText : pal.markerText;
        ctx.fillText(String(cp * 10), pt.x, pt.y + 0.5);
      }

      // Draw particles (exhaust / sparks / smoke)
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          state.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw race car
      const carPos = sampleTrack(state.carProgress >= 1 ? 0 : state.carProgress);
      const wobble = state.spinTimer > 0 ? Math.sin(state.spinTimer * 32) * 0.55 : 0;
      drawCar(ctx, carPos.x, carPos.y, carPos.angle + wobble, state.boostTimer > 0);

      // Floating +10 / -10 labels
      ctx.font = "800 13px ui-monospace, SFMono-Regular, Menlo, monospace";
      for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
        const ft = state.floatingTexts[i];
        ft.y -= 0.7;
        ft.life -= 0.018;
        if (ft.life <= 0) {
          state.floatingTexts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      }
      ctx.globalAlpha = 1;

      // Confetti on lap win
      for (let i = state.confetti.length - 1; i >= 0; i--) {
        const c = state.confetti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.14;
        c.rot += c.vrot;
        c.life -= 0.01;
        if (c.life <= 0) {
          state.confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, c.life);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  function drawCar(ctx, x, y, angle, boosting) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.roundRect(-15, -8, 32, 18, 5);
    ctx.fill();

    // Turbo exhaust flame when boosting
    if (boosting) {
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(-16, -4);
      ctx.lineTo(-27 - Math.random() * 7, 0);
      ctx.lineTo(-16, 4);
      ctx.closePath();
      ctx.fill();
    }

    // 4 Racing wheels
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(-12, -10.5, 7, 3.5);
    ctx.fillRect(-12, 7, 7, 3.5);
    ctx.fillRect(6, -10, 7, 3.5);
    ctx.fillRect(6, 6.5, 7, 3.5);

    // Rear wing
    ctx.fillStyle = "#be123c";
    ctx.fillRect(-16, -9, 4, 18);

    // Chassis body
    ctx.fillStyle = "#e11d48";
    ctx.beginPath();
    ctx.moveTo(-14, -7);
    ctx.lineTo(10, -6);
    ctx.lineTo(18, -2.5);
    ctx.lineTo(18, 2.5);
    ctx.lineTo(10, 6);
    ctx.lineTo(-14, 7);
    ctx.closePath();
    ctx.fill();

    // Racing stripe
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-11, -1.3, 25, 2.6);

    // Cockpit visor
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.ellipse(-1, 0, 5.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Headlight accents
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(15, -3.5, 2.5, 2);
    ctx.fillRect(15, 1.5, 2.5, 2);

    ctx.restore();
  }

  // UI Rendering
  function renderLevelStrip() {
    el.levelStrip.innerHTML = "";
    LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-btn";
      if (idx === state.levelIndex) btn.classList.add("active");
      if (state.completedLevels.has(lvl.id)) btn.classList.add("completed");
      btn.textContent = state.completedLevels.has(lvl.id) ? `L${lvl.id}✓` : `L${lvl.id}`;
      btn.title = `Level ${lvl.id}: ${lvl.name} (${lvl.difficulty})`;
      btn.addEventListener("click", () => startLevel(idx));
      el.levelStrip.appendChild(btn);
    });
  }

  function renderSegmentsBar() {
    el.segmentsBar.innerHTML = "";
    const filledCount = Math.floor(state.lapPoints / POINTS_PER_CORRECT);
    for (let i = 0; i < 10; i++) {
      const cell = document.createElement("div");
      cell.className = "segment-cell";
      if (i < filledCount) {
        cell.classList.add("filled");
        if (i === filledCount - 1) cell.classList.add("current-pulse");
      }
      el.segmentsBar.appendChild(cell);
    }
    el.lapPointsLabel.textContent = `${state.lapPoints} / ${LAP_TARGET} pts`;
  }

  function updateTelemetryStats() {
    el.statStreak.textContent = `${state.streak}x`;
    const acc = state.lapAttempts > 0
      ? Math.round((state.lapCorrect / state.lapAttempts) * 100)
      : 100;
    el.statAccuracy.textContent = `${acc}%`;
  }

  function drawNextQuestion() {
    const level = LEVELS[state.levelIndex];
    if (state.questionDeck.length === 0) {
      state.questionDeck = shuffle(level.questions);
    }
    state.currentQuestion = state.questionDeck.pop();
    state.answered = false;

    // Shuffle 4 options while tracking which index is correct
    const indexed = state.currentQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === state.currentQuestion.answer
    }));
    state.currentShuffledOptions = shuffle(indexed);

    el.qType.textContent = state.currentQuestion.type;
    el.qCounter.textContent = `Question #${state.lapAttempts + 1}`;
    el.qPrompt.textContent = state.currentQuestion.prompt;
    el.qCode.innerHTML = highlightCpp(state.currentQuestion.code);

    el.optionsList.innerHTML = "";
    state.currentShuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.id = `optionBtn_${idx}`;
      btn.innerHTML = `<span class="option-key">${OPTION_LETTERS[idx]}</span><span class="option-text">${escapeHtml(opt.text)}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      el.optionsList.appendChild(btn);
    });

    el.feedbackBox.className = "feedback-box hidden";
  }

  function handleAnswer(selectedIdx) {
    if (state.answered || state.lapFinished) return;
    state.answered = true;
    state.lapAttempts += 1;
    state.totalAttempts += 1;

    const chosen = state.currentShuffledOptions[selectedIdx];
    const buttons = el.optionsList.querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = state.currentShuffledOptions[idx];
      if (opt.isCorrect) {
        btn.classList.add("correct");
      } else if (idx === selectedIdx) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    if (chosen.isCorrect) {
      state.lapCorrect += 1;
      state.totalCorrect += 1;
      state.streak += 1;
      state.bestLapStreak = Math.max(state.bestLapStreak, state.streak);
      state.lapPoints = Math.min(LAP_TARGET, state.lapPoints + POINTS_PER_CORRECT);
      state.totalPoints += POINTS_PER_CORRECT;
      state.targetProgress = state.lapPoints / LAP_TARGET;
      state.boostTimer = 0.75;

      spawnParticles(state.carProgress, 16, ["#10b981", "#34d399", "#fbbf24"], [1.5, 4.0]);
      spawnFloatingText(state.carProgress, "+10 PTS", "#10b981");
      playCorrectSfx();

      el.feedbackBox.className = "feedback-box is-correct";
      el.feedbackTitle.textContent =
        state.lapPoints >= LAP_TARGET
          ? "Checkered Flag! +10 pts — Lap Complete!"
          : `Turbo Boost! +10 pts${state.streak >= 3 ? ` · ${state.streak}x Streak` : ""}`;
      el.feedbackExpl.textContent = state.currentQuestion.explanation;
      el.nextBtn.textContent = state.lapPoints >= LAP_TARGET ? "View Lap Summary →" : "Next Question →";
    } else {
      state.streak = 0;
      state.spinTimer = 0.65;

      let penaltyText = "0 pts — Traction lost, car holds position";
      if (state.penaltyMode && state.lapPoints > 0) {
        state.lapPoints = Math.max(0, state.lapPoints - POINTS_PER_CORRECT);
        state.targetProgress = state.lapPoints / LAP_TARGET;
        penaltyText = "-10 pts — Spin-out penalty!";
        spawnFloatingText(state.carProgress, "-10 PTS", "#ef4444");
      } else {
        spawnFloatingText(state.carProgress, "MISS · 0 PTS", "#ef4444");
      }

      spawnParticles(state.carProgress, 14, ["#ef4444", "#94a3b8", "#f97316"], [1.0, 3.0]);
      playWrongSfx();

      el.feedbackBox.className = "feedback-box is-wrong";
      el.feedbackTitle.textContent = penaltyText;
      el.feedbackExpl.textContent = state.currentQuestion.explanation;
      el.nextBtn.textContent = "Next Question →";
    }

    renderSegmentsBar();
    updateTelemetryStats();

    if (state.lapPoints >= LAP_TARGET) {
      state.lapFinished = true;
      state.completedLevels.add(LEVELS[state.levelIndex].id);
      renderLevelStrip();
      spawnConfetti();
      playLapWinSfx();
      setTimeout(showLapOverlay, 950);
    }
  }

  function showLapOverlay() {
    const level = LEVELS[state.levelIndex];
    const isFinalLevel = state.levelIndex === LEVELS.length - 1;
    const elapsedSec = Math.max(1, Math.floor((performance.now() - state.lapStartTime) / 1000));
    const mins = Math.floor(elapsedSec / 60);
    const secs = String(elapsedSec % 60).padStart(2, "0");
    const acc = Math.round((state.lapCorrect / Math.max(1, state.lapAttempts)) * 100);

    el.modalKicker.textContent = isFinalLevel ? "Championship Complete" : `Lap ${level.id} Finished · 100 / 100 pts`;
    el.modalTitle.textContent = isFinalLevel
      ? "C++ Circuit Champion!"
      : `${level.name} Cleared!`;
    el.modalDesc.textContent = isFinalLevel
      ? `You conquered all ${LEVELS.length} difficulty circuits with ${state.totalCorrect}/${state.totalAttempts} correct answers overall.`
      : `Next up: Level ${LEVELS[state.levelIndex + 1].id} — ${LEVELS[state.levelIndex + 1].name} (${LEVELS[state.levelIndex + 1].difficulty}: ${LEVELS[state.levelIndex + 1].subtitle}).`;

    el.modalStats.innerHTML = `
      <div class="stat-item"><div class="stat-label">Lap Time</div><div class="stat-value">${mins}:${secs}</div></div>
      <div class="stat-item"><div class="stat-label">Accuracy</div><div class="stat-value">${acc}%</div></div>
      <div class="stat-item"><div class="stat-label">Best Streak</div><div class="stat-value">${state.bestLapStreak}x</div></div>
    `;

    el.modalNextBtn.textContent = isFinalLevel
      ? "Play Again from Level 1 →"
      : `Start Level ${LEVELS[state.levelIndex + 1].id} →`;

    el.overlay.classList.remove("hidden");
  }

  function startLevel(idx) {
    state.levelIndex = idx;
    state.lapPoints = 0;
    state.streak = 0;
    state.bestLapStreak = 0;
    state.lapCorrect = 0;
    state.lapAttempts = 0;
    state.lapStartTime = performance.now();
    state.lapFinished = false;
    state.carProgress = 0;
    state.targetProgress = 0;
    state.carSpeedKmh = 0;
    state.particles = [];
    state.floatingTexts = [];
    state.confetti = [];
    state.questionDeck = shuffle(LEVELS[idx].questions);

    const level = LEVELS[idx];
    el.difficultyTag.textContent = `L${level.id} · ${level.difficulty}`;
    el.trackName.textContent = level.name;
    el.trackSubtitle.textContent = level.subtitle;
    el.overlay.classList.add("hidden");

    const rect = el.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      buildTrackGeometry(level.trackType, rect.width, rect.height);
    }

    renderLevelStrip();
    renderSegmentsBar();
    updateTelemetryStats();
    drawNextQuestion();
  }

  // Event Wiring
  el.nextBtn.addEventListener("click", () => {
    if (state.lapFinished) {
      showLapOverlay();
    } else if (state.answered) {
      drawNextQuestion();
    }
  });

  el.modalReplayBtn.addEventListener("click", () => startLevel(state.levelIndex));
  el.modalNextBtn.addEventListener("click", () => {
    const nextIdx = (state.levelIndex + 1) % LEVELS.length;
    startLevel(nextIdx);
  });

  el.penaltyBtn.addEventListener("click", () => {
    state.penaltyMode = !state.penaltyMode;
    el.penaltyBtn.textContent = state.penaltyMode ? "Miss: -10 pts" : "Miss: 0 pts";
    el.penaltyBtn.title = state.penaltyMode
      ? "Strict mode: wrong answers cost 10 lap points"
      : "Standard mode: wrong answers award 0 points";
  });

  el.soundBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    el.soundBtn.textContent = state.soundEnabled ? "Sound: On" : "Sound: Off";
  });

  el.restartBtn.addEventListener("click", () => startLevel(state.levelIndex));

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter/Space to advance
  window.addEventListener("keydown", (e) => {
    if (!el.overlay.classList.contains("hidden")) {
      if (e.key === "Enter") {
        e.preventDefault();
        el.modalNextBtn.click();
      }
      return;
    }
    const key = e.key.toLowerCase();
    if (!state.answered) {
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      if (key in map) {
        e.preventDefault();
        handleAnswer(map[key]);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.nextBtn.click();
    }
  });

  // Boot
  startLevel(0);
  requestAnimationFrame(renderLoop);
})();
