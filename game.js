function NB(t, A) {
  for (var e = 0; e < A.length; e++) {
    const C = A[e];
    if (typeof C != "string" && !Array.isArray(C)) {
      for (const g in C)
        if (g !== "default" && !(g in t)) {
          const s = Object.getOwnPropertyDescriptor(C, g);
          s &&
            Object.defineProperty(
              t,
              g,
              s.get ? s : { enumerable: !0, get: () => C[g] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
  );
}
const XB = "assets/game-image-49249467d202.png",
  qB = "assets/game-image-0071716db473.png",
  c = 1280,
  w = 720,
  M = Math.PI * 2,
  St = 144,
  xA = ["110,225,255", "255,205,90", "255,130,200", "150,240,160"],
  u = (t = 0, A = 1) => t + Math.random() * (A - t),
  L = (t, A, e) => Math.max(A, Math.min(e, t)),
  UA = (t, A, e) => t + (A - t) * e;
function J(t, A, e = 0) {
  let C = (t * 374761393 + A * 668265263 + e * 1442695041) | 0;
  return (
    (C = Math.imul(C ^ (C >>> 13), 1274126177)),
    (C ^= C >>> 16),
    (C >>> 0) / 4294967296
  );
}
function G(t, A) {
  const e = document.createElement("canvas");
  return ((e.width = t), (e.height = A), { c: e, g: e.getContext("2d") });
}
const r = {
    gold: "255,205,90",
    cyan: "110,225,255",
    violet: "170,130,255",
    pink: "255,110,190",
    red: "255,80,90",
    green: "110,255,170",
    orange: "255,150,60",
    white: "255,255,255",
    ice: "175,230,255",
    fire: "255,120,40",
  },
  Kg = new Map();
function dt(t) {
  let A = Kg.get(t);
  if (A) return A;
  const { c: e, g: C } = G(64, 64),
    g = C.createRadialGradient(32, 32, 0, 32, 32, 32);
  return (
    g.addColorStop(0, "rgba(255,255,255,1)"),
    g.addColorStop(0.12, `rgba(${t},0.95)`),
    g.addColorStop(0.4, `rgba(${t},0.32)`),
    g.addColorStop(1, `rgba(${t},0)`),
    (C.fillStyle = g),
    C.fillRect(0, 0, 64, 64),
    Kg.set(t, e),
    e
  );
}
const Yg = new Map();
function GB(t) {
  let A = Yg.get(t);
  if (A) return A;
  const { c: e, g: C } = G(64, 64),
    g = C.createRadialGradient(32, 32, 0, 32, 32, 32);
  return (
    g.addColorStop(0, "rgba(255,255,255,1)"),
    g.addColorStop(0.2, "rgba(255,255,255,.95)"),
    g.addColorStop(0.32, `rgba(${t},.9)`),
    g.addColorStop(0.6, `rgba(${t},.3)`),
    g.addColorStop(1, `rgba(${t},0)`),
    (C.fillStyle = g),
    C.fillRect(0, 0, 64, 64),
    Yg.set(t, e),
    e
  );
}
function O(t, A, e, C, g, s = 1) {
  const i = t.globalAlpha;
  ((t.globalAlpha = s),
    t.drawImage(dt(A), e - g, C - g, g * 2, g * 2),
    (t.globalAlpha = i));
}
const WA = (t) => {
  const A = Math.floor(t / 60),
    e = Math.floor(t % 60);
  return `${String(A).padStart(2, "0")}:${String(e).padStart(2, "0")}`;
};
function ig(t, ...A) {
  for (const e of A)
    for (const [C, g] of Object.entries(e)) {
      if (typeof g != "function") throw new Error(`메서드가 아니에요: ${C}`);
      if (Object.prototype.hasOwnProperty.call(t.prototype, C))
        throw new Error(`겹치는 메서드: ${C}`);
      Object.defineProperty(t.prototype, C, {
        value: g,
        writable: !0,
        configurable: !0,
        enumerable: !1,
      });
    }
}
function zg(t, A) {
  let e = t;
  for (; e.height / 2 >= A; ) {
    const g = G(Math.round(e.width / 2), Math.round(e.height / 2));
    ((g.g.imageSmoothingQuality = "high"),
      g.g.drawImage(e, 0, 0, g.c.width, g.c.height),
      (e = g.c));
  }
  const C = G(Math.round((t.width / t.height) * A), A);
  return (
    (C.g.imageSmoothingQuality = "high"),
    C.g.drawImage(e, 0, 0, C.c.width, C.c.height),
    C.c
  );
}
function jB() {
  return new Promise((t, A) => {
    const e = new Image();
    ((e.onload = () => {
      const { c: g, g: s } = G(e.naturalWidth, e.naturalHeight);
      s.drawImage(e, 0, 0);
      const i = s.getImageData(0, 0, g.width, g.height).data,
        B = Math.floor(g.width / 5),
        E = Math.floor(g.height / 5),
        I = (b, v) => ((v * 5 + 2) * g.width + b * 5 + 2) * 4;
      let Q = B,
        n = E,
        o = 0,
        l = 0;
      for (let b = 0; b < E; b++)
        for (let v = 0; v < B; v++)
          i[I(v, b) + 3] > 8 &&
            (v < Q && (Q = v),
            v > o && (o = v),
            b < n && (n = b),
            b > l && (l = b));
      const a = o - Q + 1,
        h = l - n + 1,
        y = G(a, h),
        m = y.g.createImageData(a, h);
      for (let b = 0; b < h; b++)
        for (let v = 0; v < a; v++) {
          const d = I(Q + v, n + b),
            k = (b * a + v) * 4;
          ((m.data[k] = i[d]),
            (m.data[k + 1] = i[d + 1]),
            (m.data[k + 2] = i[d + 2]),
            (m.data[k + 3] = i[d + 3]));
        }
      (y.g.putImageData(m, 0, 0), t(y.c));
    }),
      (e.onerror = A),
      (e.src = qB));
  });
}
function ZB() {
  return new Promise((t, A) => {
    const e = new Image();
    ((e.onload = () => {
      const { c: C, g } = G(e.naturalWidth, e.naturalHeight);
      g.drawImage(e, 0, 0);
      const s = g.getImageData(0, 0, C.width, C.height).data;
      let i = C.width,
        B = C.height,
        E = 0,
        I = 0;
      for (let h = 0; h < C.height; h++)
        for (let y = 0; y < C.width; y++)
          s[(h * C.width + y) * 4 + 3] > 8 &&
            (y < i && (i = y),
            y > E && (E = y),
            h < B && (B = h),
            h > I && (I = h));
      const Q = E - i + 1,
        n = I - B + 1,
        o = G(Q, n);
      o.g.drawImage(C, i, B, Q, n, 0, 0, Q, n);
      const l = G(192, 192);
      l.g.imageSmoothingQuality = "high";
      const a = Math.round(n * 0.18);
      (l.g.drawImage(o.c, Math.round(Q * 0.08), 0, a, a, 0, 0, 192, 192),
        jB().then(
          (h) =>
            t({
              tex: zg(o.c, St * 2),
              big: zg(o.c, 1100),
              face: l.c,
              down: h,
              aspect: Q / n,
            }),
          A,
        ));
    }),
      (e.onerror = A),
      (e.src = XB));
  });
}
const UC = (t, A) => {
  for (const e of [-t, 0, t]) for (const C of [-t, 0, t]) A(e, C);
};
function _B() {
  const { c: A, g: e } = G(512, 512);
  ((e.fillStyle = "#120d2c"), e.fillRect(0, 0, 512, 512));
  for (let C = 0; C < 3200; C++)
    ((e.fillStyle =
      Math.random() < 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,10,.12)"),
      e.fillRect(u(0, 512), u(0, 512), u(1, 3), u(1, 3)));
  for (let C = 0; C < 512; C += 128)
    for (let g = 0; g < 512; g += 128)
      ((e.fillStyle = `rgba(${Math.random() < 0.5 ? "120,90,255" : "40,20,90"},${u(0.02, 0.07)})`),
        e.fillRect(C + 4, g + 4, 120, 120));
  ((e.lineWidth = 4), (e.strokeStyle = "#07051a"), e.beginPath());
  for (let C = 0; C < 512; C += 128)
    (e.moveTo(C, 0), e.lineTo(C, 512), e.moveTo(0, C), e.lineTo(512, C));
  (e.stroke(),
    (e.lineWidth = 1.2),
    (e.strokeStyle = "rgba(150,120,255,.22)"),
    e.beginPath());
  for (let C = 0; C < 512; C += 128)
    (e.moveTo(C + 3, 0),
      e.lineTo(C + 3, 512),
      e.moveTo(0, C + 3),
      e.lineTo(512, C + 3));
  e.stroke();
  for (let C = 0; C < 12; C++) {
    const g = u(0, 512),
      s = u(0, 512),
      i = [[0, 0]];
    for (let B = 0; B < 5; B++)
      i.push([i[B][0] + u(-18, 18), i[B][1] + u(8, 24)]);
    UC(512, (B, E) => {
      ((e.strokeStyle = "rgba(4,2,16,.8)"),
        (e.lineWidth = 1.6),
        e.beginPath(),
        i.forEach(([I, Q], n) =>
          n ? e.lineTo(g + I + B, s + Q + E) : e.moveTo(g + I + B, s + Q + E),
        ),
        e.stroke());
    });
  }
  e.globalCompositeOperation = "lighter";
  for (let C = 0; C < 44; C++) {
    const g = u(0, 512),
      s = u(0, 512),
      i = u(3, 9),
      B = Math.random() < 0.6 ? "90,70,230" : "40,200,210";
    UC(512, (E, I) => O(e, B, g + E, s + I, i, u(0.12, 0.3)));
  }
  ((e.strokeStyle = "rgba(160,130,255,.14)"), (e.lineWidth = 2));
  for (let C = 0; C < 4; C++) {
    const g = u(60, 452),
      s = u(60, 452);
    (e.beginPath(),
      e.arc(g, s, 26, 0, M),
      e.moveTo(g - 26, s),
      e.lineTo(g + 26, s),
      e.moveTo(g, s - 26),
      e.lineTo(g, s + 26),
      e.stroke());
  }
  return ((e.globalAlpha = 1), A);
}
function $B() {
  const { c: t, g: A } = G(256, 256);
  (A.translate(128, 128),
    (A.strokeStyle = "rgba(215,200,255,.95)"),
    (A.lineCap = "round"));
  for (const [C, g] of [
    [122, 2.4],
    [112, 1.2],
    [80, 2],
    [72, 1],
  ])
    ((A.lineWidth = g), A.beginPath(), A.arc(0, 0, C, 0, M), A.stroke());
  A.lineWidth = 1.4;
  for (let C = 0; C < 48; C++) {
    const g = (C / 48) * M;
    (A.beginPath(),
      A.moveTo(Math.cos(g) * 113, Math.sin(g) * 113),
      A.lineTo(Math.cos(g) * 121, Math.sin(g) * 121),
      A.stroke());
  }
  for (const C of [0, Math.PI / 3]) {
    A.beginPath();
    for (let g = 0; g <= 3; g++) {
      const s = C + (g / 3) * M - Math.PI / 2;
      g
        ? A.lineTo(Math.cos(s) * 80, Math.sin(s) * 80)
        : A.moveTo(Math.cos(s) * 80, Math.sin(s) * 80);
    }
    A.stroke();
  }
  for (let C = 0; C < 12; C++) {
    const g = (C / 12) * M;
    (A.save(),
      A.translate(Math.cos(g) * 96, Math.sin(g) * 96),
      A.rotate(g + Math.PI / 2),
      (A.lineWidth = 1.6),
      A.beginPath(),
      A.moveTo(-5, 6),
      A.lineTo(0, -6),
      A.lineTo(5, 6),
      A.moveTo(-3, 1),
      A.lineTo(3, 1),
      A.stroke(),
      A.restore());
  }
  const e = A.createRadialGradient(0, 0, 0, 0, 0, 122);
  return (
    e.addColorStop(0, "rgba(190,170,255,.22)"),
    e.addColorStop(1, "rgba(190,170,255,0)"),
    (A.fillStyle = e),
    A.beginPath(),
    A.arc(0, 0, 122, 0, M),
    A.fill(),
    t
  );
}
function AE() {
  const { c: A, g: e } = G(512, 512);
  for (let C = 0; C < 9; C++) {
    const g = u(0, 512),
      s = u(0, 512),
      i = u(110, 210);
    UC(512, (B, E) => {
      const I = e.createRadialGradient(g + B, s + E, 0, g + B, s + E, i);
      (I.addColorStop(0, "rgba(150,130,255,.5)"),
        I.addColorStop(1, "rgba(150,130,255,0)"),
        (e.fillStyle = I),
        e.fillRect(g + B - i, s + E - i, i * 2, i * 2));
    });
  }
  return A;
}
function tE() {
  const { c: t, g: A } = G(c, w),
    e = A.createRadialGradient(c / 2, w / 2, 260, c / 2, w / 2, 820);
  return (
    e.addColorStop(0, "rgba(2,0,14,0)"),
    e.addColorStop(1, "rgba(2,0,14,.82)"),
    (A.fillStyle = e),
    A.fillRect(0, 0, c, w),
    t
  );
}
function Te(t, A, e, C, g) {
  (t.save(),
    (t.globalCompositeOperation = "lighter"),
    t.translate(e, C),
    t.scale(1, 0.35),
    O(t, A, 0, 0, g, 0.55),
    t.restore());
}
function eE() {
  const t = {};
  {
    const { c: A, g: e } = G(120, 150);
    Te(e, "120,200,255", 60, 132, 62);
    for (const [C, g, s, i] of [
      [60, 104, 15, 0],
      [38, 70, 11, -0.3],
      [82, 60, 11, 0.35],
    ]) {
      (e.save(), e.translate(C, 132), e.rotate(i));
      const B = e.createLinearGradient(-s, 0, s, -g);
      (B.addColorStop(0, "#3a6cd8"),
        B.addColorStop(0.5, "#8fe0ff"),
        B.addColorStop(1, "#e8fbff"),
        (e.fillStyle = B),
        e.beginPath(),
        e.moveTo(-s, 0),
        e.lineTo(-s * 0.8, -g * 0.8),
        e.lineTo(0, -g),
        e.lineTo(s * 0.8, -g * 0.8),
        e.lineTo(s, 0),
        e.closePath(),
        e.fill(),
        (e.strokeStyle = "rgba(255,255,255,.7)"),
        (e.lineWidth = 1.5),
        e.stroke(),
        e.restore());
    }
    t.crystal = A;
  }
  {
    const { c: A, g: e } = G(110, 90);
    Te(e, "90,255,200", 55, 76, 54);
    for (const [C, g, s, i] of [
      [55, 70, 24, "#3de6b4"],
      [26, 74, 15, "#ff7ad8"],
      [84, 74, 14, "#7ad0ff"],
    ]) {
      ((e.fillStyle = "#e8e0d0"),
        e.fillRect(C - s * 0.18, g - s * 0.5, s * 0.36, s * 0.6),
        (e.fillStyle = i),
        e.beginPath(),
        e.ellipse(C, g - s * 0.5, s, s * 0.7, 0, Math.PI, 0),
        e.fill(),
        (e.fillStyle = "rgba(255,255,255,.8)"));
      for (const [B, E] of [
        [-0.4, -0.15],
        [0.2, -0.3],
        [0.5, -0.1],
      ])
        e.fillRect(C + B * s, g - s * 0.5 + E * s, 3, 3);
    }
    t.mushroom = A;
  }
  {
    const { c: A, g: e } = G(100, 110);
    (Te(e, "160,120,255", 50, 96, 48),
      e.beginPath(),
      e.moveTo(12, 96),
      e.lineTo(18, 40),
      e.lineTo(40, 14),
      e.lineTo(70, 20),
      e.lineTo(86, 50),
      e.lineTo(90, 96),
      e.closePath());
    const C = e.createLinearGradient(0, 14, 0, 96);
    (C.addColorStop(0, "#5a4f86"),
      C.addColorStop(1, "#201a3a"),
      (e.fillStyle = C),
      e.fill(),
      (e.strokeStyle = "#0c0820"),
      (e.lineWidth = 3),
      e.stroke(),
      (e.strokeStyle = "#c9a8ff"),
      (e.shadowColor = "#a07cff"),
      (e.shadowBlur = 10),
      (e.lineWidth = 2.4),
      e.beginPath(),
      e.moveTo(50, 36),
      e.lineTo(50, 78),
      e.moveTo(36, 50),
      e.lineTo(64, 50),
      e.moveTo(40, 66),
      e.lineTo(60, 66),
      e.stroke(),
      (t.stone = A));
  }
  {
    const { c: A, g: e } = G(80, 160);
    (Te(e, "140,110,255", 40, 146, 40),
      e.beginPath(),
      e.moveTo(14, 146),
      e.lineTo(14, 40),
      e.lineTo(24, 30),
      e.lineTo(34, 40),
      e.lineTo(46, 22),
      e.lineTo(66, 36),
      e.lineTo(66, 146),
      e.closePath());
    const C = e.createLinearGradient(14, 0, 66, 0);
    (C.addColorStop(0, "#3a3360"),
      C.addColorStop(0.5, "#6a6296"),
      C.addColorStop(1, "#2a2448"),
      (e.fillStyle = C),
      e.fill(),
      (e.strokeStyle = "#0c0820"),
      (e.lineWidth = 3),
      e.stroke(),
      (e.strokeStyle = "rgba(10,6,30,.6)"),
      (e.lineWidth = 1.5));
    for (let g = 60; g < 140; g += 22)
      (e.beginPath(), e.moveTo(14, g), e.lineTo(66, g), e.stroke());
    ((e.fillStyle = "rgba(80,230,190,.5)"),
      e.fillRect(14, 120, 16, 26),
      (t.pillar = A));
  }
  return t;
}
function CE(t) {
  const { c: A, g: e } = G(40, 40);
  (e.beginPath(),
    e.moveTo(20, 3),
    e.lineTo(33, 18),
    e.lineTo(20, 37),
    e.lineTo(7, 18),
    e.closePath());
  const C = e.createLinearGradient(8, 3, 32, 37);
  return (
    C.addColorStop(0, "#fff"),
    C.addColorStop(0.35, `rgb(${t})`),
    C.addColorStop(1, `rgba(${t},.55)`),
    (e.fillStyle = C),
    e.fill(),
    (e.strokeStyle = "rgba(255,255,255,.9)"),
    (e.lineWidth = 1.6),
    e.stroke(),
    e.beginPath(),
    e.moveTo(7, 18),
    e.lineTo(33, 18),
    e.moveTo(20, 3),
    e.lineTo(20, 37),
    (e.strokeStyle = "rgba(255,255,255,.4)"),
    (e.lineWidth = 1),
    e.stroke(),
    A
  );
}
function gE() {
  const { c: t, g: A } = G(48, 48);
  (A.beginPath(),
    A.moveTo(24, 42),
    A.bezierCurveTo(2, 28, 4, 8, 17, 8),
    A.bezierCurveTo(21, 8, 24, 11, 24, 14),
    A.bezierCurveTo(24, 11, 27, 8, 31, 8),
    A.bezierCurveTo(44, 8, 46, 28, 24, 42));
  const e = A.createLinearGradient(0, 8, 0, 42);
  return (
    e.addColorStop(0, "#ff9ab8"),
    e.addColorStop(1, "#e0245e"),
    (A.fillStyle = e),
    A.fill(),
    (A.strokeStyle = "#fff"),
    (A.lineWidth = 2),
    A.stroke(),
    (A.fillStyle = "rgba(255,255,255,.7)"),
    A.beginPath(),
    A.ellipse(15, 17, 4, 2.4, -0.6, 0, M),
    A.fill(),
    t
  );
}
const zA = (t) => 440 * Math.pow(2, (t - 69) / 12),
  ge = [0, 0.18, 0.37, 0.57, 0.78, 1.5],
  sE = [
    { bass: 33, tones: [57, 60, 64] },
    { bass: 31, tones: [55, 59, 62] },
    { bass: 29, tones: [53, 57, 60] },
    { bass: 28, tones: [52, 56, 59] },
  ],
  iE = {
    0: [2, 12],
    3: [1, 24],
    6: [2, 24],
    8: [0, 24],
    10: [2, 24],
    12: [1, 24],
    14: [0, 24],
  },
  BE = [
    { bass: 33, tones: [57, 60, 64] },
    { bass: 29, tones: [57, 60, 65] },
    { bass: 36, tones: [55, 60, 64] },
    { bass: 31, tones: [55, 59, 62] },
  ],
  Hg = new WeakMap();
class EE {
  ctx = null;
  sfx;
  mus;
  noiseBuf;
  sfxVol = 0.7;
  musVol = 0.5;
  muted = !1;
  intensity = 0;
  last = {};
  eng = null;
  timer = 0;
  next = 0;
  step = 0;
  playing = !1;
  drive = !1;
  driveWant = !1;
  gasPrev = 0;
  init() {
    if (this.ctx) {
      this.ctx.state === "suspended" && this.ctx.resume();
      return;
    }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const e = new A();
    this.ctx = e;
    const C = e.createDynamicsCompressor();
    ((C.threshold.value = -14),
      C.connect(e.destination),
      (this.sfx = e.createGain()),
      (this.mus = e.createGain()),
      this.sfx.connect(C),
      this.mus.connect(C),
      this.apply(),
      (this.noiseBuf = e.createBuffer(1, e.sampleRate, e.sampleRate)));
    const g = this.noiseBuf.getChannelData(0);
    for (let s = 0; s < g.length; s++) g[s] = Math.random() * 2 - 1;
  }
  apply() {
    this.ctx &&
      ((this.sfx.gain.value = this.muted ? 0 : this.sfxVol * 0.9),
      (this.mus.gain.value = this.muted ? 0 : this.musVol * 0.5));
  }
  tone(A, e, C, g, s = 0, i = 0, B) {
    const E = this.ctx,
      I = E.currentTime + i,
      Q = E.createOscillator(),
      n = E.createGain();
    ((Q.type = C),
      Q.frequency.setValueAtTime(A, I),
      s && Q.frequency.exponentialRampToValueAtTime(s, I + e),
      n.gain.setValueAtTime(1e-4, I),
      n.gain.exponentialRampToValueAtTime(g, I + 0.008),
      n.gain.exponentialRampToValueAtTime(1e-4, I + e),
      Q.connect(n).connect(B || this.sfx),
      Q.start(I),
      Q.stop(I + e + 0.05));
  }
  noise(A, e, C, g = 0, s = "lowpass", i = 0, B) {
    const E = this.ctx,
      I = E.currentTime + i,
      Q = E.createBufferSource();
    Q.buffer = this.noiseBuf;
    const n = E.createBiquadFilter();
    ((n.type = s),
      n.frequency.setValueAtTime(C, I),
      g && n.frequency.exponentialRampToValueAtTime(g, I + A));
    const o = E.createGain();
    (o.gain.setValueAtTime(e, I),
      o.gain.exponentialRampToValueAtTime(1e-4, I + A),
      Q.connect(n)
        .connect(o)
        .connect(B || this.sfx),
      Q.start(I, Math.random() * 0.5),
      Q.stop(I + A + 0.05));
  }
  hall() {
    const A = this.ctx,
      e = Hg.get(A);
    if (e) return e;
    const C = Math.floor(A.sampleRate * 1.9),
      g = A.createBuffer(2, C, A.sampleRate);
    for (let i = 0; i < 2; i++) {
      const B = g.getChannelData(i);
      let E = 0;
      for (let I = 0; I < C; I++) {
        const Q = I / C;
        ((E += (Math.random() * 2 - 1 - E) * (0.55 - 0.45 * Q)),
          (B[I] = E * Math.pow(1 - Q, 3)));
      }
    }
    const s = A.createConvolver();
    return ((s.buffer = g), s.connect(this.sfx), Hg.set(A, s), s);
  }
  rune(A) {
    const e = this.ctx,
      C = e.currentTime,
      g = e.createGain();
    g.gain.value = A ? 0.7 : 0.6;
    const s = e.createGain();
    ((s.gain.value = 0.5),
      g.connect(this.sfx),
      g.connect(s).connect(this.hall()));
    const i = (E, I, Q, n, o, l = 0) => {
        const a = e.createOscillator(),
          h = e.createGain();
        ((a.type = o),
          a.frequency.setValueAtTime(E, C + I),
          l && a.frequency.exponentialRampToValueAtTime(l, C + I + Q * 0.5),
          h.gain.setValueAtTime(1e-4, C + I),
          h.gain.exponentialRampToValueAtTime(n, C + I + Q * 0.35),
          h.gain.exponentialRampToValueAtTime(1e-4, C + I + Q),
          a.connect(h).connect(g),
          a.start(C + I),
          a.stop(C + I + Q + 0.05));
      },
      B = (E, I, Q, n) => {
        (this.tone(E, n, "sine", Q, 0, I, g),
          this.tone(E * 2.01, n * 0.55, "sine", Q * 0.3, 0, I, g));
      };
    if (!A) {
      (this.noise(1, 0.07, 500, 5200, "bandpass", 0, g),
        i(147, 0, 1.6, 0.13, "sine"),
        i(220, 0.05, 1.5, 0.07, "sine"),
        [587, 740, 880, 1175, 1480].forEach((E, I) =>
          B(E, 0.12 + I * 0.09, 0.085, 1.1),
        ));
      return;
    }
    (this.tone(1568, 0.12, "triangle", 0.08, 0, 0, g),
      this.tone(2093, 0.16, "triangle", 0.06, 0, 0.05, g),
      this.noise(0.55, 0.15, 300, 4200, "bandpass", 0.05, g),
      i(98, 0.05, 1.1, 0.22, "sine", 196),
      i(147, 0.1, 1, 0.1, "sine", 294),
      this.tone(82, 1.1, "sine", 0.42, 41, 0.55, g),
      this.noise(0.5, 0.3, 2600, 160, "lowpass", 0.55, g),
      [294, 440, 587, 740, 1175].forEach((E, I) =>
        B(E, 0.55 + I * 0.012, 0.11 - I * 0.012, 2),
      ),
      [1175, 1319, 1480, 1760, 2093, 2349].forEach((E, I) =>
        B(E, 0.85 + I * 0.1, 0.06, 0.9),
      ),
      i(587, 0.6, 2.4, 0.09, "triangle"),
      i(591, 0.6, 2.4, 0.07, "triangle"));
  }
  ignite() {
    const A = this.ctx,
      e = A.currentTime + 0.54,
      C = A.createGain();
    C.gain.value = 0.55;
    const g = A.createGain();
    ((g.gain.value = 0.38),
      C.connect(this.sfx),
      C.connect(g).connect(this.hall()));
    const s = (v, d) => {
        const k = A.createGain();
        k.gain.setValueAtTime(1e-4, e);
        for (const [x, T] of d)
          k.gain.exponentialRampToValueAtTime(Math.max(1e-4, v * T), e + x);
        return k;
      },
      i = (v, d, k, x, T) => {
        const P = A.createOscillator();
        ((P.type = v),
          (P.detune.value = x),
          P.frequency.setValueAtTime(d * k[0][1], e));
        for (const [K, p] of k.slice(1))
          P.frequency.exponentialRampToValueAtTime(d * p, e + K);
        (P.connect(T), P.start(e), P.stop(e + 2.7));
      },
      B = (v, d, k) => {
        const x = A.createBiquadFilter();
        ((x.type = v), (x.Q.value = d), x.frequency.setValueAtTime(k[0][1], e));
        for (const [T, P] of k.slice(1))
          x.frequency.exponentialRampToValueAtTime(P, e + T);
        return x;
      };
    this.noise(0.03, 0.2, 1800, 700, "bandpass");
    for (let v = 0; v < 5; v++)
      this.tone(
        58 + v * 3 + (v % 2) * 6,
        0.1,
        "sawtooth",
        0.17,
        44,
        0.02 + v * 0.105,
      );
    (this.noise(0.54, 0.07, 900, 400, "bandpass"),
      this.tone(84, 1.2, "sine", 0.6, 38, 0.54, C),
      this.tone(130, 0.45, "sine", 0.4, 52, 0.54, C),
      this.noise(0.16, 0.9, 3e3, 400, "bandpass", 0.54, C),
      this.noise(0.5, 0.6, 1400, 120, "lowpass", 0.54, C));
    const E = A.createWaveShaper(),
      I = new Float32Array(512);
    for (let v = 0; v < 512; v++) I[v] = Math.tanh(2.4 * (v / 255.5 - 1));
    E.curve = I;
    const Q = A.createGain();
    Q.gain.value = 0.7;
    const n = A.createOscillator();
    (n.frequency.setValueAtTime(26, e),
      n.frequency.exponentialRampToValueAtTime(11, e + 2));
    const o = A.createGain();
    ((o.gain.value = 0.26),
      n.connect(o).connect(Q.gain),
      n.start(e),
      n.stop(e + 2.7));
    const l = A.createGain();
    l.gain.value = 0.3;
    const a = B("lowpass", 3.5, [
        [0, 380],
        [0.12, 1500],
        [0.5, 2300],
        [2, 500],
      ]),
      h = s(0.9, [
        [0.05, 1],
        [0.55, 1],
        [1.3, 0.35],
        [2.3, 1e-4],
      ]);
    l.connect(a)
      .connect(E)
      .connect(B("lowpass", 0.7, [[0, 3e3]]))
      .connect(Q)
      .connect(h)
      .connect(C);
    const y = [
      [0, 1],
      [0.1, 1.9],
      [0.55, 2.62],
      [1.9, 1.31],
    ];
    for (const v of [-13, -4, 5, 14]) i("sawtooth", 42, y, v, l);
    const m = A.createBufferSource();
    ((m.buffer = this.noiseBuf),
      (m.loop = !0),
      m
        .connect(
          B("bandpass", 1.1, [
            [0, 180],
            [0.55, 2600],
            [1.5, 800],
          ]),
        )
        .connect(
          s(0.3, [
            [0.1, 1],
            [0.55, 0.9],
            [1.5, 1e-4],
          ]),
        )
        .connect(C),
      m.start(e, Math.random() * 0.5),
      m.stop(e + 1.6));
    const b = B("lowpass", 1.2, [
      [0, 500],
      [0.35, 2600],
      [1.9, 700],
    ]);
    (b
      .connect(
        s(0.22, [
          [0.14, 1],
          [0.6, 0.9],
          [1.2, 0.4],
          [2, 1e-4],
        ]),
      )
      .connect(C),
      [110, 164.8, 220, 329.6, 440].forEach((v, d) => {
        const k = A.createStereoPanner();
        ((k.pan.value = d % 2 ? 0.4 : -0.4), k.connect(b));
        const x = A.createGain();
        ((x.gain.value = 0.16),
          x.connect(k),
          i(
            "sawtooth",
            v,
            [
              [0, 0.94],
              [0.1, 1],
            ],
            d % 2 ? 7 : -7,
            x,
          ));
      }),
      [1318.5, 1760, 2637, 3520].forEach((v, d) =>
        this.tone(
          v,
          1.5 - 0.15 * d,
          "sine",
          [0.07, 0.06, 0.04, 0.03][d],
          0,
          0.56 + 0.05 * d,
          C,
        ),
      ),
      [0.95, 1.12, 1.36].forEach((v, d) => {
        (this.noise(0.08, 0.26, 1400, 200, "bandpass", 0.54 + v, C),
          this.tone(155 - 8 * d, 0.08, "square", 0.1, 60, 0.54 + v, C));
      }));
  }
  play(A, e = 1) {
    const C = this.ctx;
    if (!C || this.muted) return;
    const g = C.currentTime,
      s = {
        hit: 0.045,
        kill: 0.04,
        shot: 0.05,
        gem: 0.03,
        blade: 0.08,
        zap: 0.08,
        thump: 0.05,
        clank: 0.1,
        launch: 0.06,
        splat: 0.04,
        strike: 0.05,
        pop: 0.05,
        tap: 0.035,
        ignite: 1.5,
        runeLook: 1,
        runeBuy: 0.6,
        runeTick: 0.07,
      };
    if (!(s[A] && g - (this.last[A] ?? -9) < s[A]))
      switch (((this.last[A] = g), A)) {
        case "shot":
          this.tone(900 * e, 0.12, "triangle", 0.12, 260);
          break;
        case "hit":
          this.noise(0.05, 0.22, 3e3, 800, "bandpass");
          break;
        case "kill":
          (this.tone(520 * e, 0.12, "square", 0.07, 130),
            this.noise(0.1, 0.16, 2200, 400));
          break;
        case "gem":
          (this.tone(880 * e, 0.1, "sine", 0.1),
            this.tone(1320 * e, 0.12, "sine", 0.07, 0, 0.04));
          break;
        case "level":
          [523, 659, 784, 1047, 1319].forEach((i, B) =>
            this.tone(i, 0.35, "triangle", 0.16, 0, B * 0.07),
          );
          break;
        case "hurt":
          (this.tone(150, 0.3, "sawtooth", 0.2, 45),
            this.noise(0.25, 0.3, 1500, 200));
          break;
        case "dash":
          this.noise(0.28, 0.25, 600, 6e3, "bandpass");
          break;
        case "zap":
          (this.tone(1800, 0.2, "sawtooth", 0.1, 120),
            this.noise(0.18, 0.25, 6e3, 1e3, "highpass"));
          break;
        case "blade":
          this.tone(1400 * e, 0.06, "sine", 0.05);
          break;
        case "boom":
          (this.tone(110, 0.5, "sine", 0.4, 30),
            this.noise(0.5, 0.4, 1200, 80));
          break;
        case "nova":
          (this.tone(300, 0.6, "sine", 0.2, 900),
            this.noise(0.5, 0.2, 800, 5e3, "bandpass"));
          break;
        case "warn":
          for (let i = 0; i < 3; i++)
            this.tone(i % 2 ? 440 : 330, 0.3, "sawtooth", 0.12, 0, i * 0.32);
          break;
        case "heal":
          (this.tone(660, 0.2, "sine", 0.14),
            this.tone(990, 0.3, "sine", 0.14, 0, 0.1));
          break;
        case "over":
          [392, 349, 311, 262].forEach((i, B) =>
            this.tone(i, 0.6, "triangle", 0.2, 0, B * 0.3),
          );
          break;
        case "win":
          [523, 659, 784, 1047, 784, 1047, 1319].forEach((i, B) =>
            this.tone(i, 0.4, "triangle", 0.18, 0, B * 0.12),
          );
          break;
        case "click":
          this.tone(700, 0.05, "square", 0.06);
          break;
        case "card":
          this.tone(600, 0.1, "triangle", 0.1, 1200);
          break;
        case "break":
          (this.noise(0.38, 0.32, 3600, 300, "bandpass"),
            this.tone(240, 0.32, "sawtooth", 0.16, 60),
            this.tone(1700, 0.1, "square", 0.05, 420, 0.02));
          break;
        case "bell":
          (this.tone(1318, 0.9, "sine", 0.12),
            this.tone(1976, 0.9, "sine", 0.06),
            this.tone(1568, 1, "sine", 0.08, 0, 0.18));
          break;
        case "door":
          (this.tone(170, 0.14, "square", 0.1, 80),
            this.noise(0.07, 0.22, 2200, 500, "bandpass"),
            this.tone(1100, 0.035, "square", 0.05, 0, 0.11));
          break;
        case "ignite":
          this.ignite();
          break;
        case "runeLook":
          this.rune(!1);
          break;
        case "runeBuy":
          this.rune(!0);
          break;
        case "runeTick":
          (this.tone(1760 * e, 0.2, "sine", 0.05),
            this.tone(2637 * e, 0.26, "sine", 0.03, 0, 0.035));
          break;
        case "boost":
          (this.noise(0.7, 0.34, 500, 6500, "bandpass"),
            this.tone(
              120 * (1 + 0.15 * e),
              0.55,
              "sawtooth",
              0.2,
              520 + 160 * e,
            ),
            this.tone(70, 0.4, "sine", 0.5, 38),
            this.noise(0.12, 0.3, 3e3, 900, "bandpass", 0.02));
          break;
        case "tap":
          (this.tone(130 + 140 * e, 0.08, "sawtooth", 0.09, 300 + 320 * e),
            this.noise(0.07, 0.13, 1600, 5200, "bandpass"));
          break;
        case "chargeLv": {
          const i = 520 * (1 + 0.35 * e);
          (this.tone(i, 0.12, "square", 0.08, i * 2),
            this.tone(i * 2, 0.22, "triangle", 0.08, 0, 0.06),
            this.noise(0.08, 0.18, 5e3, 1500, "bandpass"));
          break;
        }
        case "rocket": {
          const i = 0.7 + 0.15 * e;
          (this.noise(0.5 + 0.2 * e, 0.4 * i, 450, 7500, "bandpass"),
            this.tone(80, 0.8, "sawtooth", 0.22 * i, 760 + 180 * e),
            this.tone(64, 0.65, "sine", 0.62 * i, 28),
            this.noise(0.14, 0.4, 4200, 700, "bandpass"),
            this.tone(1800, 0.1, "square", 0.06, 300, 0.01));
          break;
        }
        case "wave": {
          const i = 0.7 + 0.15 * e;
          (this.tone(150, 0.75, "sine", 0.62 * i, 32),
            this.noise(0.6, 0.45 * i, 2e3, 140, "lowpass"),
            this.tone(320, 0.32, "square", 0.1, 60),
            this.tone(1300, 0.45, "triangle", 0.09, 260, 0.03));
          break;
        }
        case "jump":
          (this.tone(170, 0.28, "sine", 0.3, 560),
            this.noise(0.22, 0.2, 400, 2600, "bandpass"),
            this.tone(900 + 160 * e, 0.08, "triangle", 0.07, 1500, 0.2));
          break;
        case "slam": {
          const i = 0.7 + 0.15 * e;
          (this.tone(115, 0.55, "sine", 0.72 * i, 26),
            this.noise(0.4, 0.5 * i, 1e3, 110, "lowpass"),
            this.noise(0.12, 0.3, 2800, 600, "bandpass"),
            this.tone(260, 0.2, "square", 0.08, 70));
          break;
        }
        case "beam": {
          const i = 0.7 + 0.15 * e;
          (this.noise(0.55, 0.34 * i, 6500, 1100, "bandpass"),
            this.tone(1900, 0.55, "sawtooth", 0.12 * i, 280),
            this.tone(880, 0.45, "sine", 0.12, 440),
            this.tone(70, 0.4, "sine", 0.4, 40));
          break;
        }
        case "pop":
          (this.noise(0.08, 0.3, 1400, 200, "bandpass"),
            this.tone(160 * e, 0.09, "square", 0.12, 60));
          break;
        case "launch":
          (this.noise(0.4, 0.2, 400, 3200, "bandpass"),
            this.tone(280, 0.3, "sine", 0.18, 900));
          break;
        case "splat":
          (this.tone(230, 0.2, "sine", 0.34, 70),
            this.noise(0.14, 0.26, 900, 180, "lowpass"),
            this.tone(620, 0.1, "sine", 0.1, 200, 0.03));
          break;
        case "strike":
          (this.noise(0.05, 0.34, 4200, 1500, "bandpass"),
            this.tone(1e3 * e, 0.08, "square", 0.08, 340),
            this.tone(190, 0.1, "sine", 0.2, 80));
          break;
        case "thump":
          (this.tone(135 * e, 0.2, "sine", 0.42, 42),
            this.noise(0.14, 0.34, 1100 * e, 160));
          break;
        case "clank":
          (this.noise(0.2, 0.3, 2800, 700, "bandpass"),
            this.tone(320, 0.22, "square", 0.08, 120),
            this.tone(1900, 0.07, "triangle", 0.05, 600),
            this.tone(120, 0.18, "sine", 0.3, 50));
          break;
        case "craft":
          (this.tone(520, 0.08, "square", 0.06, 0, 0),
            this.tone(780, 0.1, "triangle", 0.1, 1040, 0.07),
            this.noise(0.08, 0.12, 4e3, 1500, "bandpass", 0.02));
          break;
      }
  }
  engine(A) {
    const e = this.ctx;
    if (!e) return;
    let C = this.eng;
    if (!A || this.muted) {
      C && this.engineOff(C);
      return;
    }
    (C || (C = this.eng = this.engineOn()),
      (C.live = performance.now()),
      (C.off = 0));
    const g = e.currentTime,
      s = Math.max(0, Math.min(1.3, A.sp));
    let i = 0;
    for (; i < ge.length - 2 && s >= ge[i + 1]; ) i++;
    const B = (s - ge[i]) / (ge[i + 1] - ge[i]),
      E = 0.2 + 0.78 * Math.min(1, B),
      I = A.charge ?? 0;
    let Q = A.gas > 0.05 ? E + 0.12 * A.gas * (1 - B) : 0.12 + 0.6 * (E - 0.2);
    (I > 0.02 && (Q = Math.max(Q, 0.5 + 0.5 * I)),
      (C.rpm += (Q - C.rpm) * Math.min(1, A.dt * (Q > C.rpm ? 9 : 5))));
    const n = A.boost ?? 0,
      o = (52 + C.rpm * 150) * (1 + 0.1 * n);
    if (this.gasPrev > 0.6 && A.gas < 0.2 && s > 0.5) {
      const l = 1 + Math.floor(Math.random() * 3);
      for (let a = 0; a < l; a++)
        (this.noise(
          0.08,
          0.26,
          1400,
          200,
          "bandpass",
          a * 0.07 + Math.random() * 0.03,
        ),
          this.tone(
            150 + Math.random() * 40,
            0.08,
            "square",
            0.1,
            60,
            a * 0.07,
          ));
    }
    ((this.gasPrev = A.gas),
      C.o[0].frequency.setTargetAtTime(o, g, 0.03),
      C.o[1].frequency.setTargetAtTime(o * 0.5, g, 0.03),
      C.o[2].frequency.setTargetAtTime(o * 2.01, g, 0.03),
      C.lp.frequency.setTargetAtTime(330 + C.rpm * 1500 + A.gas * 700, g, 0.04),
      C.lfo.frequency.setTargetAtTime(6 + C.rpm * 26 + 14 * I, g, 0.05),
      C.lfoG.gain.setTargetAtTime(0.32 * (1 - C.rpm * 0.8) + 0.28 * I, g, 0.05),
      C.g.gain.setTargetAtTime(
        0.05 + 0.055 * A.gas + 0.035 * C.rpm + 0.04 * n + 0.06 * I,
        g,
        0.05,
      ),
      C.sg.gain.setTargetAtTime(A.slide * 0.11, g, 0.04),
      C.sqf.frequency.setTargetAtTime(
        1500 + 1400 * A.slide + 500 * Math.sin(performance.now() * 0.013),
        g,
        0.05,
      ),
      C.wg.gain.setTargetAtTime(
        Math.pow(Math.min(1, s), 1.5) * 0.09 + 0.09 * n,
        g,
        0.1,
      ),
      C.wf.frequency.setTargetAtTime(350 + s * 1900, g, 0.1));
  }
  engineOn() {
    const A = this.ctx,
      e = A.currentTime,
      C = [],
      g = [],
      s = (y) => (g.push(y), y),
      i = s(A.createGain());
    ((i.gain.value = 1e-4), i.connect(this.sfx));
    const B = s(A.createGain());
    B.connect(i);
    const E = s(A.createBiquadFilter());
    ((E.type = "lowpass"),
      (E.Q.value = 2.2),
      (E.frequency.value = 400),
      E.connect(B));
    const I = [
        ["sawtooth", 0.5],
        ["square", 0.34],
        ["sawtooth", 0.16],
      ].map(([y, m]) => {
        const b = A.createOscillator();
        ((b.type = y), (b.frequency.value = 60));
        const v = s(A.createGain());
        return (
          (v.gain.value = m),
          b.connect(v).connect(E),
          b.start(e),
          C.push(b),
          b
        );
      }),
      Q = A.createOscillator();
    Q.frequency.value = 10;
    const n = s(A.createGain());
    ((n.gain.value = 0.3), Q.connect(n).connect(B.gain), Q.start(e), C.push(Q));
    const o = (y, m, b) => {
        const v = A.createBufferSource();
        ((v.buffer = this.noiseBuf), (v.loop = !0));
        const d = s(A.createBiquadFilter());
        ((d.type = y), (d.frequency.value = m), (d.Q.value = b));
        const k = s(A.createGain());
        return (
          (k.gain.value = 1e-4),
          v.connect(d).connect(k).connect(this.sfx),
          v.start(e, Math.random() * 0.5),
          C.push(v),
          { fl: d, gg: k }
        );
      },
      l = o("bandpass", 1800, 7),
      a = o("lowpass", 500, 0.7),
      h = {
        src: C,
        nodes: [...g, i],
        o: I,
        lp: E,
        g: i,
        lfo: Q,
        lfoG: n,
        sg: l.gg,
        sqf: l.fl,
        wg: a.gg,
        wf: a.fl,
        rpm: 0.1,
        live: performance.now(),
        off: 0,
        wd: 0,
      };
    return (
      (h.wd = window.setInterval(() => {
        performance.now() - h.live > 350 && this.engineOff(h);
      }, 200)),
      h
    );
  }
  engineOff(A) {
    const e = this.ctx;
    if (!e) return;
    const C = performance.now();
    if (A.off) {
      C - A.off > 600 && this.engineKill(A);
      return;
    }
    A.off = C;
    const g = e.currentTime;
    for (const s of [A.g.gain, A.sg.gain, A.wg.gain])
      (s.cancelScheduledValues(g), s.setTargetAtTime(1e-4, g, 0.07));
  }
  engineKill(A) {
    window.clearInterval(A.wd);
    const e = this.ctx;
    if ((this.eng === A && (this.eng = null), !!e)) {
      for (const C of A.src)
        try {
          C.stop();
        } catch {}
      for (const C of A.nodes) C.disconnect();
    }
  }
  startMusic() {
    !this.ctx ||
      this.playing ||
      ((this.playing = !0),
      (this.next = this.ctx.currentTime + 0.1),
      (this.step = 0),
      (this.timer = window.setInterval(() => this.schedule(), 50)));
  }
  stopMusic() {
    ((this.playing = !1), window.clearInterval(this.timer));
  }
  setDrive(A) {
    this.driveWant = A;
  }
  schedule() {
    const A = this.ctx;
    for (; this.next < A.currentTime + 0.25; ) {
      this.step % 16 === 0 && (this.drive = this.driveWant);
      const e = this.drive ? 60 / 148 / 4 : 60 / (116 + this.intensity * 6) / 4;
      (this.drive
        ? this.driveNote(this.step, this.next - A.currentTime)
        : this.note(this.step, this.next - A.currentTime),
        (this.next += e),
        this.step++);
    }
  }
  driveNote(A, e) {
    const C = sE[Math.floor(A / 16) % 4],
      g = A % 16,
      s = this.mus;
    if (g === 0)
      for (const E of C.tones)
        (this.tone(zA(E), 1.6, "sawtooth", 0.026, 0, e, s),
          this.tone(zA(E) * 1.006, 1.6, "sawtooth", 0.026, 0, e, s));
    if (
      (g % 4 === 0 && this.tone(150, 0.14, "sine", 0.55, 45, e, s),
      (g === 4 || g === 12) &&
        (this.noise(0.14, 0.26, 1900, 1100, "bandpass", e, s),
        this.tone(210, 0.09, "triangle", 0.16, 120, e, s)),
      g % 4 === 2
        ? this.noise(0.09, 0.1, 7500, 0, "highpass", e, s)
        : this.noise(0.03, 0.045, 8500, 0, "highpass", e, s),
      g % 2 === 0)
    ) {
      const E = [0, 0, 12, 0, 0, 12, 0, 12][(g / 2) % 8];
      (this.tone(zA(C.bass + E), 0.13, "sawtooth", 0.1, 0, e, s),
        this.tone(zA(C.bass + E), 0.13, "triangle", 0.26, 0, e, s));
    }
    const i = [0, 1, 2, 1][g % 4];
    this.tone(zA(C.tones[i] + 12), 0.1, "square", 0.028, 0, e, s);
    const B = iE[g];
    B &&
      (this.tone(zA(C.tones[B[0]] + B[1]), 0.2, "sawtooth", 0.05, 0, e, s),
      this.tone(zA(C.tones[B[0]] + B[1]), 0.2, "triangle", 0.1, 0, e, s));
  }
  note(A, e) {
    const C = Math.floor(A / 16) % 4,
      g = A % 16,
      s = BE[C],
      i = this.mus;
    if (g === 0)
      for (const E of s.tones)
        (this.tone(zA(E - 12), 1.9, "sawtooth", 0.03, 0, e, i),
          this.tone(zA(E - 12) * 1.005, 1.9, "sawtooth", 0.03, 0, e, i));
    g % 2 === 0 &&
      [0, 3, 6, 10, 12].includes(g) &&
      this.tone(zA(s.bass), 0.22, "triangle", 0.34, 0, e, i);
    const B = [0, 1, 2, 1, 2, 1, 0, 1][g % 8];
    ((g % 2 === 0 || this.intensity > 0) &&
      (this.tone(zA(s.tones[B] + 12), 0.14, "triangle", 0.1, 0, e, i),
      this.intensity > 1 &&
        g % 4 === 2 &&
        this.tone(zA(s.tones[2] + 24), 0.1, "square", 0.025, 0, e, i)),
      this.intensity > 0 &&
        (g % 4 === 0 && this.tone(130, 0.16, "sine", 0.5, 42, e, i),
        g % 8 === 4 && this.noise(0.14, 0.18, 1800, 900, "bandpass", e, i),
        g % 2 === 1 && this.noise(0.04, 0.07, 7e3, 0, "highpass", e, i)));
  }
}
const Et = [
    {
      id: "wood",
      name: "나무검",
      price: 0,
      dmg: 1,
      cd: 0.42,
      range: 140,
      half: 1,
      knock: 0.7,
      rgb: "230,200,150",
      blade: "#c89a5a",
      desc: "기본 검이에요. 피해 1, 가볍게 밀쳐내요. 부러지지 않아요",
    },
    {
      id: "iron",
      name: "철검",
      price: 60,
      dmg: 2,
      cd: 0.4,
      range: 150,
      half: 1.05,
      knock: 1,
      rgb: r.cyan,
      blade: "#cfe6f2",
      desc: "단단한 검이에요. 피해 2, 조금 더 빨라요",
      dur: 400,
    },
    {
      id: "fire",
      name: "불의 검",
      price: 150,
      dmg: 1,
      cd: 0.42,
      range: 150,
      half: 1.05,
      knock: 0.8,
      rgb: r.fire,
      blade: "#ff9a4a",
      desc: "베인 적이 4초 동안 불타요. 초당 3 화상 피해",
      burn: { dps: 3, dur: 4 },
      dur: 380,
    },
    {
      id: "ice",
      name: "서리 검",
      price: 150,
      dmg: 1,
      cd: 0.4,
      range: 150,
      half: 1.05,
      knock: 0.8,
      rgb: r.ice,
      blade: "#a8e6ff",
      desc: "베인 적이 2.5초 동안 느려져요",
      slow: 2.5,
      dur: 400,
    },
    {
      id: "poison",
      name: "독 송곳",
      price: 200,
      dmg: 1,
      cd: 0.3,
      range: 135,
      half: 0.9,
      knock: 0.5,
      rgb: r.green,
      blade: "#8ef0a0",
      desc: "아주 빨라요. 베인 적이 6초 동안 초당 2 중독 피해",
      poison: { dps: 2, dur: 6 },
      dur: 520,
    },
    {
      id: "thunder",
      name: "번개 검",
      price: 280,
      dmg: 2,
      cd: 0.45,
      range: 155,
      half: 1.05,
      knock: 0.9,
      rgb: r.gold,
      blade: "#fff08a",
      desc: "맞은 적 곁의 적 2마리에게 번개가 튀어요",
      chain: 2,
      dur: 360,
    },
    {
      id: "vampire",
      name: "흡혈검",
      price: 380,
      dmg: 2,
      cd: 0.42,
      range: 150,
      half: 1.05,
      knock: 0.8,
      rgb: r.red,
      blade: "#ff7a90",
      desc: "적을 벨 때마다 체력을 0.6 회복해요",
      steal: 0.6,
      dur: 380,
    },
    {
      id: "great",
      name: "거대 대검",
      price: 520,
      dmg: 2,
      cd: 0.78,
      range: 215,
      half: 1.45,
      knock: 2,
      rgb: r.pink,
      blade: "#d9b8ff",
      desc: "느리지만 아주 넓게 베고 멀리 날려 보내요",
      dur: 200,
    },
    {
      id: "moon",
      name: "달무리 검",
      price: 1500,
      dmg: 12,
      cd: 0.38,
      range: 200,
      half: 1.45,
      knock: 1.4,
      rgb: r.violet,
      blade: "#e6dcff",
      desc: "가장 강한 전설의 검. 피해 12에 화상까지 입혀요",
      burn: { dps: 5, dur: 3 },
      dur: 600,
    },
  ],
  wt = {
    id: "maker",
    name: "제작자의 검",
    price: 0,
    dmg: 80,
    cd: 0.16,
    range: 330,
    half: 2.4,
    knock: 2.2,
    rgb: r.gold,
    blade: "#fff3b8",
    desc: "제작자 전용 사기 검이에요. 부러지지 않고, 아주 넓게 아주 세게 베요",
    burn: { dps: 12, dur: 3 },
    chain: 5,
    steal: 1,
    maker: !0,
  },
  Ze = (t) => Et.find((A) => A.id === t) || (t === wt.id ? wt : void 0),
  SA = (t) => Ze(t) || Et[0],
  et = [
    {
      id: "hp",
      name: "튼튼한 몸",
      rgb: r.red,
      max: 5,
      price: 40,
      desc: "시작 체력 +12",
    },
    {
      id: "speed",
      name: "가벼운 발걸음",
      rgb: r.green,
      max: 5,
      price: 40,
      desc: "이동 속도 +3%",
    },
    {
      id: "wisdom",
      name: "배움의 눈",
      rgb: r.violet,
      max: 5,
      price: 50,
      desc: "경험치 획득 +6%",
    },
    {
      id: "magnet",
      name: "작은 자석",
      rgb: r.cyan,
      max: 3,
      price: 50,
      desc: "경험치·금화 흡수 범위 +15%",
    },
    {
      id: "coin",
      name: "황금 손",
      rgb: r.gold,
      max: 5,
      price: 60,
      desc: "금화 가치 +15%",
    },
    {
      id: "crit",
      name: "날카로운 눈",
      rgb: r.orange,
      max: 5,
      price: 70,
      desc: "치명타 확률 +4%",
    },
    {
      id: "slash",
      name: "검술 단련",
      rgb: r.ice,
      max: 4,
      price: 70,
      desc: "베기 간격 -6%",
    },
    {
      id: "dash",
      name: "민첩함",
      rgb: r.cyan,
      max: 4,
      price: 80,
      desc: "대시 재사용 -6%",
    },
    {
      id: "parry",
      name: "패링 감각",
      rgb: r.white,
      max: 3,
      price: 90,
      desc: "패링 유지 시간 +0.04초",
    },
    {
      id: "regen",
      name: "숨 고르기",
      rgb: r.green,
      max: 3,
      price: 100,
      desc: "초당 체력 +0.3 회복",
    },
    {
      id: "revive",
      name: "달빛 부적",
      rgb: r.pink,
      max: 1,
      price: 600,
      desc: "쓰러지면 체력 절반으로 한 번 부활해요",
    },
  ],
  IE = (t, A) => t.price * (A + 1),
  ce = 3,
  Xs = [
    {
      id: "fast",
      name: `시간 ${ce}배속`,
      price: 800,
      desc: `게임 전체가 ${ce}배 빠르게 흘러요`,
    },
    {
      id: "calm",
      name: "화면 진동 없애기",
      price: 200,
      desc: "맞거나 터져도 화면이 안 흔들려요",
    },
  ],
  qs = (t) => Xs.find((A) => A.id === t),
  Wg = (t) => String(Math.round(t * 100) / 100),
  Zt = {
    hp: (t) => `시작 체력 +${12 * t}`,
    speed: (t) => `이동 속도 +${3 * t}%`,
    wisdom: (t) => `경험치 획득 +${6 * t}%`,
    magnet: (t) => `흡수 범위 +${15 * t}%`,
    coin: (t) => `금화 가치 +${15 * t}%`,
    crit: (t) => `치명타 확률 +${4 * t}%`,
    slash: (t) => `베기 간격 -${6 * t}%`,
    dash: (t) => `대시 재사용 -${6 * t}%`,
    parry: (t) => `패링 유지 +${Wg(0.04 * t)}초`,
    regen: (t) => `초당 체력 +${Wg(0.3 * t)} 회복`,
    revive: () => "쓰러지면 한 번 부활해요",
  },
  Gs = (t) => et.find((A) => A.id === t),
  VC = 99999;
function QE(t) {
  let A = !1;
  for (const e of [...Et, wt])
    t.swords.includes(e.id) || (t.swords.push(e.id), (A = !0));
  for (const e of et)
    (t.perks[e.id] || 0) < e.max && ((t.perks[e.id] = e.max), (A = !0));
  return (
    t.dev || ((t.dev = !0), (A = !0)),
    t.bank < VC && ((t.bank = VC), (A = !0)),
    A
  );
}
const dA = ["herb", "scrap", "cloth", "dust"],
  $A = 99,
  wA = 5,
  he = 4,
  _t = 80,
  nE = 0.35,
  bA = {
    herb: {
      id: "herb",
      name: "약초",
      rgb: r.green,
      desc: "회복약을 만들어요",
      hold: 0.6,
    },
    scrap: {
      id: "scrap",
      name: "쇠조각",
      rgb: "190,205,225",
      desc: "방패와 폭탄의 뼈대예요",
      hold: 0.8,
    },
    cloth: {
      id: "cloth",
      name: "천 조각",
      rgb: "255,170,215",
      desc: "방패를 덧대는 데 써요",
      hold: 0.6,
    },
    dust: {
      id: "dust",
      name: "달빛 가루",
      rgb: r.violet,
      desc: "달빛 방패와 폭탄에 써요",
      hold: 1,
    },
  },
  ye = () => ({ herb: 0, scrap: 0, cloth: 0, dust: 0 }),
  oE = (t) => {
    const A = ye();
    for (const e of dA) {
      const C = Number(t?.[e]);
      A[e] = Number.isFinite(C) ? Math.max(0, Math.min($A, Math.floor(C))) : 0;
    }
    return A;
  },
  Mt = [
    {
      id: "wood",
      name: "나무 방패",
      max: 6,
      rgb: "214,166,102",
      desc: "기본 방패예요",
    },
    {
      id: "iron",
      name: "철 방패",
      max: 10,
      rgb: "190,215,238",
      desc: "단단해서 오래 버텨요",
    },
    {
      id: "moon",
      name: "달빛 방패",
      max: 14,
      rgb: r.violet,
      desc: "달빛이 스민 가장 튼튼한 방패예요",
    },
  ],
  VA = (t) => Mt.find((A) => A.id === t) || Mt[0],
  KC = {
    id: "maker",
    name: "제작자의 방패",
    max: 99,
    rgb: r.gold,
    desc: "제작자 전용 사기 방패예요. 닳지 않고 패링이 아주 길어요",
  },
  js = [
    {
      id: "wood",
      kind: "shield",
      shield: "wood",
      name: "나무 방패",
      desc: "내구도 6 · 기본 방패",
      rgb: Mt[0].rgb,
      cost: { scrap: 2, cloth: 1 },
    },
    {
      id: "iron",
      kind: "shield",
      shield: "iron",
      name: "철 방패",
      desc: "내구도 10 · 훨씬 오래 버텨요",
      rgb: Mt[1].rgb,
      cost: { scrap: 5, cloth: 2 },
    },
    {
      id: "moon",
      kind: "shield",
      shield: "moon",
      name: "달빛 방패",
      desc: "내구도 14 · 가장 튼튼해요",
      rgb: Mt[2].rgb,
      cost: { scrap: 6, cloth: 2, dust: 3 },
    },
    {
      id: "repair",
      kind: "repair",
      name: "방패 수리",
      desc: `내구도 +${he} · 지금 든 방패를 고쳐요`,
      rgb: r.gold,
      cost: { scrap: 2 },
    },
    {
      id: "sword",
      kind: "sword",
      name: "칼 수리",
      desc: `내구도 +${_t} · 든 칼이나 부러진 칼을 고쳐요`,
      rgb: r.cyan,
      cost: { scrap: 3 },
    },
    {
      id: "potion",
      kind: "potion",
      name: "회복약",
      desc: "체력 35% 회복 · 1번 키로 마셔요",
      rgb: r.red,
      cost: { herb: 2 },
    },
    {
      id: "bomb",
      kind: "bomb",
      name: "달빛 폭탄",
      desc: "넓게 터지고 적이 느려져요 · 2번 키",
      rgb: r.violet,
      cost: { scrap: 2, dust: 1 },
    },
  ],
  YC = () => ({
    mats: ye(),
    shield: Mt[0].id,
    dur: Mt[0].max,
    potion: 0,
    bomb: 0,
    sdur: {},
    maker: !1,
  }),
  rE = (t) => (t.maker ? KC : VA(t.shield)),
  Bg = (t) => !t.maker && t.dur <= 0,
  ht = (t, A) => (A.dur ? Math.max(0, t.sdur[A.id] ?? A.dur) : 0),
  Zs = (t, A) => !!A.dur && (t.sdur[A.id] ?? A.dur) <= 0;
function ve(t, A) {
  const e = Ze(A);
  if (e?.dur && ht(t, e) < e.dur) return e;
  let C = null,
    g = 2;
  for (const s of Object.keys(t.sdur)) {
    const i = Ze(s);
    if (!i?.dur) continue;
    const B = ht(t, i) / i.dur;
    B < 1 && B < g && ((g = B), (C = i));
  }
  return C;
}
function _s(t) {
  const A = YC();
  if (!t) return A;
  ((A.mats = oE(t.mats)), (A.shield = VA(String(t.shield)).id));
  const e = VA(A.shield).max,
    C = Number(t.dur);
  A.dur = Number.isFinite(C) ? Math.max(0, Math.min(e, Math.floor(C))) : e;
  const g = (s) =>
    Number.isFinite(Number(s))
      ? Math.max(0, Math.min(wA, Math.floor(Number(s))))
      : 0;
  if (
    ((A.potion = g(t.potion)),
    (A.bomb = g(t.bomb)),
    (A.maker = !!t.maker),
    t.sdur && typeof t.sdur == "object")
  )
    for (const [s, i] of Object.entries(t.sdur)) {
      const B = Ze(s),
        E = Number(i);
      B?.dur &&
        Number.isFinite(E) &&
        (A.sdur[s] = Math.max(0, Math.min(B.dur, Math.floor(E))));
    }
  return A;
}
const $s = (t) => t.kind === "potion" || t.kind === "bomb",
  ot = (t) => dA.reduce((A, e) => A + t[e], 0);
function aE(t) {
  if (!ot(t)) return null;
  for (const A of js) {
    let e = -1,
      C = !0;
    for (const g of dA) {
      const s = A.cost[g] || 0;
      if (!s) {
        if (t[g]) {
          C = !1;
          break;
        }
        continue;
      }
      if (!t[g] || t[g] % s) {
        C = !1;
        break;
      }
      const i = t[g] / s;
      if (e < 0) e = i;
      else if (i !== e) {
        C = !1;
        break;
      }
    }
    if (C && e >= 1 && ($s(A) || e === 1)) return { r: A, k: e };
  }
  return null;
}
function lE(t, A) {
  return ot(t)
    ? dA.every((e) => t[e] <= (A.cost[e] || 0) * ($s(A) ? wA : 1))
    : !1;
}
function cE(t, A, e, C = 1) {
  const g = VA(t.shield);
  if (A.kind === "shield") {
    const s = VA(A.shield);
    if (g.id === s.id && t.dur >= g.max) return "이미 새 방패예요";
    if (g.max > s.max && t.dur > 0) return "더 좋은 방패를 쓰고 있어요";
  } else if (A.kind === "repair") {
    if (t.dur >= g.max) return "방패가 멀쩡해요";
  } else if (A.kind === "sword") {
    if (!ve(t, e)) return "칼이 멀쩡해요";
  } else if (A.kind === "potion") {
    if (t.potion + C > wA) return `회복약은 ${wA}개까지 들 수 있어요`;
  } else if (t.bomb + C > wA) return `폭탄은 ${wA}개까지 들 수 있어요`;
  return "";
}
function Ai(t, A, e) {
  const C = ve(t, A),
    g = Math.min(C.dur, ht(t, C) + e);
  return (
    (t.sdur[C.id] = g),
    { msg: `${C.name}을 고쳤어요 (${g}/${C.dur})`, sword: C.id }
  );
}
function hE(t, A, e, C = 1) {
  if (A.kind === "shield") {
    const g = VA(A.shield);
    return (
      (t.shield = g.id),
      (t.dur = g.max),
      { msg: `${g.name}를 만들었어요` }
    );
  }
  if (A.kind === "repair") {
    const g = VA(t.shield);
    return (
      (t.dur = Math.min(g.max, t.dur + he)),
      { msg: `방패를 고쳤어요 (${t.dur}/${g.max})` }
    );
  }
  return A.kind === "sword"
    ? Ai(t, e, _t)
    : A.kind === "potion"
      ? ((t.potion += C),
        { msg: C > 1 ? `회복약 ${C}개를 만들었어요` : "회복약을 만들었어요" })
      : ((t.bomb += C),
        {
          msg:
            C > 1 ? `달빛 폭탄 ${C}개를 만들었어요` : "달빛 폭탄을 만들었어요",
        });
}
function ti(t, A, e) {
  const C = aE(A);
  if (!C) return { r: null, k: 0, why: "", title: "", line: "" };
  const { r: g, k: s } = C;
  let i = s > 1 ? `${g.name} ×${s}` : g.name,
    B = g.desc;
  if (g.kind === "sword") {
    const E = ve(t, e);
    if (E) {
      const I = ht(t, E);
      ((i = `${E.name} 수리`),
        (B = `내구도 ${I} → ${Math.min(E.dur, I + _t)}`));
    }
  }
  return { r: g, k: s, why: cE(t, g, e, s), title: i, line: B };
}
const oC = { witch: "마법 상인", smith: "무기 상인" },
  Ng = (t) => {
    const A = [...t];
    for (let e = A.length - 1; e > 0; e--) {
      const C = Math.floor(Math.random() * (e + 1));
      [A[e], A[C]] = [A[C], A[e]];
    }
    return A;
  },
  fE = () => {
    const t = Math.random();
    return t < 0.3 ? 0.1 : t < 0.6 ? 0.2 : t < 0.8 ? 0.3 : t < 0.92 ? 0.4 : 0.5;
  },
  dE = [
    {
      id: "s_potion1",
      name: "회복약 1개",
      desc: "체력을 35% 회복해요",
      base: 40,
      rgb: r.red,
      icon: "potion",
      potion: 1,
    },
    {
      id: "s_potion3",
      name: "회복약 3개",
      desc: "한꺼번에 사면 더 싸요",
      base: 105,
      rgb: r.red,
      icon: "potion",
      potion: 3,
    },
    {
      id: "s_bomb1",
      name: "달빛 폭탄 1개",
      desc: "범위 폭발로 몬스터를 둔하게 해요",
      base: 55,
      rgb: r.violet,
      icon: "bomb",
      bomb: 1,
    },
    {
      id: "s_bomb3",
      name: "달빛 폭탄 3개",
      desc: "한꺼번에 사면 더 싸요",
      base: 145,
      rgb: r.violet,
      icon: "bomb",
      bomb: 3,
    },
    {
      id: "s_set",
      name: "보급 세트",
      desc: "회복약 2개와 폭탄 1개",
      base: 120,
      rgb: r.gold,
      icon: "potion",
      potion: 2,
      bomb: 1,
    },
    {
      id: "s_repair1",
      name: "방패 수리",
      desc: `내구도 +${he} · 든 방패를 고쳐요`,
      base: 35,
      rgb: r.gold,
      icon: "repair",
      repair: 1,
    },
    {
      id: "s_repair2",
      name: "방패 정비",
      desc: `내구도 +${he * 2} · 든 방패를 크게 고쳐요`,
      base: 65,
      rgb: r.gold,
      icon: "repair",
      repair: 2,
    },
    {
      id: "s_sword1",
      name: "칼 수리",
      desc: `내구도 +${_t} · 든 칼이나 부러진 칼을 고쳐요`,
      base: 45,
      rgb: r.cyan,
      icon: "sword",
      sword: 1,
    },
    {
      id: "s_sword2",
      name: "칼 정비",
      desc: `내구도 +${_t * 2} · 칼을 크게 고쳐요`,
      base: 80,
      rgb: r.cyan,
      icon: "sword",
      sword: 2,
    },
    {
      id: "s_herb",
      name: "약초 꾸러미",
      desc: "약초 6개",
      base: 50,
      rgb: r.green,
      icon: "herb",
      mats: { herb: 6 },
    },
    {
      id: "s_dust",
      name: "달빛 가루 꾸러미",
      desc: "달빛 가루 4개",
      base: 70,
      rgb: r.violet,
      icon: "dust",
      mats: { dust: 4 },
    },
    {
      id: "s_scrap",
      name: "쇠조각 꾸러미",
      desc: "쇠조각 6개",
      base: 50,
      rgb: "190,205,225",
      icon: "scrap",
      mats: { scrap: 6 },
    },
    {
      id: "s_cloth",
      name: "천 조각 꾸러미",
      desc: "천 조각 4개",
      base: 40,
      rgb: "255,170,215",
      icon: "cloth",
      mats: { cloth: 4 },
    },
  ],
  uE = {
    witch: ["s_potion1", "s_potion3", "s_bomb1", "s_set", "s_herb", "s_dust"],
    smith: [
      "s_sword1",
      "s_sword2",
      "s_repair1",
      "s_repair2",
      "s_scrap",
      "s_cloth",
    ],
  },
  Eg = (t) => dE.find((A) => A.id === t);
function pE(t, A, e) {
  const C = VA(t.shield);
  return A.repair && t.dur >= C.max
    ? "방패가 멀쩡해요"
    : A.sword && !ve(t, e)
      ? "칼이 멀쩡해요"
      : A.potion && !A.bomb && t.potion >= wA
        ? `회복약은 ${wA}개까지 들 수 있어요`
        : A.bomb && !A.potion && t.bomb >= wA
          ? `폭탄은 ${wA}개까지 들 수 있어요`
          : A.potion && A.bomb && t.potion >= wA && t.bomb >= wA
            ? "회복약과 폭탄이 가득해요"
            : A.mats && dA.every((g) => !A.mats[g] || t.mats[g] >= $A)
              ? `재료는 ${$A}개까지 들 수 있어요`
              : "";
}
function mE(t, A, e) {
  let C;
  if (
    (A.sword && (C = Ai(t, e, _t * A.sword).sword),
    A.potion && (t.potion = Math.min(wA, t.potion + A.potion)),
    A.bomb && (t.bomb = Math.min(wA, t.bomb + A.bomb)),
    A.repair)
  ) {
    const g = VA(t.shield);
    t.dur = Math.min(g.max, t.dur + he * A.repair);
  }
  if (A.mats)
    for (const g of dA)
      A.mats[g] && (t.mats[g] = Math.min($A, t.mats[g] + A.mats[g]));
  return { msg: `「${A.name}」 구매 완료!`, sword: C };
}
function bE(t, A, e) {
  const C = [],
    g = (s, i, B, E) => {
      const I = fE();
      C.push({
        kind: s,
        id: i,
        disc: I,
        base: B,
        price: Math.max(1, Math.round(B * (1 - I))),
        bought: !1,
        lv: E,
      });
    };
  if (t === "smith")
    for (const s of Ng(
      Et.filter((i) => i.price > 0 && !A.includes(i.id)),
    ).slice(0, 6))
      g("sword", s.id, s.price);
  else
    for (const s of Ng(et.filter((i) => (e[i.id] || 0) < i.max)).slice(0, 6))
      g("perk", s.id, IE(s, e[s.id] || 0), e[s.id] || 0);
  if (!C.length) for (const s of uE[t]) g("supply", s, Eg(s).base);
  return C;
}
function Ft(t, A, e, C, g, s = 0) {
  if (
    (t.save(),
    t.translate(e, C + s),
    t.scale(g / 40, g / 40),
    (t.lineJoin = "round"),
    (t.lineCap = "round"),
    A === "herb")
  ) {
    ((t.strokeStyle = "#2c7d3e"),
      (t.lineWidth = 2.6),
      t.beginPath(),
      t.moveTo(0, 17),
      t.lineTo(0, 2),
      t.stroke());
    for (const [i, B] of [
      [-0.95, 17],
      [0.95, 17],
      [0, 21],
    ])
      (t.save(),
        t.translate(0, 9),
        t.rotate(i),
        (t.fillStyle = i === 0 ? "#8dffa8" : "#58e481"),
        t.beginPath(),
        t.ellipse(0, -B / 2, 6.6, B / 2, 0, 0, M),
        t.fill(),
        (t.strokeStyle = "rgba(18,88,40,.75)"),
        (t.lineWidth = 1.3),
        t.beginPath(),
        t.moveTo(0, 0),
        t.lineTo(0, -B + 2),
        t.stroke(),
        t.restore());
  } else if (A === "scrap") {
    const i = (B, E) => {
      t.beginPath();
      for (let I = 0; I < B.length; I += 2)
        (I ? t.lineTo : t.moveTo).call(t, B[I], B[I + 1]);
      (t.closePath(),
        (t.fillStyle = E),
        t.fill(),
        (t.strokeStyle = "rgba(255,255,255,.55)"),
        (t.lineWidth = 1.4),
        t.stroke());
    };
    (i([-17, 8, -9, -9, 2, -3, -1, 12], "#8fa0b8"),
      i([-2, 12, 3, -14, 15, -6, 13, 11], "#c3d0e4"),
      i([-9, 14, -4, 6, 6, 8, 5, 16], "#6b7a92"));
  } else if (A === "cloth")
    ((t.fillStyle = "#ffb2dc"),
      (t.strokeStyle = "#ff7cc0"),
      (t.lineWidth = 2),
      t.beginPath(),
      t.roundRect(-16, -12, 32, 26, 6),
      t.fill(),
      t.stroke(),
      (t.strokeStyle = "rgba(255,255,255,.7)"),
      t.setLineDash([3, 3]),
      t.beginPath(),
      t.roundRect(-12, -8, 24, 18, 4),
      t.stroke(),
      t.setLineDash([]),
      (t.strokeStyle = "rgba(190,60,140,.55)"),
      t.beginPath(),
      t.moveTo(-16, 2),
      t.quadraticCurveTo(0, 8, 16, 0),
      t.stroke());
  else {
    ((t.fillStyle = "#6a4ad0"),
      t.beginPath(),
      t.moveTo(-15, 15),
      t.quadraticCurveTo(-13, 0, 0, -2),
      t.quadraticCurveTo(13, 0, 15, 15),
      t.closePath(),
      t.fill(),
      (t.fillStyle = "#b99bff"));
    for (const [i, B, E] of [
      [-5, 8, 2.4],
      [4, 5, 3],
      [8, 11, 2],
      [-9, 12, 1.8],
      [0, 12, 2.2],
    ])
      (t.beginPath(), t.arc(i, B, E, 0, M), t.fill());
    ((t.fillStyle = "#fff"),
      t.beginPath(),
      t.moveTo(0, -17),
      t.lineTo(3, -8),
      t.lineTo(12, -5),
      t.lineTo(3, -2),
      t.lineTo(0, 6),
      t.lineTo(-3, -2),
      t.lineTo(-12, -5),
      t.lineTo(-3, -8),
      t.closePath(),
      t.fill());
  }
  t.restore();
}
const ei = (t) => (t === KC.id ? KC : VA(t));
function Ci(t, A, e, C, g, s = !1) {
  const i = ei(A);
  (t.save(),
    t.translate(e, C),
    t.scale(g / 40, g / 40),
    (t.lineJoin = "round"));
  const B = () => {
    (t.beginPath(),
      t.moveTo(-15, -17),
      t.lineTo(15, -17),
      t.lineTo(15, 0),
      t.quadraticCurveTo(15, 12, 0, 19),
      t.quadraticCurveTo(-15, 12, -15, 0),
      t.closePath());
  };
  B();
  const E = t.createLinearGradient(0, -17, 0, 19);
  if (
    (A === "wood"
      ? (E.addColorStop(0, "#c4915a"), E.addColorStop(1, "#7a4c2a"))
      : A === "iron"
        ? (E.addColorStop(0, "#dbe8f5"), E.addColorStop(1, "#7d93ad"))
        : A === "maker"
          ? (E.addColorStop(0, "#fff3b8"), E.addColorStop(1, "#c98a0a"))
          : (E.addColorStop(0, "#c8b0ff"), E.addColorStop(1, "#5a3fb8")),
    (t.fillStyle = E),
    t.fill(),
    (t.strokeStyle = `rgb(${i.rgb})`),
    (t.lineWidth = 3),
    t.stroke(),
    t.save(),
    B(),
    t.clip(),
    (t.strokeStyle = "rgba(255,255,255,.4)"),
    (t.lineWidth = 1.6),
    A === "wood")
  )
    for (const I of [-5, 5])
      (t.beginPath(), t.moveTo(I, -17), t.lineTo(I, 19), t.stroke());
  else if (A === "iron")
    for (const [I, Q] of [
      [-10, -11],
      [10, -11],
      [-10, 2],
      [10, 2],
      [0, 12],
    ])
      ((t.fillStyle = "rgba(255,255,255,.85)"),
        t.beginPath(),
        t.arc(I, Q, 1.9, 0, M),
        t.fill());
  else if (A === "maker") {
    ((t.fillStyle = "rgba(255,255,255,.95)"), t.beginPath());
    for (let I = 0; I < 10; I++) {
      const Q = -Math.PI / 2 + (I * Math.PI) / 5,
        n = I % 2 ? 4.2 : 10;
      (I ? t.lineTo : t.moveTo).call(t, Math.cos(Q) * n, -1 + Math.sin(Q) * n);
    }
    (t.closePath(), t.fill());
  } else
    ((t.fillStyle = "rgba(255,255,255,.92)"),
      t.beginPath(),
      t.arc(0, -1, 8, 0, M),
      t.fill(),
      (t.fillStyle = "#5a3fb8"),
      t.beginPath(),
      t.arc(3.5, -3, 7, 0, M),
      t.fill());
  (t.restore(),
    s &&
      ((t.strokeStyle = "rgba(10,4,24,.95)"),
      (t.lineWidth = 3),
      t.beginPath(),
      t.moveTo(-3, -17),
      t.lineTo(2, -6),
      t.lineTo(-4, 2),
      t.lineTo(3, 12),
      t.lineTo(0, 19),
      t.stroke()),
    t.restore());
}
function rC(t, A, e, C, g) {
  if (
    (t.save(),
    t.translate(e, C),
    t.scale(g / 40, g / 40),
    (t.lineJoin = "round"),
    (t.lineCap = "round"),
    A === "potion")
  )
    ((t.fillStyle = "#ff5a82"),
      (t.strokeStyle = "rgba(255,230,240,.9)"),
      (t.lineWidth = 2.2),
      t.beginPath(),
      t.moveTo(-5, -16),
      t.lineTo(5, -16),
      t.lineTo(5, -7),
      t.quadraticCurveTo(16, -2, 14, 10),
      t.quadraticCurveTo(12, 18, 0, 18),
      t.quadraticCurveTo(-12, 18, -14, 10),
      t.quadraticCurveTo(-16, -2, -5, -7),
      t.closePath(),
      t.fill(),
      t.stroke(),
      (t.fillStyle = "#c9a26a"),
      t.fillRect(-6, -21, 12, 6),
      (t.fillStyle = "rgba(255,255,255,.55)"),
      t.beginPath(),
      t.ellipse(-6, 6, 2.6, 6, 0.3, 0, M),
      t.fill());
  else if (A === "bomb") {
    const s = t.createRadialGradient(-4, 0, 2, 0, 3, 16);
    (s.addColorStop(0, "#d9c6ff"),
      s.addColorStop(1, "#5a3fb8"),
      (t.fillStyle = s),
      t.beginPath(),
      t.arc(0, 4, 14, 0, M),
      t.fill(),
      (t.strokeStyle = "#e8dcff"),
      (t.lineWidth = 2),
      t.stroke(),
      (t.strokeStyle = "#c9a26a"),
      (t.lineWidth = 3),
      t.beginPath(),
      t.moveTo(4, -9),
      t.quadraticCurveTo(10, -16, 14, -14),
      t.stroke(),
      (t.fillStyle = "#ffe27a"),
      t.beginPath(),
      t.arc(15, -15, 3.4, 0, M),
      t.fill());
  } else
    ((t.strokeStyle = `rgb(${r.gold})`),
      (t.lineWidth = 4),
      t.beginPath(),
      t.moveTo(-14, 14),
      t.lineTo(8, -8),
      t.stroke(),
      (t.fillStyle = "#d9e2f0"),
      t.beginPath(),
      t.roundRect(4, -18, 14, 12, 3),
      t.fill(),
      (t.strokeStyle = "#7d93ad"),
      (t.lineWidth = 2),
      t.stroke());
  t.restore();
}
class Xg {
  el;
  shown = !1;
  constructor(A, e, C, g) {
    const s = document.createElement("input");
    ((s.type = "text"),
      (s.maxLength = e.maxLen),
      (s.autocomplete = "off"),
      (s.spellcheck = !1),
      s.setAttribute("aria-label", e.label),
      s.setAttribute("autocapitalize", "off"));
    const i = s.style;
    ((i.position = "fixed"),
      (i.display = "none"),
      (i.zIndex = "5"),
      (i.boxSizing = "border-box"),
      (i.background = "rgba(8,4,28,.82)"),
      (i.border = "2px solid #8f7cff"),
      (i.color = "#fff"),
      (i.outline = "none"),
      (i.fontWeight = "800"),
      (i.textAlign = e.align ?? "left"),
      (i.letterSpacing = e.upper ? "0.18em" : "0"),
      (i.fontFamily =
        'Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif'),
      s.addEventListener("focus", () => {
        i.borderColor = "#ffd24a";
      }),
      s.addEventListener("blur", () => {
        i.borderColor = "#8f7cff";
      }),
      s.addEventListener("input", () => {
        if (e.upper) {
          const B = s.value
            .toUpperCase()
            .replace(/[^A-Z2-9]/g, "")
            .replace(/[IO]/g, "");
          B !== s.value && (s.value = B);
        }
        g?.();
      }),
      s.addEventListener("keydown", (B) => {
        B.key === "Enter" && !B.isComposing && (B.preventDefault(), C());
      }),
      A.appendChild(s),
      (this.el = s));
  }
  get value() {
    return this.el.value;
  }
  set value(A) {
    this.el.value = A;
  }
  focus() {
    this.shown && this.el.focus();
  }
  place(A, e, C, g, s) {
    const i = A.getBoundingClientRect(),
      B = i.width / c,
      E = this.el.style;
    ((E.display = "block"),
      (E.left = `${i.left + e * B}px`),
      (E.top = `${i.top + C * B}px`),
      (E.width = `${g * B}px`),
      (E.height = `${s * B}px`),
      (E.fontSize = `${Math.round(s * 0.46 * B)}px`),
      (E.borderRadius = `${Math.round(14 * B)}px`),
      (E.padding = `0 ${Math.round(16 * B)}px`),
      (this.shown = !0));
  }
  hide() {
    this.shown &&
      ((this.shown = !1),
      (this.el.style.display = "none"),
      document.activeElement === this.el && this.el.blur());
  }
  remove() {
    this.el.remove();
  }
}
const qg = 1500,
  KA = '"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif';
class Gg {
  parts = Array.from({ length: qg }, () => ({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    life: 0,
    max: 1,
    size: 1,
    rgb: "255,255,255",
    drag: 0,
    gy: 0,
    line: !1,
    shrink: !0,
  }));
  pi = 0;
  rings = [];
  bolts = [];
  texts = [];
  trauma = 0;
  flashA = 0;
  flashRgb = "255,255,255";
  density = 1;
  clear() {
    for (const A of this.parts) A.life = 0;
    ((this.rings.length = 0),
      (this.bolts.length = 0),
      (this.texts.length = 0),
      (this.trauma = 0),
      (this.flashA = 0));
  }
  emit(A, e, C, g, s, i, B, E = 0, I = 0, Q = !1, n = !0) {
    const o = this.parts[this.pi++ % qg];
    ((o.x = A),
      (o.y = e),
      (o.vx = C),
      (o.vy = g),
      (o.life = s),
      (o.max = s),
      (o.size = i),
      (o.rgb = B),
      (o.drag = E),
      (o.gy = I),
      (o.line = Q),
      (o.shrink = n));
  }
  burst(A, e, C, g, s, i, B, E = !1, I = 2.2) {
    g = Math.ceil(g * this.density);
    for (let Q = 0; Q < g; Q++) {
      const n = u(0, M),
        o = s * u(0.2, 1);
      this.emit(
        A,
        e,
        Math.cos(n) * o,
        Math.sin(n) * o,
        i * u(0.6, 1.2),
        B * u(0.6, 1.2),
        C,
        I,
        0,
        E,
      );
    }
  }
  ring(A, e, C, g, s, i, B = 4) {
    this.rings.push({
      x: A,
      y: e,
      r0: C,
      r1: g,
      life: s,
      max: s,
      rgb: i,
      w: B,
    });
  }
  bolt(A, e, C, g, s, i = 0.25, B = 3) {
    const E = Math.hypot(C - A, g - e),
      I = Math.max(3, Math.floor(E / 22)),
      Q = -(g - e) / E,
      n = (C - A) / E,
      o = [A, e];
    for (let l = 1; l < I; l++) {
      const a = l / I,
        h = u(-1, 1) * 22 * Math.sin(a * Math.PI);
      o.push(A + (C - A) * a + Q * h, e + (g - e) * a + n * h);
    }
    (o.push(C, g), this.bolts.push({ pts: o, life: i, max: i, rgb: s, w: B }));
  }
  text(A, e, C, g, s = 20) {
    (this.texts.length > 90 && this.texts.shift(),
      this.texts.push({
        x: A + u(-8, 8),
        y: e,
        life: 0.8,
        max: 0.8,
        size: s,
        color: g,
        str: C,
      }));
  }
  shake(A) {
    this.trauma = Math.min(1, this.trauma + A);
  }
  flash(A, e) {
    ((this.flashRgb = A), (this.flashA = Math.max(this.flashA, e)));
  }
  shakeOffset() {
    const A = this.trauma * this.trauma * 20;
    return { x: u(-A, A), y: u(-A, A) };
  }
  update(A) {
    for (const e of this.parts) {
      if (e.life <= 0) continue;
      e.life -= A;
      const C = Math.max(0, 1 - e.drag * A);
      ((e.vx *= C),
        (e.vy *= C),
        (e.vy += e.gy * A),
        (e.x += e.vx * A),
        (e.y += e.vy * A));
    }
    for (let e = this.rings.length - 1; e >= 0; e--)
      (this.rings[e].life -= A) <= 0 && this.rings.splice(e, 1);
    for (let e = this.bolts.length - 1; e >= 0; e--)
      (this.bolts[e].life -= A) <= 0 && this.bolts.splice(e, 1);
    for (let e = this.texts.length - 1; e >= 0; e--) {
      const C = this.texts[e];
      ((C.life -= A), (C.y -= 46 * A), C.life <= 0 && this.texts.splice(e, 1));
    }
    ((this.trauma = Math.max(0, this.trauma - A * 1.6)),
      (this.flashA = Math.max(0, this.flashA - A * 2.2)));
  }
  drawAdd(A) {
    A.lineCap = "round";
    for (const e of this.parts) {
      if (e.life <= 0) continue;
      const C = e.life / e.max;
      if (e.line)
        ((A.globalAlpha = Math.min(1, C * 1.4)),
          (A.strokeStyle = `rgb(${e.rgb})`),
          (A.lineWidth = e.size * (e.shrink ? C : 1) * 0.6 + 0.6),
          A.beginPath(),
          A.moveTo(e.x, e.y),
          A.lineTo(e.x - e.vx * 0.045, e.y - e.vy * 0.045),
          A.stroke());
      else {
        const g = e.size * (e.shrink ? 0.35 + 0.65 * C : 1) * 2.4;
        ((A.globalAlpha = Math.min(1, C * 1.5)),
          A.drawImage(dt(e.rgb), e.x - g, e.y - g, g * 2, g * 2));
      }
    }
    for (const e of this.rings) {
      const C = 1 - e.life / e.max,
        g = 1 - (1 - C) * (1 - C) * (1 - C);
      ((A.globalAlpha = (1 - C) * 0.9),
        (A.strokeStyle = `rgb(${e.rgb})`),
        (A.lineWidth = e.w * (1 - C * 0.7) + 1),
        A.beginPath(),
        A.arc(e.x, e.y, e.r0 + (e.r1 - e.r0) * g, 0, M),
        A.stroke());
    }
    for (const e of this.bolts) {
      const C = e.life / e.max;
      (A.beginPath(), A.moveTo(e.pts[0], e.pts[1]));
      for (let g = 2; g < e.pts.length; g += 2)
        A.lineTo(e.pts[g], e.pts[g + 1]);
      ((A.globalAlpha = C * 0.35),
        (A.strokeStyle = `rgb(${e.rgb})`),
        (A.lineWidth = e.w * 5),
        A.stroke(),
        (A.globalAlpha = C),
        (A.strokeStyle = "#fff"),
        (A.lineWidth = e.w),
        A.stroke());
    }
    A.globalAlpha = 1;
  }
  drawText(A) {
    ((A.textAlign = "center"),
      (A.textBaseline = "middle"),
      (A.lineJoin = "round"));
    for (const e of this.texts) {
      const C = e.life / e.max,
        g = 1 + Math.max(0, C - 0.85) * 5;
      ((A.globalAlpha = Math.min(1, C * 2)),
        (A.font = `900 ${e.size * g}px ${KA}`),
        (A.lineWidth = 4),
        (A.strokeStyle = "rgba(10,5,30,.9)"),
        A.strokeText(e.str, e.x, e.y),
        (A.fillStyle = e.color),
        A.fillText(e.str, e.x, e.y));
    }
    A.globalAlpha = 1;
  }
}
const gi = () => window.dalmuriDesktop,
  si = () => navigator.keyboard;
let zC = !1,
  jg = !1;
const Ig = new Map(),
  uC = () => Ig.forEach((t) => t());
function yE() {
  try {
    si()
      ?.lock?.(["Escape"])
      ?.catch(() => {});
  } catch {}
}
function vE() {
  try {
    si()?.unlock?.();
  } catch {}
}
function ii() {
  if (jg) return;
  ((jg = !0),
    document.addEventListener("fullscreenchange", () => {
      (document.fullscreenElement || vE(), uC());
    }));
  const t = gi();
  t &&
    (t.onFullscreen((A) => {
      ((zC = A), uC());
    }),
    t.isFullscreen().then(
      (A) => {
        ((zC = A), uC());
      },
      () => {},
    ));
}
function Qg() {
  return zC || !!document.fullscreenElement;
}
function kE(t, A) {
  (ii(), Ig.set(t, A));
}
function wE(t) {
  Ig.delete(t);
}
async function ME(t, A) {
  ii();
  const e = gi();
  if (e)
    try {
      return (await e.setFullscreen(t), !0);
    } catch {
      return !1;
    }
  try {
    return t
      ? document.fullscreenEnabled
        ? (await A.requestFullscreen(), yE(), !0)
        : !1
      : (document.fullscreenElement && (await document.exitFullscreen()), !0);
  } catch {
    return !1;
  }
}
class xE {
  constructor() {
    ((this.encoder = new TextEncoder()),
      (this._pieces = []),
      (this._parts = []));
  }
  append_buffer(A) {
    (this.flush(), this._parts.push(A));
  }
  append(A) {
    this._pieces.push(A);
  }
  flush() {
    if (this._pieces.length > 0) {
      const A = new Uint8Array(this._pieces);
      (this._parts.push(A), (this._pieces = []));
    }
  }
  toArrayBuffer() {
    const A = [];
    for (const e of this._parts) A.push(e);
    return SE(A).buffer;
  }
}
function SE(t) {
  let A = 0;
  for (const g of t) A += g.byteLength;
  const e = new Uint8Array(A);
  let C = 0;
  for (const g of t) {
    const s = new Uint8Array(g.buffer, g.byteOffset, g.byteLength);
    (e.set(s, C), (C += g.byteLength));
  }
  return e;
}
function Bi(t) {
  return new FE(t).unpack();
}
function Ei(t) {
  const A = new TE(),
    e = A.pack(t);
  return e instanceof Promise ? e.then(() => A.getBuffer()) : A.getBuffer();
}
class FE {
  constructor(A) {
    ((this.index = 0),
      (this.dataBuffer = A),
      (this.dataView = new Uint8Array(this.dataBuffer)),
      (this.length = this.dataBuffer.byteLength));
  }
  unpack() {
    const A = this.unpack_uint8();
    if (A < 128) return A;
    if ((A ^ 224) < 32) return (A ^ 224) - 32;
    let e;
    if ((e = A ^ 160) <= 15) return this.unpack_raw(e);
    if ((e = A ^ 176) <= 15) return this.unpack_string(e);
    if ((e = A ^ 144) <= 15) return this.unpack_array(e);
    if ((e = A ^ 128) <= 15) return this.unpack_map(e);
    switch (A) {
      case 192:
        return null;
      case 193:
        return;
      case 194:
        return !1;
      case 195:
        return !0;
      case 202:
        return this.unpack_float();
      case 203:
        return this.unpack_double();
      case 204:
        return this.unpack_uint8();
      case 205:
        return this.unpack_uint16();
      case 206:
        return this.unpack_uint32();
      case 207:
        return this.unpack_uint64();
      case 208:
        return this.unpack_int8();
      case 209:
        return this.unpack_int16();
      case 210:
        return this.unpack_int32();
      case 211:
        return this.unpack_int64();
      case 212:
        return;
      case 213:
        return;
      case 214:
        return;
      case 215:
        return;
      case 216:
        return ((e = this.unpack_uint16()), this.unpack_string(e));
      case 217:
        return ((e = this.unpack_uint32()), this.unpack_string(e));
      case 218:
        return ((e = this.unpack_uint16()), this.unpack_raw(e));
      case 219:
        return ((e = this.unpack_uint32()), this.unpack_raw(e));
      case 220:
        return ((e = this.unpack_uint16()), this.unpack_array(e));
      case 221:
        return ((e = this.unpack_uint32()), this.unpack_array(e));
      case 222:
        return ((e = this.unpack_uint16()), this.unpack_map(e));
      case 223:
        return ((e = this.unpack_uint32()), this.unpack_map(e));
    }
  }
  unpack_uint8() {
    const A = this.dataView[this.index] & 255;
    return (this.index++, A);
  }
  unpack_uint16() {
    const A = this.read(2),
      e = (A[0] & 255) * 256 + (A[1] & 255);
    return ((this.index += 2), e);
  }
  unpack_uint32() {
    const A = this.read(4),
      e = ((A[0] * 256 + A[1]) * 256 + A[2]) * 256 + A[3];
    return ((this.index += 4), e);
  }
  unpack_uint64() {
    const A = this.read(8),
      e =
        ((((((A[0] * 256 + A[1]) * 256 + A[2]) * 256 + A[3]) * 256 + A[4]) *
          256 +
          A[5]) *
          256 +
          A[6]) *
          256 +
        A[7];
    return ((this.index += 8), e);
  }
  unpack_int8() {
    const A = this.unpack_uint8();
    return A < 128 ? A : A - 256;
  }
  unpack_int16() {
    const A = this.unpack_uint16();
    return A < 32768 ? A : A - 65536;
  }
  unpack_int32() {
    const A = this.unpack_uint32();
    return A < 2 ** 31 ? A : A - 2 ** 32;
  }
  unpack_int64() {
    const A = this.unpack_uint64();
    return A < 2 ** 63 ? A : A - 2 ** 64;
  }
  unpack_raw(A) {
    if (this.length < this.index + A)
      throw new Error(
        `BinaryPackFailure: index is out of range ${this.index} ${A} ${this.length}`,
      );
    const e = this.dataBuffer.slice(this.index, this.index + A);
    return ((this.index += A), e);
  }
  unpack_string(A) {
    const e = this.read(A);
    let C = 0,
      g = "",
      s,
      i;
    for (; C < A; )
      ((s = e[C]),
        s < 160
          ? ((i = s), C++)
          : (s ^ 192) < 32
            ? ((i = ((s & 31) << 6) | (e[C + 1] & 63)), (C += 2))
            : (s ^ 224) < 16
              ? ((i =
                  ((s & 15) << 12) | ((e[C + 1] & 63) << 6) | (e[C + 2] & 63)),
                (C += 3))
              : ((i =
                  ((s & 7) << 18) |
                  ((e[C + 1] & 63) << 12) |
                  ((e[C + 2] & 63) << 6) |
                  (e[C + 3] & 63)),
                (C += 4)),
        (g += String.fromCodePoint(i)));
    return ((this.index += A), g);
  }
  unpack_array(A) {
    const e = new Array(A);
    for (let C = 0; C < A; C++) e[C] = this.unpack();
    return e;
  }
  unpack_map(A) {
    const e = {};
    for (let C = 0; C < A; C++) {
      const g = this.unpack();
      e[g] = this.unpack();
    }
    return e;
  }
  unpack_float() {
    const A = this.unpack_uint32(),
      e = A >> 31,
      C = ((A >> 23) & 255) - 127,
      g = (A & 8388607) | 8388608;
    return (e === 0 ? 1 : -1) * g * 2 ** (C - 23);
  }
  unpack_double() {
    const A = this.unpack_uint32(),
      e = this.unpack_uint32(),
      C = A >> 31,
      g = ((A >> 20) & 2047) - 1023,
      i = ((A & 1048575) | 1048576) * 2 ** (g - 20) + e * 2 ** (g - 52);
    return (C === 0 ? 1 : -1) * i;
  }
  read(A) {
    const e = this.index;
    if (e + A <= this.length) return this.dataView.subarray(e, e + A);
    throw new Error("BinaryPackFailure: read index out of range");
  }
}
class TE {
  getBuffer() {
    return this._bufferBuilder.toArrayBuffer();
  }
  pack(A) {
    if (typeof A == "string") this.pack_string(A);
    else if (typeof A == "number")
      Math.floor(A) === A ? this.pack_integer(A) : this.pack_double(A);
    else if (typeof A == "boolean")
      A === !0
        ? this._bufferBuilder.append(195)
        : A === !1 && this._bufferBuilder.append(194);
    else if (A === void 0) this._bufferBuilder.append(192);
    else if (typeof A == "object")
      if (A === null) this._bufferBuilder.append(192);
      else {
        const e = A.constructor;
        if (A instanceof Array) {
          const C = this.pack_array(A);
          if (C instanceof Promise)
            return C.then(() => this._bufferBuilder.flush());
        } else if (A instanceof ArrayBuffer) this.pack_bin(new Uint8Array(A));
        else if ("BYTES_PER_ELEMENT" in A) {
          const C = A;
          this.pack_bin(new Uint8Array(C.buffer, C.byteOffset, C.byteLength));
        } else if (A instanceof Date) this.pack_string(A.toString());
        else {
          if (A instanceof Blob)
            return A.arrayBuffer().then((C) => {
              (this.pack_bin(new Uint8Array(C)), this._bufferBuilder.flush());
            });
          if (e == Object || e.toString().startsWith("class")) {
            const C = this.pack_object(A);
            if (C instanceof Promise)
              return C.then(() => this._bufferBuilder.flush());
          } else throw new Error(`Type "${e.toString()}" not yet supported`);
        }
      }
    else throw new Error(`Type "${typeof A}" not yet supported`);
    this._bufferBuilder.flush();
  }
  pack_bin(A) {
    const e = A.length;
    if (e <= 15) this.pack_uint8(160 + e);
    else if (e <= 65535) (this._bufferBuilder.append(218), this.pack_uint16(e));
    else if (e <= 4294967295)
      (this._bufferBuilder.append(219), this.pack_uint32(e));
    else throw new Error("Invalid length");
    this._bufferBuilder.append_buffer(A);
  }
  pack_string(A) {
    const e = this._textEncoder.encode(A),
      C = e.length;
    if (C <= 15) this.pack_uint8(176 + C);
    else if (C <= 65535) (this._bufferBuilder.append(216), this.pack_uint16(C));
    else if (C <= 4294967295)
      (this._bufferBuilder.append(217), this.pack_uint32(C));
    else throw new Error("Invalid length");
    this._bufferBuilder.append_buffer(e);
  }
  pack_array(A) {
    const e = A.length;
    if (e <= 15) this.pack_uint8(144 + e);
    else if (e <= 65535) (this._bufferBuilder.append(220), this.pack_uint16(e));
    else if (e <= 4294967295)
      (this._bufferBuilder.append(221), this.pack_uint32(e));
    else throw new Error("Invalid length");
    const C = (g) => {
      if (g < e) {
        const s = this.pack(A[g]);
        return s instanceof Promise ? s.then(() => C(g + 1)) : C(g + 1);
      }
    };
    return C(0);
  }
  pack_integer(A) {
    if (A >= -32 && A <= 127) this._bufferBuilder.append(A & 255);
    else if (A >= 0 && A <= 255)
      (this._bufferBuilder.append(204), this.pack_uint8(A));
    else if (A >= -128 && A <= 127)
      (this._bufferBuilder.append(208), this.pack_int8(A));
    else if (A >= 0 && A <= 65535)
      (this._bufferBuilder.append(205), this.pack_uint16(A));
    else if (A >= -32768 && A <= 32767)
      (this._bufferBuilder.append(209), this.pack_int16(A));
    else if (A >= 0 && A <= 4294967295)
      (this._bufferBuilder.append(206), this.pack_uint32(A));
    else if (A >= -2147483648 && A <= 2147483647)
      (this._bufferBuilder.append(210), this.pack_int32(A));
    else if (A >= -9223372036854776e3 && A <= 9223372036854776e3)
      (this._bufferBuilder.append(211), this.pack_int64(A));
    else if (A >= 0 && A <= 18446744073709552e3)
      (this._bufferBuilder.append(207), this.pack_uint64(A));
    else throw new Error("Invalid integer");
  }
  pack_double(A) {
    let e = 0;
    A < 0 && ((e = 1), (A = -A));
    const C = Math.floor(Math.log(A) / Math.LN2),
      g = A / 2 ** C - 1,
      s = Math.floor(g * 2 ** 52),
      i = 2 ** 32,
      B = (e << 31) | ((C + 1023) << 20) | ((s / i) & 1048575),
      E = s % i;
    (this._bufferBuilder.append(203), this.pack_int32(B), this.pack_int32(E));
  }
  pack_object(A) {
    const e = Object.keys(A),
      C = e.length;
    if (C <= 15) this.pack_uint8(128 + C);
    else if (C <= 65535) (this._bufferBuilder.append(222), this.pack_uint16(C));
    else if (C <= 4294967295)
      (this._bufferBuilder.append(223), this.pack_uint32(C));
    else throw new Error("Invalid length");
    const g = (s) => {
      if (s < e.length) {
        const i = e[s];
        if (A.hasOwnProperty(i)) {
          this.pack(i);
          const B = this.pack(A[i]);
          if (B instanceof Promise) return B.then(() => g(s + 1));
        }
        return g(s + 1);
      }
    };
    return g(0);
  }
  pack_uint8(A) {
    this._bufferBuilder.append(A);
  }
  pack_uint16(A) {
    (this._bufferBuilder.append(A >> 8), this._bufferBuilder.append(A & 255));
  }
  pack_uint32(A) {
    const e = A & 4294967295;
    (this._bufferBuilder.append((e & 4278190080) >>> 24),
      this._bufferBuilder.append((e & 16711680) >>> 16),
      this._bufferBuilder.append((e & 65280) >>> 8),
      this._bufferBuilder.append(e & 255));
  }
  pack_uint64(A) {
    const e = A / 4294967296,
      C = A % 2 ** 32;
    (this._bufferBuilder.append((e & 4278190080) >>> 24),
      this._bufferBuilder.append((e & 16711680) >>> 16),
      this._bufferBuilder.append((e & 65280) >>> 8),
      this._bufferBuilder.append(e & 255),
      this._bufferBuilder.append((C & 4278190080) >>> 24),
      this._bufferBuilder.append((C & 16711680) >>> 16),
      this._bufferBuilder.append((C & 65280) >>> 8),
      this._bufferBuilder.append(C & 255));
  }
  pack_int8(A) {
    this._bufferBuilder.append(A & 255);
  }
  pack_int16(A) {
    (this._bufferBuilder.append((A & 65280) >> 8),
      this._bufferBuilder.append(A & 255));
  }
  pack_int32(A) {
    (this._bufferBuilder.append((A >>> 24) & 255),
      this._bufferBuilder.append((A & 16711680) >>> 16),
      this._bufferBuilder.append((A & 65280) >>> 8),
      this._bufferBuilder.append(A & 255));
  }
  pack_int64(A) {
    const e = Math.floor(A / 4294967296),
      C = A % 2 ** 32;
    (this._bufferBuilder.append((e & 4278190080) >>> 24),
      this._bufferBuilder.append((e & 16711680) >>> 16),
      this._bufferBuilder.append((e & 65280) >>> 8),
      this._bufferBuilder.append(e & 255),
      this._bufferBuilder.append((C & 4278190080) >>> 24),
      this._bufferBuilder.append((C & 16711680) >>> 16),
      this._bufferBuilder.append((C & 65280) >>> 8),
      this._bufferBuilder.append(C & 255));
  }
  constructor() {
    ((this._bufferBuilder = new xE()), (this._textEncoder = new TextEncoder()));
  }
}
let Ii = !0,
  Qi = !0;
function ne(t, A, e) {
  const C = t.match(A);
  return C && C.length >= e && parseFloat(C[e], 10);
}
function Dt(t, A, e) {
  if (!t.RTCPeerConnection) return;
  if (
    !Object.getOwnPropertyDescriptor(EventTarget.prototype, "addEventListener")
      .writable
  ) {
    ng("Unable to polyfill events");
    return;
  }
  const g = t.RTCPeerConnection.prototype,
    s = g.addEventListener;
  g.addEventListener = function (B, E) {
    if (B !== A) return s.apply(this, arguments);
    const I = (Q) => {
      const n = e(Q);
      n && (E.handleEvent ? E.handleEvent(n) : E(n));
    };
    return (
      (this._eventMap = this._eventMap || {}),
      this._eventMap[A] || (this._eventMap[A] = new Map()),
      this._eventMap[A].set(E, I),
      s.apply(this, [B, I])
    );
  };
  const i = g.removeEventListener;
  ((g.removeEventListener = function (B, E) {
    if (B !== A || !this._eventMap || !this._eventMap[A])
      return i.apply(this, arguments);
    if (!this._eventMap[A].has(E)) return i.apply(this, arguments);
    const I = this._eventMap[A].get(E);
    return (
      this._eventMap[A].delete(E),
      this._eventMap[A].size === 0 && delete this._eventMap[A],
      Object.keys(this._eventMap).length === 0 && delete this._eventMap,
      i.apply(this, [B, I])
    );
  }),
    Object.defineProperty(g, "on" + A, {
      get() {
        return this["_on" + A];
      },
      set(B) {
        (this["_on" + A] &&
          (this.removeEventListener(A, this["_on" + A]),
          delete this["_on" + A]),
          B && this.addEventListener(A, (this["_on" + A] = B)));
      },
      enumerable: !0,
      configurable: !0,
    }));
}
function RE(t) {
  return typeof t != "boolean"
    ? new Error("Argument type: " + typeof t + ". Please use a boolean.")
    : ((Ii = t),
      t ? "adapter.js logging disabled" : "adapter.js logging enabled");
}
function DE(t) {
  return typeof t != "boolean"
    ? new Error("Argument type: " + typeof t + ". Please use a boolean.")
    : ((Qi = !t),
      "adapter.js deprecation warnings " + (t ? "disabled" : "enabled"));
}
function ng() {
  if (typeof window == "object") {
    if (Ii) return;
    typeof console < "u" &&
      typeof console.log == "function" &&
      console.log.apply(console, arguments);
  }
}
function og(t, A) {
  Qi && console.warn(t + " is deprecated, please use " + A + " instead.");
}
function LE(t) {
  const A = { browser: null, version: null };
  if (typeof t > "u" || !t.navigator || !t.navigator.userAgent)
    return ((A.browser = "Not a browser."), A);
  const { navigator: e } = t;
  if (e.userAgentData && e.userAgentData.brands) {
    const C = e.userAgentData.brands.find((g) => g.brand === "Chromium");
    if (C) {
      const g = parseInt(C.version, 10);
      if (g >= 90) return { browser: "chrome", version: g };
    }
  }
  if (e.mozGetUserMedia)
    ((A.browser = "firefox"),
      (A.version = parseInt(ne(e.userAgent, /Firefox\/(\d+)\./, 1))));
  else if (
    e.webkitGetUserMedia ||
    (t.isSecureContext === !1 && t.webkitRTCPeerConnection)
  )
    ((A.browser = "chrome"),
      (A.version =
        parseInt(ne(e.userAgent, /Chrom(e|ium)\/(\d+)\./, 2)) || null));
  else if (t.RTCPeerConnection && e.userAgent.match(/AppleWebKit\/(\d+)\./))
    ((A.browser = "safari"),
      (A.version = parseInt(ne(e.userAgent, /AppleWebKit\/(\d+)\./, 1))),
      (A.supportsUnifiedPlan =
        t.RTCRtpTransceiver &&
        "currentDirection" in t.RTCRtpTransceiver.prototype),
      (A._safariVersion = ne(e.userAgent, /Version\/(\d+(\.?\d+))/, 1)));
  else return ((A.browser = "Not a supported browser."), A);
  return A;
}
function Zg(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function ni(t) {
  return Zg(t)
    ? Object.keys(t).reduce(function (A, e) {
        const C = Zg(t[e]),
          g = C ? ni(t[e]) : t[e],
          s = C && !Object.keys(g).length;
        return g === void 0 || s ? A : Object.assign(A, { [e]: g });
      }, {})
    : t;
}
function HC(t, A, e) {
  !A ||
    e.has(A.id) ||
    (e.set(A.id, A),
    Object.keys(A).forEach((C) => {
      C.endsWith("Id")
        ? HC(t, t.get(A[C]), e)
        : C.endsWith("Ids") &&
          A[C].forEach((g) => {
            HC(t, t.get(g), e);
          });
    }));
}
function _g(t, A, e) {
  const C = e ? "outbound-rtp" : "inbound-rtp",
    g = new Map();
  if (A === null) return g;
  const s = [];
  return (
    t.forEach((i) => {
      i.type === "track" && i.trackIdentifier === A.id && s.push(i);
    }),
    s.forEach((i) => {
      t.forEach((B) => {
        B.type === C && B.trackId === i.id && HC(t, B, g);
      });
    }),
    g
  );
}
const $g = ng;
function oi(t, A) {
  if (A.version >= 64) return;
  const e = t && t.navigator;
  if (!e.mediaDevices) return;
  const C = function (B) {
      if (typeof B != "object" || B.mandatory || B.optional) return B;
      const E = {};
      return (
        Object.keys(B).forEach((I) => {
          if (I === "require" || I === "advanced" || I === "mediaSource")
            return;
          const Q = typeof B[I] == "object" ? B[I] : { ideal: B[I] };
          Q.exact !== void 0 &&
            typeof Q.exact == "number" &&
            (Q.min = Q.max = Q.exact);
          const n = function (o, l) {
            return o
              ? o + l.charAt(0).toUpperCase() + l.slice(1)
              : l === "deviceId"
                ? "sourceId"
                : l;
          };
          if (Q.ideal !== void 0) {
            E.optional = E.optional || [];
            let o = {};
            typeof Q.ideal == "number"
              ? ((o[n("min", I)] = Q.ideal),
                E.optional.push(o),
                (o = {}),
                (o[n("max", I)] = Q.ideal),
                E.optional.push(o))
              : ((o[n("", I)] = Q.ideal), E.optional.push(o));
          }
          Q.exact !== void 0 && typeof Q.exact != "number"
            ? ((E.mandatory = E.mandatory || {}),
              (E.mandatory[n("", I)] = Q.exact))
            : ["min", "max"].forEach((o) => {
                Q[o] !== void 0 &&
                  ((E.mandatory = E.mandatory || {}),
                  (E.mandatory[n(o, I)] = Q[o]));
              });
        }),
        B.advanced && (E.optional = (E.optional || []).concat(B.advanced)),
        E
      );
    },
    g = function (B, E) {
      if (A.version >= 61) return E(B);
      if (
        ((B = JSON.parse(JSON.stringify(B))), B && typeof B.audio == "object")
      ) {
        const I = function (Q, n, o) {
          n in Q && !(o in Q) && ((Q[o] = Q[n]), delete Q[n]);
        };
        ((B = JSON.parse(JSON.stringify(B))),
          I(B.audio, "autoGainControl", "googAutoGainControl"),
          I(B.audio, "noiseSuppression", "googNoiseSuppression"),
          (B.audio = C(B.audio)));
      }
      if (B && typeof B.video == "object") {
        let I = B.video.facingMode;
        I = I && (typeof I == "object" ? I : { ideal: I });
        const Q = A.version < 66;
        if (
          I &&
          (I.exact === "user" ||
            I.exact === "environment" ||
            I.ideal === "user" ||
            I.ideal === "environment") &&
          !(
            e.mediaDevices.getSupportedConstraints &&
            e.mediaDevices.getSupportedConstraints().facingMode &&
            !Q
          )
        ) {
          delete B.video.facingMode;
          let n;
          if (
            (I.exact === "environment" || I.ideal === "environment"
              ? (n = ["back", "rear"])
              : (I.exact === "user" || I.ideal === "user") && (n = ["front"]),
            n)
          )
            return e.mediaDevices.enumerateDevices().then((o) => {
              o = o.filter((a) => a.kind === "videoinput");
              let l = o.find((a) =>
                n.some((h) => a.label.toLowerCase().includes(h)),
              );
              return (
                !l && o.length && n.includes("back") && (l = o[o.length - 1]),
                l &&
                  (B.video.deviceId = I.exact
                    ? { exact: l.deviceId }
                    : { ideal: l.deviceId }),
                (B.video = C(B.video)),
                $g("chrome: " + JSON.stringify(B)),
                E(B)
              );
            });
        }
        B.video = C(B.video);
      }
      return ($g("chrome: " + JSON.stringify(B)), E(B));
    },
    s = function (B) {
      return A.version >= 64
        ? B
        : {
            name:
              {
                PermissionDeniedError: "NotAllowedError",
                PermissionDismissedError: "NotAllowedError",
                InvalidStateError: "NotAllowedError",
                DevicesNotFoundError: "NotFoundError",
                ConstraintNotSatisfiedError: "OverconstrainedError",
                TrackStartError: "NotReadableError",
                MediaDeviceFailedDueToShutdown: "NotAllowedError",
                MediaDeviceKillSwitchOn: "NotAllowedError",
                TabCaptureError: "AbortError",
                ScreenCaptureError: "AbortError",
                DeviceCaptureError: "AbortError",
              }[B.name] || B.name,
            message: B.message,
            constraint: B.constraint || B.constraintName,
            toString() {
              return this.name + (this.message && ": ") + this.message;
            },
          };
    },
    i = function (B, E, I) {
      g(B, (Q) => {
        e.webkitGetUserMedia(Q, E, (n) => {
          I && I(s(n));
        });
      });
    };
  if (((e.getUserMedia = i.bind(e)), e.mediaDevices.getUserMedia)) {
    const B = e.mediaDevices.getUserMedia.bind(e.mediaDevices);
    e.mediaDevices.getUserMedia = function (E) {
      return g(E, (I) =>
        B(I).then(
          (Q) => {
            if (
              (I.audio && !Q.getAudioTracks().length) ||
              (I.video && !Q.getVideoTracks().length)
            )
              throw (
                Q.getTracks().forEach((n) => {
                  n.stop();
                }),
                new DOMException("", "NotFoundError")
              );
            return Q;
          },
          (Q) => Promise.reject(s(Q)),
        ),
      );
    };
  }
}
function ri(t) {
  t.MediaStream = t.MediaStream || t.webkitMediaStream;
}
function ai(t, A) {
  if (!(A.version > 102))
    if (
      typeof t == "object" &&
      t.RTCPeerConnection &&
      !("ontrack" in t.RTCPeerConnection.prototype)
    ) {
      Object.defineProperty(t.RTCPeerConnection.prototype, "ontrack", {
        get() {
          return this._ontrack;
        },
        set(C) {
          (this._ontrack && this.removeEventListener("track", this._ontrack),
            this.addEventListener("track", (this._ontrack = C)));
        },
        enumerable: !0,
        configurable: !0,
      });
      const e = t.RTCPeerConnection.prototype.setRemoteDescription;
      t.RTCPeerConnection.prototype.setRemoteDescription = function () {
        return (
          this._ontrackpoly ||
            ((this._ontrackpoly = (g) => {
              (g.stream.addEventListener("addtrack", (s) => {
                let i;
                t.RTCPeerConnection.prototype.getReceivers
                  ? (i = this.getReceivers().find(
                      (E) => E.track && E.track.id === s.track.id,
                    ))
                  : (i = { track: s.track });
                const B = new Event("track");
                ((B.track = s.track),
                  (B.receiver = i),
                  (B.transceiver = { receiver: i }),
                  (B.streams = [g.stream]),
                  this.dispatchEvent(B));
              }),
                g.stream.getTracks().forEach((s) => {
                  let i;
                  t.RTCPeerConnection.prototype.getReceivers
                    ? (i = this.getReceivers().find(
                        (E) => E.track && E.track.id === s.id,
                      ))
                    : (i = { track: s });
                  const B = new Event("track");
                  ((B.track = s),
                    (B.receiver = i),
                    (B.transceiver = { receiver: i }),
                    (B.streams = [g.stream]),
                    this.dispatchEvent(B));
                }));
            }),
            this.addEventListener("addstream", this._ontrackpoly)),
          e.apply(this, arguments)
        );
      };
    } else
      Dt(
        t,
        "track",
        (e) => (
          e.transceiver ||
            Object.defineProperty(e, "transceiver", {
              value: { receiver: e.receiver },
            }),
          e
        ),
      );
}
function li(t) {
  if (
    typeof t == "object" &&
    t.RTCPeerConnection &&
    !("getSenders" in t.RTCPeerConnection.prototype) &&
    "createDTMFSender" in t.RTCPeerConnection.prototype
  ) {
    const A = function (g, s) {
      return {
        track: s,
        get dtmf() {
          return (
            this._dtmf === void 0 &&
              (s.kind === "audio"
                ? (this._dtmf = g.createDTMFSender(s))
                : (this._dtmf = null)),
            this._dtmf
          );
        },
        _pc: g,
      };
    };
    if (!t.RTCPeerConnection.prototype.getSenders) {
      t.RTCPeerConnection.prototype.getSenders = function () {
        return ((this._senders = this._senders || []), this._senders.slice());
      };
      const g = t.RTCPeerConnection.prototype.addTrack;
      t.RTCPeerConnection.prototype.addTrack = function (B, E) {
        let I = g.apply(this, arguments);
        return (I || ((I = A(this, B)), this._senders.push(I)), I);
      };
      const s = t.RTCPeerConnection.prototype.removeTrack;
      t.RTCPeerConnection.prototype.removeTrack = function (B) {
        s.apply(this, arguments);
        const E = this._senders.indexOf(B);
        E !== -1 && this._senders.splice(E, 1);
      };
    }
    const e = t.RTCPeerConnection.prototype.addStream;
    t.RTCPeerConnection.prototype.addStream = function (s) {
      ((this._senders = this._senders || []),
        e.apply(this, [s]),
        s.getTracks().forEach((i) => {
          this._senders.push(A(this, i));
        }));
    };
    const C = t.RTCPeerConnection.prototype.removeStream;
    t.RTCPeerConnection.prototype.removeStream = function (s) {
      ((this._senders = this._senders || []),
        C.apply(this, [s]),
        s.getTracks().forEach((i) => {
          const B = this._senders.find((E) => E.track === i);
          B && this._senders.splice(this._senders.indexOf(B), 1);
        }));
    };
  } else if (
    typeof t == "object" &&
    t.RTCPeerConnection &&
    "getSenders" in t.RTCPeerConnection.prototype &&
    "createDTMFSender" in t.RTCPeerConnection.prototype &&
    t.RTCRtpSender &&
    !("dtmf" in t.RTCRtpSender.prototype)
  ) {
    const A = t.RTCPeerConnection.prototype.getSenders;
    ((t.RTCPeerConnection.prototype.getSenders = function () {
      const C = A.apply(this, []);
      return (C.forEach((g) => (g._pc = this)), C);
    }),
      Object.defineProperty(t.RTCRtpSender.prototype, "dtmf", {
        get() {
          return (
            this._dtmf === void 0 &&
              (this.track.kind === "audio"
                ? (this._dtmf = this._pc.createDTMFSender(this.track))
                : (this._dtmf = null)),
            this._dtmf
          );
        },
      }));
  }
}
function ci(t, A) {
  if (
    A.version >= 67 ||
    !(
      typeof t == "object" &&
      t.RTCPeerConnection &&
      t.RTCRtpSender &&
      t.RTCRtpReceiver
    )
  )
    return;
  if (!("getStats" in t.RTCRtpSender.prototype)) {
    const C = t.RTCPeerConnection.prototype.getSenders;
    C &&
      (t.RTCPeerConnection.prototype.getSenders = function () {
        const i = C.apply(this, []);
        return (i.forEach((B) => (B._pc = this)), i);
      });
    const g = t.RTCPeerConnection.prototype.addTrack;
    (g &&
      (t.RTCPeerConnection.prototype.addTrack = function () {
        const i = g.apply(this, arguments);
        return ((i._pc = this), i);
      }),
      (t.RTCRtpSender.prototype.getStats = function () {
        const i = this;
        return this._pc.getStats().then((B) => _g(B, i.track, !0));
      }));
  }
  if (!("getStats" in t.RTCRtpReceiver.prototype)) {
    const C = t.RTCPeerConnection.prototype.getReceivers;
    (C &&
      (t.RTCPeerConnection.prototype.getReceivers = function () {
        const s = C.apply(this, []);
        return (s.forEach((i) => (i._pc = this)), s);
      }),
      Dt(t, "track", (g) => ((g.receiver._pc = g.srcElement), g)),
      (t.RTCRtpReceiver.prototype.getStats = function () {
        const s = this;
        return this._pc.getStats().then((i) => _g(i, s.track, !1));
      }));
  }
  if (
    !(
      "getStats" in t.RTCRtpSender.prototype &&
      "getStats" in t.RTCRtpReceiver.prototype
    )
  )
    return;
  const e = t.RTCPeerConnection.prototype.getStats;
  t.RTCPeerConnection.prototype.getStats = function () {
    if (arguments.length > 0 && arguments[0] instanceof t.MediaStreamTrack) {
      const g = arguments[0];
      let s, i, B;
      return (
        this.getSenders().forEach((E) => {
          E.track === g && (s ? (B = !0) : (s = E));
        }),
        this.getReceivers().forEach(
          (E) => (E.track === g && (i ? (B = !0) : (i = E)), E.track === g),
        ),
        B || (s && i)
          ? Promise.reject(
              new DOMException(
                "There are more than one sender or receiver for the track.",
                "InvalidAccessError",
              ),
            )
          : s
            ? s.getStats()
            : i
              ? i.getStats()
              : Promise.reject(
                  new DOMException(
                    "There is no sender or receiver for the track.",
                    "InvalidAccessError",
                  ),
                )
      );
    }
    return e.apply(this, arguments);
  };
}
function hi(t) {
  t.RTCPeerConnection.prototype.getLocalStreams = function () {
    return (
      (this._shimmedLocalStreams = this._shimmedLocalStreams || {}),
      Object.keys(this._shimmedLocalStreams).map(
        (i) => this._shimmedLocalStreams[i][0],
      )
    );
  };
  const A = t.RTCPeerConnection.prototype.addTrack;
  t.RTCPeerConnection.prototype.addTrack = function (i, B) {
    if (!B) return A.apply(this, arguments);
    this._shimmedLocalStreams = this._shimmedLocalStreams || {};
    const E = A.apply(this, arguments);
    return (
      this._shimmedLocalStreams[B.id]
        ? this._shimmedLocalStreams[B.id].indexOf(E) === -1 &&
          this._shimmedLocalStreams[B.id].push(E)
        : (this._shimmedLocalStreams[B.id] = [B, E]),
      E
    );
  };
  const e = t.RTCPeerConnection.prototype.addStream;
  t.RTCPeerConnection.prototype.addStream = function (i) {
    ((this._shimmedLocalStreams = this._shimmedLocalStreams || {}),
      i.getTracks().forEach((I) => {
        if (this.getSenders().find((n) => n.track === I))
          throw new DOMException("Track already exists.", "InvalidAccessError");
      }));
    const B = this.getSenders();
    e.apply(this, arguments);
    const E = this.getSenders().filter((I) => B.indexOf(I) === -1);
    this._shimmedLocalStreams[i.id] = [i].concat(E);
  };
  const C = t.RTCPeerConnection.prototype.removeStream;
  t.RTCPeerConnection.prototype.removeStream = function (i) {
    return (
      (this._shimmedLocalStreams = this._shimmedLocalStreams || {}),
      delete this._shimmedLocalStreams[i.id],
      C.apply(this, arguments)
    );
  };
  const g = t.RTCPeerConnection.prototype.removeTrack;
  t.RTCPeerConnection.prototype.removeTrack = function (i) {
    return (
      (this._shimmedLocalStreams = this._shimmedLocalStreams || {}),
      i &&
        Object.keys(this._shimmedLocalStreams).forEach((B) => {
          const E = this._shimmedLocalStreams[B].indexOf(i);
          (E !== -1 && this._shimmedLocalStreams[B].splice(E, 1),
            this._shimmedLocalStreams[B].length === 1 &&
              delete this._shimmedLocalStreams[B]);
        }),
      g.apply(this, arguments)
    );
  };
}
function fi(t, A) {
  if (!t.RTCPeerConnection) return;
  if (t.RTCPeerConnection.prototype.addTrack && A.version >= 65) return hi(t);
  const e = t.RTCPeerConnection.prototype.getLocalStreams;
  t.RTCPeerConnection.prototype.getLocalStreams = function () {
    const Q = e.apply(this);
    return (
      (this._reverseStreams = this._reverseStreams || {}),
      Q.map((n) => this._reverseStreams[n.id])
    );
  };
  const C = t.RTCPeerConnection.prototype.addStream;
  t.RTCPeerConnection.prototype.addStream = function (Q) {
    if (
      ((this._streams = this._streams || {}),
      (this._reverseStreams = this._reverseStreams || {}),
      Q.getTracks().forEach((n) => {
        if (this.getSenders().find((l) => l.track === n))
          throw new DOMException("Track already exists.", "InvalidAccessError");
      }),
      !this._reverseStreams[Q.id])
    ) {
      const n = new t.MediaStream(Q.getTracks());
      ((this._streams[Q.id] = n), (this._reverseStreams[n.id] = Q), (Q = n));
    }
    C.apply(this, [Q]);
  };
  const g = t.RTCPeerConnection.prototype.removeStream;
  ((t.RTCPeerConnection.prototype.removeStream = function (Q) {
    ((this._streams = this._streams || {}),
      (this._reverseStreams = this._reverseStreams || {}),
      g.apply(this, [this._streams[Q.id] || Q]),
      delete this._reverseStreams[
        this._streams[Q.id] ? this._streams[Q.id].id : Q.id
      ],
      delete this._streams[Q.id]);
  }),
    (t.RTCPeerConnection.prototype.addTrack = function (Q, n) {
      if (this.signalingState === "closed")
        throw new DOMException(
          "The RTCPeerConnection's signalingState is 'closed'.",
          "InvalidStateError",
        );
      const o = [].slice.call(arguments, 1);
      if (o.length !== 1 || !o[0].getTracks().find((h) => h === Q))
        throw new DOMException(
          "The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.",
          "NotSupportedError",
        );
      if (this.getSenders().find((h) => h.track === Q))
        throw new DOMException("Track already exists.", "InvalidAccessError");
      ((this._streams = this._streams || {}),
        (this._reverseStreams = this._reverseStreams || {}));
      const a = this._streams[n.id];
      if (a)
        (a.addTrack(Q),
          Promise.resolve().then(() => {
            this.dispatchEvent(new Event("negotiationneeded"));
          }));
      else {
        const h = new t.MediaStream([Q]);
        ((this._streams[n.id] = h),
          (this._reverseStreams[h.id] = n),
          this.addStream(h));
      }
      return this.getSenders().find((h) => h.track === Q);
    }));
  function s(I, Q) {
    let n = Q.sdp;
    return (
      Object.keys(I._reverseStreams || []).forEach((o) => {
        const l = I._reverseStreams[o],
          a = I._streams[l.id];
        n = n.replace(new RegExp(a.id, "g"), l.id);
      }),
      new RTCSessionDescription({ type: Q.type, sdp: n })
    );
  }
  function i(I, Q) {
    let n = Q.sdp;
    return (
      Object.keys(I._reverseStreams || []).forEach((o) => {
        const l = I._reverseStreams[o],
          a = I._streams[l.id];
        n = n.replace(new RegExp(l.id, "g"), a.id);
      }),
      new RTCSessionDescription({ type: Q.type, sdp: n })
    );
  }
  ["createOffer", "createAnswer"].forEach(function (I) {
    const Q = t.RTCPeerConnection.prototype[I],
      n = {
        [I]() {
          const o = arguments;
          return arguments.length && typeof arguments[0] == "function"
            ? Q.apply(this, [
                (a) => {
                  const h = s(this, a);
                  o[0].apply(null, [h]);
                },
                (a) => {
                  o[1] && o[1].apply(null, a);
                },
                arguments[2],
              ])
            : Q.apply(this, arguments).then((a) => s(this, a));
        },
      };
    t.RTCPeerConnection.prototype[I] = n[I];
  });
  const B = t.RTCPeerConnection.prototype.setLocalDescription;
  t.RTCPeerConnection.prototype.setLocalDescription = function () {
    return !arguments.length || !arguments[0].type
      ? B.apply(this, arguments)
      : ((arguments[0] = i(this, arguments[0])), B.apply(this, arguments));
  };
  const E = Object.getOwnPropertyDescriptor(
    t.RTCPeerConnection.prototype,
    "localDescription",
  );
  (Object.defineProperty(t.RTCPeerConnection.prototype, "localDescription", {
    get() {
      const I = E.get.apply(this);
      return I.type === "" ? I : s(this, I);
    },
  }),
    (t.RTCPeerConnection.prototype.removeTrack = function (Q) {
      if (this.signalingState === "closed")
        throw new DOMException(
          "The RTCPeerConnection's signalingState is 'closed'.",
          "InvalidStateError",
        );
      if (!Q._pc)
        throw new DOMException(
          "Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.",
          "TypeError",
        );
      if (!(Q._pc === this))
        throw new DOMException(
          "Sender was not created by this connection.",
          "InvalidAccessError",
        );
      this._streams = this._streams || {};
      let o;
      (Object.keys(this._streams).forEach((l) => {
        this._streams[l].getTracks().find((h) => Q.track === h) &&
          (o = this._streams[l]);
      }),
        o &&
          (o.getTracks().length === 1
            ? this.removeStream(this._reverseStreams[o.id])
            : o.removeTrack(Q.track),
          this.dispatchEvent(new Event("negotiationneeded"))));
    }));
}
function WC(t, A) {
  (!t.RTCPeerConnection &&
    t.webkitRTCPeerConnection &&
    (t.RTCPeerConnection = t.webkitRTCPeerConnection),
    t.RTCPeerConnection &&
      A.version < 53 &&
      [
        "setLocalDescription",
        "setRemoteDescription",
        "addIceCandidate",
      ].forEach(function (e) {
        const C = t.RTCPeerConnection.prototype[e],
          g = {
            [e]() {
              return (
                (arguments[0] = new (
                  e === "addIceCandidate"
                    ? t.RTCIceCandidate
                    : t.RTCSessionDescription
                )(arguments[0])),
                C.apply(this, arguments)
              );
            },
          };
        t.RTCPeerConnection.prototype[e] = g[e];
      }));
}
function di(t, A) {
  A.version > 102 ||
    Dt(t, "negotiationneeded", (e) => {
      const C = e.target;
      if (
        !(
          (A.version < 72 ||
            (C.getConfiguration &&
              C.getConfiguration().sdpSemantics === "plan-b")) &&
          C.signalingState !== "stable"
        )
      )
        return e;
    });
}
const As = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      fixNegotiationNeeded: di,
      shimAddTrackRemoveTrack: fi,
      shimAddTrackRemoveTrackWithNative: hi,
      shimGetSendersWithDtmf: li,
      shimGetUserMedia: oi,
      shimMediaStream: ri,
      shimOnTrack: ai,
      shimPeerConnection: WC,
      shimSenderReceiverGetStats: ci,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function ui(t, A) {
  const e = t && t.navigator;
  if (!e.mediaDevices) return;
  const C = t && t.MediaStreamTrack;
  if (
    ((e.getUserMedia = function (g, s, i) {
      (og("navigator.getUserMedia", "navigator.mediaDevices.getUserMedia"),
        e.mediaDevices.getUserMedia(g).then(s, i));
    }),
    !(
      A.version > 55 &&
      "autoGainControl" in e.mediaDevices.getSupportedConstraints()
    ))
  ) {
    const g = function (i, B, E) {
        B in i && !(E in i) && ((i[E] = i[B]), delete i[B]);
      },
      s = e.mediaDevices.getUserMedia.bind(e.mediaDevices);
    if (
      ((e.mediaDevices.getUserMedia = function (i) {
        return (
          typeof i == "object" &&
            typeof i.audio == "object" &&
            ((i = JSON.parse(JSON.stringify(i))),
            g(i.audio, "autoGainControl", "mozAutoGainControl"),
            g(i.audio, "noiseSuppression", "mozNoiseSuppression")),
          s(i)
        );
      }),
      C && C.prototype.getSettings)
    ) {
      const i = C.prototype.getSettings;
      C.prototype.getSettings = function () {
        const B = i.apply(this, arguments);
        return (
          g(B, "mozAutoGainControl", "autoGainControl"),
          g(B, "mozNoiseSuppression", "noiseSuppression"),
          B
        );
      };
    }
    if (C && C.prototype.applyConstraints) {
      const i = C.prototype.applyConstraints;
      C.prototype.applyConstraints = function (B) {
        return (
          this.kind === "audio" &&
            typeof B == "object" &&
            ((B = JSON.parse(JSON.stringify(B))),
            g(B, "autoGainControl", "mozAutoGainControl"),
            g(B, "noiseSuppression", "mozNoiseSuppression")),
          i.apply(this, [B])
        );
      };
    }
  }
}
function JE(t, A) {
  t.navigator.mediaDevices &&
    ((t.navigator.mediaDevices &&
      "getDisplayMedia" in t.navigator.mediaDevices) ||
      (t.navigator.mediaDevices.getDisplayMedia = function (C) {
        if (!(C && C.video)) {
          const g = new DOMException(
            "getDisplayMedia without video constraints is undefined",
          );
          return ((g.name = "NotFoundError"), (g.code = 8), Promise.reject(g));
        }
        return (
          C.video === !0
            ? (C.video = { mediaSource: A })
            : (C.video.mediaSource = A),
          t.navigator.mediaDevices.getUserMedia(C)
        );
      }));
}
function pi(t) {
  typeof t == "object" &&
    t.RTCTrackEvent &&
    "receiver" in t.RTCTrackEvent.prototype &&
    !("transceiver" in t.RTCTrackEvent.prototype) &&
    Object.defineProperty(t.RTCTrackEvent.prototype, "transceiver", {
      get() {
        return { receiver: this.receiver };
      },
    });
}
function NC(t, A) {
  typeof t != "object" ||
    !(t.RTCPeerConnection || t.mozRTCPeerConnection) ||
    (!t.RTCPeerConnection &&
      t.mozRTCPeerConnection &&
      (t.RTCPeerConnection = t.mozRTCPeerConnection),
    A.version < 53 &&
      [
        "setLocalDescription",
        "setRemoteDescription",
        "addIceCandidate",
      ].forEach(function (e) {
        const C = t.RTCPeerConnection.prototype[e],
          g = {
            [e]() {
              return (
                (arguments[0] = new (
                  e === "addIceCandidate"
                    ? t.RTCIceCandidate
                    : t.RTCSessionDescription
                )(arguments[0])),
                C.apply(this, arguments)
              );
            },
          };
        t.RTCPeerConnection.prototype[e] = g[e];
      }));
}
function mi(t, A) {
  if (
    typeof t != "object" ||
    !(t.RTCPeerConnection || t.mozRTCPeerConnection) ||
    A.version >= 151
  )
    return;
  const e = {
      inboundrtp: "inbound-rtp",
      outboundrtp: "outbound-rtp",
      candidatepair: "candidate-pair",
      localcandidate: "local-candidate",
      remotecandidate: "remote-candidate",
    },
    C = t.RTCPeerConnection.prototype.getStats;
  t.RTCPeerConnection.prototype.getStats = function () {
    const [s, i, B] = arguments;
    return this.signalingState === "closed"
      ? Promise.resolve(new Map())
      : C.apply(this, [s || null])
          .then((E) => {
            if (A.version < 53 && !i)
              try {
                E.forEach((I) => {
                  I.type = e[I.type] || I.type;
                });
              } catch (I) {
                if (I.name !== "TypeError") throw I;
                E.forEach((Q, n) => {
                  E.set(n, Object.assign({}, Q, { type: e[Q.type] || Q.type }));
                });
              }
            return E;
          })
          .then(i, B);
  };
}
function bi(t) {
  if (
    !(typeof t == "object" && t.RTCPeerConnection && t.RTCRtpSender) ||
    (t.RTCRtpSender && "getStats" in t.RTCRtpSender.prototype)
  )
    return;
  const A = t.RTCPeerConnection.prototype.getSenders;
  A &&
    (t.RTCPeerConnection.prototype.getSenders = function () {
      const g = A.apply(this, []);
      return (g.forEach((s) => (s._pc = this)), g);
    });
  const e = t.RTCPeerConnection.prototype.addTrack;
  (e &&
    (t.RTCPeerConnection.prototype.addTrack = function () {
      const g = e.apply(this, arguments);
      return ((g._pc = this), g);
    }),
    (t.RTCRtpSender.prototype.getStats = function () {
      return this.track
        ? this._pc.getStats(this.track)
        : Promise.resolve(new Map());
    }));
}
function yi(t) {
  if (
    !(typeof t == "object" && t.RTCPeerConnection && t.RTCRtpSender) ||
    (t.RTCRtpSender && "getStats" in t.RTCRtpReceiver.prototype)
  )
    return;
  const A = t.RTCPeerConnection.prototype.getReceivers;
  (A &&
    (t.RTCPeerConnection.prototype.getReceivers = function () {
      const C = A.apply(this, []);
      return (C.forEach((g) => (g._pc = this)), C);
    }),
    Dt(t, "track", (e) => ((e.receiver._pc = e.srcElement), e)),
    (t.RTCRtpReceiver.prototype.getStats = function () {
      return this._pc.getStats(this.track);
    }));
}
function vi(t) {
  !t.RTCPeerConnection ||
    "removeStream" in t.RTCPeerConnection.prototype ||
    (t.RTCPeerConnection.prototype.removeStream = function (e) {
      (og("removeStream", "removeTrack"),
        this.getSenders().forEach((C) => {
          C.track && e.getTracks().includes(C.track) && this.removeTrack(C);
        }));
    });
}
function ki(t) {
  t.DataChannel && !t.RTCDataChannel && (t.RTCDataChannel = t.DataChannel);
}
function wi(t, A) {
  if (!(typeof t == "object" && t.RTCPeerConnection) || A.version >= 110)
    return;
  const e = t.RTCPeerConnection.prototype.addTransceiver;
  e &&
    (t.RTCPeerConnection.prototype.addTransceiver = function () {
      this.setParametersPromises = [];
      let g = arguments[1] && arguments[1].sendEncodings;
      (g === void 0 && (g = []), (g = [...g]));
      const s = g.length > 0;
      s &&
        g.forEach((B) => {
          if ("rid" in B && !/^[a-z0-9]{0,16}$/i.test(B.rid))
            throw new TypeError("Invalid RID value provided.");
          if (
            "scaleResolutionDownBy" in B &&
            !(parseFloat(B.scaleResolutionDownBy) >= 1)
          )
            throw new RangeError("scale_resolution_down_by must be >= 1.0");
          if ("maxFramerate" in B && !(parseFloat(B.maxFramerate) >= 0))
            throw new RangeError("max_framerate must be >= 0.0");
        });
      const i = e.apply(this, arguments);
      if (s) {
        const { sender: B } = i,
          E = B.getParameters();
        (!("encodings" in E) ||
          (E.encodings.length === 1 &&
            Object.keys(E.encodings[0]).length === 0)) &&
          ((E.encodings = g),
          (B.sendEncodings = g),
          this.setParametersPromises.push(
            B.setParameters(E)
              .then(() => {
                delete B.sendEncodings;
              })
              .catch(() => {
                delete B.sendEncodings;
              }),
          ));
      }
      return i;
    });
}
function Mi(t, A) {
  if (!(typeof t == "object" && t.RTCRtpSender) || A.version >= 110) return;
  const e = t.RTCRtpSender.prototype.getParameters;
  e &&
    (t.RTCRtpSender.prototype.getParameters = function () {
      const g = e.apply(this, arguments);
      return (
        "encodings" in g ||
          (g.encodings = [].concat(this.sendEncodings || [{}])),
        g
      );
    });
}
function xi(t, A) {
  if (!(typeof t == "object" && t.RTCPeerConnection) || A.version >= 110)
    return;
  const e = t.RTCPeerConnection.prototype.createOffer;
  t.RTCPeerConnection.prototype.createOffer = function () {
    return this.setParametersPromises && this.setParametersPromises.length
      ? Promise.all(this.setParametersPromises)
          .then(() => e.apply(this, arguments))
          .finally(() => {
            this.setParametersPromises = [];
          })
      : e.apply(this, arguments);
  };
}
function Si(t, A) {
  if (!(typeof t == "object" && t.RTCPeerConnection) || A.version >= 110)
    return;
  const e = t.RTCPeerConnection.prototype.createAnswer;
  t.RTCPeerConnection.prototype.createAnswer = function () {
    return this.setParametersPromises && this.setParametersPromises.length
      ? Promise.all(this.setParametersPromises)
          .then(() => e.apply(this, arguments))
          .finally(() => {
            this.setParametersPromises = [];
          })
      : e.apply(this, arguments);
  };
}
const ts = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      shimAddTransceiver: wi,
      shimCreateAnswer: Si,
      shimCreateOffer: xi,
      shimGetDisplayMedia: JE,
      shimGetParameters: Mi,
      shimGetStats: mi,
      shimGetUserMedia: ui,
      shimOnTrack: pi,
      shimPeerConnection: NC,
      shimRTCDataChannel: ki,
      shimReceiverGetStats: yi,
      shimRemoveStream: vi,
      shimSenderGetStats: bi,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Fi(t) {
  if (!(typeof t != "object" || !t.RTCPeerConnection)) {
    if (
      ("getLocalStreams" in t.RTCPeerConnection.prototype ||
        (t.RTCPeerConnection.prototype.getLocalStreams = function () {
          return (
            this._localStreams || (this._localStreams = []),
            this._localStreams
          );
        }),
      !("addStream" in t.RTCPeerConnection.prototype))
    ) {
      const A = t.RTCPeerConnection.prototype.addTrack;
      ((t.RTCPeerConnection.prototype.addStream = function (C) {
        (this._localStreams || (this._localStreams = []),
          this._localStreams.includes(C) || this._localStreams.push(C),
          C.getAudioTracks().forEach((g) => A.call(this, g, C)),
          C.getVideoTracks().forEach((g) => A.call(this, g, C)));
      }),
        (t.RTCPeerConnection.prototype.addTrack = function (C, ...g) {
          return (
            g &&
              g.forEach((s) => {
                this._localStreams
                  ? this._localStreams.includes(s) || this._localStreams.push(s)
                  : (this._localStreams = [s]);
              }),
            A.apply(this, arguments)
          );
        }));
    }
    "removeStream" in t.RTCPeerConnection.prototype ||
      (t.RTCPeerConnection.prototype.removeStream = function (e) {
        this._localStreams || (this._localStreams = []);
        const C = this._localStreams.indexOf(e);
        if (C === -1) return;
        this._localStreams.splice(C, 1);
        const g = e.getTracks();
        this.getSenders().forEach((s) => {
          g.includes(s.track) && this.removeTrack(s);
        });
      });
  }
}
function Ti(t) {
  if (
    !(typeof t != "object" || !t.RTCPeerConnection) &&
    ("getRemoteStreams" in t.RTCPeerConnection.prototype ||
      (t.RTCPeerConnection.prototype.getRemoteStreams = function () {
        return this._remoteStreams ? this._remoteStreams : [];
      }),
    !("onaddstream" in t.RTCPeerConnection.prototype))
  ) {
    Object.defineProperty(t.RTCPeerConnection.prototype, "onaddstream", {
      get() {
        return this._onaddstream;
      },
      set(e) {
        (this._onaddstream &&
          (this.removeEventListener("addstream", this._onaddstream),
          this.removeEventListener("track", this._onaddstreampoly)),
          this.addEventListener("addstream", (this._onaddstream = e)),
          this.addEventListener(
            "track",
            (this._onaddstreampoly = (C) => {
              C.streams.forEach((g) => {
                if (
                  (this._remoteStreams || (this._remoteStreams = []),
                  this._remoteStreams.includes(g))
                )
                  return;
                this._remoteStreams.push(g);
                const s = new Event("addstream");
                ((s.stream = g), this.dispatchEvent(s));
              });
            }),
          ));
      },
    });
    const A = t.RTCPeerConnection.prototype.setRemoteDescription;
    t.RTCPeerConnection.prototype.setRemoteDescription = function () {
      const C = this;
      return (
        this._onaddstreampoly ||
          this.addEventListener(
            "track",
            (this._onaddstreampoly = function (g) {
              g.streams.forEach((s) => {
                if (
                  (C._remoteStreams || (C._remoteStreams = []),
                  C._remoteStreams.indexOf(s) >= 0)
                )
                  return;
                C._remoteStreams.push(s);
                const i = new Event("addstream");
                ((i.stream = s), C.dispatchEvent(i));
              });
            }),
          ),
        A.apply(C, arguments)
      );
    };
  }
}
function Ri(t) {
  if (typeof t != "object" || !t.RTCPeerConnection) return;
  const A = t.RTCPeerConnection.prototype,
    e = A.createOffer,
    C = A.createAnswer,
    g = A.setLocalDescription,
    s = A.setRemoteDescription,
    i = A.addIceCandidate;
  ((A.createOffer = function (I, Q) {
    const n = arguments.length >= 2 ? arguments[2] : arguments[0],
      o = e.apply(this, [n]);
    return Q ? (o.then(I, Q), Promise.resolve()) : o;
  }),
    (A.createAnswer = function (I, Q) {
      const n = arguments.length >= 2 ? arguments[2] : arguments[0],
        o = C.apply(this, [n]);
      return Q ? (o.then(I, Q), Promise.resolve()) : o;
    }));
  let B = function (E, I, Q) {
    const n = g.apply(this, [E]);
    return Q ? (n.then(I, Q), Promise.resolve()) : n;
  };
  ((A.setLocalDescription = B),
    (B = function (E, I, Q) {
      const n = s.apply(this, [E]);
      return Q ? (n.then(I, Q), Promise.resolve()) : n;
    }),
    (A.setRemoteDescription = B),
    (B = function (E, I, Q) {
      const n = i.apply(this, [E]);
      return Q ? (n.then(I, Q), Promise.resolve()) : n;
    }),
    (A.addIceCandidate = B));
}
function Di(t) {
  const A = t && t.navigator;
  if (A.mediaDevices && A.mediaDevices.getUserMedia) {
    const e = A.mediaDevices,
      C = e.getUserMedia.bind(e);
    A.mediaDevices.getUserMedia = (g) => C(Li(g));
  }
  !A.getUserMedia &&
    A.mediaDevices &&
    A.mediaDevices.getUserMedia &&
    (A.getUserMedia = function (C, g, s) {
      A.mediaDevices.getUserMedia(C).then(g, s);
    }.bind(A));
}
function Li(t) {
  return t && t.video !== void 0
    ? Object.assign({}, t, { video: ni(t.video) })
    : t;
}
function Ji(t) {
  if (!t.RTCPeerConnection) return;
  const A = t.RTCPeerConnection;
  ((t.RTCPeerConnection = function (C, g) {
    if (C && C.iceServers) {
      const s = [];
      for (let i = 0; i < C.iceServers.length; i++) {
        let B = C.iceServers[i];
        B.urls === void 0 && B.url
          ? (og("RTCIceServer.url", "RTCIceServer.urls"),
            (B = JSON.parse(JSON.stringify(B))),
            (B.urls = B.url),
            delete B.url,
            s.push(B))
          : s.push(C.iceServers[i]);
      }
      C.iceServers = s;
    }
    return new A(C, g);
  }),
    (t.RTCPeerConnection.prototype = A.prototype),
    "generateCertificate" in A &&
      Object.defineProperty(t.RTCPeerConnection, "generateCertificate", {
        get() {
          return A.generateCertificate;
        },
      }));
}
function Oi(t) {
  typeof t == "object" &&
    t.RTCTrackEvent &&
    "receiver" in t.RTCTrackEvent.prototype &&
    !("transceiver" in t.RTCTrackEvent.prototype) &&
    Object.defineProperty(t.RTCTrackEvent.prototype, "transceiver", {
      get() {
        return { receiver: this.receiver };
      },
    });
}
function Pi(t) {
  const A = t.RTCPeerConnection.prototype.createOffer;
  t.RTCPeerConnection.prototype.createOffer = function (C) {
    if (C) {
      typeof C.offerToReceiveAudio < "u" &&
        (C.offerToReceiveAudio = !!C.offerToReceiveAudio);
      const g = this.getTransceivers().find(
        (i) => i.receiver.track.kind === "audio",
      );
      (C.offerToReceiveAudio === !1 && g
        ? g.direction === "sendrecv"
          ? g.setDirection
            ? g.setDirection("sendonly")
            : (g.direction = "sendonly")
          : g.direction === "recvonly" &&
            (g.setDirection
              ? g.setDirection("inactive")
              : (g.direction = "inactive"))
        : C.offerToReceiveAudio === !0 &&
          !g &&
          this.addTransceiver("audio", { direction: "recvonly" }),
        typeof C.offerToReceiveVideo < "u" &&
          (C.offerToReceiveVideo = !!C.offerToReceiveVideo));
      const s = this.getTransceivers().find(
        (i) => i.receiver.track.kind === "video",
      );
      C.offerToReceiveVideo === !1 && s
        ? s.direction === "sendrecv"
          ? s.setDirection
            ? s.setDirection("sendonly")
            : (s.direction = "sendonly")
          : s.direction === "recvonly" &&
            (s.setDirection
              ? s.setDirection("inactive")
              : (s.direction = "inactive"))
        : C.offerToReceiveVideo === !0 &&
          !s &&
          this.addTransceiver("video", { direction: "recvonly" });
    }
    return A.apply(this, arguments);
  };
}
function Ui(t) {
  typeof t != "object" ||
    t.AudioContext ||
    (t.AudioContext = t.webkitAudioContext);
}
const es = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      shimAudioContext: Ui,
      shimCallbacksAPI: Ri,
      shimConstraints: Li,
      shimCreateOfferLegacy: Pi,
      shimGetUserMedia: Di,
      shimLocalStreamsAPI: Fi,
      shimRTCIceServerUrls: Ji,
      shimRemoteStreamsAPI: Ti,
      shimTrackEventTransceiver: Oi,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function OE(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
    ? t.default
    : t;
}
var pC = { exports: {} },
  Cs;
function PE() {
  return (
    Cs ||
      ((Cs = 1),
      (function (t) {
        const A = {};
        ((A.generateIdentifier = function () {
          return Math.random().toString(36).substring(2, 12);
        }),
          (A.localCName = A.generateIdentifier()),
          (A.splitLines = function (e) {
            return e
              .trim()
              .split(
                `
`,
              )
              .map((C) => C.trim());
          }),
          (A.splitSections = function (e) {
            return e
              .split(
                `
m=`,
              )
              .map(
                (g, s) =>
                  (s > 0 ? "m=" + g : g).trim() +
                  `\r
`,
              );
          }),
          (A.getDescription = function (e) {
            const C = A.splitSections(e);
            return C && C[0];
          }),
          (A.getMediaSections = function (e) {
            const C = A.splitSections(e);
            return (C.shift(), C);
          }),
          (A.matchPrefix = function (e, C) {
            return A.splitLines(e).filter((g) => g.indexOf(C) === 0);
          }),
          (A.parseCandidate = function (e) {
            let C;
            e.indexOf("a=candidate:") === 0
              ? (C = e.substring(12).split(" "))
              : (C = e.substring(10).split(" "));
            const g = {
              foundation: C[0],
              component: { 1: "rtp", 2: "rtcp" }[C[1]] || C[1],
              protocol: C[2].toLowerCase(),
              priority: parseInt(C[3], 10),
              ip: C[4],
              address: C[4],
              port: parseInt(C[5], 10),
              type: C[7],
            };
            for (let s = 8; s < C.length; s += 2)
              switch (C[s]) {
                case "raddr":
                  g.relatedAddress = C[s + 1];
                  break;
                case "rport":
                  g.relatedPort = parseInt(C[s + 1], 10);
                  break;
                case "tcptype":
                  g.tcpType = C[s + 1];
                  break;
                case "ufrag":
                  ((g.ufrag = C[s + 1]), (g.usernameFragment = C[s + 1]));
                  break;
                default:
                  g[C[s]] === void 0 && (g[C[s]] = C[s + 1]);
                  break;
              }
            return g;
          }),
          (A.writeCandidate = function (e) {
            const C = [];
            C.push(e.foundation);
            const g = e.component;
            (g === "rtp" ? C.push(1) : g === "rtcp" ? C.push(2) : C.push(g),
              C.push(e.protocol.toUpperCase()),
              C.push(e.priority),
              C.push(e.address || e.ip),
              C.push(e.port));
            const s = e.type;
            return (
              C.push("typ"),
              C.push(s),
              s !== "host" &&
                e.relatedAddress &&
                e.relatedPort !== void 0 &&
                (C.push("raddr"),
                C.push(e.relatedAddress),
                C.push("rport"),
                C.push(e.relatedPort)),
              e.tcpType &&
                e.protocol.toLowerCase() === "tcp" &&
                (C.push("tcptype"), C.push(e.tcpType)),
              (e.usernameFragment || e.ufrag) &&
                (C.push("ufrag"), C.push(e.usernameFragment || e.ufrag)),
              "candidate:" + C.join(" ")
            );
          }),
          (A.parseIceOptions = function (e) {
            return e.substring(14).split(" ");
          }),
          (A.parseRtpMap = function (e) {
            let C = e.substring(9).split(" ");
            const g = { payloadType: parseInt(C.shift(), 10) };
            return (
              (C = C[0].split("/")),
              (g.name = C[0]),
              (g.clockRate = parseInt(C[1], 10)),
              (g.channels = C.length === 3 ? parseInt(C[2], 10) : 1),
              (g.numChannels = g.channels),
              g
            );
          }),
          (A.writeRtpMap = function (e) {
            let C = e.payloadType;
            e.preferredPayloadType !== void 0 && (C = e.preferredPayloadType);
            const g = e.channels || e.numChannels || 1;
            return (
              "a=rtpmap:" +
              C +
              " " +
              e.name +
              "/" +
              e.clockRate +
              (g !== 1 ? "/" + g : "") +
              `\r
`
            );
          }),
          (A.parseExtmap = function (e) {
            const C = e.substring(9).split(" ");
            return {
              id: parseInt(C[0], 10),
              direction:
                C[0].indexOf("/") > 0 ? C[0].split("/")[1] : "sendrecv",
              uri: C[1],
              attributes: C.slice(2).join(" "),
            };
          }),
          (A.writeExtmap = function (e) {
            return (
              "a=extmap:" +
              (e.id || e.preferredId) +
              (e.direction && e.direction !== "sendrecv"
                ? "/" + e.direction
                : "") +
              " " +
              e.uri +
              (e.attributes ? " " + e.attributes : "") +
              `\r
`
            );
          }),
          (A.parseFmtp = function (e) {
            const C = {},
              g = e.substring(e.indexOf(" ") + 1).split(";");
            for (let s = 0; s < g.length; s++) {
              const [i, ...B] = g[s].trim().split("=");
              C[i.trim()] = B.length ? B.join("=") : void 0;
            }
            return C;
          }),
          (A.writeFmtp = function (e) {
            let C = "",
              g = e.payloadType;
            if (
              (e.preferredPayloadType !== void 0 &&
                (g = e.preferredPayloadType),
              e.parameters && Object.keys(e.parameters).length)
            ) {
              const s = [];
              (Object.keys(e.parameters).forEach((i) => {
                e.parameters[i] !== void 0
                  ? s.push(i + "=" + e.parameters[i])
                  : s.push(i);
              }),
                (C +=
                  "a=fmtp:" +
                  g +
                  " " +
                  s.join(";") +
                  `\r
`));
            }
            return C;
          }),
          (A.parseRtcpFb = function (e) {
            const C = e.substring(e.indexOf(" ") + 1).split(" ");
            return { type: C.shift(), parameter: C.join(" ") };
          }),
          (A.writeRtcpFb = function (e) {
            let C = "",
              g = e.payloadType;
            return (
              e.preferredPayloadType !== void 0 && (g = e.preferredPayloadType),
              e.rtcpFeedback &&
                e.rtcpFeedback.length &&
                e.rtcpFeedback.forEach((s) => {
                  C +=
                    "a=rtcp-fb:" +
                    g +
                    " " +
                    s.type +
                    (s.parameter && s.parameter.length
                      ? " " + s.parameter
                      : "") +
                    `\r
`;
                }),
              C
            );
          }),
          (A.parseSsrcMedia = function (e) {
            const C = e.indexOf(" "),
              g = { ssrc: parseInt(e.substring(7, C), 10) },
              s = e.indexOf(":", C);
            return (
              s > -1
                ? ((g.attribute = e.substring(C + 1, s)),
                  (g.value = e.substring(s + 1)))
                : (g.attribute = e.substring(C + 1)),
              g
            );
          }),
          (A.parseSsrcGroup = function (e) {
            const C = e.substring(13).split(" ");
            return {
              semantics: C.shift(),
              ssrcs: C.map((g) => parseInt(g, 10)),
            };
          }),
          (A.getMid = function (e) {
            const C = A.matchPrefix(e, "a=mid:")[0];
            if (C) return C.substring(6);
          }),
          (A.parseFingerprint = function (e) {
            const C = e.substring(14).split(" ");
            return { algorithm: C[0].toLowerCase(), value: C[1].toUpperCase() };
          }),
          (A.getDtlsParameters = function (e, C) {
            return {
              role: "auto",
              fingerprints: A.matchPrefix(e + C, "a=fingerprint:").map(
                A.parseFingerprint,
              ),
            };
          }),
          (A.writeDtlsParameters = function (e, C) {
            let g =
              "a=setup:" +
              C +
              `\r
`;
            return (
              e.fingerprints.forEach((s) => {
                g +=
                  "a=fingerprint:" +
                  s.algorithm +
                  " " +
                  s.value +
                  `\r
`;
              }),
              g
            );
          }),
          (A.parseCryptoLine = function (e) {
            const C = e.substring(9).split(" ");
            return {
              tag: parseInt(C[0], 10),
              cryptoSuite: C[1],
              keyParams: C[2],
              sessionParams: C.slice(3),
            };
          }),
          (A.writeCryptoLine = function (e) {
            return (
              "a=crypto:" +
              e.tag +
              " " +
              e.cryptoSuite +
              " " +
              (typeof e.keyParams == "object"
                ? A.writeCryptoKeyParams(e.keyParams)
                : e.keyParams) +
              (e.sessionParams ? " " + e.sessionParams.join(" ") : "") +
              `\r
`
            );
          }),
          (A.parseCryptoKeyParams = function (e) {
            if (e.indexOf("inline:") !== 0) return null;
            const C = e.substring(7).split("|");
            return {
              keyMethod: "inline",
              keySalt: C[0],
              lifeTime: C[1],
              mkiValue: C[2] ? C[2].split(":")[0] : void 0,
              mkiLength: C[2] ? C[2].split(":")[1] : void 0,
            };
          }),
          (A.writeCryptoKeyParams = function (e) {
            return (
              e.keyMethod +
              ":" +
              e.keySalt +
              (e.lifeTime ? "|" + e.lifeTime : "") +
              (e.mkiValue && e.mkiLength
                ? "|" + e.mkiValue + ":" + e.mkiLength
                : "")
            );
          }),
          (A.getCryptoParameters = function (e, C) {
            return A.matchPrefix(e + C, "a=crypto:").map(A.parseCryptoLine);
          }),
          (A.getIceParameters = function (e, C) {
            const g = A.matchPrefix(e + C, "a=ice-ufrag:")[0],
              s = A.matchPrefix(e + C, "a=ice-pwd:")[0];
            return g && s
              ? { usernameFragment: g.substring(12), password: s.substring(10) }
              : null;
          }),
          (A.writeIceParameters = function (e) {
            let C =
              "a=ice-ufrag:" +
              e.usernameFragment +
              `\r
a=ice-pwd:` +
              e.password +
              `\r
`;
            return (
              e.iceLite &&
                (C += `a=ice-lite\r
`),
              C
            );
          }),
          (A.parseRtpParameters = function (e) {
            const C = {
                codecs: [],
                headerExtensions: [],
                fecMechanisms: [],
                rtcp: [],
              },
              s = A.splitLines(e)[0].split(" ");
            C.profile = s[2];
            for (let B = 3; B < s.length; B++) {
              const E = s[B],
                I = A.matchPrefix(e, "a=rtpmap:" + E + " ")[0];
              if (I) {
                const Q = A.parseRtpMap(I),
                  n = A.matchPrefix(e, "a=fmtp:" + E + " ");
                switch (
                  ((Q.parameters = n.length ? A.parseFmtp(n[0]) : {}),
                  (Q.rtcpFeedback = A.matchPrefix(
                    e,
                    "a=rtcp-fb:" + E + " ",
                  ).map(A.parseRtcpFb)),
                  C.codecs.push(Q),
                  Q.name.toUpperCase())
                ) {
                  case "RED":
                  case "ULPFEC":
                    C.fecMechanisms.push(Q.name.toUpperCase());
                    break;
                }
              }
            }
            A.matchPrefix(e, "a=extmap:").forEach((B) => {
              C.headerExtensions.push(A.parseExtmap(B));
            });
            const i = A.matchPrefix(e, "a=rtcp-fb:* ").map(A.parseRtcpFb);
            return (
              C.codecs.forEach((B) => {
                i.forEach((E) => {
                  B.rtcpFeedback.find(
                    (Q) => Q.type === E.type && Q.parameter === E.parameter,
                  ) || B.rtcpFeedback.push(E);
                });
              }),
              C
            );
          }),
          (A.writeRtpDescription = function (e, C) {
            let g = "";
            ((g += "m=" + e + " "),
              (g += C.codecs.length > 0 ? "9" : "0"),
              (g += " " + (C.profile || "UDP/TLS/RTP/SAVPF") + " "),
              (g +=
                C.codecs
                  .map((i) =>
                    i.preferredPayloadType !== void 0
                      ? i.preferredPayloadType
                      : i.payloadType,
                  )
                  .join(" ") +
                `\r
`),
              (g += `c=IN IP4 0.0.0.0\r
`),
              (g += `a=rtcp:9 IN IP4 0.0.0.0\r
`),
              C.codecs.forEach((i) => {
                ((g += A.writeRtpMap(i)),
                  (g += A.writeFmtp(i)),
                  (g += A.writeRtcpFb(i)));
              }));
            let s = 0;
            return (
              C.codecs.forEach((i) => {
                i.maxptime > s && (s = i.maxptime);
              }),
              s > 0 &&
                (g +=
                  "a=maxptime:" +
                  s +
                  `\r
`),
              C.headerExtensions &&
                C.headerExtensions.forEach((i) => {
                  g += A.writeExtmap(i);
                }),
              g
            );
          }),
          (A.parseRtpEncodingParameters = function (e) {
            const C = [],
              g = A.parseRtpParameters(e),
              s = g.fecMechanisms.indexOf("RED") !== -1,
              i = g.fecMechanisms.indexOf("ULPFEC") !== -1,
              B = A.matchPrefix(e, "a=ssrc:")
                .map((o) => A.parseSsrcMedia(o))
                .filter((o) => o.attribute === "cname"),
              E = B.length > 0 && B[0].ssrc;
            let I;
            const Q = A.matchPrefix(e, "a=ssrc-group:FID").map((o) =>
              o
                .substring(17)
                .split(" ")
                .map((a) => parseInt(a, 10)),
            );
            (Q.length > 0 && Q[0].length > 1 && Q[0][0] === E && (I = Q[0][1]),
              g.codecs.forEach((o) => {
                if (o.name.toUpperCase() === "RTX" && o.parameters.apt) {
                  let l = {
                    ssrc: E,
                    codecPayloadType: parseInt(o.parameters.apt, 10),
                  };
                  (E && I && (l.rtx = { ssrc: I }),
                    C.push(l),
                    s &&
                      ((l = JSON.parse(JSON.stringify(l))),
                      (l.fec = {
                        ssrc: E,
                        mechanism: i ? "red+ulpfec" : "red",
                      }),
                      C.push(l)));
                }
              }),
              C.length === 0 && E && C.push({ ssrc: E }));
            let n = A.matchPrefix(e, "b=");
            return (
              n.length &&
                (n[0].indexOf("b=TIAS:") === 0
                  ? (n = parseInt(n[0].substring(7), 10))
                  : n[0].indexOf("b=AS:") === 0
                    ? (n =
                        parseInt(n[0].substring(5), 10) * 1e3 * 0.95 - 2e3 * 8)
                    : (n = void 0),
                C.forEach((o) => {
                  o.maxBitrate = n;
                })),
              C
            );
          }),
          (A.parseRtcpParameters = function (e) {
            const C = {},
              g = A.matchPrefix(e, "a=ssrc:")
                .map((B) => A.parseSsrcMedia(B))
                .filter((B) => B.attribute === "cname")[0];
            g && ((C.cname = g.value), (C.ssrc = g.ssrc));
            const s = A.matchPrefix(e, "a=rtcp-rsize");
            ((C.reducedSize = s.length > 0), (C.compound = s.length === 0));
            const i = A.matchPrefix(e, "a=rtcp-mux");
            return ((C.mux = i.length > 0), C);
          }),
          (A.writeRtcpParameters = function (e) {
            let C = "";
            return (
              e.reducedSize &&
                (C += `a=rtcp-rsize\r
`),
              e.mux &&
                (C += `a=rtcp-mux\r
`),
              e.ssrc !== void 0 &&
                e.cname &&
                (C +=
                  "a=ssrc:" +
                  e.ssrc +
                  " cname:" +
                  e.cname +
                  `\r
`),
              C
            );
          }),
          (A.parseMsid = function (e) {
            let C;
            const g = A.matchPrefix(e, "a=msid:");
            if (g.length === 1)
              return (
                (C = g[0].substring(7).split(" ")),
                { stream: C[0], track: C[1] }
              );
            const s = A.matchPrefix(e, "a=ssrc:")
              .map((i) => A.parseSsrcMedia(i))
              .filter((i) => i.attribute === "msid");
            if (s.length > 0)
              return (
                (C = s[0].value.split(" ")),
                { stream: C[0], track: C[1] }
              );
          }),
          (A.parseSctpDescription = function (e) {
            const C = A.parseMLine(e),
              g = A.matchPrefix(e, "a=max-message-size:");
            let s;
            (g.length > 0 && (s = parseInt(g[0].substring(19), 10)),
              isNaN(s) && (s = 65536));
            const i = A.matchPrefix(e, "a=sctp-port:");
            if (i.length > 0)
              return {
                port: parseInt(i[0].substring(12), 10),
                protocol: C.fmt,
                maxMessageSize: s,
              };
            const B = A.matchPrefix(e, "a=sctpmap:");
            if (B.length > 0) {
              const E = B[0].substring(10).split(" ");
              return {
                port: parseInt(E[0], 10),
                protocol: E[1],
                maxMessageSize: s,
              };
            }
          }),
          (A.writeSctpDescription = function (e, C) {
            let g = [];
            return (
              e.protocol !== "DTLS/SCTP"
                ? (g = [
                    "m=" +
                      e.kind +
                      " 9 " +
                      e.protocol +
                      " " +
                      C.protocol +
                      `\r
`,
                    `c=IN IP4 0.0.0.0\r
`,
                    "a=sctp-port:" +
                      C.port +
                      `\r
`,
                  ])
                : (g = [
                    "m=" +
                      e.kind +
                      " 9 " +
                      e.protocol +
                      " " +
                      C.port +
                      `\r
`,
                    `c=IN IP4 0.0.0.0\r
`,
                    "a=sctpmap:" +
                      C.port +
                      " " +
                      C.protocol +
                      ` 65535\r
`,
                  ]),
              C.maxMessageSize !== void 0 &&
                g.push(
                  "a=max-message-size:" +
                    C.maxMessageSize +
                    `\r
`,
                ),
              g.join("")
            );
          }),
          (A.generateSessionId = function () {
            return Math.random().toString().substr(2, 22);
          }),
          (A.writeSessionBoilerplate = function (e, C, g) {
            let s;
            const i = C !== void 0 ? C : 2;
            return (
              e ? (s = e) : (s = A.generateSessionId()),
              `v=0\r
o=` +
                (g || "thisisadapterortc") +
                " " +
                s +
                " " +
                i +
                ` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`
            );
          }),
          (A.getDirection = function (e, C) {
            const g = A.splitLines(e);
            for (let s = 0; s < g.length; s++)
              switch (g[s]) {
                case "a=sendrecv":
                case "a=sendonly":
                case "a=recvonly":
                case "a=inactive":
                  return g[s].substring(2);
              }
            return C ? A.getDirection(C) : "sendrecv";
          }),
          (A.getKind = function (e) {
            return A.splitLines(e)[0].split(" ")[0].substring(2);
          }),
          (A.isRejected = function (e) {
            return e.split(" ", 2)[1] === "0";
          }),
          (A.parseMLine = function (e) {
            const g = A.splitLines(e)[0].substring(2).split(" ");
            return {
              kind: g[0],
              port: parseInt(g[1], 10),
              protocol: g[2],
              fmt: g.slice(3).join(" "),
            };
          }),
          (A.parseOLine = function (e) {
            const g = A.matchPrefix(e, "o=")[0].substring(2).split(" ");
            return {
              username: g[0],
              sessionId: g[1],
              sessionVersion: parseInt(g[2], 10),
              netType: g[3],
              addressType: g[4],
              address: g[5],
            };
          }),
          (A.isValidSDP = function (e) {
            if (typeof e != "string" || e.length === 0) return !1;
            const C = A.splitLines(e);
            for (let g = 0; g < C.length; g++)
              if (C[g].length < 2 || C[g].charAt(1) !== "=") return !1;
            return !0;
          }),
          (t.exports = A));
      })(pC)),
    pC.exports
  );
}
var Vi = PE();
const Xt = OE(Vi),
  UE = NB({ __proto__: null, default: Xt }, [Vi]);
function Ke(t) {
  if (
    !t.RTCIceCandidate ||
    (t.RTCIceCandidate && "foundation" in t.RTCIceCandidate.prototype)
  )
    return;
  const A = t.RTCIceCandidate;
  ((t.RTCIceCandidate = function (C) {
    if (
      (typeof C == "object" &&
        C.candidate &&
        C.candidate.indexOf("a=") === 0 &&
        ((C = JSON.parse(JSON.stringify(C))),
        (C.candidate = C.candidate.substring(2))),
      C.candidate && C.candidate.length)
    ) {
      const g = new A(C),
        s = Xt.parseCandidate(C.candidate);
      for (const i in s) i in g || Object.defineProperty(g, i, { value: s[i] });
      return (
        (g.toJSON = function () {
          return {
            candidate: g.candidate,
            sdpMid: g.sdpMid,
            sdpMLineIndex: g.sdpMLineIndex,
            usernameFragment: g.usernameFragment,
          };
        }),
        g
      );
    }
    return new A(C);
  }),
    (t.RTCIceCandidate.prototype = A.prototype),
    Dt(
      t,
      "icecandidate",
      (e) => (
        e.candidate &&
          Object.defineProperty(e, "candidate", {
            value: new t.RTCIceCandidate(e.candidate),
            writable: "false",
          }),
        e
      ),
    ));
}
function XC(t) {
  !t.RTCIceCandidate ||
    (t.RTCIceCandidate && "relayProtocol" in t.RTCIceCandidate.prototype) ||
    Dt(t, "icecandidate", (A) => {
      if (A.candidate) {
        const e = Xt.parseCandidate(A.candidate.candidate);
        e.type === "relay" &&
          (A.candidate.relayProtocol = { 0: "tls", 1: "tcp", 2: "udp" }[
            e.priority >> 24
          ]);
      }
      return A;
    });
}
function Ye(t, A) {
  if (
    !t.RTCPeerConnection ||
    (A.browser === "chrome" && A.version > 102) ||
    (A.browser === "firefox" && A.version >= 113)
  )
    return;
  "sctp" in t.RTCPeerConnection.prototype ||
    Object.defineProperty(t.RTCPeerConnection.prototype, "sctp", {
      get() {
        return typeof this._sctp > "u" ? null : this._sctp;
      },
    });
  const e = function (B) {
      if (!B || !B.sdp) return !1;
      const E = Xt.splitSections(B.sdp);
      return (
        E.shift(),
        E.some((I) => {
          const Q = Xt.parseMLine(I);
          return (
            Q && Q.kind === "application" && Q.protocol.indexOf("SCTP") !== -1
          );
        })
      );
    },
    C = function (B) {
      const E = B.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);
      if (E === null || E.length < 2) return -1;
      const I = parseInt(E[1], 10);
      return I !== I ? -1 : I;
    },
    g = function (B) {
      let E = 65536;
      return (
        A.browser === "firefox" &&
          (A.version < 57
            ? B === -1
              ? (E = 16384)
              : (E = 2147483637)
            : A.version < 60
              ? (E = A.version === 57 ? 65535 : 65536)
              : (E = 2147483637)),
        E
      );
    },
    s = function (B, E) {
      let I = 65536;
      A.browser === "firefox" && A.version === 57 && (I = 65535);
      const Q = Xt.matchPrefix(B.sdp, "a=max-message-size:");
      return (
        Q.length > 0
          ? (I = parseInt(Q[0].substring(19), 10))
          : A.browser === "firefox" && E !== -1 && (I = 2147483637),
        I
      );
    },
    i = t.RTCPeerConnection.prototype.setRemoteDescription;
  t.RTCPeerConnection.prototype.setRemoteDescription = function () {
    if (((this._sctp = null), A.browser === "chrome" && A.version >= 76)) {
      const { sdpSemantics: E } = this.getConfiguration();
      E === "plan-b" &&
        Object.defineProperty(this, "sctp", {
          get() {
            return typeof this._sctp > "u" ? null : this._sctp;
          },
          enumerable: !0,
          configurable: !0,
        });
    }
    if (e(arguments[0])) {
      const E = C(arguments[0]),
        I = g(E),
        Q = s(arguments[0], E);
      let n;
      I === 0 && Q === 0
        ? (n = Number.POSITIVE_INFINITY)
        : I === 0 || Q === 0
          ? (n = Math.max(I, Q))
          : (n = Math.min(I, Q));
      const o = {};
      (Object.defineProperty(o, "maxMessageSize", {
        get() {
          return n;
        },
      }),
        (this._sctp = o));
    }
    return i.apply(this, arguments);
  };
}
function ze(t, A) {
  if (
    !(
      t.RTCPeerConnection &&
      "createDataChannel" in t.RTCPeerConnection.prototype
    ) ||
    (A.browser === "chrome" && A.version >= 149) ||
    (A.browser === "firefox" && A.version > 60)
  )
    return;
  function e(g, s) {
    const i = g.send;
    g.send = function () {
      const E = arguments[0],
        I = E.length || E.size || E.byteLength;
      if (g.readyState === "open" && s.sctp && I > s.sctp.maxMessageSize)
        throw new TypeError(
          "Message too large (can send a maximum of " +
            s.sctp.maxMessageSize +
            " bytes)",
        );
      return i.apply(g, arguments);
    };
  }
  const C = t.RTCPeerConnection.prototype.createDataChannel;
  ((t.RTCPeerConnection.prototype.createDataChannel = function () {
    const s = C.apply(this, arguments);
    return (e(s, this), s);
  }),
    Dt(t, "datachannel", (g) => (e(g.channel, g.target), g)));
}
function qC(t) {
  if (
    !t.RTCPeerConnection ||
    "connectionState" in t.RTCPeerConnection.prototype
  )
    return;
  const A = t.RTCPeerConnection.prototype;
  (Object.defineProperty(A, "connectionState", {
    get() {
      return (
        { completed: "connected", checking: "connecting" }[
          this.iceConnectionState
        ] || this.iceConnectionState
      );
    },
    enumerable: !0,
    configurable: !0,
  }),
    Object.defineProperty(A, "onconnectionstatechange", {
      get() {
        return this._onconnectionstatechange || null;
      },
      set(e) {
        (this._onconnectionstatechange &&
          (this.removeEventListener(
            "connectionstatechange",
            this._onconnectionstatechange,
          ),
          delete this._onconnectionstatechange),
          e &&
            this.addEventListener(
              "connectionstatechange",
              (this._onconnectionstatechange = e),
            ));
      },
      enumerable: !0,
      configurable: !0,
    }),
    ["setLocalDescription", "setRemoteDescription"].forEach((e) => {
      const C = A[e];
      A[e] = function () {
        return (
          this._connectionstatechangepoly ||
            ((this._connectionstatechangepoly = (g) => {
              const s = g.target;
              if (s._lastConnectionState !== s.connectionState) {
                s._lastConnectionState = s.connectionState;
                const i = new Event("connectionstatechange", g);
                s.dispatchEvent(i);
              }
              return g;
            }),
            this.addEventListener(
              "iceconnectionstatechange",
              this._connectionstatechangepoly,
            )),
          C.apply(this, arguments)
        );
      };
    }));
}
function GC(t, A) {
  if (
    !t.RTCPeerConnection ||
    (A.browser === "chrome" && A.version >= 71) ||
    (A.browser === "safari" && A._safariVersion >= 13.1)
  )
    return;
  const e = t.RTCPeerConnection.prototype.setRemoteDescription;
  t.RTCPeerConnection.prototype.setRemoteDescription = function (g) {
    if (
      g &&
      g.sdp &&
      g.sdp.indexOf(`
a=extmap-allow-mixed`) !== -1
    ) {
      const s = g.sdp
        .split(
          `
`,
        )
        .filter((i) => i.trim() !== "a=extmap-allow-mixed").join(`
`);
      t.RTCSessionDescription && g instanceof t.RTCSessionDescription
        ? (arguments[0] = new t.RTCSessionDescription({ type: g.type, sdp: s }))
        : (g.sdp = s);
    }
    return e.apply(this, arguments);
  };
}
function He(t, A) {
  if (!(t.RTCPeerConnection && t.RTCPeerConnection.prototype)) return;
  const e = t.RTCPeerConnection.prototype.addIceCandidate;
  !e ||
    e.length === 0 ||
    (t.RTCPeerConnection.prototype.addIceCandidate = function () {
      return arguments[0]
        ? ((A.browser === "chrome" && A.version < 78) ||
            (A.browser === "firefox" && A.version < 68) ||
            A.browser === "safari") &&
          arguments[0] &&
          arguments[0].candidate === ""
          ? Promise.resolve()
          : e.apply(this, arguments)
        : (arguments[1] && arguments[1].apply(null), Promise.resolve());
    });
}
function We(t, A) {
  if (!(t.RTCPeerConnection && t.RTCPeerConnection.prototype)) return;
  const e = t.RTCPeerConnection.prototype.setLocalDescription;
  !e ||
    e.length === 0 ||
    (t.RTCPeerConnection.prototype.setLocalDescription = function () {
      let g = arguments[0] || {};
      if (typeof g != "object" || (g.type && g.sdp))
        return e.apply(this, arguments);
      if (((g = { type: g.type, sdp: g.sdp }), !g.type))
        switch (this.signalingState) {
          case "stable":
          case "have-local-offer":
          case "have-remote-pranswer":
            g.type = "offer";
            break;
          default:
            g.type = "answer";
            break;
        }
      return g.sdp || (g.type !== "offer" && g.type !== "answer")
        ? e.apply(this, [g])
        : (g.type === "offer" ? this.createOffer : this.createAnswer)
            .apply(this)
            .then((i) => e.apply(this, [i]));
    });
}
const VE = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      removeExtmapAllowMixed: GC,
      shimAddIceCandidateNullOrEmpty: He,
      shimConnectionState: qC,
      shimMaxMessageSize: Ye,
      shimParameterlessSetLocalDescription: We,
      shimRTCIceCandidate: Ke,
      shimRTCIceCandidateRelayProtocol: XC,
      shimSendThrowTypeError: ze,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function KE(
  { window: t } = {},
  A = { shimChrome: !0, shimFirefox: !0, shimSafari: !0 },
) {
  const e = ng,
    C = LE(t),
    g = {
      browserDetails: C,
      commonShim: VE,
      extractVersion: ne,
      disableLog: RE,
      disableWarnings: DE,
      sdp: UE,
    };
  switch (C.browser) {
    case "chrome":
      if (!As || !WC || !A.shimChrome)
        return (e("Chrome shim is not included in this adapter release."), g);
      if (C.version === null)
        return (e("Chrome shim can not determine version, not shimming."), g);
      (e("adapter.js shimming chrome."),
        (g.browserShim = As),
        He(t, C),
        We(t),
        oi(t, C),
        ri(t),
        WC(t, C),
        ai(t, C),
        fi(t, C),
        li(t),
        ci(t, C),
        di(t, C),
        Ke(t),
        XC(t),
        qC(t),
        Ye(t, C),
        ze(t, C),
        GC(t, C));
      break;
    case "firefox":
      if (!ts || !NC || !A.shimFirefox)
        return (e("Firefox shim is not included in this adapter release."), g);
      (e("adapter.js shimming firefox."),
        (g.browserShim = ts),
        He(t, C),
        We(t),
        ui(t, C),
        NC(t, C),
        mi(t, C),
        pi(t),
        vi(t),
        bi(t),
        yi(t),
        ki(t),
        wi(t, C),
        Mi(t, C),
        xi(t, C),
        Si(t, C),
        Ke(t),
        qC(t),
        Ye(t, C),
        ze(t, C));
      break;
    case "safari":
      if (!es || !A.shimSafari)
        return (e("Safari shim is not included in this adapter release."), g);
      (e("adapter.js shimming safari."),
        (g.browserShim = es),
        He(t, C),
        We(t),
        Ji(t),
        Pi(t),
        Ri(t),
        Fi(t),
        Ti(t),
        Oi(t),
        Di(t),
        Ui(t),
        Ke(t),
        XC(t),
        Ye(t, C),
        ze(t, C),
        GC(t, C));
      break;
    default:
      e("Unsupported browser!");
      break;
  }
  return g;
}
const gs = KE({ window: typeof window > "u" ? void 0 : window });
function Lt(t, A, e, C) {
  Object.defineProperty(t, A, {
    get: e,
    set: C,
    enumerable: !0,
    configurable: !0,
  });
}
class Ki {
  constructor() {
    ((this.chunkedMTU = 16300),
      (this._dataCount = 1),
      (this.chunk = (A) => {
        const e = [],
          C = A.byteLength,
          g = Math.ceil(C / this.chunkedMTU);
        let s = 0,
          i = 0;
        for (; i < C; ) {
          const B = Math.min(C, i + this.chunkedMTU),
            E = A.slice(i, B),
            I = { __peerData: this._dataCount, n: s, data: E, total: g };
          (e.push(I), (i = B), s++);
        }
        return (this._dataCount++, e);
      }));
  }
}
function YE(t) {
  let A = 0;
  for (const g of t) A += g.byteLength;
  const e = new Uint8Array(A);
  let C = 0;
  for (const g of t) (e.set(g, C), (C += g.byteLength));
  return e;
}
const mC = gs.default || gs,
  se = new (class {
    isWebRTCSupported() {
      return typeof RTCPeerConnection < "u";
    }
    isBrowserSupported() {
      const t = this.getBrowser(),
        A = this.getVersion();
      return this.supportedBrowsers.includes(t)
        ? t === "chrome"
          ? A >= this.minChromeVersion
          : t === "firefox"
            ? A >= this.minFirefoxVersion
            : t === "safari"
              ? !this.isIOS && A >= this.minSafariVersion
              : !1
        : !1;
    }
    getBrowser() {
      return mC.browserDetails.browser;
    }
    getVersion() {
      return mC.browserDetails.version || 0;
    }
    isUnifiedPlanSupported() {
      const t = this.getBrowser(),
        A = mC.browserDetails.version || 0;
      if (t === "chrome" && A < this.minChromeVersion) return !1;
      if (t === "firefox" && A >= this.minFirefoxVersion) return !0;
      if (
        !window.RTCRtpTransceiver ||
        !("currentDirection" in RTCRtpTransceiver.prototype)
      )
        return !1;
      let e,
        C = !1;
      try {
        ((e = new RTCPeerConnection()), e.addTransceiver("audio"), (C = !0));
      } catch {
      } finally {
        e && e.close();
      }
      return C;
    }
    toString() {
      return `Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`;
    }
    constructor() {
      ((this.isIOS =
        typeof navigator < "u"
          ? ["iPad", "iPhone", "iPod"].includes(navigator.platform)
          : !1),
        (this.supportedBrowsers = ["firefox", "chrome", "safari"]),
        (this.minFirefoxVersion = 59),
        (this.minChromeVersion = 72),
        (this.minSafariVersion = 605));
    }
  })(),
  zE = (t) => !t || /^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(t),
  Yi = () => Math.random().toString(36).slice(2),
  ss = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      {
        urls: [
          "turn:eu-0.turn.peerjs.com:3478",
          "turn:us-0.turn.peerjs.com:3478",
        ],
        username: "peerjs",
        credential: "peerjsp",
      },
    ],
    sdpSemantics: "unified-plan",
  };
class HE extends Ki {
  noop() {}
  blobToArrayBuffer(A, e) {
    const C = new FileReader();
    return (
      (C.onload = function (g) {
        g.target && e(g.target.result);
      }),
      C.readAsArrayBuffer(A),
      C
    );
  }
  binaryStringToArrayBuffer(A) {
    const e = new Uint8Array(A.length);
    for (let C = 0; C < A.length; C++) e[C] = A.charCodeAt(C) & 255;
    return e.buffer;
  }
  isSecure() {
    return location.protocol === "https:";
  }
  constructor(...A) {
    (super(...A),
      (this.CLOUD_HOST = "0.peerjs.com"),
      (this.CLOUD_PORT = 443),
      (this.chunkedBrowsers = { Chrome: 1, chrome: 1 }),
      (this.defaultConfig = ss),
      (this.browser = se.getBrowser()),
      (this.browserVersion = se.getVersion()),
      (this.pack = Ei),
      (this.unpack = Bi),
      (this.supports = (function () {
        const e = {
          browser: se.isBrowserSupported(),
          webRTC: se.isWebRTCSupported(),
          audioVideo: !1,
          data: !1,
          binaryBlob: !1,
          reliable: !1,
        };
        if (!e.webRTC) return e;
        let C;
        try {
          ((C = new RTCPeerConnection(ss)), (e.audioVideo = !0));
          let g;
          try {
            ((g = C.createDataChannel("_PEERJSTEST", { ordered: !0 })),
              (e.data = !0),
              (e.reliable = !!g.ordered));
            try {
              ((g.binaryType = "blob"), (e.binaryBlob = !se.isIOS));
            } catch {}
          } catch {
          } finally {
            g && g.close();
          }
        } catch {
        } finally {
          C && C.close();
        }
        return e;
      })()),
      (this.validateId = zE),
      (this.randomToken = Yi));
  }
}
const RA = new HE(),
  WE = "PeerJS: ";
class NE {
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(A) {
    this._logLevel = A;
  }
  log(...A) {
    this._logLevel >= 3 && this._print(3, ...A);
  }
  warn(...A) {
    this._logLevel >= 2 && this._print(2, ...A);
  }
  error(...A) {
    this._logLevel >= 1 && this._print(1, ...A);
  }
  setLogFunction(A) {
    this._print = A;
  }
  _print(A, ...e) {
    const C = [WE, ...e];
    for (const g in C)
      C[g] instanceof Error && (C[g] = "(" + C[g].name + ") " + C[g].message);
    A >= 3
      ? console.log(...C)
      : A >= 2
        ? console.warn("WARNING", ...C)
        : A >= 1 && console.error("ERROR", ...C);
  }
  constructor() {
    this._logLevel = 0;
  }
}
var U = new NE(),
  rg = {},
  XE = Object.prototype.hasOwnProperty,
  FA = "~";
function fe() {}
Object.create &&
  ((fe.prototype = Object.create(null)), new fe().__proto__ || (FA = !1));
function qE(t, A, e) {
  ((this.fn = t), (this.context = A), (this.once = e || !1));
}
function zi(t, A, e, C, g) {
  if (typeof e != "function")
    throw new TypeError("The listener must be a function");
  var s = new qE(e, C || t, g),
    i = FA ? FA + A : A;
  return (
    t._events[i]
      ? t._events[i].fn
        ? (t._events[i] = [t._events[i], s])
        : t._events[i].push(s)
      : ((t._events[i] = s), t._eventsCount++),
    t
  );
}
function Ne(t, A) {
  --t._eventsCount === 0 ? (t._events = new fe()) : delete t._events[A];
}
function yA() {
  ((this._events = new fe()), (this._eventsCount = 0));
}
yA.prototype.eventNames = function () {
  var A = [],
    e,
    C;
  if (this._eventsCount === 0) return A;
  for (C in (e = this._events)) XE.call(e, C) && A.push(FA ? C.slice(1) : C);
  return Object.getOwnPropertySymbols
    ? A.concat(Object.getOwnPropertySymbols(e))
    : A;
};
yA.prototype.listeners = function (A) {
  var e = FA ? FA + A : A,
    C = this._events[e];
  if (!C) return [];
  if (C.fn) return [C.fn];
  for (var g = 0, s = C.length, i = new Array(s); g < s; g++) i[g] = C[g].fn;
  return i;
};
yA.prototype.listenerCount = function (A) {
  var e = FA ? FA + A : A,
    C = this._events[e];
  return C ? (C.fn ? 1 : C.length) : 0;
};
yA.prototype.emit = function (A, e, C, g, s, i) {
  var B = FA ? FA + A : A;
  if (!this._events[B]) return !1;
  var E = this._events[B],
    I = arguments.length,
    Q,
    n;
  if (E.fn) {
    switch ((E.once && this.removeListener(A, E.fn, void 0, !0), I)) {
      case 1:
        return (E.fn.call(E.context), !0);
      case 2:
        return (E.fn.call(E.context, e), !0);
      case 3:
        return (E.fn.call(E.context, e, C), !0);
      case 4:
        return (E.fn.call(E.context, e, C, g), !0);
      case 5:
        return (E.fn.call(E.context, e, C, g, s), !0);
      case 6:
        return (E.fn.call(E.context, e, C, g, s, i), !0);
    }
    for (n = 1, Q = new Array(I - 1); n < I; n++) Q[n - 1] = arguments[n];
    E.fn.apply(E.context, Q);
  } else {
    var o = E.length,
      l;
    for (n = 0; n < o; n++)
      switch ((E[n].once && this.removeListener(A, E[n].fn, void 0, !0), I)) {
        case 1:
          E[n].fn.call(E[n].context);
          break;
        case 2:
          E[n].fn.call(E[n].context, e);
          break;
        case 3:
          E[n].fn.call(E[n].context, e, C);
          break;
        case 4:
          E[n].fn.call(E[n].context, e, C, g);
          break;
        default:
          if (!Q)
            for (l = 1, Q = new Array(I - 1); l < I; l++)
              Q[l - 1] = arguments[l];
          E[n].fn.apply(E[n].context, Q);
      }
  }
  return !0;
};
yA.prototype.on = function (A, e, C) {
  return zi(this, A, e, C, !1);
};
yA.prototype.once = function (A, e, C) {
  return zi(this, A, e, C, !0);
};
yA.prototype.removeListener = function (A, e, C, g) {
  var s = FA ? FA + A : A;
  if (!this._events[s]) return this;
  if (!e) return (Ne(this, s), this);
  var i = this._events[s];
  if (i.fn)
    i.fn === e && (!g || i.once) && (!C || i.context === C) && Ne(this, s);
  else {
    for (var B = 0, E = [], I = i.length; B < I; B++)
      (i[B].fn !== e || (g && !i[B].once) || (C && i[B].context !== C)) &&
        E.push(i[B]);
    E.length ? (this._events[s] = E.length === 1 ? E[0] : E) : Ne(this, s);
  }
  return this;
};
yA.prototype.removeAllListeners = function (A) {
  var e;
  return (
    A
      ? ((e = FA ? FA + A : A), this._events[e] && Ne(this, e))
      : ((this._events = new fe()), (this._eventsCount = 0)),
    this
  );
};
yA.prototype.off = yA.prototype.removeListener;
yA.prototype.addListener = yA.prototype.on;
yA.prefixed = FA;
yA.EventEmitter = yA;
rg = yA;
var Jt = {};
Lt(Jt, "ConnectionType", () => lt);
Lt(Jt, "PeerErrorType", () => nA);
Lt(Jt, "BaseConnectionErrorType", () => jC);
Lt(Jt, "DataConnectionErrorType", () => ag);
Lt(Jt, "SerializationType", () => aC);
Lt(Jt, "SocketEventType", () => rt);
Lt(Jt, "ServerMessageType", () => pA);
var lt = (function (t) {
    return ((t.Data = "data"), (t.Media = "media"), t);
  })({}),
  nA = (function (t) {
    return (
      (t.BrowserIncompatible = "browser-incompatible"),
      (t.Disconnected = "disconnected"),
      (t.InvalidID = "invalid-id"),
      (t.InvalidKey = "invalid-key"),
      (t.Network = "network"),
      (t.PeerUnavailable = "peer-unavailable"),
      (t.SslUnavailable = "ssl-unavailable"),
      (t.ServerError = "server-error"),
      (t.SocketError = "socket-error"),
      (t.SocketClosed = "socket-closed"),
      (t.UnavailableID = "unavailable-id"),
      (t.WebRTC = "webrtc"),
      t
    );
  })({}),
  jC = (function (t) {
    return (
      (t.NegotiationFailed = "negotiation-failed"),
      (t.ConnectionClosed = "connection-closed"),
      t
    );
  })({}),
  ag = (function (t) {
    return (
      (t.NotOpenYet = "not-open-yet"),
      (t.MessageToBig = "message-too-big"),
      t
    );
  })({}),
  aC = (function (t) {
    return (
      (t.Binary = "binary"),
      (t.BinaryUTF8 = "binary-utf8"),
      (t.JSON = "json"),
      (t.None = "raw"),
      t
    );
  })({}),
  rt = (function (t) {
    return (
      (t.Message = "message"),
      (t.Disconnected = "disconnected"),
      (t.Error = "error"),
      (t.Close = "close"),
      t
    );
  })({}),
  pA = (function (t) {
    return (
      (t.Heartbeat = "HEARTBEAT"),
      (t.Candidate = "CANDIDATE"),
      (t.Offer = "OFFER"),
      (t.Answer = "ANSWER"),
      (t.Open = "OPEN"),
      (t.Error = "ERROR"),
      (t.IdTaken = "ID-TAKEN"),
      (t.InvalidKey = "INVALID-KEY"),
      (t.Leave = "LEAVE"),
      (t.Expire = "EXPIRE"),
      t
    );
  })({});
const Hi = "1.5.5";
class GE extends rg.EventEmitter {
  constructor(A, e, C, g, s, i = 5e3) {
    (super(),
      (this.pingInterval = i),
      (this._disconnected = !0),
      (this._messagesQueue = []));
    const B = A ? "wss://" : "ws://";
    this._baseUrl = B + e + ":" + C + g + "peerjs?key=" + s;
  }
  start(A, e) {
    this._id = A;
    const C = `${this._baseUrl}&id=${A}&token=${e}`;
    this._socket ||
      !this._disconnected ||
      ((this._socket = new WebSocket(C + "&version=" + Hi)),
      (this._disconnected = !1),
      (this._socket.onmessage = (g) => {
        let s;
        try {
          ((s = JSON.parse(g.data)), U.log("Server message received:", s));
        } catch {
          U.log("Invalid server message", g.data);
          return;
        }
        this.emit(rt.Message, s);
      }),
      (this._socket.onclose = (g) => {
        this._disconnected ||
          (U.log("Socket closed.", g),
          this._cleanup(),
          (this._disconnected = !0),
          this.emit(rt.Disconnected));
      }),
      (this._socket.onopen = () => {
        this._disconnected ||
          (this._sendQueuedMessages(),
          U.log("Socket open"),
          this._scheduleHeartbeat());
      }));
  }
  _scheduleHeartbeat() {
    this._wsPingTimer = setTimeout(() => {
      this._sendHeartbeat();
    }, this.pingInterval);
  }
  _sendHeartbeat() {
    if (!this._wsOpen()) {
      U.log("Cannot send heartbeat, because socket closed");
      return;
    }
    const A = JSON.stringify({ type: pA.Heartbeat });
    (this._socket.send(A), this._scheduleHeartbeat());
  }
  _wsOpen() {
    return !!this._socket && this._socket.readyState === 1;
  }
  _sendQueuedMessages() {
    const A = [...this._messagesQueue];
    this._messagesQueue = [];
    for (const e of A) this.send(e);
  }
  send(A) {
    if (this._disconnected) return;
    if (!this._id) {
      this._messagesQueue.push(A);
      return;
    }
    if (!A.type) {
      this.emit(rt.Error, "Invalid message");
      return;
    }
    if (!this._wsOpen()) return;
    const e = JSON.stringify(A);
    this._socket.send(e);
  }
  close() {
    this._disconnected || (this._cleanup(), (this._disconnected = !0));
  }
  _cleanup() {
    (this._socket &&
      ((this._socket.onopen =
        this._socket.onmessage =
        this._socket.onclose =
          null),
      this._socket.close(),
      (this._socket = void 0)),
      clearTimeout(this._wsPingTimer));
  }
}
class Wi {
  constructor(A) {
    this.connection = A;
  }
  startConnection(A) {
    const e = this._startPeerConnection();
    if (
      ((this.connection.peerConnection = e),
      this.connection.type === lt.Media &&
        A._stream &&
        this._addTracksToConnection(A._stream, e),
      A.originator)
    ) {
      const C = this.connection,
        g = { ordered: !!A.reliable },
        s = e.createDataChannel(C.label, g);
      (C._initializeDataChannel(s), this._makeOffer());
    } else this.handleSDP("OFFER", A.sdp);
  }
  _startPeerConnection() {
    U.log("Creating RTCPeerConnection.");
    const A = new RTCPeerConnection(this.connection.provider.options.config);
    return (this._setupListeners(A), A);
  }
  _setupListeners(A) {
    const e = this.connection.peer,
      C = this.connection.connectionId,
      g = this.connection.type,
      s = this.connection.provider;
    (U.log("Listening for ICE candidates."),
      (A.onicecandidate = (i) => {
        !i.candidate ||
          !i.candidate.candidate ||
          (U.log(`Received ICE candidates for ${e}:`, i.candidate),
          s.socket.send({
            type: pA.Candidate,
            payload: { candidate: i.candidate, type: g, connectionId: C },
            dst: e,
          }));
      }),
      (A.oniceconnectionstatechange = () => {
        switch (A.iceConnectionState) {
          case "failed":
            (U.log("iceConnectionState is failed, closing connections to " + e),
              this.connection.emitError(
                jC.NegotiationFailed,
                "Negotiation of connection to " + e + " failed.",
              ),
              this.connection.close());
            break;
          case "closed":
            (U.log("iceConnectionState is closed, closing connections to " + e),
              this.connection.emitError(
                jC.ConnectionClosed,
                "Connection to " + e + " closed.",
              ),
              this.connection.close());
            break;
          case "disconnected":
            U.log(
              "iceConnectionState changed to disconnected on the connection with " +
                e,
            );
            break;
          case "completed":
            A.onicecandidate = () => {};
            break;
        }
        this.connection.emit("iceStateChanged", A.iceConnectionState);
      }),
      U.log("Listening for data channel"),
      (A.ondatachannel = (i) => {
        U.log("Received data channel");
        const B = i.channel;
        s.getConnection(e, C)._initializeDataChannel(B);
      }),
      U.log("Listening for remote stream"),
      (A.ontrack = (i) => {
        U.log("Received remote stream");
        const B = i.streams[0],
          E = s.getConnection(e, C);
        if (E.type === lt.Media) {
          const I = E;
          this._addStreamToMediaConnection(B, I);
        }
      }));
  }
  cleanup() {
    U.log("Cleaning up PeerConnection to " + this.connection.peer);
    const A = this.connection.peerConnection;
    if (!A) return;
    ((this.connection.peerConnection = null),
      (A.onicecandidate =
        A.oniceconnectionstatechange =
        A.ondatachannel =
        A.ontrack =
          () => {}));
    const e = A.signalingState !== "closed";
    let C = !1;
    const g = this.connection.dataChannel;
    (g && (C = !!g.readyState && g.readyState !== "closed"),
      (e || C) && A.close());
  }
  async _makeOffer() {
    const A = this.connection.peerConnection,
      e = this.connection.provider;
    try {
      const C = await A.createOffer(this.connection.options.constraints);
      (U.log("Created offer."),
        this.connection.options.sdpTransform &&
          typeof this.connection.options.sdpTransform == "function" &&
          (C.sdp = this.connection.options.sdpTransform(C.sdp) || C.sdp));
      try {
        (await A.setLocalDescription(C),
          U.log("Set localDescription:", C, `for:${this.connection.peer}`));
        let g = {
          sdp: C,
          type: this.connection.type,
          connectionId: this.connection.connectionId,
          metadata: this.connection.metadata,
        };
        if (this.connection.type === lt.Data) {
          const s = this.connection;
          g = {
            ...g,
            label: s.label,
            reliable: s.reliable,
            serialization: s.serialization,
          };
        }
        e.socket.send({
          type: pA.Offer,
          payload: g,
          dst: this.connection.peer,
        });
      } catch (g) {
        g !=
          "OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer" &&
          (e.emitError(nA.WebRTC, g),
          U.log("Failed to setLocalDescription, ", g));
      }
    } catch (C) {
      (e.emitError(nA.WebRTC, C), U.log("Failed to createOffer, ", C));
    }
  }
  async _makeAnswer() {
    const A = this.connection.peerConnection,
      e = this.connection.provider;
    try {
      const C = await A.createAnswer();
      (U.log("Created answer."),
        this.connection.options.sdpTransform &&
          typeof this.connection.options.sdpTransform == "function" &&
          (C.sdp = this.connection.options.sdpTransform(C.sdp) || C.sdp));
      try {
        (await A.setLocalDescription(C),
          U.log("Set localDescription:", C, `for:${this.connection.peer}`),
          e.socket.send({
            type: pA.Answer,
            payload: {
              sdp: C,
              type: this.connection.type,
              connectionId: this.connection.connectionId,
            },
            dst: this.connection.peer,
          }));
      } catch (g) {
        (e.emitError(nA.WebRTC, g),
          U.log("Failed to setLocalDescription, ", g));
      }
    } catch (C) {
      (e.emitError(nA.WebRTC, C), U.log("Failed to create answer, ", C));
    }
  }
  async handleSDP(A, e) {
    e = new RTCSessionDescription(e);
    const C = this.connection.peerConnection,
      g = this.connection.provider;
    U.log("Setting remote description", e);
    const s = this;
    try {
      (await C.setRemoteDescription(e),
        U.log(`Set remoteDescription:${A} for:${this.connection.peer}`),
        A === "OFFER" && (await s._makeAnswer()));
    } catch (i) {
      (g.emitError(nA.WebRTC, i), U.log("Failed to setRemoteDescription, ", i));
    }
  }
  async handleCandidate(A) {
    U.log("handleCandidate:", A);
    try {
      (await this.connection.peerConnection.addIceCandidate(A),
        U.log(`Added ICE candidate for:${this.connection.peer}`));
    } catch (e) {
      (this.connection.provider.emitError(nA.WebRTC, e),
        U.log("Failed to handleCandidate, ", e));
    }
  }
  _addTracksToConnection(A, e) {
    if (
      (U.log(`add tracks from stream ${A.id} to peer connection`), !e.addTrack)
    )
      return U.error(
        "Your browser does't support RTCPeerConnection#addTrack. Ignored.",
      );
    A.getTracks().forEach((C) => {
      e.addTrack(C, A);
    });
  }
  _addStreamToMediaConnection(A, e) {
    (U.log(`add stream ${A.id} to media connection ${e.connectionId}`),
      e.addStream(A));
  }
}
class Ni extends rg.EventEmitter {
  emitError(A, e) {
    (U.error("Error:", e), this.emit("error", new jE(`${A}`, e)));
  }
}
class jE extends Error {
  constructor(A, e) {
    (typeof e == "string" ? super(e) : (super(), Object.assign(this, e)),
      (this.type = A));
  }
}
class Xi extends Ni {
  get open() {
    return this._open;
  }
  constructor(A, e, C) {
    (super(),
      (this.peer = A),
      (this.provider = e),
      (this.options = C),
      (this._open = !1),
      (this.metadata = C.metadata));
  }
}
class _e extends Xi {
  static #A = (this.ID_PREFIX = "mc_");
  get type() {
    return lt.Media;
  }
  get localStream() {
    return this._localStream;
  }
  get remoteStream() {
    return this._remoteStream;
  }
  constructor(A, e, C) {
    (super(A, e, C),
      (this._localStream = this.options._stream),
      (this.connectionId =
        this.options.connectionId || _e.ID_PREFIX + RA.randomToken()),
      (this._negotiator = new Wi(this)),
      this._localStream &&
        this._negotiator.startConnection({
          _stream: this._localStream,
          originator: !0,
        }));
  }
  _initializeDataChannel(A) {
    ((this.dataChannel = A),
      (this.dataChannel.onopen = () => {
        (U.log(`DC#${this.connectionId} dc connection success`),
          this.emit("willCloseOnRemote"));
      }),
      (this.dataChannel.onclose = () => {
        (U.log(`DC#${this.connectionId} dc closed for:`, this.peer),
          this.close());
      }));
  }
  addStream(A) {
    (U.log("Receiving stream", A),
      (this._remoteStream = A),
      super.emit("stream", A));
  }
  handleMessage(A) {
    const e = A.type,
      C = A.payload;
    switch (A.type) {
      case pA.Answer:
        (this._negotiator.handleSDP(e, C.sdp), (this._open = !0));
        break;
      case pA.Candidate:
        this._negotiator.handleCandidate(C.candidate);
        break;
      default:
        U.warn(`Unrecognized message type:${e} from peer:${this.peer}`);
        break;
    }
  }
  answer(A, e = {}) {
    if (this._localStream) {
      U.warn(
        "Local stream already exists on this MediaConnection. Are you answering a call twice?",
      );
      return;
    }
    ((this._localStream = A),
      e && e.sdpTransform && (this.options.sdpTransform = e.sdpTransform),
      this._negotiator.startConnection({
        ...this.options._payload,
        _stream: A,
      }));
    const C = this.provider._getMessages(this.connectionId);
    for (const g of C) this.handleMessage(g);
    this._open = !0;
  }
  close() {
    (this._negotiator &&
      (this._negotiator.cleanup(), (this._negotiator = null)),
      (this._localStream = null),
      (this._remoteStream = null),
      this.provider &&
        (this.provider._removeConnection(this), (this.provider = null)),
      this.options && this.options._stream && (this.options._stream = null),
      this.open && ((this._open = !1), super.emit("close")));
  }
}
class ZE {
  constructor(A) {
    this._options = A;
  }
  _buildRequest(A) {
    const e = this._options.secure ? "https" : "http",
      { host: C, port: g, path: s, key: i } = this._options,
      B = new URL(`${e}://${C}:${g}${s}${i}/${A}`);
    return (
      B.searchParams.set("ts", `${Date.now()}${Math.random()}`),
      B.searchParams.set("version", Hi),
      fetch(B.href, { referrerPolicy: this._options.referrerPolicy })
    );
  }
  async retrieveId() {
    try {
      const A = await this._buildRequest("id");
      if (A.status !== 200) throw new Error(`Error. Status:${A.status}`);
      return A.text();
    } catch (A) {
      U.error("Error retrieving ID", A);
      let e = "";
      throw (
        this._options.path === "/" &&
          this._options.host !== RA.CLOUD_HOST &&
          (e =
            " If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),
        new Error("Could not get an ID from the server." + e)
      );
    }
  }
  async listAllPeers() {
    try {
      const A = await this._buildRequest("peers");
      if (A.status !== 200) {
        if (A.status === 401) {
          let e = "";
          throw (
            this._options.host === RA.CLOUD_HOST
              ? (e =
                  "It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.")
              : (e =
                  "You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature."),
            new Error(
              "It doesn't look like you have permission to list peers IDs. " +
                e,
            )
          );
        }
        throw new Error(`Error. Status:${A.status}`);
      }
      return A.json();
    } catch (A) {
      throw (
        U.error("Error retrieving list peers", A),
        new Error("Could not get list peers from the server." + A)
      );
    }
  }
}
class $e extends Xi {
  static #A = (this.ID_PREFIX = "dc_");
  static #t = (this.MAX_BUFFERED_AMOUNT = 8388608);
  get type() {
    return lt.Data;
  }
  constructor(A, e, C) {
    (super(A, e, C),
      (this.connectionId = this.options.connectionId || $e.ID_PREFIX + Yi()),
      (this.label = this.options.label || this.connectionId),
      (this.reliable = !!this.options.reliable),
      (this._negotiator = new Wi(this)),
      this._negotiator.startConnection(
        this.options._payload || { originator: !0, reliable: this.reliable },
      ));
  }
  _initializeDataChannel(A) {
    ((this.dataChannel = A),
      (this.dataChannel.onopen = () => {
        (U.log(`DC#${this.connectionId} dc connection success`),
          (this._open = !0),
          this.emit("open"));
      }),
      (this.dataChannel.onmessage = (e) => {
        U.log(`DC#${this.connectionId} dc onmessage:`, e.data);
      }),
      (this.dataChannel.onclose = () => {
        (U.log(`DC#${this.connectionId} dc closed for:`, this.peer),
          this.close());
      }));
  }
  close(A) {
    if (A?.flush) {
      this.send({ __peerData: { type: "close" } });
      return;
    }
    (this._negotiator &&
      (this._negotiator.cleanup(), (this._negotiator = null)),
      this.provider &&
        (this.provider._removeConnection(this), (this.provider = null)),
      this.dataChannel &&
        ((this.dataChannel.onopen = null),
        (this.dataChannel.onmessage = null),
        (this.dataChannel.onclose = null),
        (this.dataChannel = null)),
      this.open && ((this._open = !1), super.emit("close")));
  }
  send(A, e = !1) {
    if (!this.open) {
      this.emitError(
        ag.NotOpenYet,
        "Connection is not open. You should listen for the `open` event before sending messages.",
      );
      return;
    }
    return this._send(A, e);
  }
  async handleMessage(A) {
    const e = A.payload;
    switch (A.type) {
      case pA.Answer:
        await this._negotiator.handleSDP(A.type, e.sdp);
        break;
      case pA.Candidate:
        await this._negotiator.handleCandidate(e.candidate);
        break;
      default:
        U.warn("Unrecognized message type:", A.type, "from peer:", this.peer);
        break;
    }
  }
}
class lg extends $e {
  get bufferSize() {
    return this._bufferSize;
  }
  _initializeDataChannel(A) {
    (super._initializeDataChannel(A),
      (this.dataChannel.binaryType = "arraybuffer"),
      this.dataChannel.addEventListener("message", (e) =>
        this._handleDataMessage(e),
      ));
  }
  _bufferedSend(A) {
    (this._buffering || !this._trySend(A)) &&
      (this._buffer.push(A), (this._bufferSize = this._buffer.length));
  }
  _trySend(A) {
    if (!this.open) return !1;
    if (this.dataChannel.bufferedAmount > $e.MAX_BUFFERED_AMOUNT)
      return (
        (this._buffering = !0),
        setTimeout(() => {
          ((this._buffering = !1), this._tryBuffer());
        }, 50),
        !1
      );
    try {
      this.dataChannel.send(A);
    } catch (e) {
      return (
        U.error(`DC#:${this.connectionId} Error when sending:`, e),
        (this._buffering = !0),
        this.close(),
        !1
      );
    }
    return !0;
  }
  _tryBuffer() {
    if (!this.open || this._buffer.length === 0) return;
    const A = this._buffer[0];
    this._trySend(A) &&
      (this._buffer.shift(),
      (this._bufferSize = this._buffer.length),
      this._tryBuffer());
  }
  close(A) {
    if (A?.flush) {
      this.send({ __peerData: { type: "close" } });
      return;
    }
    ((this._buffer = []), (this._bufferSize = 0), super.close());
  }
  constructor(...A) {
    (super(...A),
      (this._buffer = []),
      (this._bufferSize = 0),
      (this._buffering = !1));
  }
}
class bC extends lg {
  close(A) {
    (super.close(A), (this._chunkedData = {}));
  }
  constructor(A, e, C) {
    (super(A, e, C),
      (this.chunker = new Ki()),
      (this.serialization = aC.Binary),
      (this._chunkedData = {}));
  }
  _handleDataMessage({ data: A }) {
    const e = Bi(A),
      C = e.__peerData;
    if (C) {
      if (C.type === "close") {
        this.close();
        return;
      }
      this._handleChunk(e);
      return;
    }
    this.emit("data", e);
  }
  _handleChunk(A) {
    const e = A.__peerData,
      C = this._chunkedData[e] || { data: [], count: 0, total: A.total };
    if (
      ((C.data[A.n] = new Uint8Array(A.data)),
      C.count++,
      (this._chunkedData[e] = C),
      C.total === C.count)
    ) {
      delete this._chunkedData[e];
      const g = YE(C.data);
      this._handleDataMessage({ data: g });
    }
  }
  _send(A, e) {
    const C = Ei(A);
    if (C instanceof Promise) return this._send_blob(C);
    if (!e && C.byteLength > this.chunker.chunkedMTU) {
      this._sendChunks(C);
      return;
    }
    this._bufferedSend(C);
  }
  async _send_blob(A) {
    const e = await A;
    if (e.byteLength > this.chunker.chunkedMTU) {
      this._sendChunks(e);
      return;
    }
    this._bufferedSend(e);
  }
  _sendChunks(A) {
    const e = this.chunker.chunk(A);
    U.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);
    for (const C of e) this.send(C, !0);
  }
}
class _E extends lg {
  _handleDataMessage({ data: A }) {
    super.emit("data", A);
  }
  _send(A, e) {
    this._bufferedSend(A);
  }
  constructor(...A) {
    (super(...A), (this.serialization = aC.None));
  }
}
class $E extends lg {
  _handleDataMessage({ data: A }) {
    const e = this.parse(this.decoder.decode(A)),
      C = e.__peerData;
    if (C && C.type === "close") {
      this.close();
      return;
    }
    this.emit("data", e);
  }
  _send(A, e) {
    const C = this.encoder.encode(this.stringify(A));
    if (C.byteLength >= RA.chunkedMTU) {
      this.emitError(ag.MessageToBig, "Message too big for JSON channel");
      return;
    }
    this._bufferedSend(C);
  }
  constructor(...A) {
    (super(...A),
      (this.serialization = aC.JSON),
      (this.encoder = new TextEncoder()),
      (this.decoder = new TextDecoder()),
      (this.stringify = JSON.stringify),
      (this.parse = JSON.parse));
  }
}
class cg extends Ni {
  static #A = (this.DEFAULT_KEY = "peerjs");
  get id() {
    return this._id;
  }
  get options() {
    return this._options;
  }
  get open() {
    return this._open;
  }
  get socket() {
    return this._socket;
  }
  get connections() {
    const A = Object.create(null);
    for (const [e, C] of this._connections) A[e] = C;
    return A;
  }
  get destroyed() {
    return this._destroyed;
  }
  get disconnected() {
    return this._disconnected;
  }
  constructor(A, e) {
    (super(),
      (this._serializers = {
        raw: _E,
        json: $E,
        binary: bC,
        "binary-utf8": bC,
        default: bC,
      }),
      (this._id = null),
      (this._lastServerId = null),
      (this._destroyed = !1),
      (this._disconnected = !1),
      (this._open = !1),
      (this._connections = new Map()),
      (this._lostMessages = new Map()));
    let C;
    if (
      (A && A.constructor == Object ? (e = A) : A && (C = A.toString()),
      (e = {
        debug: 0,
        host: RA.CLOUD_HOST,
        port: RA.CLOUD_PORT,
        path: "/",
        key: cg.DEFAULT_KEY,
        token: RA.randomToken(),
        config: RA.defaultConfig,
        referrerPolicy: "strict-origin-when-cross-origin",
        serializers: {},
        ...e,
      }),
      (this._options = e),
      (this._serializers = {
        ...this._serializers,
        ...this.options.serializers,
      }),
      this._options.host === "/" &&
        (this._options.host = window.location.hostname),
      this._options.path &&
        (this._options.path[0] !== "/" &&
          (this._options.path = "/" + this._options.path),
        this._options.path[this._options.path.length - 1] !== "/" &&
          (this._options.path += "/")),
      this._options.secure === void 0 && this._options.host !== RA.CLOUD_HOST
        ? (this._options.secure = RA.isSecure())
        : this._options.host == RA.CLOUD_HOST && (this._options.secure = !0),
      this._options.logFunction && U.setLogFunction(this._options.logFunction),
      (U.logLevel = this._options.debug || 0),
      (this._api = new ZE(e)),
      (this._socket = this._createServerConnection()),
      !RA.supports.audioVideo && !RA.supports.data)
    ) {
      this._delayedAbort(
        nA.BrowserIncompatible,
        "The current browser does not support WebRTC",
      );
      return;
    }
    if (C && !RA.validateId(C)) {
      this._delayedAbort(nA.InvalidID, `ID "${C}" is invalid`);
      return;
    }
    C
      ? this._initialize(C)
      : this._api
          .retrieveId()
          .then((g) => this._initialize(g))
          .catch((g) => this._abort(nA.ServerError, g));
  }
  _createServerConnection() {
    const A = new GE(
      this._options.secure,
      this._options.host,
      this._options.port,
      this._options.path,
      this._options.key,
      this._options.pingInterval,
    );
    return (
      A.on(rt.Message, (e) => {
        this._handleMessage(e);
      }),
      A.on(rt.Error, (e) => {
        this._abort(nA.SocketError, e);
      }),
      A.on(rt.Disconnected, () => {
        this.disconnected ||
          (this.emitError(nA.Network, "Lost connection to server."),
          this.disconnect());
      }),
      A.on(rt.Close, () => {
        this.disconnected ||
          this._abort(nA.SocketClosed, "Underlying socket is already closed.");
      }),
      A
    );
  }
  _initialize(A) {
    ((this._id = A), this.socket.start(A, this._options.token));
  }
  _handleMessage(A) {
    const e = A.type,
      C = A.payload,
      g = A.src;
    switch (e) {
      case pA.Open:
        ((this._lastServerId = this.id),
          (this._open = !0),
          this.emit("open", this.id));
        break;
      case pA.Error:
        this._abort(nA.ServerError, C.msg);
        break;
      case pA.IdTaken:
        this._abort(nA.UnavailableID, `ID "${this.id}" is taken`);
        break;
      case pA.InvalidKey:
        this._abort(nA.InvalidKey, `API KEY "${this._options.key}" is invalid`);
        break;
      case pA.Leave:
        (U.log(`Received leave message from ${g}`),
          this._cleanupPeer(g),
          this._connections.delete(g));
        break;
      case pA.Expire:
        this.emitError(nA.PeerUnavailable, `Could not connect to peer ${g}`);
        break;
      case pA.Offer: {
        const s = C.connectionId;
        let i = this.getConnection(g, s);
        if (
          (i &&
            (i.close(),
            U.warn(`Offer received for existing Connection ID:${s}`)),
          C.type === lt.Media)
        ) {
          const E = new _e(g, this, {
            connectionId: s,
            _payload: C,
            metadata: C.metadata,
          });
          ((i = E), this._addConnection(g, i), this.emit("call", E));
        } else if (C.type === lt.Data) {
          const E = new this._serializers[C.serialization](g, this, {
            connectionId: s,
            _payload: C,
            metadata: C.metadata,
            label: C.label,
            serialization: C.serialization,
            reliable: C.reliable,
          });
          ((i = E), this._addConnection(g, i), this.emit("connection", E));
        } else {
          U.warn(`Received malformed connection type:${C.type}`);
          return;
        }
        const B = this._getMessages(s);
        for (const E of B) i.handleMessage(E);
        break;
      }
      default: {
        if (!C) {
          U.warn(`You received a malformed message from ${g} of type ${e}`);
          return;
        }
        const s = C.connectionId,
          i = this.getConnection(g, s);
        i && i.peerConnection
          ? i.handleMessage(A)
          : s
            ? this._storeMessage(s, A)
            : U.warn("You received an unrecognized message:", A);
        break;
      }
    }
  }
  _storeMessage(A, e) {
    (this._lostMessages.has(A) || this._lostMessages.set(A, []),
      this._lostMessages.get(A).push(e));
  }
  _getMessages(A) {
    const e = this._lostMessages.get(A);
    return e ? (this._lostMessages.delete(A), e) : [];
  }
  connect(A, e = {}) {
    if (((e = { serialization: "default", ...e }), this.disconnected)) {
      (U.warn(
        "You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.",
      ),
        this.emitError(
          nA.Disconnected,
          "Cannot connect to new Peer after disconnecting from server.",
        ));
      return;
    }
    const C = new this._serializers[e.serialization](A, this, e);
    return (this._addConnection(A, C), C);
  }
  call(A, e, C = {}) {
    if (this.disconnected) {
      (U.warn(
        "You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.",
      ),
        this.emitError(
          nA.Disconnected,
          "Cannot connect to new Peer after disconnecting from server.",
        ));
      return;
    }
    if (!e) {
      U.error(
        "To call a peer, you must provide a stream from your browser's `getUserMedia`.",
      );
      return;
    }
    const g = new _e(A, this, { ...C, _stream: e });
    return (this._addConnection(A, g), g);
  }
  _addConnection(A, e) {
    (U.log(`add connection ${e.type}:${e.connectionId} to peerId:${A}`),
      this._connections.has(A) || this._connections.set(A, []),
      this._connections.get(A).push(e));
  }
  _removeConnection(A) {
    const e = this._connections.get(A.peer);
    if (e) {
      const C = e.indexOf(A);
      C !== -1 && e.splice(C, 1);
    }
    this._lostMessages.delete(A.connectionId);
  }
  getConnection(A, e) {
    const C = this._connections.get(A);
    if (!C) return null;
    for (const g of C) if (g.connectionId === e) return g;
    return null;
  }
  _delayedAbort(A, e) {
    setTimeout(() => {
      this._abort(A, e);
    }, 0);
  }
  _abort(A, e) {
    (U.error("Aborting!"),
      this.emitError(A, e),
      this._lastServerId ? this.disconnect() : this.destroy());
  }
  destroy() {
    this.destroyed ||
      (U.log(`Destroy peer with ID:${this.id}`),
      this.disconnect(),
      this._cleanup(),
      (this._destroyed = !0),
      this.emit("close"));
  }
  _cleanup() {
    for (const A of this._connections.keys())
      (this._cleanupPeer(A), this._connections.delete(A));
    this.socket.removeAllListeners();
  }
  _cleanupPeer(A) {
    const e = this._connections.get(A);
    if (e) for (const C of e) C.close();
  }
  disconnect() {
    if (this.disconnected) return;
    const A = this.id;
    (U.log(`Disconnect peer with ID:${A}`),
      (this._disconnected = !0),
      (this._open = !1),
      this.socket.close(),
      (this._lastServerId = A),
      (this._id = null),
      this.emit("disconnected", A));
  }
  reconnect() {
    if (this.disconnected && !this.destroyed)
      (U.log(`Attempting reconnection to server with ID ${this._lastServerId}`),
        (this._disconnected = !1),
        this._initialize(this._lastServerId));
    else {
      if (this.destroyed)
        throw new Error(
          "This peer cannot reconnect to the server. It has already been destroyed.",
        );
      if (!this.disconnected && !this.open)
        U.error(
          "In a hurry? We're still trying to make the initial connection!",
        );
      else
        throw new Error(
          `Peer ${this.id} cannot reconnect because it is not disconnected from the server!`,
        );
    }
  }
  listAllPeers(A = (e) => {}) {
    this._api
      .listAllPeers()
      .then((e) => A(e))
      .catch((e) => this._abort(nA.ServerError, e));
  }
}
var is = cg;
const Bs = 8,
  qi = "14.0",
  AI = 4,
  de = 5,
  yC = "dalmuri-room-",
  Es = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
  tI = () =>
    Array.from(
      { length: de },
      () => Es[Math.floor(Math.random() * Es.length)],
    ).join(""),
  eI = (t) =>
    t
      .toUpperCase()
      .replace(/[^A-Z2-9]/g, "")
      .replace(/[IO]/g, "")
      .slice(0, de);
class it extends Error {
  why;
  constructor(A) {
    (super(A), (this.why = A));
  }
}
const hg = {
  nopeer: "그 코드의 방을 찾지 못했어요. 코드를 다시 확인해 주세요",
  service:
    "연결 서비스에 닿지 못했어요. 인터넷을 확인하고 잠시 뒤에 다시 해 주세요",
  timeout: "연결이 너무 오래 걸려요. 인터넷이 괜찮은지 확인하고 다시 해 주세요",
  closed: "연결이 끊겼어요",
  full: "방이 가득 찼어요 (최대 4명)",
  ver: `게임 버전이 달라요 (내 파일은 v${qi}). 방장과 같은 버전의 파일을 써 주세요`,
  started: "이미 게임이 시작된 방이에요. 시작한 뒤에는 들어올 수 없어요",
};
class CI {
  role = "";
  code = "";
  closed = !1;
  seen = new Map();
  onMsg = () => {};
  onGone = () => {};
  onIncoming = () => {};
  peer = null;
  conns = new Map();
  slotOf = new Map();
  host() {
    return new Promise((A, e) => {
      let C = 0;
      const g = () => {
        if (++C > 8) {
          e(new it("service"));
          return;
        }
        const s = tI();
        let i = !1,
          B;
        try {
          B = new is(yC + s);
        } catch {
          e(new it("service"));
          return;
        }
        const E = setTimeout(() => {
          if (!i) {
            i = !0;
            try {
              B.destroy();
            } catch {}
            e(new it("timeout"));
          }
        }, 12e3);
        (B.on("open", () => {
          i ||
            ((i = !0),
            clearTimeout(E),
            (this.peer = B),
            (this.role = "host"),
            (this.code = s),
            B.on("connection", (I) =>
              I.on("open", () => {
                (this.hook(I), this.onIncoming(I));
              }),
            ),
            B.on("disconnected", () => {
              if (!this.closed)
                try {
                  B.reconnect();
                } catch {}
            }),
            B.on("error", () => {}),
            A(s));
        }),
          B.on("error", (I) => {
            if (!i) {
              ((i = !0), clearTimeout(E));
              try {
                B.destroy();
              } catch {}
              I.type === "unavailable-id" ? g() : e(new it("service"));
            }
          }));
      };
      g();
    });
  }
  join(A) {
    return new Promise((e, C) => {
      let g = !1,
        s;
      const i = setTimeout(() => B("timeout"), 15e3),
        B = (E) => {
          if (!g) {
            ((g = !0), clearTimeout(i));
            try {
              s.destroy();
            } catch {}
            ((this.peer = null), C(new it(E)));
          }
        };
      try {
        s = new is(`${yC}g${Math.random().toString(36).slice(2, 10)}`);
      } catch {
        B("service");
        return;
      }
      ((this.peer = s),
        s.on("error", (E) => {
          g || B(E.type === "peer-unavailable" ? "nopeer" : "service");
        }),
        s.on("open", () => {
          const E = s.connect(yC + A, { serialization: "raw", reliable: !0 });
          (E.on("open", () => {
            g ||
              ((g = !0),
              clearTimeout(i),
              (this.role = "guest"),
              (this.code = A),
              this.hook(E),
              this.assign(0, E),
              e());
          }),
            E.on("error", () => B("service")),
            E.on("close", () => B("closed")));
        }));
    });
  }
  hook(A) {
    (this.slotOf.set(A, -1),
      A.on("data", (e) => {
        let C;
        try {
          C = JSON.parse(
            typeof e == "string" ? e : new TextDecoder().decode(e),
          );
        } catch {
          return;
        }
        if (!C || typeof C.t != "string") return;
        const g = this.slotOf.get(A) ?? -1;
        (g >= 0 && this.seen.set(g, performance.now()), this.onMsg(g, C, A));
      }),
      A.on("close", () => this.lost(A)),
      A.on("error", () => this.lost(A)));
  }
  lost(A) {
    const e = this.slotOf.get(A);
    (this.slotOf.delete(A),
      !(e === void 0 || e < 0) &&
        this.conns.get(e) === A &&
        (this.conns.delete(e),
        this.seen.delete(e),
        this.closed || this.onGone(e)));
  }
  assign(A, e) {
    (this.slotOf.set(e, A),
      this.conns.set(A, e),
      this.seen.set(A, performance.now()));
  }
  has(A) {
    return this.conns.has(A);
  }
  slots() {
    return [...this.conns.keys()];
  }
  send(A, e) {
    const C = this.conns.get(A);
    if (!C || !C.open) return !1;
    try {
      return (C.send(JSON.stringify(e)), !0);
    } catch {
      return !1;
    }
  }
  sendAll(A, e = -1) {
    const C = JSON.stringify(A);
    for (const [g, s] of this.conns)
      if (!(g === e || !s.open))
        try {
          s.send(C);
        } catch {}
  }
  backlog(A) {
    return this.conns.get(A)?.dataChannel?.bufferedAmount ?? 0;
  }
  kick(A) {
    const e = this.conns.get(A);
    (this.conns.delete(A),
      this.seen.delete(A),
      e &&
        (this.slotOf.delete(e),
        setTimeout(() => {
          try {
            e.close();
          } catch {}
        }, 250)));
  }
  closeLater(A) {
    (this.slotOf.delete(A),
      setTimeout(() => {
        try {
          A.close();
        } catch {}
      }, 400));
  }
  close() {
    this.closed = !0;
    for (const A of this.conns.values())
      try {
        A.close();
      } catch {}
    (this.conns.clear(), this.seen.clear());
    try {
      this.peer?.destroy();
    } catch {}
    this.peer = null;
  }
}
const gI = "assets/game-image-9565e8dcda3c.png",
  sI = "assets/game-image-1b609b86cc87.png",
  iI = "assets/game-image-93e3ff323b4f.png",
  BI = 4,
  Gi = (t) => Math.max(1, Math.round(BI * t));
function fg(t, A, e) {
  const C = (((t % 360) + 360) % 360) / 60,
    g = (1 - Math.abs(2 * e - 1)) * A,
    s = g * (1 - Math.abs((C % 2) - 1)),
    i = e - g / 2,
    [B, E, I] =
      C < 1
        ? [g, s, 0]
        : C < 2
          ? [s, g, 0]
          : C < 3
            ? [0, g, s]
            : C < 4
              ? [0, s, g]
              : C < 5
                ? [s, 0, g]
                : [g, 0, s];
  return [B + i, E + i, I + i];
}
const AC = (t, A, e) =>
    (4278190080 |
      (((Math.min(1, e) * 255) | 0) << 16) |
      (((Math.min(1, A) * 255) | 0) << 8) |
      ((Math.min(1, t) * 255) | 0)) >>>
    0,
  Is = new Map(),
  EI = 4278190080;
function dg(t) {
  let A = Is.get(t);
  if (!A) {
    const e = Math.ceil(c / t) + 1,
      C = Math.ceil(w / t) + 1,
      { c: g, g: s } = G(e, C),
      i = new ImageData(e, C);
    ((A = {
      c: g,
      g: s,
      img: i,
      px: new Uint32Array(i.data.buffer),
      w: e,
      h: C,
    }),
      Is.set(t, A));
  }
  return A;
}
function ug(t, A, e, C, g) {
  const s = Math.max(0, A),
    i = Math.max(0, e),
    B = Math.min(t.w, C),
    E = Math.min(t.h, g);
  if (B <= s || E <= i) return null;
  for (let I = i; I < E; I++) t.px.fill(EI, I * t.w + s, I * t.w + B);
  return [s, i, B, E];
}
function pg(t, A, e, [C, g, s, i]) {
  (A.g.putImageData(A.img, 0, 0, C, g, s - C, i - g),
    t.save(),
    (t.imageSmoothingEnabled = !1),
    (t.globalCompositeOperation = "lighter"),
    t.drawImage(
      A.c,
      C,
      g,
      s - C,
      i - g,
      C * e,
      g * e,
      (s - C) * e,
      (i - g) * e,
    ),
    t.restore());
}
const Re = [0.22, 0.4, 0.58, 0.78],
  II = [0.95, 0.64, 0.42, 0.26, 0.14];
function qt(t, A, e, C, g, s, i, B) {
  if (i <= 0.004) return;
  const E = dg(B),
    I = ug(
      E,
      Math.floor((e - g) / B),
      Math.floor((C - s) / B),
      Math.ceil((e + g) / B),
      Math.ceil((C + s) / B),
    );
  if (!I) return;
  const [Q, n, o] = fg(A, 1, 0.6),
    l = II.map((b) => AC(Q * b * i, n * b * i, o * b * i)),
    [a, h, y, m] = I;
  for (let b = h; b < m; b++) {
    const v = ((b + 0.5) * B - C) / s;
    for (let d = a; d < y; d++) {
      const k = ((d + 0.5) * B - e) / g,
        x = Math.sqrt(k * k + v * v);
      x >= 1 ||
        (E.px[b * E.w + d] =
          l[x < Re[0] ? 0 : x < Re[1] ? 1 : x < Re[2] ? 2 : x < Re[3] ? 3 : 4]);
    }
  }
  pg(t, E, B, I);
}
function ZC(t, A, e, C, g, s, i, B) {
  if (s <= 0 || s >= 1) return;
  const E = 1 - (1 - s) * (1 - s),
    I = (34 + 230 * E) * g,
    Q = Math.ceil(L(E === 0 ? 0 : (1 - s) * (1 - s) * i, 0, 1) * 4) / 4;
  if (Q <= 0) return;
  const n = dg(B),
    o = ug(
      n,
      Math.floor((e - I) / B) - 1,
      Math.floor((C - I) / B) - 1,
      Math.ceil((e + I) / B) + 1,
      Math.ceil((C + I) / B) + 1,
    );
  if (!o) return;
  const [l, a, h] = fg(A + 30, 1, 0.66),
    y = AC(l * Q, a * Q, h * Q),
    m = s < 0.55,
    b = Math.cos(0.32),
    v = Math.sin(0.32),
    d = I * 0.62,
    k = Math.ceil((M * I) / (B * 0.6)),
    [x, T, P, K] = o,
    p = (S, D) => {
      S >= x && S < P && D >= T && D < K && (n.px[D * n.w + S] = y);
    };
  for (let S = 0; S < k; S++) {
    const D = (S / k) * M,
      Y = d * Math.cos(D),
      N = I * Math.sin(D),
      R = Math.floor((e + Y * b - N * v) / B),
      q = Math.floor((C + Y * v + N * b) / B);
    (p(R, q), m && (p(R + 1, q), p(R, q + 1)));
  }
  pg(t, n, B, o);
}
function ji(t, A, e, C, g, s, i, B, E, I) {
  if (E <= 0.01) return;
  const Q = dg(I),
    n = ug(
      Q,
      Math.floor((C - 16) / I),
      Math.floor(g / I) - 1,
      Math.ceil((C + s + 16) / I) + 1,
      Math.ceil((g + i) / I) + 1,
    );
  if (!n) return;
  const [o, l, a, h] = n,
    y = (m, b, v) => {
      m >= o &&
        m < a &&
        b >= l &&
        b < h &&
        v > Q.px[b * Q.w + m] &&
        (Q.px[b * Q.w + m] = v);
    };
  for (let m = 0; m < B; m++) {
    const b = (A * (0.07 + J(m, 1) * 0.12) + J(m, 2)) % 1,
      v =
        C +
        s * (0.08 + J(m, 3) * 0.84) +
        Math.sin(A * (0.7 + J(m, 4)) + m * 1.7) * 12,
      d = g + i * (1 - b),
      k = Math.sin(b * Math.PI) * E * (0.35 + J(m, 5) * 0.65),
      x = k > 0.5 ? 1 : k > 0.22 ? 0.62 : k > 0.08 ? 0.34 : 0;
    if (x === 0) continue;
    const [T, P, K] = fg(e + J(m, 6) * 110, 1, 0.68),
      p = Math.floor(v / I),
      S = Math.floor(d / I);
    if ((y(p, S, AC(T * x, P * x, K * x)), J(m, 7) > 0.55)) {
      const D = AC(T * x * 0.4, P * x * 0.4, K * x * 0.4);
      (y(p - 1, S, D), y(p + 1, S, D), y(p, S - 1, D), y(p, S + 1, D));
    }
  }
  pg(t, Q, I, n);
}
const gA = {
  slime: {
    name: "슬라임",
    hp: 14,
    speed: 62,
    dmg: 8,
    r: 17,
    xp: 1,
    rgb: r.green,
    size: 46,
  },
  bat: {
    name: "박쥐",
    hp: 8,
    speed: 150,
    dmg: 6,
    r: 12,
    xp: 1,
    rgb: r.pink,
    size: 42,
  },
  ghost: {
    name: "유령",
    hp: 24,
    speed: 88,
    dmg: 10,
    r: 16,
    xp: 2,
    rgb: r.cyan,
    size: 50,
  },
  skull: {
    name: "불꽃 해골",
    hp: 40,
    speed: 78,
    dmg: 12,
    r: 18,
    xp: 3,
    rgb: r.orange,
    size: 54,
  },
  mage: {
    name: "어둠의 마법사",
    hp: 30,
    speed: 70,
    dmg: 10,
    r: 17,
    xp: 4,
    rgb: r.violet,
    size: 58,
  },
  golem: {
    name: "용암 골렘",
    hp: 280,
    speed: 46,
    dmg: 22,
    r: 36,
    xp: 20,
    rgb: r.fire,
    size: 104,
  },
  king: {
    name: "슬라임 킹",
    hp: 3200,
    speed: 52,
    dmg: 26,
    r: 74,
    xp: 120,
    rgb: r.green,
    size: 190,
  },
  queen: {
    name: "슬라임 퀸",
    hp: 3800,
    speed: 58,
    dmg: 22,
    r: 66,
    xp: 150,
    rgb: r.pink,
    size: 184,
  },
};
function Zi(t) {
  const A = t / 60,
    e = [["slime", Math.max(3, 10 - A * 1.2)]];
  return (
    A >= 0.4 && e.push(["bat", 5 + A * 0.4]),
    A >= 1.2 && e.push(["ghost", 4]),
    A >= 2 && e.push(["skull", 4.5]),
    A >= 3.2 && e.push(["mage", 3]),
    A >= 4.5 && e.push(["golem", 0.5 + A * 0.08]),
    e
  );
}
const ke = [
    {
      id: "bolt",
      kind: "weapon",
      name: "마력탄",
      max: 10,
      rgb: r.violet,
      desc: [
        "가까운 적에게 마력탄을 쏴요",
        "마력탄 +1발",
        "마력탄 피해 +30%",
        "관통 +1",
        "마력탄 +1발",
        "발사 속도 +30%",
        "마력탄 피해 +30%",
        "마력탄 +1발",
        "관통 +1",
      ],
      finale: {
        name: "별무리 마력포",
        desc: "마력탄이 2발 늘고, 몇 초마다 사방으로 별 마력탄이 뚫고 퍼져 나가요",
      },
    },
    {
      id: "blades",
      kind: "weapon",
      name: "별빛 검",
      max: 10,
      rgb: r.cyan,
      desc: [
        "검 2자루가 몸 주위를 돌며 베어요",
        "검 +1자루",
        "회전 반경과 피해 증가",
        "검 +1자루",
        "회전 속도 +30%",
        "검 +2자루",
        "회전 반경과 피해 증가",
        "검 +1자루",
        "회전 속도 +25%",
      ],
      finale: {
        name: "별무리 검무",
        desc: "검이 8자루가 되어 꼬리를 끌며 돌고, 몇 초마다 바깥으로 쏘아졌다 돌아와요",
      },
    },
    {
      id: "lightning",
      kind: "weapon",
      name: "천둥",
      max: 10,
      rgb: r.gold,
      desc: [
        "번개가 적 사이를 튕기며 내리쳐요",
        "연쇄 +1",
        "피해 +30%",
        "연쇄 +2",
        "쿨타임 -25%",
        "번개 2줄기",
        "피해 +30%",
        "연쇄 +2",
        "번개 3줄기",
      ],
      finale: {
        name: "뇌신의 심판",
        desc: "번개가 훨씬 더 많이 튕기고, 맞은 자리에 한동안 전기장이 남아요",
      },
    },
    {
      id: "meteor",
      kind: "weapon",
      name: "유성",
      max: 10,
      rgb: r.fire,
      desc: [
        "하늘에서 유성이 떨어져 폭발해요",
        "유성 +1개",
        "폭발 범위 +25%",
        "유성 +1개",
        "피해 +40%",
        "유성 +2개",
        "폭발 범위 +20%",
        "쿨타임 -20%",
        "피해 +40%, 유성 +1개",
      ],
      finale: {
        name: "유성우",
        desc: "유성이 쉬지 않고 쏟아지고, 떨어진 자리가 한동안 불타요",
      },
    },
    {
      id: "nova",
      kind: "weapon",
      name: "서리 파동",
      max: 10,
      rgb: r.ice,
      desc: [
        "얼음 파동으로 적을 밀치고 느리게 해요",
        "범위 +20%",
        "피해 +50%",
        "쿨타임 -25%",
        "범위 +25%",
        "두 번 연속 방출",
        "피해 +40%",
        "범위 +20%",
        "쿨타임 -20%",
      ],
      finale: {
        name: "절대영도",
        desc: "파동에 맞은 적이 꽁꽁 얼어붙고, 깨지면 얼음 조각이 사방으로 터져요",
      },
    },
    {
      id: "hp",
      kind: "passive",
      name: "생명의 축복",
      max: 10,
      rgb: r.red,
      desc: ["최대 체력 +25, 즉시 회복"],
      finale: {
        name: "생명의 결정",
        desc: "최대 체력이 +120 늘고 초당 체력 +1이 회복돼요",
      },
    },
    {
      id: "speed",
      kind: "passive",
      name: "바람의 걸음",
      max: 10,
      rgb: r.green,
      desc: ["이동 속도 +6%"],
      finale: { name: "질풍", desc: "이동 속도 +26%, 대시 재사용 -25%" },
    },
    {
      id: "power",
      kind: "passive",
      name: "마력 증폭",
      max: 10,
      rgb: r.pink,
      desc: ["모든 피해 +12%"],
      finale: { name: "마력 폭주", desc: "모든 피해 +48%, 치명타 확률 +15%" },
    },
    {
      id: "haste",
      kind: "passive",
      name: "빠른 시전",
      max: 10,
      rgb: r.gold,
      desc: ["쿨타임 -7%"],
      finale: { name: "시간의 틈", desc: "쿨타임이 한 번 더 -20% 줄어요" },
    },
    {
      id: "magnet",
      kind: "passive",
      name: "끌어당김",
      max: 10,
      rgb: r.cyan,
      desc: ["경험치 흡수 범위 +35%"],
      finale: { name: "중력 우물", desc: "흡수 범위가 +130% 크게 넓어져요" },
    },
    {
      id: "regen",
      kind: "passive",
      name: "재생",
      max: 10,
      rgb: r.green,
      desc: ["초당 체력 +0.6 회복"],
      finale: {
        name: "달빛 샘",
        desc: "초당 체력 +2.4가 회복되고, 방패가 30초마다 내구도 1을 되찾아요",
      },
    },
    {
      id: "wisdom",
      kind: "passive",
      name: "지혜",
      max: 10,
      rgb: r.violet,
      desc: ["경험치 획득 +12%"],
      finale: {
        name: "깨달음",
        desc: "경험치 획득 +60%, 재료를 모을 때 가끔 하나 더 얻어요",
      },
    },
  ],
  QI = (t) => ke.find((A) => A.id === t),
  mg = (t, A) => !!t.finale && A + 1 >= t.max,
  nI = (t, A) =>
    mg(t, A) ? t.finale.desc : t.desc[Math.min(A, t.desc.length - 1)];
function we(t, A, e, C, g, s, i) {
  const B = Math.hypot(A, e) || 1;
  ((t.fly = {
    t: 0,
    dur: g,
    vx: (A / B) * C,
    vy: (e / B) * C,
    v0: C,
    peak: s,
    spin: (Math.random() < 0.5 ? -1 : 1) * u(9, 16),
    gen: i,
    hit: [t.id],
  }),
    (t.kx = 0),
    (t.ky = 0),
    (t.frozen = 0),
    (t.face = A >= 0 ? 1 : -1));
}
function _i(t) {
  const A = L(t.t / t.dur, 0, 1);
  return 4 * t.peak * A * (1 - A);
}
function oI(t, A, e) {
  const C = A.fly;
  C.t += e;
  const g = Math.exp(-0.5 * e);
  ((C.vx *= g), (C.vy *= g), (A.x += C.vx * e), (A.y += C.vy * e));
  const s = Math.hypot(C.vx, C.vy);
  (Math.random() < e * 40 &&
    t.fx.emit(
      A.x,
      A.y - _i(C),
      -C.vx * 0.1 + u(-40, 40),
      -C.vy * 0.1 + u(-40, 40),
      u(0.15, 0.3),
      u(3, 5),
      gA[A.type].rgb,
      2,
      0,
      !0,
    ),
    s > 240 && rI(t, A, C, s),
    A.fly && C.t >= C.dur && lI(t, A));
}
function rI(t, A, e, C) {
  for (const g of t.enemies) {
    if (g === A || g.dead || g.fly) continue;
    const s = (A.r + g.r) * 0.9,
      i = g.x - A.x,
      B = g.y - A.y;
    if (i > s || i < -s || B > s || B < -s) continue;
    const E = Math.hypot(i, B);
    if (
      !(E > s || e.hit.includes(g.id)) &&
      (e.hit.length < 40 && e.hit.push(g.id),
      aI(t, A, e, g, i / (E || 1), B / (E || 1), C),
      !A.fly)
    )
      return;
  }
}
function aI(t, A, e, C, g, s, i) {
  const B = L(i / e.v0, 0.35, 1.3),
    E = Math.hypot(e.vx, e.vy) || 1,
    I = (e.vx / E) * 0.7 + g * 0.6,
    Q = (e.vy / E) * 0.7 + s * 0.6,
    n = (A.x + C.x) / 2,
    o = (A.y + C.y) / 2,
    l = t.fx;
  (l.burst(n, o, r.white, 5, 330, 0.25, 3, !0),
    l.burst(n, o, gA[C.type].rgb, 5, 240, 0.3, 4),
    t.snd.play("strike", 0.9 + 0.3 * B));
  const a = t.car;
  if (
    (a &&
      ((a.pin = a.pinT > 0 ? a.pin + 1 : 1),
      (a.pinT = 1.4),
      (a.pin === 4 || (a.pin > 4 && a.pin % 6 === 0)) &&
        (l.text(
          n,
          o - 70,
          `스트라이크! x${a.pin}`,
          "#ffe27a",
          24 + Math.min(14, a.pin),
        ),
        l.shake(0.12),
        t.rumble(0.4, 120))),
    C.boss)
  ) {
    (t.hurtEnemy(C, C.maxHp * 0.01),
      (e.vx *= -0.3),
      (e.vy *= -0.3),
      (e.t = Math.max(e.t, e.dur * 0.7)));
    return;
  }
  if (C.big) {
    (t.hurtEnemy(C, C.maxHp * 0.2 * B),
      C.dead ||
        ((C.kx = (I / (Math.hypot(I, Q) || 1)) * 380),
        (C.ky = (Q / (Math.hypot(I, Q) || 1)) * 380)),
      (e.vx *= 0.35),
      (e.vy *= 0.35));
    return;
  }
  (e.gen < 3
    ? (we(
        C,
        I,
        Q,
        Math.max(460, i * 0.95),
        Math.max(0.45, e.dur * 0.8),
        e.peak * 0.8,
        e.gen + 1,
      ),
      (C.fly.hit = e.hit.slice()),
      C.fly.hit.push(C.id))
    : t.hurtEnemy(C, C.maxHp * 4),
    (e.vx *= 0.82),
    (e.vy *= 0.82));
}
function lI(t, A) {
  const e = gA[A.type];
  A.fly = void 0;
  const C = t.fx;
  (t.decals.push({ x: A.x, y: A.y, r: A.r * 1.9, life: 8, max: 8, rgb: e.rgb }),
    C.burst(A.x, A.y, e.rgb, 12, 380, 0.5, 5),
    C.burst(A.x, A.y, r.white, 4, 260, 0.25, 3, !0),
    C.ring(A.x, A.y, 6, 72, 0.3, e.rgb, 4),
    C.shake(0.04),
    t.snd.play("splat"),
    t.kill(A));
  const g = t.car;
  g &&
    A.dead &&
    (g.kills++,
    (g.combo = g.comboT > 0 ? g.combo + 1 : 1),
    (g.comboT = 2.4),
    g.combo >= 2 &&
      (g.combo < 6 || g.combo % 3 === 0) &&
      C.text(
        g.x,
        g.y - 120,
        `로드킬 x${g.combo}`,
        "#ffe27a",
        26 + Math.min(14, g.combo * 1.5),
      ));
}
const Qs = (t, A) => ((t * 92837111) ^ (A * 689287499)) & 4095;
function cI(t, A) {
  const e = t.heroes();
  for (const C of t.used) C.length = 0;
  t.used.length = 0;
  for (const C of t.enemies) {
    if (C.dead) continue;
    const g = t.grid[Qs(Math.floor(C.x / 64), Math.floor(C.y / 64))];
    (g.length === 0 && t.used.push(g), g.push(C));
  }
  for (const C of t.enemies) {
    if (C.dead) continue;
    if (((C.t += A), (C.flash -= A), (C.slow -= A), (C.bladeCd -= A), C.fly)) {
      oI(t, C, A);
      continue;
    }
    if (C.frozen > 0) {
      ((C.frozen -= A), (C.x += C.kx * A), (C.y += C.ky * A));
      const a = Math.min(1, A * 5);
      ((C.kx -= C.kx * a), (C.ky -= C.ky * a));
      continue;
    }
    let g = e[0];
    if (e.length > 1) {
      let a = 1 / 0;
      for (const h of e) {
        const y = (h.x - C.x) * (h.x - C.x) + (h.y - C.y) * (h.y - C.y);
        y < a && ((a = y), (g = h));
      }
    }
    const s = g.x - C.x,
      i = g.y - C.y,
      B = Math.hypot(s, i) || 1,
      E = s / B,
      I = i / B,
      Q = C.speed * (C.slow > 0 ? 0.45 : 1);
    let n = E * Q,
      o = I * Q;
    switch (C.type) {
      case "bat": {
        const a = Math.sin(C.t * 6 + C.phase) * 70;
        ((n += -I * a), (o += E * a));
        break;
      }
      case "mage": {
        (B < 250
          ? ((n = -E * Q), (o = -I * Q))
          : B < 340 && ((n = -I * Q * 0.8), (o = E * Q * 0.8)),
          (C.cd -= A),
          C.cd <= 0 &&
            B < 700 &&
            ((C.cd = 2.6),
            t.orb(C.x, C.y, Math.atan2(i, s), 200, C.dmg, r.pink)));
        break;
      }
      case "king": {
        ((C.cd -= A),
          C.cd <= 0 &&
            ((C.cd = 4.2),
            t.strike({
              x: g.x,
              y: g.y + 30,
              t: 0,
              delay: 1,
              r: 150,
              dmg: C.dmg * 1.05,
              kind: "slam",
              hit: !1,
            })));
        break;
      }
      case "queen": {
        if (
          (B < 280
            ? ((n = -E * Q), (o = -I * Q))
            : B < 400 && ((n = -I * Q * 0.8), (o = E * Q * 0.8)),
          (C.ai -= A),
          C.ai <= 0 &&
            ((C.ai2 = (C.ai2 + 1) % 3),
            (C.ai = [3.2, 2.7, 2.4][C.ai2]),
            (C.cd = 0.15)),
          (C.cd -= A),
          C.cd <= 0)
        )
          if (C.ai2 === 0) {
            C.cd = 0.8;
            const a = Math.atan2(i, s);
            for (let h = -2; h <= 2; h++)
              t.orb(C.x, C.y, a + h * 0.22, 240, C.dmg * 0.55, r.pink, 9);
            t.fx.ring(C.x, C.y, 16, 90, 0.3, r.pink, 4);
          } else if (C.ai2 === 1) {
            C.cd = 0.95;
            const a = 20,
              h = u(0, M);
            for (let y = 0; y < a; y++)
              t.orb(C.x, C.y, h + (y / a) * M, 170, C.dmg * 0.5, r.pink, 8);
            t.fx.ring(C.x, C.y, 20, 120, 0.4, r.pink, 5);
          } else {
            C.cd = 1.7;
            const a = 0.5;
            (t.strike({
              x: g.x + g.vx * a,
              y: g.y + 30 + g.vy * a,
              t: 0,
              delay: 1.1,
              r: 118,
              dmg: C.dmg * 1.1,
              kind: "slam",
              hit: !1,
              rgb: r.pink,
              spawn: 2,
            }),
              t.strike({
                x: g.x,
                y: g.y + 30,
                t: 0,
                delay: 1.35,
                r: 118,
                dmg: C.dmg * 1.1,
                kind: "slam",
                hit: !1,
                rgb: r.pink,
                spawn: 2,
              }));
          }
        break;
      }
    }
    ((C.x += (n + C.kx) * A), (C.y += (o + C.ky) * A));
    const l = Math.min(1, A * 5);
    if (
      ((C.kx -= C.kx * l),
      (C.ky -= C.ky * l),
      Math.abs(n) > 5 && (C.face = n > 0 ? 1 : -1),
      !C.boss && C.type !== "ghost")
    ) {
      const a = Math.floor(C.x / 64),
        h = Math.floor(C.y / 64);
      for (let y = -1; y <= 1; y++)
        for (let m = -1; m <= 1; m++)
          for (const b of t.grid[Qs(a + y, h + m)]) {
            if (b === C || b.dead || b.boss) continue;
            const v = C.x - b.x,
              d = C.y - b.y,
              k = C.r + b.r,
              x = v * v + d * d;
            if (x < k * k * 0.8 && x > 0.01) {
              const T = Math.sqrt(x),
                P = (k * 0.9 - T) * 6 * A;
              ((C.x += (v / T) * P), (C.y += (d / T) * P));
            }
          }
    }
    if (B > 1500 && !C.boss) {
      const a = u(0, M);
      ((C.x = g.x + Math.cos(a) * 720), (C.y = g.y + Math.sin(a) * 440));
    }
  }
}
const tC = 100,
  bg = 150,
  EA = 1.15,
  _C = 220,
  xt = 840,
  Gt = 1260,
  yg = 150,
  CA = ["90,190,255", "255,150,60", "235,120,255"],
  _A = ["#8fe9ff", "#ffb066", "#ff8cf0"],
  $i = 28,
  AB = xt / 220,
  tB = [260, 330, 400],
  hI = [0.85, 1.15, 1.5],
  eB = [190, 250, 310],
  vg = 1600,
  fI = 0.16,
  CB = [
    {
      id: "rocket",
      name: "로켓 스타트",
      keys: "W + S",
      tip: "제자리에서 떨다가 최고 400km/h 로 쾅",
      lv: [0.5, 1.1, 1.8],
      stop: !0,
    },
    {
      id: "spin",
      name: "회오리 스핀",
      keys: "A + D",
      tip: "제자리에서 돌다가 충격파로 날려요",
      lv: [0.5, 1.1, 1.8],
      stop: !0,
    },
    {
      id: "back",
      name: "후진 로켓",
      keys: "S + Shift",
      tip: "멈춘 채 모았다가 뒤로 쾅",
      lv: [0.5, 1.1, 1.8],
      stop: !0,
    },
    {
      id: "jump",
      name: "점프 슬램",
      keys: "Space",
      tip: "달리다 뛰어올라 착지 충격파",
      lv: [0.3, 0.75, 1.3],
      stop: !1,
    },
    {
      id: "beam",
      name: "하이빔",
      keys: "마우스 오른쪽",
      tip: "전조등을 모아 눈부신 빛줄기를 쏴요",
      lv: [0.45, 0.95, 1.6],
      stop: !1,
    },
  ],
  kg = 0.5,
  dI = 0.12,
  ns = 80,
  uI = 0.6,
  $t = (t) => CB.find((A) => A.id === t),
  pI = 260,
  os = 0.9,
  Bt = 0.24,
  lC = 46,
  $C = 61 * EA,
  eC = 34 * EA,
  wg = (t) => t.map(([A, e]) => [A * EA, e * EA]),
  jA = wg([
    [-36, -29],
    [-36, 29],
    [36, -29],
    [36, 29],
  ]),
  Ag = wg([
    [44.5, -22.5],
    [44.5, 22.5],
  ]),
  vt = wg([
    [-49.5, -21],
    [-49.5, 21],
  ]);
function gB(t, A, e) {
  return {
    x: t,
    y: A,
    ang: e,
    vx: 0,
    vy: 0,
    steer: 0,
    occ: !1,
    wreck: !1,
    wreckT: 0,
    hp: _C,
    maxHp: _C,
    lamps: !0,
    gas: 0,
    brake: 0,
    slide: 0,
    sp: 0,
    t: 0,
    flash: 0,
    born: 1,
    prune: 2,
    combo: 0,
    comboT: 0,
    kills: 0,
    skids: [],
    last: [null, null, null, null],
    hits: new Map(),
    atk: new Map(),
    vf: 0,
    vr: 0,
    beta: 0,
    grip: 8,
    drift: 0,
    drifting: !1,
    charge: 0,
    boost: 0,
    boostK: 0,
    boostLv: 0,
    ign: 0,
    jit: 0,
    rum: 0,
    pin: 0,
    pinT: 0,
    puffs: [],
    trail: [],
    art: "",
    artT: 0,
    artLv: 0,
    arm: 0,
    cool: 0,
    lock: 0,
    heat: 0,
    beamK: 0,
    rocket: 0,
    rocketV: 0,
    rocketDir: 1,
    rocketAge: 0,
    over: Gt,
    spinW: 0,
    spinDir: 1,
    air: 0,
    airDur: 1,
    airPeak: 0,
    airH: 0,
    airLv: 0,
    beam: null,
    rush: 0,
    tapK: 0,
    rushFull: !1,
  };
}
const sB = (t) => xt * (1 + kg * t.rush);
function mA(t, A, e) {
  const C = Math.cos(t.ang),
    g = Math.sin(t.ang);
  return { x: t.x + C * A - g * e, y: t.y + g * A + C * e };
}
const Mg = 0.55,
  mI = 700,
  rs = 2.4,
  iB = (t) => 1 + t.airH / mI;
function DA(t, A, e) {
  const C = iB(t),
    g = mA(t, A * C, e * C);
  return { x: g.x, y: g.y - t.airH * Mg };
}
function bI(t, A, e) {
  const C = A - t.x,
    g = e - t.y,
    s = Math.cos(t.ang),
    i = Math.sin(t.ang),
    B = C * s + g * i,
    E = -C * i + g * s;
  return Math.hypot(
    Math.max(Math.abs(B) - $C, 0),
    Math.max(Math.abs(E) - eC, 0),
  );
}
function BB(t, A) {
  return bI(t, A.x, A.y + lC) < 62;
}
function ft(t, A, e, C, g, s, i, B) {
  (t.puffs.length > 150 && t.puffs.shift(),
    t.puffs.push({ x: A, y: e, vx: C, vy: g, life: B, max: B, r: s, k: i }));
}
function yI(t, A, e) {
  const C = t.fx,
    g = A.ign;
  A.ign = Math.max(0, A.ign - e);
  const s = Math.cos(A.ang),
    i = Math.sin(A.ang);
  if (
    g > Bt &&
    ((C.trauma = Math.max(C.trauma, 0.26)),
    (A.rum -= e) <= 0 && ((A.rum = 0.11), t.rumble(0.3, 120)),
    Math.random() < e * 20)
  ) {
    const B = mA(A, -60 * EA, u(-14, 14));
    ft(
      A,
      B.x,
      B.y,
      -s * u(20, 60) + u(-20, 20),
      -i * u(20, 60) + u(-20, 20),
      u(6, 9),
      0.5,
      u(0.6, 1),
    );
  }
  if (g > Bt && A.ign <= Bt) {
    ((A.jit = 2.2),
      C.shake(0.4),
      C.ring(A.x, A.y, 20, 140, 0.3, r.gold, 4),
      t.rumble(0.85, 280));
    for (let B = 0; B < 2; B++) {
      const E = mA(A, -62 * EA, B ? 13 : -13);
      C.burst(E.x, E.y, "255,170,70", 6, 260, 0.3, 4);
      for (let I = 0; I < 4; I++)
        ft(
          A,
          E.x,
          E.y,
          -s * u(60, 170) + u(-40, 40),
          -i * u(60, 170) + u(-40, 40),
          u(8, 13),
          0.8,
          u(0.8, 1.3),
        );
    }
  }
}
function vI(t, A, e) {
  const C = t.input,
    g = Math.min(C.taps, 4);
  if (
    ((C.taps = 0),
    (A.tapK = Math.max(0, A.tapK - e * 5)),
    !A.occ || A.ign > Bt || t.cine)
  ) {
    ((A.rush = 0), (A.rushFull = !1));
    return;
  }
  if (
    ((A.rush *= Math.max(0, 1 - uI * e)),
    A.rush < 0.015 && (A.rush = 0),
    A.rush < 0.5 && (A.rushFull = !1),
    g <= 0)
  )
    return;
  ((A.tapK = 1), (A.rush = Math.min(1, A.rush + dI * g)));
  const s = Math.cos(A.ang),
    i = Math.sin(A.ang);
  if (A.rocket > 0)
    ((A.rocketV = Math.min(vg, A.rocketV + 45 * g)),
      (A.over = Math.max(A.over, A.rocketV)));
  else if (A.lock < 0.5) {
    const I = A.vx * s + A.vy * i,
      Q = 1 - Math.pow(L(I / sB(A), 0, 1), 2);
    ((A.vx += s * ns * g * Q), (A.vy += i * ns * g * Q));
  }
  const B = t.fx,
    E = A.rush >= 0.75 ? 2 : A.rush >= 0.4 ? 1 : 0;
  for (let I = 0; I < 2; I++) {
    const Q = mA(A, -58 * EA, I ? 13 : -13),
      n = u(260, 480);
    B.emit(
      Q.x,
      Q.y,
      -s * n + A.vx * 0.4 + u(-40, 40),
      -i * n + A.vy * 0.4 + u(-40, 40),
      u(0.1, 0.22),
      u(4, 8) * (1 + 0.15 * E),
      CA[E],
      1.6,
      0,
      !0,
    );
  }
  (t.snd.play("tap", A.rush),
    t.rumble(0.1 + 0.15 * A.rush, 40),
    (B.trauma = Math.max(B.trauma, 0.05 + 0.1 * A.rush)),
    t.kickCam(-s * (14 + 6 * E), -i * (14 + 6 * E), 0.005),
    A.rush >= 1 &&
      !A.rushFull &&
      ((A.rushFull = !0),
      B.ring(A.x, A.y, 20, 170, 0.3, CA[2], 5),
      B.text(A.x, A.y - 120, "연타 MAX!", _A[2], 24),
      t.snd.play("chargeLv", 3)));
}
function kI(t, A, e) {
  const C = t.hero,
    g = t.input;
  let s = 0,
    i = 0,
    B = !1;
  A.occ &&
    ((s = L(-g.y, -1, 1)),
    (i = L(g.x, -1, 1)),
    (B = g.dash),
    A.ign > Bt && s > 0 && (s = 0),
    A.art && $t(A.art).stop && ((s = 0), (B = !1), (i = 0)),
    A.rocket > 0 &&
      (A.rocketAge > 0.45 && s * A.rocketDir < -0.5
        ? (A.rocket = 0)
        : ((s = 0), (B = !1))),
    A.air > 0 && ((s = 0), (B = !1)));
  const E = A.air > 0;
  A.steer += (i - A.steer) * Math.min(1, e * 9);
  let I = Math.cos(A.ang),
    Q = Math.sin(A.ang),
    n = A.vx * I + A.vy * Q;
  const o = L(Math.abs(n) / xt, 0, 1),
    l = L(Math.abs(n) / 140, 0, 1);
  ((A.ang +=
    A.steer *
    (B ? 2.9 : 3) *
    (1 - 0.42 * o) *
    l *
    (1 + 0.2 * A.drift) *
    (n >= 0 ? 1 : -1) *
    (A.rocket > 0 ? 0.3 : E ? 0.5 : 1) *
    e),
    (A.ang = Math.atan2(Math.sin(A.ang), Math.cos(A.ang))),
    (I = Math.cos(A.ang)),
    (Q = Math.sin(A.ang)),
    (n = A.vx * I + A.vy * Q));
  let a = -A.vx * Q + A.vy * I;
  const h = Math.abs(a),
    y = sB(A),
    m = A.boost > 0 ? Math.max(Gt, y) : y;
  let b = 0;
  (s > 0.05
    ? n < -25
      ? (b = s)
      : (n += s * 780 * (1 - Math.pow(L(n / m, 0, 1), 1.5)) * e)
    : s < -0.05 &&
      (n > 25 ? (b = -s) : (n += s * 340 * (1 - L(-n / pI, 0, 1)) * e)),
    A.rocket > 0
      ? ((A.rocket -= e),
        (A.rocketAge += e),
        (A.boost = Math.max(A.boost, 0.12)),
        (n +=
          (A.rocketV * A.rocketDir - n) *
          Math.min(1, e * (A.rocketAge < 0.5 ? 10 : 6))))
      : A.boost > 0 && (n += 1500 * L(A.boost / 0.3, 0, 1) * e),
    b > 0 && (n -= Math.sign(n) * Math.min(Math.abs(n), 1400 * b * e)),
    B && (n *= Math.exp(-0.55 * e)));
  const v = A.occ && A.rocket <= 0 && A.over > Gt + 20 ? 0.6 : 1,
    d =
      E || A.rocket > 0
        ? 0
        : A.occ
          ? Math.abs(s) < 0.05
            ? (55 + Math.abs(n) * 0.4) * v
            : Math.abs(n) * 0.05
          : 600;
  ((n -= Math.sign(n) * Math.min(Math.abs(n), d * e)),
    n > y && A.boost <= 0 && !E && (n -= (n - y) * Math.min(1, 1.3 * v * e)),
    (n = L(n, -vg, Math.max(Gt, A.over))));
  const k = L(Math.hypot(n, a) / xt, 0, 1),
    x = A.occ
      ? E
        ? 0.5
        : A.rocket > 0
          ? 12
          : B
            ? 1.4
            : 9 - 4.6 * Math.abs(A.steer) * Math.pow(k, 0.8)
      : 7;
  if (
    (x < A.grip
      ? (A.grip = x)
      : (A.grip += (x - A.grip) * Math.min(1, e * 2.6)),
    n > 40)
  ) {
    const S = Math.atan2(a, n),
      D =
        A.grip +
        6 * L((Math.abs(S) - (B ? 0.5 : 0.55)) / (B ? 0.4 : 0.5), 0, 1),
      Y = S * Math.exp(-D * e),
      N =
        Math.hypot(n, a) *
        Math.exp(-(A.occ ? 0.5 : 4) * Math.abs(Math.sin(S)) * e);
    ((n = Math.cos(Y) * N), (a = Math.sin(Y) * N));
  } else a *= Math.exp(-(A.occ ? Math.max(A.grip, 4) : 7) * e);
  if (A.lock > 0.01) {
    const S = Math.exp(-7 * A.lock * e);
    ((n *= S), (a *= S));
  }
  ((A.vx = I * n - Q * a),
    (A.vy = Q * n + I * a),
    (A.x += A.vx * e),
    (A.y += A.vy * e),
    (A.vf = n),
    (A.vr = a),
    (A.beta = n > 40 ? Math.atan2(a, n) : 0),
    (A.sp = Math.hypot(A.vx, A.vy) / xt));
  const T = Math.min(1, e * 7);
  ((A.gas += ((A.occ && s > 0.05 ? s : 0) - A.gas) * T),
    (A.brake +=
      ((A.occ && (b > 0 || B || s < -0.05) ? 1 : 0) - A.brake) *
      Math.min(1, e * 14)));
  const P = A.occ && A.art && $t(A.art).stop ? 0.3 + 0.7 * A.heat : 0,
    K =
      !E &&
      A.occ &&
      !P &&
      ((h > 95 && Math.abs(n) > 90) ||
        (b > 0.4 && Math.abs(n) > 240) ||
        (B && Math.abs(n) > 130)),
    p = P || (K ? L(0.35 + h / 300 + (b > 0.4 ? 0.3 : 0), 0, 1) : 0);
  ((A.slide += (p - A.slide) * Math.min(1, e * 10)),
    K
      ? as(t, A, I, Q, B || b > 0.4)
      : A.art === "spin" && A.spinW > 3
        ? as(t, A, I, Q, !0)
        : A.last.fill(null),
    wI(t, A, e, B),
    A.occ &&
      ((C.x = A.x),
      (C.y = A.y),
      (C.vx = A.vx),
      (C.vy = A.vy),
      Math.abs(n) > 30 && (C.face = I >= 0 ? 1 : -1)));
}
function wI(t, A, e, C) {
  const g = A.drifting ? 0.17 : 0.3,
    s =
      A.occ &&
      A.ign <= Bt &&
      A.vf > (A.drifting ? 150 : 220) &&
      Math.abs(A.beta) > g &&
      (C || A.drifting);
  if (((A.drift += ((s ? 1 : 0) - A.drift) * Math.min(1, e * 7)), s)) {
    ((A.charge = Math.min(3.9, A.charge + e * (0.55 + Math.abs(A.beta)))),
      (A.drifting = !0));
    return;
  }
  (A.drifting &&
    A.charge >= 1 &&
    MI(t, A, A.charge >= 3.4 ? 3 : A.charge >= 2.2 ? 2 : 1),
    A.drifting && (A.charge = 0),
    (A.drifting = !1),
    (A.charge = Math.max(0, A.charge - e * 3)));
}
function MI(t, A, e) {
  ((A.boost = 0.5 + 0.4 * e),
    (A.boostLv = e),
    (A.boostK = Math.max(A.boostK, 0.6)));
  const C = t.fx,
    g = Math.cos(A.ang),
    s = Math.sin(A.ang);
  (t.kickCam(-g * (80 + 50 * e), -s * (80 + 50 * e), 0.06),
    C.ring(A.x, A.y, 20, 200 + e * 40, 0.4, CA[e - 1], 6),
    C.burst(A.x, A.y, CA[e - 1], 14 + e * 6, 520, 0.4, 5, !0),
    C.shake(0.16 + 0.08 * e),
    t.rumble(0.4 + 0.15 * e, 260),
    t.snd.play("boost", e),
    C.text(
      A.x,
      A.y - 120,
      ["부스트!", "슈퍼 부스트!", "울트라 부스트!"][e - 1],
      _A[e - 1],
      24 + e * 4,
    ));
}
function xI(t, A, e) {
  const C = t.fx,
    g = A.hp / A.maxHp;
  if (g < 0.5 && Math.random() < e * (1 - g) * 46) {
    const Q = DA(A, 38 * EA, u(-16, 16));
    (C.emit(
      Q.x,
      Q.y,
      u(-20, 20) + A.vx * 0.2,
      u(-70, -34) + A.vy * 0.2,
      u(0.7, 1.3),
      u(6, 12),
      g < 0.25 ? r.orange : "130,130,165",
      1.2,
      0,
    ),
      g < 0.25 &&
        Math.random() < 0.5 &&
        C.emit(
          Q.x,
          Q.y,
          u(-24, 24),
          u(-90, -50),
          u(0.3, 0.6),
          u(4, 8),
          r.fire,
          1,
          0,
        ));
  }
  if (!A.occ) return;
  const s = Math.cos(A.ang),
    i = Math.sin(A.ang),
    B = Math.min(1.5, Math.hypot(A.vx, A.vy) / xt);
  if (A.sp > 0.2 && Math.random() < e * 34 * Math.min(1, A.sp)) {
    const [Q, n] = jA[Math.random() < 0.5 ? 0 : 1],
      o = mA(A, Q, n);
    C.emit(
      o.x,
      o.y,
      u(-30, 30) - A.vx * 0.12,
      u(-30, 30) - A.vy * 0.12,
      u(0.3, 0.6),
      u(4, 8),
      "120,105,190",
      2,
      0,
    );
  }
  const E =
      A.gas > 0.8 && A.vf > -50 && A.vf < 260 && A.ign <= Bt
        ? 0.5 * (1 - Math.max(0, A.vf) / 260)
        : 0,
    I = Math.max(A.slide, A.drift * 0.9, E);
  if (I > 0.08)
    for (let Q = 0; Q < 2; Q++) {
      if (Math.random() >= e * 62 * I) continue;
      const n = mA(A, jA[Q][0], jA[Q][1]);
      ft(
        A,
        n.x,
        n.y,
        u(-34, 34) - A.vx * 0.12 - s * 20,
        u(-34, 34) - A.vy * 0.12 - i * 20 - 10,
        u(9, 14),
        I,
        u(0.8, 1.35),
      );
    }
  if (A.drifting && A.charge >= 1) {
    const Q = A.charge >= 3.4 ? 2 : A.charge >= 2.2 ? 1 : 0;
    for (let n = 0; n < 2; n++) {
      if (Math.random() >= e * (40 + 20 * Q)) continue;
      const o = mA(A, jA[n][0], jA[n][1]),
        l = Math.atan2(A.vy, A.vx) + Math.PI + u(-0.9, 0.9),
        a = u(180, 420);
      C.emit(
        o.x,
        o.y,
        Math.cos(l) * a,
        Math.sin(l) * a,
        u(0.2, 0.42),
        u(3, 5.5),
        CA[Q],
        2.2,
        0,
        !0,
      );
    }
  }
  if (A.boost > 0 || A.boostK > 0.1) {
    const Q = Math.max(0, A.boostLv - 1),
      n = A.rocket > 0 ? A.rocketDir : 1,
      o = A.rocket > 0 ? 1 + 0.35 * A.boostLv : 1;
    for (let l = 0; l < 2; l++) {
      const a = DA(A, -58 * EA * n, l ? 13 : -13),
        h = u(420, 760) * o;
      (C.emit(
        a.x,
        a.y,
        -s * h * n + A.vx * 0.5 + u(-40, 40),
        -i * h * n + A.vy * 0.5 + u(-40, 40),
        u(0.14, 0.3),
        u(6, 11) * o,
        CA[Q],
        1.6,
        0,
        Math.random() < 0.5,
      ),
        Math.random() < 0.6 &&
          C.emit(
            a.x,
            a.y,
            -s * h * 0.6 * n + A.vx * 0.5,
            -i * h * 0.6 * n + A.vy * 0.5,
            u(0.1, 0.2),
            u(3, 5) * o,
            r.white,
            1.6,
            0,
            !0,
          ));
    }
  }
  if (A.sp > 0.5 || A.boost > 0) {
    const Q = DA(A, vt[0][0], vt[0][1]),
      n = DA(A, vt[1][0], vt[1][1]);
    (A.trail.push({
      x0: Q.x,
      y0: Q.y,
      x1: n.x,
      y1: n.y,
      life: 0.5,
      k: A.boost > 0 ? 1 + A.boostLv : L(A.sp - 0.4, 0, 1),
    }),
      A.trail.length > 36 && A.trail.shift());
  }
  C.trauma = Math.max(C.trauma, 0.1 * B * B + 0.3 * A.boostK);
}
function as(t, A, e, C, g) {
  const s = 0.4 + 0.5 * A.slide;
  for (let i = 0; i < (g ? 4 : 2); i++) {
    const [B, E] = jA[i],
      I = A.x + e * B - C * E,
      Q = A.y + C * B + e * E,
      n = A.last[i];
    if (n) {
      if (Math.hypot(I - n.x, Q - n.y) < 5) continue;
      A.skids.push({ x0: n.x, y0: n.y, x1: I, y1: Q, life: 18, a: s });
    }
    ((A.last[i] = { x: I, y: Q }),
      Math.random() < 0.5 &&
        t.fx.emit(
          I,
          Q,
          u(-26, 26) - A.vx * 0.06,
          u(-26, 26) - A.vy * 0.06,
          u(0.35, 0.7),
          u(5, 8),
          "170,170,205",
          2.2,
          0,
        ));
  }
  A.skids.length > 560 && A.skids.splice(0, A.skids.length - 520);
}
const SI = (t, A) =>
  A >= t.lv[2] ? 3 : A >= t.lv[1] ? 2 : A >= t.lv[0] ? 1 : 0;
function FI(t, A, e) {
  const C = t.input,
    g = A.occ && A.ign <= Bt && !t.cine;
  A.cool = Math.max(0, A.cool - e);
  let s = "";
  (g &&
    A.cool <= 0 &&
    A.air <= 0 &&
    A.rocket <= 0 &&
    (A.art === "spin" || A.spinW < 1) &&
    (C.fwd && C.back
      ? (s = "rocket")
      : C.left && C.right
        ? (s = "spin")
        : C.back &&
            C.dash &&
            !C.fwd &&
            !C.left &&
            !C.right &&
            (A.art === "back" || Math.abs(A.vf) < 140)
          ? (s = "back")
          : C.art1
            ? (s = "jump")
            : C.art2 && (s = "beam")),
    !g && A.art && ((A.art = ""), (A.artT = 0), (A.artLv = 0)),
    A.art
      ? s === A.art
        ? (A.artT += e)
        : JI(t, A)
      : s
        ? ((A.arm += e),
          A.arm >= ($t(s).stop ? fI : 0.04) &&
            ((A.art = s),
            (A.artT = 0),
            (A.artLv = 0),
            (A.arm = 0),
            s === "spin" &&
              (A.spinDir =
                Math.abs(A.steer) > 0.2
                  ? Math.sign(A.steer)
                  : Math.random() < 0.5
                    ? 1
                    : -1)))
        : (A.arm = 0));
  const i = A.art ? $t(A.art) : null;
  if (i) {
    const E = SI(i, A.artT);
    E > A.artLv && ((A.artLv = E), TI(t, A, E));
  }
  const B = i ? L(A.artT / i.lv[2], 0, 1) : 0;
  ((A.lock += ((i?.stop ? 1 : 0) - A.lock) * Math.min(1, e * 12)),
    (A.heat += (B - A.heat) * Math.min(1, e * 9)),
    (A.beamK +=
      ((A.art === "beam" ? 0.25 + 0.75 * B : 0) - A.beamK) *
      Math.min(1, e * (A.art === "beam" ? 8 : 14))),
    A.beam && (A.beam.t += e) >= 0.5 && (A.beam = null),
    i && RI(t, A, i, B, e),
    A.art === "spin"
      ? (A.spinW = 4 + 15 * B)
      : (A.spinW = Math.max(0, A.spinW - 36 * e)),
    A.spinW > 0 &&
      (A.ang = Math.atan2(
        Math.sin(A.ang + A.spinW * A.spinDir * e),
        Math.cos(A.ang + A.spinW * A.spinDir * e),
      )),
    (A.art === "rocket" || A.art === "back") &&
      !C.left != !C.right &&
      (A.ang += (C.right ? 1 : -1) * 1.5 * e));
}
function TI(t, A, e) {
  const C = t.fx,
    g = CA[e - 1];
  (C.ring(A.x, A.y, 20, 110 + 45 * e, 0.32, g, 4),
    C.burst(A.x, A.y, g, 8 + 5 * e, 320, 0.3, 4, !0),
    C.text(A.x, A.y - 120, e === 3 ? "MAX!" : `LV ${e}`, _A[e - 1], 20 + e * 4),
    t.rumble(0.35 + 0.15 * e, 100),
    t.snd.play("chargeLv", e));
}
function RI(t, A, e, C, g) {
  const s = t.fx,
    i = Math.cos(A.ang),
    B = Math.sin(A.ang),
    E = Math.max(0, A.artLv - 1);
  if (
    ((s.trauma = Math.max(
      s.trauma,
      e.stop ? 0.12 + 0.34 * C : 0.05 + 0.12 * C,
    )),
    (A.rum -= g) <= 0 &&
      ((A.rum = 0.1), t.rumble((e.stop ? 0.22 : 0.1) + 0.5 * C, 110)),
    e.stop)
  ) {
    const I = A.art === "back";
    for (let Q = 0; Q < 2; Q++) {
      const n =
          A.art === "spin" ? (Math.random() < 0.5 ? 0 : 2) + Q : I ? 2 + Q : Q,
        [o, l] = jA[n];
      if (Math.random() < g * (30 + 60 * C)) {
        const a = mA(A, o, l);
        ft(
          A,
          a.x,
          a.y,
          u(-60, 60) - i * (I ? -1 : 1) * 40,
          u(-60, 60) - B * (I ? -1 : 1) * 40,
          u(9, 15),
          0.7 + 0.3 * C,
          u(0.8, 1.4),
        );
      }
      if (A.artLv >= 1 && Math.random() < g * (24 + 20 * A.artLv)) {
        const a = mA(A, o, l),
          h = u(0, M),
          y = u(160, 420);
        s.emit(
          a.x,
          a.y,
          Math.cos(h) * y,
          Math.sin(h) * y,
          u(0.2, 0.42),
          u(3, 5.5),
          CA[E],
          2.2,
          0,
          !0,
        );
      }
    }
    if (
      (A.art !== "spin" && DI(A, I),
      A.art === "spin" && LI(t, A, C),
      A.artLv >= 2 && A.art !== "spin")
    ) {
      const Q = I ? -1 : 1;
      for (let n = 0; n < 2; n++) {
        const o = mA(A, -58 * EA * Q, n ? 13 : -13),
          l = u(120, 300) * (0.5 + 0.25 * A.artLv);
        s.emit(
          o.x,
          o.y,
          -i * l * Q + u(-40, 40),
          -B * l * Q + u(-40, 40),
          u(0.1, 0.22),
          u(5, 9),
          CA[E],
          1.6,
          0,
          Math.random() < 0.5,
        );
      }
    }
  } else if (A.art === "jump") {
    if (Math.random() < g * 20) {
      const [I, Q] = jA[Math.random() < 0.5 ? 0 : 1],
        n = mA(A, I, Q);
      ft(
        A,
        n.x,
        n.y,
        u(-40, 40) - A.vx * 0.1,
        u(-40, 40) - A.vy * 0.1,
        u(7, 11),
        0.5,
        u(0.5, 0.9),
      );
    }
  } else if (A.art === "beam" && A.artLv >= 1 && Math.random() < g * 40) {
    const I = mA(A, 50 * EA, u(-20, 20));
    s.emit(
      I.x,
      I.y,
      i * u(40, 160) + u(-60, 60),
      B * u(40, 160) + u(-60, 60),
      u(0.2, 0.4),
      u(2.5, 4.5),
      "255,240,190",
      2.2,
      0,
      !0,
    );
  }
}
function DI(t, A) {
  const e = Math.cos(t.ang),
    C = Math.sin(t.ang);
  for (let g = 0; g < 2; g++) {
    if (Math.random() < 0.55) continue;
    const [s, i] = jA[A ? 2 + g : g],
      B = t.x + e * s - C * i,
      E = t.y + C * s + e * i,
      I = u(6, 12) * (Math.random() < 0.5 ? 1 : -1);
    t.skids.push({
      x0: B,
      y0: E,
      x1: B + e * I,
      y1: E + C * I,
      life: 18,
      a: 0.95,
    });
  }
  t.skids.length > 560 && t.skids.splice(0, t.skids.length - 520);
}
function LI(t, A, e) {
  if (A.artT < 0.2) return;
  const C = t.fx;
  for (const g of t.enemies) {
    if (g.dead || g.fly) continue;
    const s = g.x - A.x,
      i = g.y + g.r * 0.7 - A.y;
    if (s > 190 || s < -190 || i > 190 || i < -190) continue;
    const B = Math.hypot(s, i);
    if (B > 80 + g.r * 0.85 || (A.hits.get(g.id) ?? 0) > A.t) continue;
    A.hits.set(g.id, A.t + 0.4);
    const E = gA[g.type].rgb;
    if (
      (C.burst(g.x, g.y, r.white, 5, 340, 0.25, 3, !0),
      C.burst(g.x, g.y, E, 5, 240, 0.3, 4),
      t.snd.play("thump", 1 + 0.3 * e),
      !g.boss && !g.big)
    ) {
      we(g, s || 1, i, 760 + 520 * e, 0.6, 70, 0);
      continue;
    }
    if ((t.hurtEnemy(g, g.maxHp * (g.boss ? 0.004 : 0.03)), g.dead)) continue;
    const I = (g.boss ? 0.15 : 0.55) * (520 + 400 * e);
    ((g.kx = (s / (B || 1)) * I),
      (g.ky = (i / (B || 1)) * I),
      (g.slow = Math.max(g.slow, 0.6)));
  }
}
function JI(t, A) {
  const e = A.art,
    C = A.artLv,
    g = A.artT;
  if (((A.art = ""), (A.arm = 0), (A.artT = 0), (A.artLv = 0), C < 1)) {
    ((A.cool = 0.2),
      g > 0.25 &&
        (t.fx.text(A.x, A.y - 100, "충전이 모자라요", "#cfc8ff", 16),
        t.snd.play("pop", 0.8)));
    return;
  }
  ((A.cool = 0.45),
    (t.hero.inv = Math.max(t.hero.inv, 0.35)),
    e === "rocket" || e === "back"
      ? OI(t, A, C, e === "back" ? -1 : 1)
      : e === "spin"
        ? PI(t, A, C)
        : e === "jump"
          ? UI(t, A, C)
          : KI(t, A, C));
}
function OI(t, A, e, C) {
  const g = t.fx,
    s = (C > 0 ? tB : eB)[e - 1];
  ((A.rocket = hI[e - 1] * (C > 0 ? 1 : 0.9)),
    (A.rocketV = Math.min(vg, s * AB * (1 + 0.1 * A.rush))),
    (A.rocketDir = C),
    (A.rocketAge = 0),
    (A.over = A.rocketV),
    (A.lock = 0),
    (A.boost = Math.max(A.boost, A.rocket + 0.1)),
    (A.boostLv = e),
    (A.boostK = Math.max(A.boostK, 0.9)));
  const i = Math.cos(A.ang) * C,
    B = Math.sin(A.ang) * C,
    E = CA[e - 1];
  t.kickCam(-i * (170 + 90 * e), -B * (170 + 90 * e), 0.1 + 0.04 * e);
  for (let Q = 0; Q < 2 + e; Q++)
    g.ring(
      A.x,
      A.y,
      16,
      170 + Q * 90 + e * 50,
      0.35 + Q * 0.1,
      Q % 2 ? r.white : E,
      6,
    );
  g.burst(A.x, A.y, E, 20 + e * 10, 640, 0.5, 5, !0);
  for (let Q = 0; Q < 2; Q++) {
    const n = mA(A, -62 * EA * C, Q ? 13 : -13);
    g.burst(n.x, n.y, "255,170,70", 8, 360, 0.35, 4);
    for (let o = 0; o < 5; o++)
      ft(
        A,
        n.x,
        n.y,
        -i * u(100, 320) + u(-60, 60),
        -B * u(100, 320) + u(-60, 60),
        u(10, 16),
        0.9,
        u(0.9, 1.5),
      );
  }
  (g.shake(0.3 + 0.12 * e),
    e === 3 && g.flash(r.white, 0.35),
    t.rumble(0.7 + 0.1 * e, 380),
    t.snd.play("rocket", e));
  const I =
    C > 0
      ? ["로켓 스타트!", "슈퍼 로켓!", `울트라 로켓! ${s}km/h`]
      : ["후진 로켓!", "슈퍼 후진 로켓!", `울트라 후진 로켓! ${s}km/h`];
  g.text(A.x, A.y - 130, I[e - 1], _A[e - 1], 26 + e * 5);
}
function PI(t, A, e) {
  const C = t.fx,
    g = [300, 430, 590][e - 1],
    s = [0.5, 0.75, 1][e - 1];
  EB(t, A, A.x, A.y, g, s, e);
  const i = CA[e - 1];
  for (let B = 0; B < 3; B++)
    C.ring(
      A.x,
      A.y,
      20,
      g * (0.5 + 0.25 * B),
      0.4 + B * 0.1,
      B % 2 ? r.white : i,
      8 - B,
    );
  (C.burst(A.x, A.y, i, 30 + e * 14, 760, 0.55, 5, !0),
    C.shake(0.35 + 0.15 * e),
    e === 3 && C.flash(r.white, 0.3),
    t.rumble(0.8, 360),
    t.snd.play("wave", e),
    C.text(
      A.x,
      A.y - 130,
      ["회오리 스핀!", "슈퍼 회오리!", "울트라 회오리!"][e - 1],
      _A[e - 1],
      26 + e * 5,
    ));
}
function EB(t, A, e, C, g, s, i) {
  const B = t.fx;
  for (const E of t.enemies) {
    if (E.dead || E.fly) continue;
    const I = E.x - e,
      Q = E.y - C;
    if (I > g + 90 || I < -g - 90 || Q > g + 90 || Q < -g - 90) continue;
    const n = Math.hypot(I, Q);
    if (n > g + E.r * 0.5) continue;
    const o = 1 - L(n / g, 0, 1);
    if (!E.boss && !E.big) {
      we(
        E,
        I || 1,
        Q,
        640 + 1100 * s * (0.45 + 0.55 * o),
        0.6 + 0.35 * s,
        70 + 80 * s,
        0,
      );
      continue;
    }
    if (
      (t.hurtEnemy(
        E,
        E.maxHp * (E.boss ? 0.02 : 0.14) * (0.4 + s) * (0.5 + 0.5 * o),
      ),
      E.dead)
    ) {
      (A.kills++, B.burst(E.x, E.y, gA[E.type].rgb, 10, 420, 0.5, 5));
      continue;
    }
    const l = (E.boss ? 0.12 : 0.55) * (520 + 900 * s) * (0.4 + 0.6 * o);
    ((E.kx = (I / (n || 1)) * l),
      (E.ky = (Q / (n || 1)) * l),
      (E.slow = Math.max(E.slow, 1.2)));
  }
  B.burst(e, C, CA[i - 1], 14, 520, 0.4, 4);
}
function UI(t, A, e) {
  const C = t.fx;
  ((A.airDur = [0.6, 0.9, 1.25][e - 1]),
    (A.air = A.airDur),
    (A.airPeak = [90, 170, 270][e - 1]),
    (A.airLv = e),
    (A.airH = 0));
  const g = Math.cos(A.ang),
    s = Math.sin(A.ang),
    i = [420, 620, 820][e - 1],
    B = A.vx * g + A.vy * s;
  (B < i && ((A.vx += g * (i - B)), (A.vy += s * (i - B))), A.last.fill(null));
  const E = CA[e - 1];
  C.ring(A.x, A.y, 20, 160 + 30 * e, 0.35, E, 5);
  for (const [I, Q] of jA) {
    const n = mA(A, I, Q);
    for (let o = 0; o < 2; o++)
      ft(A, n.x, n.y, u(-120, 120), u(-120, 120), u(10, 15), 0.8, u(0.6, 1.1));
  }
  (t.kickCam(0, 0, 0.1),
    C.shake(0.2),
    t.rumble(0.6, 200),
    t.snd.play("jump", e),
    C.text(
      A.x,
      A.y - 140,
      ["점프!", "슈퍼 점프!", "울트라 점프!"][e - 1],
      _A[e - 1],
      24 + e * 4,
    ));
}
function VI(t, A, e) {
  if (A.air <= 0) {
    A.airH = 0;
    return;
  }
  A.air -= e;
  const C = L(1 - A.air / A.airDur, 0, 1);
  if (
    ((A.airH = 4 * A.airPeak * C * (1 - C)),
    (t.hero.inv = Math.max(t.hero.inv, 0.2)),
    A.air > 0)
  )
    return;
  ((A.air = 0), (A.airH = 0));
  const g = A.airLv,
    s = t.fx,
    i = [200, 310, 440][g - 1],
    B = [0.4, 0.7, 1][g - 1];
  EB(t, A, A.x, A.y, i, B, g);
  const E = CA[g - 1];
  for (let I = 0; I < 2 + g; I++)
    s.ring(
      A.x,
      A.y,
      16,
      i * (0.45 + 0.3 * I),
      0.35 + I * 0.1,
      I % 2 ? r.white : E,
      7,
    );
  for (const [I, Q] of jA) {
    const n = mA(A, I, Q);
    for (let o = 0; o < 3; o++)
      ft(A, n.x, n.y, u(-260, 260), u(-260, 260), u(10, 16), 0.9, u(0.7, 1.2));
  }
  ((A.jit = 2.4),
    s.shake(0.3 + 0.2 * g),
    t.rumble(0.9, 300),
    t.snd.play("slam", g),
    s.text(
      A.x,
      A.y - 120,
      ["쾅!", "슬램!", "초대형 슬램!"][g - 1],
      _A[g - 1],
      26 + g * 5,
    ));
}
function KI(t, A, e) {
  const C = t.fx,
    g = [760, 1020, 1350][e - 1],
    s = [0.2, 0.26, 0.32][e - 1],
    i = Math.cos(A.ang),
    B = Math.sin(A.ang);
  A.beam = { t: 0, lv: e, x: A.x, y: A.y, ang: A.ang };
  const E = Math.tan(s);
  let I = 0;
  for (const n of t.enemies) {
    if (n.dead) continue;
    const o = n.x - A.x,
      l = n.y - A.y,
      a = o * i + l * B,
      h = -o * B + l * i;
    if (a < -30 || a > g + n.r || Math.abs(h) > (a + 90) * E + n.r * 0.8)
      continue;
    const y = gA[n.type].rgb;
    if (
      (C.burst(n.x, n.y, "255,244,200", 8, 420, 0.4, 4, !0), n.boss || n.big)
    ) {
      if (
        (t.hurtEnemy(
          n,
          n.maxHp *
            (n.boss ? [0.03, 0.05, 0.08][e - 1] : [0.25, 0.4, 0.6][e - 1]),
        ),
        !n.dead)
      ) {
        n.slow = Math.max(n.slow, 2.5);
        const m = n.boss ? 60 : 420;
        ((n.kx = i * m), (n.ky = B * m));
        continue;
      }
    } else t.hurtEnemy(n, n.maxHp * 4);
    (I++,
      A.kills++,
      (A.combo = A.comboT > 0 ? A.combo + 1 : 1),
      (A.comboT = 2.4),
      C.burst(n.x, n.y, y, 8, 300, 0.4, 4));
  }
  const Q = mA(A, 60 * EA, 0);
  (C.ring(Q.x, Q.y, 20, 240 + 60 * e, 0.4, "255,244,200", 7),
    C.burst(Q.x, Q.y, "255,244,200", 24 + 10 * e, 700, 0.45, 4, !0),
    C.flash(r.white, 0.18 + 0.08 * e),
    C.shake(0.2 + 0.08 * e),
    t.kickCam(-i * 120, -B * 120, 0.05),
    t.rumble(0.6, 260),
    t.snd.play("beam", e),
    C.text(
      A.x,
      A.y - 130,
      ["하이빔!", "슈퍼 하이빔!", "울트라 하이빔!"][e - 1] +
        (I >= 3 ? ` ${I}마리` : ""),
      "#fff3b0",
      26 + e * 5,
    ));
}
function YI(t, A) {
  const e = Math.cos(A.ang),
    C = Math.sin(A.ang);
  for (const g of t.enemies) {
    if (g.dead || A.wreck || g.fly) continue;
    const s = g.x - A.x,
      i = g.y + g.r * 0.7 - A.y;
    if (s > 170 || s < -170 || i > 170 || i < -170) continue;
    const B = s * e + i * C,
      E = -s * C + i * e,
      I = B - L(B, -$C, $C),
      Q = E - L(E, -eC, eC),
      n = Math.hypot(I, Q),
      o = g.r * 0.85;
    if (n >= o) continue;
    let l, a;
    if (n < 0.5) {
      const m = Math.hypot(s, i) || 1;
      ((l = s / m), (a = i / m));
    } else ((l = (e * I - C * Q) / n), (a = (C * I + e * Q) / n));
    const h = o - n,
      y = A.vx * l + A.vy * a;
    if (y > 70 && (A.hits.get(g.id) ?? 0) <= A.t) {
      zI(t, A, g, l, a, h, y);
      continue;
    }
    (g.boss
      ? ((A.x -= l * h), (A.y -= a * h))
      : ((g.x += l * h), (g.y += a * h)),
      y <= 70 &&
        (A.atk.get(g.id) ?? 0) <= A.t &&
        (A.atk.set(g.id, A.t + 0.9), xg(t, g.dmg * 0.55)));
  }
}
function zI(t, A, e, C, g, s, i) {
  A.hits.set(e.id, A.t + 0.4);
  const B = L(i / xt, 0.12, 1),
    E = e.boss || e.big,
    I = e.boss ? 0.07 : e.big ? 0.5 : 1,
    Q = t.fx,
    n = gA[e.type].rgb,
    o = Math.hypot(A.vx, A.vy) || 1;
  if ((t.kickCam((A.vx / o) * 70 * B, (A.vy / o) * 70 * B, 0.01 * B), !E)) {
    const a = Math.min(1, B);
    (we(
      e,
      (A.vx / o) * 0.8 + C * 0.5,
      (A.vy / o) * 0.8 + g * 0.5,
      640 + 760 * a,
      0.62 + 0.4 * a,
      60 + 60 * a,
      0,
    ),
      Q.burst(e.x, e.y, r.white, 6, 380, 0.3, 3, !0),
      Q.burst(e.x, e.y, n, 6, 260, 0.35, 4),
      Q.shake(0.1 + 0.2 * B),
      t.rumble(0.25 + 0.5 * B, 100),
      t.snd.play("thump", 0.8 + 0.5 * B),
      t.snd.play("launch"),
      (A.vx *= 0.98),
      (A.vy *= 0.98));
    return;
  }
  if (
    (t.hurtEnemy(e, e.maxHp * (0.3 + B * 0.95) * I),
    Q.burst(e.x, e.y, r.white, 6, 380, 0.3, 3, !0),
    Q.shake(0.1 + 0.2 * B),
    t.rumble(0.25 + 0.5 * B, 100),
    t.snd.play("thump", 0.8 + 0.5 * B),
    e.dead)
  )
    (A.kills++,
      (A.combo = A.comboT > 0 ? A.combo + 1 : 1),
      (A.comboT = 2.4),
      t.decals.push({ x: e.x, y: e.y, r: e.r * 1.7, life: 7, max: 7, rgb: n }),
      Q.burst(e.x, e.y, n, 10, 420, 0.5, 5),
      A.combo >= 2 &&
        (A.combo < 6 || A.combo % 3 === 0) &&
        Q.text(
          A.x,
          A.y - 120,
          `로드킬 x${A.combo}`,
          "#ffe27a",
          26 + Math.min(14, A.combo * 1.5),
        ));
  else {
    const a = Math.hypot(A.vx, A.vy) || 1,
      h = (A.vx / a) * 0.65 + C * 0.6,
      y = (A.vy / a) * 0.65 + g * 0.6,
      m = Math.hypot(h, y) || 1,
      b = (420 + 800 * B) * (e.boss ? 0.1 : e.big ? 0.5 : 1);
    ((e.kx = (h / m) * b),
      (e.ky = (y / m) * b),
      (e.slow = Math.max(e.slow, 0.7)));
  }
  const l = e.boss ? 0.3 : e.big ? 0.14 : 0.02;
  ((A.vx *= 1 - l),
    (A.vy *= 1 - l),
    E && !e.dead && ((A.x -= C * s * 0.7), (A.y -= g * s * 0.7)),
    E && xg(t, (e.boss ? 16 : 6) * B, !0));
}
function xg(t, A, e = !1) {
  const C = t.car;
  if (!C || C.wreck || !C.occ) return;
  const g = t.hero;
  if (!e && (g.inv > 0 || C.air > 0)) return;
  ((C.hp -= A), (C.flash = 1), e || (g.inv = 0.4));
  const s = t.fx;
  (s.burst(C.x, C.y, r.gold, 8, 360, 0.35, 3, !0),
    s.shake(0.35),
    s.text(C.x, C.y - 90, `-${Math.round(A)}`, "#ffb066", 24),
    t.rumble(Math.min(1, 0.35 + A / 50), 200),
    t.snd.play("clank"),
    C.hp <= 0 && HI(t, C));
}
function HI(t, A) {
  const e = t.hero,
    C = t.fx,
    g = -Math.sin(A.ang),
    s = Math.cos(A.ang);
  ((A.hp = 0),
    (A.wreck = !0),
    (A.wreckT = 0),
    (A.occ = !1),
    (A.vx = A.vy = A.gas = A.brake = A.slide = A.sp = A.vf = A.vr = A.beta = 0),
    (A.charge = A.drift = A.boost = A.boostK = A.ign = A.jit = 0),
    (A.drifting = !1),
    (A.art = ""),
    (A.artT = 0),
    (A.artLv = 0),
    (A.rocket = 0),
    (A.spinW = 0),
    (A.air = 0),
    (A.airH = 0),
    (A.lock = A.heat = A.beamK = 0),
    (A.beam = null),
    (A.rush = A.tapK = 0),
    (A.rushFull = !1),
    A.last.fill(null),
    (e.x = A.x + g * 110),
    (e.y = A.y + s * 110 - lC),
    (e.vx = e.vy = 0),
    (e.inv = Math.max(e.inv, 2.4)));
  for (const i of t.enemies) {
    if (i.dead) continue;
    const B = i.x - A.x,
      E = i.y - A.y,
      I = Math.hypot(B, E);
    if (I > 320) continue;
    if (!i.boss && !i.big) {
      we(
        i,
        B || 1,
        E,
        520 + 900 * (1 - I / 320),
        0.7 + 0.25 * (1 - I / 320),
        80,
        1,
      );
      continue;
    }
    if ((t.hurtEnemy(i, i.maxHp * (i.boss ? 0.05 : i.big ? 0.4 : 0.9)), i.dead))
      continue;
    const Q = 900 * (1 - I / 440) * (i.boss ? 0.1 : i.big ? 0.5 : 1);
    ((i.kx = (B / (I || 1)) * Q), (i.ky = (E / (I || 1)) * Q));
  }
  (C.burst(A.x, A.y, r.fire, 80, 760, 1, 7),
    C.burst(A.x, A.y, r.white, 30, 520, 0.4, 4, !0));
  for (let i = 0; i < 4; i++)
    C.ring(
      A.x,
      A.y,
      10,
      200 + i * 110,
      0.5 + i * 0.12,
      i % 2 ? r.white : r.fire,
      7,
    );
  (C.flash(r.white, 0.6),
    C.shake(0.9),
    t.rumble(1, 450),
    t.snd.play("boom"),
    t.say("자동차가 부서졌어요! 곧 새 차가 도착해요", r.fire));
}
function WI(t, A, e) {
  if (((A.wreckT += e), A.wreckT < 9 && Math.random() < e * 26)) {
    const i = u(0, M),
      B = u(0, 42);
    t.fx.emit(
      A.x + Math.cos(i) * B,
      A.y + Math.sin(i) * B,
      u(-14, 14),
      u(-90, -40),
      u(0.5, 0.9),
      u(5, 9),
      Math.random() < 0.6 ? r.fire : r.orange,
      1,
      0,
    );
  }
  if (A.wreckT < $i) return;
  const C = t.hero,
    g = u(0, M),
    s = gB(
      C.x + Math.cos(g) * 340,
      C.y + Math.sin(g) * 260,
      g + Math.PI + u(-0.25, 0.25),
    );
  ((s.born = 0),
    (t.car = s),
    t.fx.ring(s.x, s.y, 20, 260, 0.6, r.cyan, 6),
    t.fx.burst(s.x, s.y, r.cyan, 30, 420, 0.6, 4),
    t.snd.play("door"),
    t.say("새 자동차가 도착했어요! 가까이 가서 F", r.cyan));
}
const NI = "assets/game-image-15ce4fb12206.png";
let IB = null,
  ls = !1;
function XI() {
  if (ls) return;
  ls = !0;
  const t = new Image();
  ((t.onload = () => {
    const A = G(tC * 2, bg * 2);
    ((A.g.imageSmoothingEnabled = !1),
      A.g.drawImage(t, 0, 0, A.c.width, A.c.height));
    const e = (C) => {
      const g = G(A.c.width, A.c.height);
      return (
        g.g.drawImage(A.c, 0, 0),
        (g.g.globalCompositeOperation = "source-in"),
        (g.g.fillStyle = C),
        g.g.fillRect(0, 0, g.c.width, g.c.height),
        g.c
      );
    };
    IB = {
      img: A.c,
      sil: e("#fff"),
      dark: e("#000"),
      heat: CA.map((C) => e(`rgb(${C})`)),
    };
  }),
    (t.src = NI));
}
const QB = () => IB;
function qI(t) {
  const A = t.hero;
  ((t.car = gB(A.x + 300, A.y + lC - 8, Math.PI + 0.18)),
    (t.zoom = 1),
    (t.zoomV = 0),
    (t.camV.x = t.camV.y = 0));
}
function GI(t) {
  const A = t.car;
  if (!A || A.wreck) return;
  const e = t.hero;
  if (A.occ) {
    if (A.air > 0 || Math.hypot(A.vx, A.vy) > yg) {
      t.hint("달리는 중에는 내릴 수 없어요. 속도를 줄여 주세요", r.pink);
      return;
    }
    const C = -Math.sin(A.ang),
      g = Math.cos(A.ang),
      s = eC + 40,
      i = (E) => {
        let I = 0;
        for (const Q of t.enemies)
          !Q.dead &&
            Math.hypot(Q.x - (A.x + C * E), Q.y - (A.y + g * E)) < 80 &&
            I++;
        return I;
      },
      B = i(s) <= i(-s) ? s : -s;
    ((A.occ = !1),
      (A.charge = 0),
      (A.drifting = !1),
      (A.boost = 0),
      (A.ign = 0),
      (A.art = ""),
      (A.artT = 0),
      (A.artLv = 0),
      (A.rocket = 0),
      (A.spinW = 0),
      (A.rush = 0),
      (A.rushFull = !1),
      (e.x = A.x + C * B),
      (e.y = A.y + g * B - lC),
      (e.vx = e.vy = 0),
      (e.face = C * B >= 0 ? 1 : -1),
      (e.inv = Math.max(e.inv, 0.6)),
      t.snd.play("door"));
  } else {
    if (!BB(A, e)) return;
    ((A.occ = !0),
      (A.ign = os),
      (A.rum = 0),
      (e.x = A.x),
      (e.y = A.y),
      (e.vx = A.vx),
      (e.vy = A.vy),
      (e.dashT = 0),
      (e.inv = Math.max(e.inv, os + 0.3)));
    for (const C of t.nodes) C.prog = 0;
    (t.snd.play("door"),
      t.after(0.12, () => t.snd.play("ignite")),
      t.tip(
        "car",
        "운전과 기술은 Esc → 설정 → '설명서 보기'에서 볼 수 있어요",
      ));
  }
  t.fx.ring(A.x, A.y, 24, 150, 0.35, r.white, 4);
}
function jI(t, A) {
  const e = t.car;
  if (!e) return;
  ((e.t += A),
    (e.born = Math.min(1, e.born + A * 2.2)),
    (e.flash = Math.max(0, e.flash - A * 4)),
    (e.comboT -= A) <= 0 && (e.combo = 0),
    (e.pinT -= A) <= 0 && (e.pin = 0));
  let C = 0;
  for (const E of e.skids) (E.life -= A) <= 0 && C++;
  C && e.skids.splice(0, C);
  for (let E = e.puffs.length - 1; E >= 0; E--) {
    const I = e.puffs[E];
    if ((I.life -= A) <= 0) {
      e.puffs.splice(E, 1);
      continue;
    }
    const Q = Math.exp(-1.8 * A);
    ((I.x += I.vx * A), (I.y += I.vy * A), (I.vx *= Q), (I.vy *= Q));
  }
  let g = 0;
  for (const E of e.trail) (E.life -= A) <= 0 && g++;
  if ((g && e.trail.splice(0, g), e.wreck)) {
    ((e.jit = 0), WI(t, e, A));
    return;
  }
  ((e.boost = Math.max(0, e.boost - A)),
    (e.boostK =
      e.boost > 0
        ? Math.min(1, e.boostK + A * 8)
        : Math.max(0, e.boostK - A * 2.5)),
    e.occ && e.ign > 0 && yI(t, e, A),
    FI(t, e, A),
    VI(t, e, A),
    vI(t, e, A),
    e.rocket <= 0 &&
      (e.over = Math.max(Gt, e.over - (e.over - Gt) * Math.min(1, A))));
  const s = e.art ? $t(e.art) : null,
    i = s ? (s.stop ? 0.6 + 2.4 * e.heat : 0.25 + 0.9 * e.heat) : 0,
    B =
      e.ign > Bt
        ? 1
        : e.occ
          ? Math.max(0.16 + 0.14 * e.gas + 0.2 * e.boostK, i)
          : 0;
  if (
    ((e.jit += (B - e.jit) * Math.min(1, A * 12)),
    kI(t, e, A),
    e.occ && e.air <= 0 && YI(t, e),
    xI(t, e, A),
    (e.prune -= A) <= 0)
  ) {
    e.prune = 2;
    for (const E of [e.hits, e.atk])
      if (E.size > 200) for (const [I, Q] of E) Q < e.t && E.delete(I);
  }
}
const ie = (t, A) => t.hero.weapons[A] || 0,
  De = (t, A, e) => (t.hero.cd[A] = (t.hero.cd[A] ?? 0) - e) <= 0,
  cs = (t, A, e, C) => {
    const g = (t.fin[A] ?? C * 0.5) - e;
    return g > 0 ? ((t.fin[A] = g), !1) : ((t.fin[A] = C), !0);
  };
function ZI(t, A) {
  const e = t.hero,
    C = t.cdMul;
  let g = ie(t, "bolt");
  if (g && De(t, "bolt", A)) {
    const s =
        1 +
        (g >= 2 ? 1 : 0) +
        (g >= 5 ? 1 : 0) +
        (g >= 8 ? 1 : 0) +
        (g >= 10 ? 2 : 0),
      i = t.nearest(e.x, e.y, s, 720);
    if (!i.length) e.cd.bolt = 0.1;
    else {
      e.cd.bolt = (g >= 6 ? 0.5 : 0.72) * C;
      const B = 12 * (g >= 3 ? 1.3 : 1) * (g >= 7 ? 1.3 : 1),
        E = 1 + (g >= 4 ? 1 : 0) + (g >= 9 ? 1 : 0);
      for (let I = 0; I < s; I++) {
        const Q = i[I % i.length];
        let n = Math.atan2(Q.y - e.y, Q.x - e.x);
        (i.length < s && (n += (I - (s - 1) / 2) * 0.22),
          t.shoot(e.x + Math.cos(n) * 20, e.y - 6 + Math.sin(n) * 20, n, B, E));
      }
      t.snd.play("shot", u(0.9, 1.15));
    }
  }
  if (g >= 10 && cs(t, "bolt", A, 3.2)) {
    const i = u(0, M);
    for (let B = 0; B < 14; B++)
      t.shoot(e.x, e.y - 6, i + (B / 14) * M, 20, 6, {
        rgb: r.gold,
        homing: 0,
        speed: 560,
        r: 11,
        life: 1.1,
      });
    (t.fx.ring(e.x, e.y, 12, 170, 0.45, r.gold, 5),
      t.fx.burst(e.x, e.y, r.gold, 22, 360, 0.5, 4, !0),
      t.snd.play("zap", 1.3));
  }
  if (((g = ie(t, "blades")), (t.blades.length = 0), g)) {
    const s = g >= 10,
      i = s ? 8 : [2, 3, 3, 4, 4, 6, 6, 7, 7][g - 1];
    let B = s ? 165 : [95, 95, 125, 125, 125, 135, 155, 155, 155][g - 1];
    const E = (g >= 5 ? 4.4 : 3.3) * (g >= 9 ? 1.25 : 1),
      I = (g >= 3 ? 14 : 10) * (g >= 7 ? 1.3 : 1) * (s ? 1.15 : 1);
    if (s) {
      const Q = (t.fin.bladeT = ((t.fin.bladeT ?? 3.5) + A) % 6);
      Q < 1.5 && (B += Math.sin((Q / 1.5) * Math.PI) * 240);
    }
    t.bladeAng += A * E;
    for (let Q = 0; Q < i; Q++) {
      const n = t.bladeAng + (Q / i) * M,
        o = e.x + Math.cos(n) * B,
        l = e.y + Math.sin(n) * B * 0.85;
      if (
        (t.blades.push({ x: o, y: l, a: n }),
        t.fx.emit(o, l, 0, 0, 0.3, 4, r.cyan, 0, 0),
        s)
      )
        for (let a = 1; a <= 3; a++) {
          const h = n - a * 0.1;
          t.fx.emit(
            e.x + Math.cos(h) * B,
            e.y + Math.sin(h) * B * 0.85,
            0,
            0,
            0.26,
            4.4 - a,
            a === 3 ? r.white : r.cyan,
            0,
            0,
          );
        }
      for (const a of t.enemies)
        if (
          !(a.bladeCd > 0 || a.dead) &&
          Math.hypot(a.x - o, a.y - l) < a.r + 22
        ) {
          a.bladeCd = 0.32;
          const h = 240 / (Math.hypot(a.x - e.x, a.y - e.y) || 1);
          (t.hurtEnemy(a, I, { kx: (a.x - e.x) * h, ky: (a.y - e.y) * h }),
            t.fx.burst(o, l, r.cyan, 5, 220, 0.3, 3, !0),
            t.snd.play("blade", u(0.8, 1.4)));
        }
    }
  }
  if (((g = ie(t, "lightning")), g && De(t, "lightning", A))) {
    const s = t.nearest(e.x, e.y, 8, 620);
    if (!s.length) e.cd.lightning = 0.15;
    else {
      e.cd.lightning = (g >= 5 ? 1.15 : 1.55) * C;
      const i = g >= 10,
        B = 1 + (g >= 6 ? 1 : 0) + (g >= 9 ? 1 : 0) + (i ? 1 : 0),
        E =
          3 +
          (g >= 2 ? 1 : 0) +
          (g >= 4 ? 2 : 0) +
          (g >= 8 ? 2 : 0) +
          (i ? 4 : 0),
        I = 20 * (g >= 3 ? 1.3 : 1) * (g >= 7 ? 1.3 : 1),
        Q = i ? 300 : 240;
      for (let n = 0; n < B; n++) {
        let o = s[Math.floor(u(0, s.length))];
        const l = [];
        let a = o.x + u(-60, 60),
          h = o.y - 520;
        for (let y = 0; y < E && o; y++) {
          (l.push(o),
            t.fx.bolt(a, h, o.x, o.y, r.gold, 0.3, 3),
            t.hurtEnemy(o, I),
            t.fx.burst(o.x, o.y, r.gold, 8, 300, 0.35, 3, !0),
            t.fx.ring(o.x, o.y, 6, 46, 0.3, r.gold, 3),
            (a = o.x),
            (h = o.y));
          const m = o;
          o = t.enemies.find(
            (b) =>
              !b.dead && !l.includes(b) && Math.hypot(b.x - m.x, b.y - m.y) < Q,
          );
        }
        if (i)
          for (const y of new Set([l[0], l[l.length - 1]]))
            t.addZone({
              x: y.x,
              y: y.y,
              r: 78,
              life: 3.2,
              max: 3.2,
              kind: "elec",
              dmg: 9 + e.lvl * 0.4,
            });
      }
      (t.fx.shake(0.12), t.fx.flash(r.gold, 0.1), t.snd.play("zap"));
    }
  }
  if (((g = ie(t, "meteor")), g && De(t, "meteor", A))) {
    const s = [1, 2, 2, 3, 3, 5, 5, 5, 6, 6][g - 1];
    e.cd.meteor = 3.4 * C * (g >= 8 ? 0.8 : 1);
    const i = t.nearest(e.x, e.y, 10, 650),
      B = (g >= 3 ? 130 : 105) * (g >= 6 ? 1.1 : 1) * (g >= 7 ? 1.2 : 1);
    for (let E = 0; E < s; E++) {
      const I = i.length ? i[Math.floor(u(0, i.length))] : null,
        Q = I ? I.x + u(-30, 30) : e.x + u(-300, 300),
        n = I ? I.y + u(-30, 30) : e.y + u(-200, 200);
      t.strikes.push({
        x: Q,
        y: n,
        t: -E * 0.18,
        delay: 0.75,
        r: B,
        dmg: 60 * (g >= 5 ? 1.4 : 1) * (g >= 9 ? 1.4 : 1),
        kind: "meteor",
        hit: !1,
      });
    }
  }
  if (g >= 10 && t.strikes.length < 36 && cs(t, "meteor", A, 0.5)) {
    const s = t.nearest(e.x, e.y, 10, 700),
      i = s.length ? s[Math.floor(u(0, s.length))] : null,
      B = i ? i.x + u(-40, 40) : e.x + u(-380, 380),
      E = i ? i.y + u(-40, 40) : e.y + u(-260, 260);
    t.strikes.push({
      x: B,
      y: E,
      t: 0,
      delay: 0.7,
      r: 118,
      dmg: 38 * 1.4 * 1.4,
      kind: "meteor",
      hit: !1,
    });
  }
  if (((g = ie(t, "nova")), g && De(t, "nova", A))) {
    const s = g >= 10;
    e.cd.nova = (g >= 4 ? 3.4 : 4.6) * (g >= 9 ? 0.8 : 1) * C;
    const i =
        200 *
        (g >= 2 ? 1.2 : 1) *
        (g >= 5 ? 1.25 : 1) *
        (g >= 8 ? 1.2 : 1) *
        (s ? 1.1 : 1),
      B = (g >= 3 ? 24 : 16) * (g >= 4 ? 1.1 : 1) * (g >= 7 ? 1.4 : 1),
      E = () => {
        (t.waves.push({
          x: e.x,
          y: e.y,
          r: 10,
          max: i,
          speed: 760,
          dmg: B,
          hits: [],
          fin: s,
        }),
          t.fx.ring(e.x, e.y, 10, i, 0.55, s ? r.white : r.ice, 6),
          t.fx.burst(e.x, e.y, r.ice, 30, 380, 0.7, 4, !1, 1.6),
          t.snd.play("nova"));
      };
    (E(), g >= 6 && t.after(0.35, E));
  }
}
const hs = 20,
  Ht = 100,
  vC = 20,
  nB = 0.18,
  _I = 0.5,
  fs = 0.9,
  oB = 3.2,
  ds = 30,
  CC = 2,
  MA = { cx: 0, cy: 24, a: 560, b: 300 },
  Sg = 25,
  $I = 40,
  AQ = 0.3,
  tQ = 14,
  Fg = (t) => 1 - (1 - AQ) * L((t - Sg) / $I, 0, 1),
  rB = (t, A, e = 1, C = 0) => {
    const g = (t - MA.cx) / (MA.a * e - C),
      s = (A - MA.cy) / (MA.b * e - C);
    return g * g + s * s <= 1;
  },
  aB = Object.keys(gA),
  lB = 1,
  LA = (t) => typeof t == "number" && Number.isFinite(t),
  Yt = (t) => !!t && LA(t.x) && LA(t.y),
  us = (t, A) =>
    Object.fromEntries(
      Object.entries(t || {})
        .filter(([e, C]) => LA(C) && ke.some((g) => g.id === e && g.kind === A))
        .map(([e, C]) => [e, Math.min(10, Math.max(1, Math.floor(C)))]),
    );
function Tg(t) {
  const A = t;
  if (
    !A ||
    A.v !== lB ||
    !LA(A.time) ||
    A.time < 0 ||
    A.time >= fA ||
    !LA(A.evIdx) ||
    (A.floor !== void 0 && !(LA(A.floor) && A.floor >= 1 && A.floor <= NA))
  )
    return !1;
  const e = A.hero;
  return !e ||
    !Yt(e) ||
    !LA(e.hp) ||
    !LA(e.maxHp) ||
    !LA(e.lvl) ||
    !LA(e.xp) ||
    !LA(e.xpNext) ||
    !e.weapons ||
    !e.passives ||
    !e.cd
    ? !1
    : [A.enemies, A.gems, A.shrooms, A.shots].every(Array.isArray);
}
const eQ = 0.28,
  cB = 1.2,
  CQ = 1.15,
  gQ = 0.3,
  sQ = {
    king: ["슬라임 킹", "끈적이는 왕좌의 주인이 깨어났어요"],
    queen: ["슬라임 퀸", "탑의 여왕이 보석 왕관을 쓰고 나타났어요"],
  },
  iQ = {
    id: "heal",
    kind: "passive",
    name: "회복 간식",
    max: 1,
    rgb: r.red,
    desc: ["체력을 40% 회복해요"],
  },
  fA = 600,
  NA = 10,
  gC = 2.8,
  hB = (t) => 1 + 0.25 * (t - 1),
  BQ = (t) => 1 + 0.15 * (t - 1),
  fB = (t) => Math.floor(5 + t * 6 + t * t * 0.45);
function Rg(t) {
  const A = Math.min(1, t.t / t.dur);
  return {
    x: t.x0 + (t.x1 - t.x0) * A,
    y: t.y0 + (t.y1 - t.y0) * A - Math.sin(A * Math.PI) * 130,
  };
}
const Wt = [
  { t: 40, kind: "ring", type: "bat", n: 18 },
  { t: 95, kind: "ring", type: "slime", n: 30 },
  { t: 150, kind: "ring", type: "bat", n: 34 },
  { t: 180, kind: "boss", type: "king" },
  { t: 240, kind: "ring", type: "skull", n: 24 },
  { t: 300, kind: "ring", type: "ghost", n: 26 },
  { t: 360, kind: "boss", type: "queen" },
  { t: 420, kind: "ring", type: "mage", n: 14 },
  { t: 480, kind: "ring", type: "bat", n: 60 },
  { t: 540, kind: "boss", both: !0 },
];
function EQ() {
  const t = Zi(this.time);
  let A = 0;
  for (const [, B] of t) A += B;
  let e = u(0, A),
    C = t[0][0];
  for (const [B, E] of t)
    if ((e -= E) <= 0) {
      C = B;
      break;
    }
  const g = u(0, M),
    s = this.focus(),
    i = 1 / Math.min(1, this.zoom);
  this.spawnEnemy(
    C,
    s.x + Math.cos(g) * u(700, 760) * i,
    s.y + Math.sin(g) * u(420, 470) * i,
  );
}
function IQ(t) {
  if (t.kind === "ring") {
    const A = this.heroes(),
      e = A.length > 1 ? Math.ceil(t.n * 0.75) : t.n;
    for (const C of A)
      for (let g = 0; g < e; g++) {
        const s = (g / e) * M,
          i = C.x + Math.cos(s) * 560,
          B = C.y + Math.sin(s) * 340;
        (this.spawnEnemy(t.type, i, B),
          this.fx.burst(i, B, gA[t.type].rgb, 4, 160, 0.5, 4));
      }
    (this.shout("몬스터 떼가 몰려와요!", r.pink, !0),
      this.fx.flash(r.pink, 0.18),
      this.snd.play("warn"));
  } else {
    const A = this.focus(),
      e = t.both ? ["king", "queen"] : [t.type],
      C = Wt.slice(0, Wt.indexOf(t) + 1).filter(
        (E) => E.kind === "boss",
      ).length;
    e.forEach((E, I) => {
      const Q = this.spawnEnemy(
        E,
        A.x + (I ? 260 : -260),
        A.y - 430,
        t.both ? 0.9 : 1,
      );
      ((Q.tier = C), this.fx.ring(Q.x, Q.y, 20, 260, 0.9, gA[E].rgb, 8));
    });
    const g = e.map((E) => sQ[E]),
      s = this.enemies.slice(-e.length),
      i = g.map((E) => E[0]).join(" · "),
      B = t.both ? "탑의 왕과 여왕이 함께 나타났어요" : g[0][1];
    (this.mp
      ? this.shout(`${i} 등장!  ${B}`, r.red, !0)
      : (this.cine = {
          t: 0,
          dur: 3.8,
          slam: !1,
          x: s.reduce((E, I) => E + I.x, 0) / s.length,
          y: s.reduce((E, I) => E + I.y, 0) / s.length,
          title: i,
          sub: B,
        }),
      this.fx.flash(r.red, 0.4),
      this.snd.play("warn"));
  }
}
function QQ() {
  const t = this.hero;
  return {
    v: lB,
    at: Date.now(),
    time: this.time,
    evIdx: this.evIdx,
    acc: this.acc,
    shroomT: this.shroomT,
    bladeAng: this.bladeAng,
    floor: this.floor,
    floorCash: this.floorCash,
    ph: this.perks.hp || 0,
    sword: this.sword.id,
    pending: this.pending,
    hero: {
      ...t,
      weapons: { ...t.weapons },
      passives: { ...t.passives },
      cd: { ...t.cd },
    },
    enemies: this.enemies.filter((A) => !A.dead).map((A) => ({ ...A })),
    gems: this.gems.map((A) => ({ ...A })),
    shrooms: this.shrooms.map((A) => ({ ...A })),
    shots: this.shots.filter((A) => A.hostile).map((A) => ({ ...A, hits: [] })),
    bag: {
      ...this.bag,
      mats: { ...this.bag.mats },
      sdur: { ...this.bag.sdur },
    },
    vendorT: this.vendor ? 40 : this.vendorT,
    lv: this.lastVendor,
    nodes: this.nodes.map((A) => ({ ...A, prog: 0 })),
  };
}
function nQ(t) {
  (this.reset(0, L(Math.round(t.floor ?? 1), 1, NA)),
    (this.floorCash = Math.max(0, t.floorCash ?? 0)));
  const A = t.hero;
  this.hero = {
    ...A,
    weapons: us(A.weapons, "weapon"),
    passives: us(A.passives, "passive"),
    cd: { ...A.cd },
  };
  const e = this.hero,
    C = 12 * ((this.perks.hp || 0) - (t.ph ?? 0));
  (C && ((e.maxHp = Math.max(20, e.maxHp + C)), C > 0 && (e.hp += C)),
    (e.hp = L(e.hp, 1, e.maxHp)),
    (e.vx = e.vy = 0),
    (e.dashT = 0),
    (e.inv = 2),
    (e.parryT = 0),
    (this.time = t.time),
    (this.evIdx = t.evIdx),
    (this.acc = t.acc),
    (this.shroomT = t.shroomT),
    (this.bladeAng = t.bladeAng),
    (this.sword = SA(t.sword)),
    (this.pending = Math.max(
      0,
      t.pending - (Array.isArray(t.swordQ) ? t.swordQ.length : 0),
    )),
    (this.enemies = t.enemies
      .filter((g) => Yt(g) && gA[g.type] && LA(g.hp))
      .map((g) => ({
        ...g,
        tier: g.tier ?? 0,
        dead: !1,
        flash: 0,
        frozen: 0,
      }))),
    (this.gems = t.gems.filter(Yt).map((g) => ({ ...g }))),
    (this.shrooms = t.shrooms.filter(Yt).map((g) => ({ ...g }))),
    (this.shots = t.shots.filter(Yt).map((g) => ({ ...g, hits: [] }))),
    (this.bag = _s(t.bag)),
    (this.lastVendor = t.lv === "witch" || t.lv === "smith" ? t.lv : ""),
    (this.vendorT = LA(t.vendorT) ? L(t.vendorT, 20, 240) : u(60, 100)),
    (this.nodes = (Array.isArray(t.nodes) ? t.nodes : [])
      .filter((g) => Yt(g) && bA[g.id])
      .slice(0, 4)
      .map((g) => ({
        x: g.x,
        y: g.y,
        id: g.id,
        t: LA(g.t) ? g.t : 0,
        prog: 0,
      }))));
  for (const g of this.used) g.length = 0;
  ((this.used.length = 0),
    (this.cam = { x: e.x, y: e.y }),
    this.say("이어서 시작해요! 잠깐은 안전해요", r.cyan));
}
function oQ(t, A) {
  const e = Zi(this.time);
  let C = 0;
  for (const [, s] of e) C += s;
  const g = 8;
  for (let s = 0; s < g; s++) {
    let i = u(0, C),
      B = e[0][0];
    for (const [n, o] of e)
      if ((i -= o) <= 0) {
        B = n;
        break;
      }
    const E = (s / g) * M,
      I = t + Math.cos(E) * 230,
      Q = A + Math.sin(E) * 170;
    (this.spawnEnemy(B, I, Q), this.fx.burst(I, Q, gA[B].rgb, 5, 180, 0.5, 4));
  }
}
function rQ(t) {
  const A = this.cine;
  if (
    ((A.t += t),
    (this.cam.x += (A.x - this.cam.x) * Math.min(1, t * 3.2)),
    (this.cam.y += (A.y - this.cam.y) * Math.min(1, t * 3.2)),
    !A.slam && A.t > 0.7)
  ) {
    ((A.slam = !0), this.fx.shake(0.9), this.fx.flash(r.white, 0.5));
    for (let e = 0; e < 3; e++)
      this.fx.ring(
        A.x,
        A.y,
        20,
        260 + e * 140,
        0.7 + e * 0.15,
        e % 2 ? r.white : r.red,
        8,
      );
    (this.snd.play("boom"), this.rumble(0.8, 420));
  }
  (this.fx.update(t), A.t >= A.dur && (this.cine = null));
}
function aQ() {
  const t = this.fx,
    A = this.hero;
  if (this.state === "play") {
    (this.mp === "host" && this.evs.push({ k: "clear" }),
      (this.state = this.floor >= NA ? "won" : "cleared"),
      (this.endT = 0));
    for (const e of this.enemies)
      e.dead ||
        ((e.dead = !0), t.burst(e.x, e.y, gA[e.type].rgb, 10, 400, 0.8, 5));
    ((this.shots.length = 0), (this.strikes.length = 0));
    for (const e of this.gems)
      e.coin ? this.addCash(e.v) : e.heart || (A.xp += e.v * this.xpMul);
    this.gems.length = 0;
    for (const e of this.drops)
      this.bag.mats[e.id] = Math.min($A, this.bag.mats[e.id] + 1);
    ((this.drops.length = 0),
      (this.bombs.length = 0),
      (this.zones.length = 0),
      (this.vendor = null),
      (this.wantMarket = !1),
      this.levelUp(!1));
    for (let e = 0; e < 6; e++)
      t.ring(
        A.x,
        A.y,
        10,
        300 + e * 200,
        0.9 + e * 0.2,
        e % 2 ? r.white : r.gold,
        8,
      );
    (t.flash(r.white, 0.8), t.shake(0.8), this.snd.play("win"));
  }
}
function lQ() {
  const t = this.hero;
  ((this.floor = Math.min(NA, this.floor + 1)),
    (this.time = 0),
    (this.evIdx = 0),
    (this.acc = 0),
    (this.shroomT = 12),
    (this.bladeAng = 0),
    (this.enemies = []),
    (this.shots = []),
    (this.gems = []),
    (this.strikes = []),
    (this.waves = []),
    (this.decals = []),
    (this.ghosts = []),
    (this.blades = []),
    (this.timers = []),
    (this.shrooms = []),
    (this.arcs = []),
    (this.cine = null),
    (this.near = -1),
    this.clearNet());
  for (const A of this.allies) ((A.down = 0), (A.seen = !1));
  ((this.hitstop = 0),
    (this.slowT = 0),
    (this.gemCombo = 0),
    (this.floorCash = 0),
    (this.input.slash = !1),
    (this.input.parry = !1),
    (this.input.gather = !1),
    (this.input.gatherHold = !1),
    (this.input.potion = !1),
    (this.input.bomb = !1),
    this.resetField(),
    (this.vendorT = u(70, 100)),
    (this.lastVendor = ""),
    (t.hp = t.maxHp),
    (t.inv = 2.5),
    (t.vx = t.vy = 0),
    (t.dashT = 0),
    (t.parryT = 0),
    (t.slashCd = 0),
    (this.state = "play"),
    (this.endT = 0),
    (this.floorIntro = gC),
    (this.banner.t = 0));
  for (const A of this.used) A.length = 0;
  ((this.used.length = 0), this.fx.clear());
}
const cQ = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      endFloor: aQ,
      nextFloor: lQ,
      restore: nQ,
      runEvent: IQ,
      serialize: QQ,
      spawnOne: EQ,
      spawnPack: oQ,
      updateCine: rQ,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function hQ(t, A, e, C = 1) {
  const g = gA[t],
    s = this.time,
    i = t === "king" || t === "queen",
    B = i ? 1 + s / 600 : 1 + s / 130 + Math.pow(s / 330, 2) * 1.5,
    E = hB(this.floor),
    I = g.hp * B * C * E * this.hpCoop * __DV(this, "enemyHp"),
    Q = {
      id: this.eid++,
      type: t,
      x: A,
      y: e,
      r: g.r,
      hp: I,
      maxHp: I,
      speed: g.speed * (1 + Math.min(0.45, s / 1e3)) * u(0.93, 1.07),
      dmg: g.dmg * (1 + s / 700) * BQ(this.floor) * __DV(this, "enemyDmg"),
      xp: g.xp * E,
      flash: 0,
      slow: 0,
      t: u(0, 5),
      face: 1,
      cd: u(1, 3),
      bladeCd: 0,
      boss: i,
      tier: 0,
      burn: 0,
      burnD: 0,
      poi: 0,
      poiD: 0,
      dotT: 0,
      dead: !1,
      kx: 0,
      ky: 0,
      phase: u(0, M),
      ai: i ? 2 : 0,
      ai2: 0,
      big: g.r > 30,
      frozen: 0,
    };
  return (this.enemies.push(Q), Q);
}
function fQ(t, A, e = {}) {
  if (t.dead) return;
  const C = Math.random() < this.critP,
    g = A * this.dmgMul * (C ? 2 : 1);
  this.land(t, g, e.kx || 0, e.ky || 0, C);
}
function dQ(t, A, e, C, g) {
  const s = this.mp === "guest";
  if (
    (s &&
      this.hits.push([
        t.id,
        Math.round(A * 10) / 10,
        Math.round(e),
        Math.round(C),
        g ? 1 : 0,
      ]),
    (t.hp -= A),
    s && (t.hp = Math.max(1, t.hp)),
    (t.flash = 0.09),
    !s)
  ) {
    const i = t.boss ? 0.05 : t.big ? 0.4 : 1;
    ((t.kx = L(t.kx + e * i, -420, 420)), (t.ky = L(t.ky + C * i, -420, 420)));
  }
  ((g || t.boss || this.fx.texts.length < 36) &&
    this.fx.text(
      t.x,
      t.y - t.r - 8,
      String(Math.round(A)),
      g ? "#ffd24a" : "#ffffff",
      g ? 28 : 18,
    ),
    g && this.fx.burst(t.x, t.y, r.gold, 6, 280, 0.3, 3, !0),
    this.snd.play("hit"),
    !s && t.hp <= 0 && this.kill(t));
}
function uQ(t, A, e = !0) {
  (A.burn !== void 0 && ((t.burn = A.burn), (t.burnD = A.burnD ?? 0)),
    A.poi !== void 0 && ((t.poi = A.poi), (t.poiD = A.poiD ?? 0)),
    A.slow && (t.slow = Math.max(t.slow, A.slow)),
    A.frozen && (t.frozen = A.frozen),
    e &&
      this.mp === "guest" &&
      this.stat.push([
        t.id,
        A.burn ?? -1,
        A.burnD ?? 0,
        A.poi ?? -1,
        A.poiD ?? 0,
        A.slow ?? 0,
        A.frozen ?? 0,
      ]));
}
function pQ(t) {
  if (t.dead) return;
  t.dead = !0;
  const A = this.mp === "host",
    e = this.rec;
  if (
    (A && (this.rec = { g: [], m: [] }),
    this.killFx(t),
    t.frozen > 0 && this.shatter(t),
    this.dropMats(t),
    t.boss)
  ) {
    for (let C = 0; C < 16; C++)
      this.dropGem(t.x + u(-90, 90), t.y + u(-90, 90), t.xp / 8);
    this.dropGem(t.x, t.y, 0, !0);
    for (let C = 0; C < 8; C++)
      this.dropGem(t.x + u(-80, 80), t.y + u(-80, 80), 4, !1, !0);
  } else
    (this.dropGem(t.x, t.y, t.xp),
      Math.random() < (t.big ? 0.6 : 0.1) &&
        this.dropGem(t.x - 8, t.y + 4, t.big ? 4 : 1, !1, !0),
      Math.random() < (t.type === "golem" ? 0.25 : 0.005) &&
        this.dropGem(t.x + 10, t.y, 0, !0));
  if (A) {
    const C = this.rec;
    ((this.rec = e),
      this.reward(t.x, t.y, C.g, C.m),
      this.evs.push({
        k: "die",
        i: t.id,
        x: Math.round(t.x),
        y: Math.round(t.y),
        b: t.boss ? 1 : 0,
        ty: t.type,
        g: C.g,
        m: C.m,
      }));
  } else this.mp || (this.hero.kills++, __RK.kill(this, t));
}
function mQ(t) {
  const A = gA[t.type],
    e = this.fx;
  if (
    (e.burst(
      t.x,
      t.y,
      A.rgb,
      8 + t.r * 0.5,
      300 + t.r * 4,
      0.55,
      4 + t.r * 0.08,
    ),
    e.burst(t.x, t.y, r.white, 4 + t.r * 0.2, 260, 0.3, 3, !0),
    e.ring(t.x, t.y, 4, t.r * 2, 0.35, A.rgb, 3),
    this.snd.play("kill", u(0.8, 1.3)),
    t.boss)
  ) {
    this.rumble(0.9, 450);
    for (let C = 0; C < 5; C++)
      e.ring(
        t.x,
        t.y,
        10,
        150 + C * 130,
        0.7 + C * 0.15,
        C % 2 ? r.white : A.rgb,
        8,
      );
    (e.burst(t.x, t.y, A.rgb, 120, 800, 1.3, 7),
      e.shake(1),
      e.flash(r.white, 0.7),
      this.mp || ((this.hitstop = 0.22), (this.slowT = 1.2)),
      this.snd.play("boom"),
      this.say("보스를 쓰러뜨렸어요!", r.gold));
  } else t.r > 30 && e.shake(0.25);
}
function bQ(t, A, e, C) {
  const g = this.hero;
  if (!(this.down > 0 || Math.hypot(g.x - t, g.y - A) > 1500)) {
    g.kills++;
    for (const s of e) this.addGem(s[0], s[1], s[2], !!s[3], !!s[4]);
    for (const s of C) this.putMat(s[0], s[1], dA[s[2]]);
  }
}
function yQ(t) {
  const A = this.fx;
  if (
    ((t.frozen = 0),
    A.burst(t.x, t.y, r.ice, 18, 420, 0.6, 4),
    A.ring(t.x, t.y, 6, 90, 0.35, r.ice, 5),
    this.shots.length > 300)
  )
    return;
  const e = 8,
    C = u(0, M);
  for (let g = 0; g < e; g++)
    this.shoot(t.x, t.y, C + (g / e) * M, 16 + this.hero.lvl * 0.5, 2, {
      rgb: r.ice,
      homing: 0,
      speed: 520,
      r: 8,
      life: 0.7,
    });
}
function vQ(t) {
  for (const A of this.enemies) {
    if (
      A.dead ||
      (A.burn <= 0 && A.poi <= 0) ||
      ((A.burn -= t),
      (A.poi -= t),
      (A.dotT += t),
      Math.random() < t * 14 &&
        (A.burn > 0 &&
          this.fx.emit(
            A.x + u(-A.r, A.r) * 0.6,
            A.y - u(0, A.r),
            u(-10, 10),
            u(-70, -30),
            0.5,
            3.2,
            r.fire,
            1,
            0,
          ),
        A.poi > 0 &&
          this.fx.emit(
            A.x + u(-A.r, A.r) * 0.6,
            A.y - u(0, A.r),
            u(-8, 8),
            u(-40, -15),
            0.6,
            2.6,
            r.green,
            1,
            0,
          )),
      A.dotT < 0.5)
    )
      continue;
    A.dotT = 0;
    const e = A.burn > 0 ? A.burnD * 0.5 : 0,
      C = A.poi > 0 ? A.poiD * 0.5 : 0,
      g = e + C;
    g <= 0 ||
      ((A.hp -= g),
      (A.flash = Math.max(A.flash, 0.05)),
      this.fx.texts.length < 30 &&
        this.fx.text(
          A.x + u(-8, 8),
          A.y - A.r - 6,
          String(Math.round(g * 10) / 10),
          e ? "#ff9a4a" : "#8ef0a0",
          15,
        ),
      A.hp <= 0 && this.kill(A));
  }
}
function kQ() {
  const t = this.hero;
  if (!(t.inv > 0 || this.car?.occ)) {
    for (const A of this.enemies)
      if (
        !(A.dead || A.frozen > 0 || A.fly) &&
        Math.hypot(A.x - t.x, A.y - t.y) < A.r * 0.78 + 13
      ) {
        this.hurtHero(A.dmg);
        break;
      }
  }
}
const wQ = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      contact: kQ,
      hurtEnemy: fQ,
      kill: pQ,
      killFx: mQ,
      land: dQ,
      reward: bQ,
      shatter: yQ,
      spawnEnemy: hQ,
      status: uQ,
      tickDots: vQ,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function MQ(t, A, e, C = !1, g = !1) {
  if (this.rec) {
    this.rec.g.push([
      Math.round(t),
      Math.round(A),
      Math.round(e * 100) / 100,
      C ? 1 : 0,
      g ? 1 : 0,
    ]);
    return;
  }
  this.addGem(t, A, e, C, g);
}
function xQ(t, A, e, C = !1, g = !1) {
  const s = g
    ? r.gold
    : C
      ? r.red
      : e >= 20
        ? r.pink
        : e >= 5
          ? r.green
          : r.cyan;
  if (
    (this.gems.push({
      x: t,
      y: A,
      v: e,
      rgb: s,
      magnet: !1,
      vs: 0,
      t: u(0, 6),
      heart: C,
      coin: g,
    }),
    this.gems.length > 420)
  ) {
    const i = this.gems.shift();
    i.coin ? this.addCash(i.v) : i.heart || (this.hero.xp += i.v * this.xpMul);
  }
}
function SQ() {
  const t = this.hero;
  (this.fx.burst(t.x, t.y, r.gold, 50, 520, 1, 5),
    this.fx.burst(t.x, t.y, r.white, 20, 400, 0.6, 3, !0));
  for (let A = 0; A < 3; A++)
    this.fx.ring(
      t.x,
      t.y + 30,
      10,
      200 + A * 90,
      0.6 + A * 0.15,
      A % 2 ? r.white : r.gold,
      5,
    );
  (this.fx.flash(r.gold, 0.3),
    this.fx.text(t.x, t.y - 90, "LEVEL UP!", "#ffe27a", 34),
    this.snd.play("level"),
    (this.slowT = 0.5));
}
function FQ() {
  const t = this.hero,
    A = [];
  for (const C of ke) {
    const g = (C.kind === "weapon" ? t.weapons : t.passives)[C.id] || 0;
    g < C.max &&
      A.push({
        c: C,
        w: (C.kind === "weapon" ? (g ? 1.1 : 1.5) : 0.7) * (1 + g * 0.07),
      });
  }
  const e = [];
  for (; e.length < 3 && A.length; ) {
    let C = 0;
    for (const i of A) C += i.w;
    let g = u(0, C),
      s = 0;
    for (; s < A.length - 1 && !((g -= A[s].w) <= 0); s++);
    (e.push(A[s].c), A.splice(s, 1));
  }
  for (; e.length < 3; ) e.push(iQ);
  this.choices = e;
}
function TQ() {
  const t = this.rerollCost;
  return this.hero.cash < t
    ? !1
    : ((this.hero.cash -= t),
      this.hero.rerolls++,
      this.rollChoices(),
      this.snd.play("card", 1.4),
      !0);
}
function RQ(t) {
  const A = this.choices[t];
  if (!A) return;
  const e = this.hero;
  if (A.id === "heal") e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.4);
  else {
    const C = A.kind === "weapon" ? e.weapons : e.passives,
      g = C[A.id] || 0;
    if (((C[A.id] = g + 1), A.id === "hp")) {
      const s = g + 1 >= A.max ? 120 : 25;
      ((e.maxHp += s), (e.hp = Math.min(e.maxHp, e.hp + s + e.maxHp * 0.2)));
    }
    mg(A, g) && this.finaleFx(A);
  }
  (this.snd.play("card"),
    this.pending--,
    (this.choices = []),
    this.pending > 0 && this.rollChoices());
}
function DQ(t) {
  const A = this.hero,
    e = this.fx;
  (e.flash(r.white, 0.7), e.shake(0.7));
  for (let C = 0; C < 5; C++)
    e.ring(
      A.x,
      A.y + 20,
      10,
      220 + C * 120,
      0.8 + C * 0.12,
      C % 2 ? r.white : t.rgb,
      8,
    );
  (e.burst(A.x, A.y, t.rgb, 70, 640, 1.1, 5),
    e.burst(A.x, A.y, r.white, 24, 500, 0.7, 3, !0),
    this.say(`종결 달성!  ${t.finale.name}`, t.rgb),
    this.snd.play("win"));
}
function LQ(t) {
  const A = this.hero;
  ((this.gemT -= t), this.gemT <= 0 && (this.gemCombo = 0));
  const e = this.magnetR;
  for (let C = this.gems.length - 1; C >= 0; C--) {
    const g = this.gems[C];
    g.t += t;
    const s = A.x - g.x,
      i = A.y - g.y,
      B = Math.hypot(s, i) || 1;
    (!g.magnet && B < (g.heart ? 60 : e) && (g.magnet = !0),
      g.magnet &&
        ((g.vs = Math.min(1100, g.vs + 1800 * t)),
        (g.x += (s / B) * g.vs * t),
        (g.y += (i / B) * g.vs * t)),
      B < 26 &&
        (g.coin
          ? (this.addCash(g.v),
            this.gemCombo++,
            (this.gemT = 0.45),
            this.snd.play("gem", 1.5 + Math.min(0.6, this.gemCombo * 0.04)),
            this.fx.burst(g.x, g.y, r.gold, 4, 160, 0.35, 3))
          : g.heart
            ? ((A.hp = Math.min(A.maxHp, A.hp + A.maxHp * 0.25)),
              this.fx.text(A.x, A.y - 70, "+회복", "#7dffb0", 22),
              this.fx.burst(A.x, A.y, r.red, 14, 260, 0.6, 4),
              this.snd.play("heal"))
            : ((A.xp += g.v * this.xpMul),
              this.gemCombo++,
              (this.gemT = 0.45),
              this.snd.play("gem", 1 + Math.min(0.9, this.gemCombo * 0.05)),
              this.fx.burst(g.x, g.y, g.rgb, 4, 160, 0.35, 3)),
        (this.gems[C] = this.gems[this.gems.length - 1]),
        this.gems.pop()));
  }
  this.levelUp();
}
function JQ(t = !0) {
  const A = this.hero;
  for (; A.xp >= A.xpNext; )
    ((A.xp -= A.xpNext),
      A.lvl++,
      (A.xpNext = fB(A.lvl)),
      this.pending++,
      t && this.levelFx());
}
function OQ(t) {
  const A = 12 * ((t.hp || 0) - (this.perks.hp || 0));
  if (((this.perks = { ...t }), !A)) return;
  const e = this.hero;
  ((e.maxHp = Math.max(20, e.maxHp + A)),
    (e.hp = Math.min(e.maxHp, Math.max(1, e.hp + (A > 0 ? A : 0)))));
}
const PQ = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      addGem: xQ,
      choose: RQ,
      dropGem: MQ,
      finaleFx: DQ,
      levelFx: SQ,
      levelUp: JQ,
      reroll: TQ,
      rollChoices: FQ,
      syncPerks: OQ,
      updateGems: LQ,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function UQ(t) {
  if (__DV(this, "god")) return;
  t *= __DV(this, "heroDmg");
  const A = this.hero;
  if (!(A.inv > 0 || this.state !== "play" || this.down > 0)) {
    if (this.car?.occ) {
      xg(this, t * 0.75);
      return;
    }
    if (A.parryT > 0) {
      this.parrySuccess();
      return;
    }
    for (const e of this.nodes) e.prog = 0;
    if (
      ((A.hp -= t),
      this.rumble(Math.min(1, 0.45 + t / 40), 260),
      (A.inv = 0.85),
      this.fx.shake(0.55),
      this.fx.flash(r.red, 0.4),
      this.fx.burst(A.x, A.y, r.red, 16, 340, 0.5, 4),
      this.fx.ring(A.x, A.y, 10, 90, 0.35, r.red, 5),
      this.fx.text(A.x, A.y - 70, `-${Math.round(t)}`, "#ff6a7a", 26),
      this.snd.play("hurt"),
      this.mp || (this.hitstop = 0.07),
      A.hp <= 0 && this.perks.revive && !this.revived)
    ) {
      ((this.revived = !0),
        (A.hp = A.maxHp * 0.5),
        (A.inv = 2.2),
        this.fx.flash(r.white, 0.6),
        this.fx.ring(A.x, A.y, 10, 420, 0.8, r.pink, 8),
        this.fx.burst(A.x, A.y, r.pink, 40, 600, 0.9, 5),
        this.fx.text(A.x, A.y - 90, "부활!", "#ffd0f0", 38),
        this.say("달빛 부적이 빛나며 다시 일어났어요", r.pink),
        this.snd.play("level"));
      return;
    }
    if (A.hp <= 0 && this.mp) {
      this.goDown();
      return;
    }
    if (A.hp <= 0) {
      ((A.hp = 0),
        (this.state = "dead"),
        (this.endT = 0),
        this.fx.burst(A.x, A.y, r.pink, 80, 700, 1.4, 6),
        this.fx.burst(A.x, A.y, r.white, 30, 500, 0.8, 4, !0));
      for (let e = 0; e < 4; e++)
        this.fx.ring(
          A.x,
          A.y,
          10,
          200 + e * 120,
          0.8 + e * 0.2,
          e % 2 ? r.violet : r.pink,
          6,
        );
      (this.fx.shake(1), this.snd.play("boom"), this.snd.play("over"));
    }
  }
}
function VQ(t) {
  const A = this.hero,
    e = this.input;
  let C = e.x,
    g = e.y;
  const s = Math.hypot(C, g);
  s > 1 && ((C /= s), (g /= s));
  const i = 235 * this.speedMul;
  if (((A.dashCd -= t), (A.inv -= t), this.car?.occ)) {
    ((A.anim += t * 2.2), this.regen(t));
    return;
  }
  if (e.dash && A.dashCd <= 0 && A.dashT <= 0) {
    const B = s > 0.1 ? C : A.face,
      E = s > 0.1 ? g : 0,
      I = Math.hypot(B, E) || 1;
    ((A.dashDx = B / I),
      (A.dashDy = E / I),
      (A.dashT = 0.2),
      (A.dashCd =
        1.4 *
        (1 - 0.06 * (this.perks.dash || 0)) *
        (this.finale("speed") ? 0.75 : 1)),
      (A.inv = Math.max(A.inv, 0.38)),
      this.fx.ring(A.x, A.y + 40, 10, 130, 0.4, r.cyan, 5),
      this.fx.burst(A.x, A.y + 20, r.cyan, 20, 300, 0.4, 3, !0),
      this.snd.play("dash"));
  }
  if (A.dashT > 0)
    ((A.dashT -= t),
      (A.vx = A.dashDx * 860),
      (A.vy = A.dashDy * 860),
      (A.ghostT -= t),
      A.ghostT <= 0 &&
        ((A.ghostT = 0.028),
        this.ghosts.push({ x: A.x, y: A.y, face: A.face, life: 0.32 })));
  else {
    const B = Math.min(1, t * 12);
    ((A.vx += (C * i - A.vx) * B), (A.vy += (g * i - A.vy) * B));
  }
  ((A.x += A.vx * t),
    (A.y += A.vy * t),
    Math.abs(A.vx) > 25 && (A.face = A.vx > 0 ? 1 : -1),
    (A.anim += t * (Math.hypot(A.vx, A.vy) > 30 ? 9 : 2.2)),
    this.regen(t),
    Math.random() < t * 22 &&
      this.fx.emit(
        A.x + u(-16, 16),
        A.y + u(30, 56),
        u(-12, 12),
        u(-40, -10),
        0.9,
        2.4,
        Math.random() < 0.5 ? r.violet : r.cyan,
        1,
        0,
      ));
}
function KQ(t) {
  const A = this.hero,
    e =
      0.6 * this.fl("regen") +
      (this.finale("regen") ? 2.4 : 0) +
      (this.finale("hp") ? 1 : 0) +
      0.3 * (this.perks.regen || 0);
  e && (A.hp = Math.min(A.maxHp, A.hp + e * __DV(this, "regen") * t));
  const dvR = __DV(this, "regenAdd");
  dvR && A.hp > 0 && (A.hp = Math.min(A.maxHp, A.hp + dvR * t));
  __DV(this, "god") && A.hp > 0 && (A.hp = A.maxHp);
}
function YQ() {
  const t = this.hero,
    A = this.input;
  if (A.aim) return Math.atan2(A.ay - t.y, A.ax - t.x);
  if (this.duel) {
    let C = 520,
      g = t.face > 0 ? 0 : Math.PI;
    for (const s of this.allies) {
      if (s.down > 0) continue;
      const i = Math.hypot(s.x - t.x, s.y - t.y);
      i < C && ((C = i), (g = Math.atan2(s.y - t.y, s.x - t.x)));
    }
    return g;
  }
  const e = this.nearest(t.x, t.y, 1, 320)[0];
  return e ? Math.atan2(e.y - t.y, e.x - t.x) : t.face > 0 ? 0 : Math.PI;
}
function zQ(t) {
  const A = this.hero,
    e = this.input;
  ((A.slashCd -= t),
    (A.parryCd -= t),
    (A.parryFx -= t),
    this.car?.occ && ((e.slash = !1), (e.parry = !1)),
    A.parryT > 0 && ((A.parryT -= t), this.parryShots()),
    e.parry &&
      ((e.parry = !1),
      !this.duel && Bg(this.bag)
        ? this.hint(
            "방패가 부서져서 패링할 수 없어요. B 키로 수리하거나 새로 만들어요",
          )
        : A.parryCd <= 0 &&
          A.parryT <= 0 &&
          ((A.parryT = this.parryDur),
          (A.parryCd = this.parryCdMax),
          (this.parryPaid = !1),
          this.fx.ring(A.x, A.y, 20, 120, 0.25, r.cyan, 4),
          this.snd.play("blade", 0.6))),
    e.potion && ((e.potion = !1), this.drinkPotion()),
    e.bomb && ((e.bomb = !1), this.throwBomb()),
    e.slash &&
      A.slashCd <= 0 &&
      (A.parryT <= 0 || this.bag.maker) &&
      this.slash());
  for (let C = this.arcs.length - 1; C >= 0; C--)
    (this.arcs[C].t += t) >= this.arcs[C].max && this.arcs.splice(C, 1);
}
function HQ() {
  if (this.duel) {
    this.duelSlash();
    return;
  }
  const t = this.hero,
    A = this.aimAngle(),
    e = this.sword;
  ((t.slashCd = e.cd * this.cdMul * (1 - 0.06 * (this.perks.slash || 0))),
    Math.abs(Math.cos(A)) > 0.25 && (t.face = Math.cos(A) > 0 ? 1 : -1),
    t.dashT <= 0 && ((t.vx += Math.cos(A) * 240), (t.vy += Math.sin(A) * 240)),
    this.arcs.push({
      a: A,
      t: 0,
      max: 0.22,
      rgb: e.rgb,
      half: e.half,
      R: e.range,
    }),
    this.mp &&
      this.viz.push({
        k: "arc",
        v: [Math.round(A * 100) / 100, e.half, e.range, e.rgb],
      }),
    this.snd.play("blade", 0.55));
  const C = e.dmg;
  let g = 0,
    s = null,
    i = 0;
  for (const B of this.enemies) {
    if (B.dead) continue;
    const E = B.x - t.x,
      I = B.y - t.y,
      Q = Math.hypot(E, I);
    if (Q > e.range + B.r) continue;
    let n = Math.atan2(I, E) - A;
    if (
      ((n = Math.atan2(Math.sin(n), Math.cos(n))),
      Math.abs(n) > e.half + Math.atan2(B.r, Math.max(Q, 1)))
    )
      continue;
    const o = (560 * e.knock) / (Q || 1);
    (this.hurtEnemy(B, C, { kx: E * o, ky: I * o }),
      this.fx.burst(B.x, B.y, e.rgb, 6, 300, 0.3, 3, !0),
      this.swordEffect(B, e),
      e.steal && (i += e.steal),
      s || (s = B),
      g++);
  }
  for (const B of this.shots) {
    if (!B.hostile) continue;
    const E = B.x - t.x,
      I = B.y - t.y;
    if (Math.hypot(E, I) > e.range + 20) continue;
    let Q = Math.atan2(I, E) - A;
    ((Q = Math.atan2(Math.sin(Q), Math.cos(Q))),
      !(Math.abs(Q) > e.half) &&
        ((B.life = 0), this.fx.burst(B.x, B.y, B.rgb, 6, 200, 0.3, 3, !0)));
  }
  if (s && e.chain) {
    let B = 0;
    for (const E of this.nearest(s.x, s.y, e.chain + 1, 190))
      E === s ||
        E.dead ||
        B >= e.chain ||
        (B++,
        this.fx.bolt(s.x, s.y - 10, E.x, E.y - 10, e.rgb, 0.25, 3),
        this.hurtEnemy(E, e.dmg * 0.8));
  }
  (i > 0 &&
    (this.hero.hp = Math.min(this.hero.maxHp, this.hero.hp + Math.min(i, 1.5))),
    g && this.wearSword(e),
    g &&
      ((this.hitstop = Math.max(this.hitstop, 0.035)),
      this.fx.shake(0.12),
      this.rumble(0.25, 70)));
}
function WQ(t) {
  if (!t.dur) return;
  const A = this.bag,
    e = this.hero,
    C = this.fx,
    g = Math.max(0, (A.sdur[t.id] ?? t.dur) - 1);
  if (((A.sdur[t.id] = g), g > 0)) {
    g === Math.ceil(t.dur * 0.1) &&
      (C.text(e.x, e.y - 110, `${t.name} ${g}/${t.dur}`, "#ffd27a", 22),
      this.say(
        `${t.name}이 많이 닳았어요! B 키에서 쇠조각으로 고칠 수 있어요`,
        r.orange,
      ));
    return;
  }
  (C.burst(e.x + e.face * 50, e.y + 4, t.rgb, 30, 520, 0.7, 5),
    C.burst(e.x + e.face * 50, e.y + 4, r.white, 10, 380, 0.4, 3, !0),
    C.ring(e.x, e.y, 10, 150, 0.45, r.red, 6),
    C.text(e.x, e.y - 110, `${t.name}이 부러졌어요!`, "#ff8aa0", 28),
    this.snd.play("break"),
    this.say(
      `${t.name}이 부러져서 나무검으로 바꿨어요. B 키에서 고칠 수 있어요`,
      r.red,
    ),
    this.rumble(0.8, 260),
    (this.sword = Et[0]),
    (e.slashCd = Math.max(e.slashCd, 0.3)));
}
function NQ(t, A) {
  if (t.dead) return;
  const e = {};
  (A.burn && ((e.burn = A.burn.dur), (e.burnD = A.burn.dps)),
    A.poison && ((e.poi = A.poison.dur), (e.poiD = A.poison.dps)),
    A.slow && (e.slow = A.slow),
    this.status(t, e));
}
function XQ() {
  const t = this.hero;
  let A = !1;
  for (const e of this.shots) {
    if (!e.hostile || Math.hypot(e.x - t.x, e.y - t.y) > 115) continue;
    const C = this.aimAngle(),
      g = Math.max(520, Math.hypot(e.vx, e.vy)) * 1.15;
    ((e.vx = Math.cos(C) * g),
      (e.vy = Math.sin(C) * g),
      (e.hostile = !1),
      (e.dmg = e.dmg * 1.5 + 4),
      (e.pierce = 3),
      (e.hits = []),
      (e.life = 1.6),
      (e.rgb = r.cyan),
      (e.homing = 2),
      (e.r = Math.max(e.r, 10)),
      (A = !0));
  }
  A && this.parrySuccess();
}
function qQ() {
  const t = this.hero,
    A = this.fx;
  if (
    ((t.inv = Math.max(t.inv, 0.7)),
    (t.parryCd = Math.min(t.parryCd, 0.35)),
    (t.dashCd = Math.max(0, t.dashCd - 0.7)),
    t.parryFx > 0 ||
      ((t.parryFx = 0.2),
      this.wearShield(),
      (this.hitstop = Math.max(this.hitstop, 0.09)),
      this.rumble(0.6, 150),
      A.shake(0.35),
      A.flash(r.white, 0.22),
      A.ring(t.x, t.y, 10, 240, 0.4, r.white, 7),
      A.ring(t.x, t.y, 10, 170, 0.5, r.cyan, 5),
      A.burst(t.x, t.y, r.white, 26, 520, 0.5, 4, !0),
      A.text(t.x, t.y - 84, "패링!", "#bff4ff", 34),
      this.snd.play("zap"),
      this.duel))
  )
    return;
  const e = this.bag.maker,
    C = (4 + t.lvl * 0.3) * (e ? 8 : 1);
  for (const g of this.enemies) {
    if (g.dead) continue;
    const s = g.x - t.x,
      i = g.y - t.y,
      B = Math.hypot(s, i);
    if (B > (e ? 330 : 210) + g.r) continue;
    const E = 520 / (B || 1);
    this.hurtEnemy(g, C, { kx: s * E, ky: i * E });
  }
  for (let g = 0; g < 2; g++)
    this.dropGem(t.x + u(-40, 40), t.y + u(-30, 30), 2, !1, !0);
}
function GQ() {
  if (this.duel || this.parryPaid) return;
  this.parryPaid = !0;
  const t = this.bag;
  if (t.maker) return;
  const A = VA(t.shield),
    e = this.hero,
    C = this.fx;
  ((t.dur = Math.max(0, t.dur - 1)),
    t.dur <= 0
      ? ((e.parryT = Math.min(e.parryT, 0.05)),
        C.burst(e.x + e.face * 40, e.y + 6, A.rgb, 30, 520, 0.7, 5),
        C.burst(e.x + e.face * 40, e.y + 6, r.white, 10, 380, 0.4, 3, !0),
        C.ring(e.x, e.y, 10, 150, 0.45, r.red, 6),
        C.text(e.x, e.y - 110, "방패가 부서졌어요!", "#ff8aa0", 28),
        this.snd.play("break"),
        this.say("방패가 부서졌어요! B 키로 수리하거나 새로 만들어요", r.red),
        this.rumble(0.8, 260))
      : t.dur <= 2 &&
        C.text(e.x, e.y - 110, `방패 ${t.dur}/${A.max}`, "#ffd27a", 22));
}
function jQ() {
  const t = this.hero,
    A = this.bag;
  if (this.potionCd > 0 || this.state !== "play") return;
  if (A.potion <= 0) {
    this.hint("회복약이 없어요. B 키에서 약초 2개로 만들어요");
    return;
  }
  if (t.hp >= t.maxHp - 0.5) {
    this.hint("체력이 이미 가득해요", r.cyan);
    return;
  }
  (A.potion--, (this.potionCd = 0.7));
  const e = Math.round(t.maxHp * nE);
  ((t.hp = Math.min(t.maxHp, t.hp + e)),
    this.fx.burst(t.x, t.y, r.green, 26, 300, 0.7, 4),
    this.fx.ring(t.x, t.y + 20, 10, 130, 0.5, r.green, 5),
    this.fx.text(t.x, t.y - 80, `+${e}`, "#7dffb0", 30),
    this.snd.play("heal"));
}
function ZQ() {
  const t = this.hero,
    A = this.bag;
  if (this.bombCd > 0 || this.state !== "play") return;
  if (A.bomb <= 0) {
    this.hint(
      "달빛 폭탄이 없어요. B 키에서 쇠조각 2개와 달빛 가루 1개로 만들어요",
    );
    return;
  }
  let e, C;
  if (this.input.aim) {
    const g = this.input.ax - t.x,
      s = this.input.ay - t.y,
      i = Math.hypot(g, s) || 1,
      B = Math.min(i, 440) / i;
    ((e = t.x + g * B), (C = t.y + s * B));
  } else {
    const g = this.nearest(t.x, t.y, 1, 520)[0];
    ((e = g ? g.x : t.x + t.face * 260), (C = g ? g.y : t.y));
  }
  (A.bomb--,
    (this.bombCd = 0.6),
    this.bombs.push({ x0: t.x, y0: t.y, x1: e, y1: C, t: 0, dur: 0.55 }),
    this.snd.play("blade", 0.5));
}
function _Q(t, A) {
  const e = this.fx,
    C = 220,
    g = (70 + 3 * this.hero.lvl) * (1 + 0.2 * (this.floor - 1));
  for (const s of this.enemies) {
    if (s.dead) continue;
    const i = Math.hypot(s.x - t, s.y - A);
    if (i >= C + s.r) continue;
    this.status(s, { slow: 3.5 });
    const B = 420 / (i || 1);
    this.hurtEnemy(s, g, { kx: (s.x - t) * B, ky: (s.y - A) * B });
  }
  for (const s of this.shots)
    s.hostile && Math.hypot(s.x - t, s.y - A) < C && (s.life = 0);
  (e.ring(t, A, 10, C * 1.2, 0.5, r.violet, 9),
    e.ring(t, A, 6, C * 0.8, 0.4, r.white, 5),
    e.burst(t, A, r.violet, 46, 460, 0.8, 6),
    e.burst(t, A, r.white, 22, 560, 0.5, 3, !0),
    e.shake(0.4),
    e.flash(r.violet, 0.2),
    this.decals.push({
      x: t,
      y: A,
      r: C * 0.6,
      life: 4,
      max: 4,
      rgb: r.violet,
    }),
    this.snd.play("boom"));
}
function $Q(t) {
  for (let A = this.bombs.length - 1; A >= 0; A--) {
    const e = this.bombs[A];
    e.t += t;
    const C = Rg(e);
    (this.fx.emit(
      C.x,
      C.y,
      u(-20, 20),
      u(-20, 20),
      0.35,
      4,
      Math.random() < 0.5 ? r.violet : r.white,
      1,
      0,
    ),
      e.t >= e.dur && (this.bombs.splice(A, 1), this.detonate(e.x1, e.y1)));
  }
}
function An(t) {
  (this.zones.length >= 26 && this.zones.shift(),
    this.zones.push({ ...t, tick: 0.2 }));
}
function tn(t) {
  for (let A = this.zones.length - 1; A >= 0; A--) {
    const e = this.zones[A];
    if (((e.life -= t), e.life <= 0)) {
      this.zones.splice(A, 1);
      continue;
    }
    const C = e.kind === "fire";
    if (
      (Math.random() < t * 9 &&
        this.fx.emit(
          e.x + u(-e.r, e.r) * 0.8,
          e.y + u(-e.r, e.r) * 0.5,
          u(-8, 8),
          C ? u(-70, -30) : u(-20, 20),
          0.5,
          3.4,
          C ? r.fire : r.cyan,
          1,
          0,
        ),
      (e.tick -= t),
      !(e.tick > 0))
    ) {
      e.tick = C ? 0.5 : 0.35;
      for (const g of this.enemies)
        g.dead ||
          (Math.hypot(g.x - e.x, (g.y - e.y) / 0.75) < e.r + g.r * 0.6 &&
            (this.hurtEnemy(g, e.dmg), C || this.status(g, { slow: 0.6 }, !1)));
    }
  }
}
const en = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      addZone: An,
      aimAngle: YQ,
      combat: zQ,
      detonate: _Q,
      drinkPotion: jQ,
      hurtHero: UQ,
      moveHero: VQ,
      parryShots: XQ,
      parrySuccess: qQ,
      regen: KQ,
      slash: HQ,
      swordEffect: NQ,
      throwBomb: ZQ,
      updateBombs: $Q,
      updateZones: tn,
      wearShield: GQ,
      wearSword: WQ,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Cn(t, A, e) {
  if (this.rec) {
    this.rec.m.push([Math.round(t), Math.round(A), dA.indexOf(e)]);
    return;
  }
  this.putMat(t, A, e);
}
function gn(t, A, e) {
  !e ||
    this.drops.length >= 36 ||
    this.drops.push({ x: t, y: A, id: e, t: 0, vs: 0 });
}
function sn(t) {
  const A = (C, g = 1) => {
    for (let s = 0; s < g; s++)
      this.dropMat(t.x + u(-26, 26), t.y + u(-20, 20), C);
  };
  if (t.boss) {
    (A("herb", 3), A("scrap", 4), A("cloth", 3), A("dust", 2));
    return;
  }
  const e = Math.random() / __DV(this, "drop");
  switch (t.type) {
    case "slime":
      e < 0.03 && A("herb");
      break;
    case "bat":
      e < 0.035 && A("cloth");
      break;
    case "ghost":
      e < 0.05 && A("dust");
      break;
    case "skull":
      e < 0.06 && A("scrap");
      break;
    case "mage":
      e < 0.1 && A("dust");
      break;
    case "golem":
      e < 0.5
        ? A("scrap", Math.random() < 0.5 ? 2 : 1)
        : e < 0.65 && A("cloth");
      break;
  }
}
function Bn(t, A, e = this.hero.x, C = this.hero.y - 40) {
  const g =
      A * __DV(this, "gather") +
      (this.finale("wisdom") && Math.random() < 0.3 ? 1 : 0),
    s = this.bag.mats[t],
    i = Math.min($A - s, g);
  if (i <= 0) {
    this.fx.text(e, C - 30, `${bA[t].name} 가득`, "#b9b0ff", 18);
    return;
  }
  ((this.bag.mats[t] = s + i),
    __RK.mat(this, t, i),
    this.fx.text(e, C - 30, `${bA[t].name} +${i}`, `rgb(${bA[t].rgb})`, 22),
    this.snd.play("gem", 1.3),
    this.tip(
      "craft",
      "B 키로 가방을 열고 작업대에 재료를 올리면 방패·회복약·폭탄을 만들어요",
    ));
}
function En() {
  const t = this.hero,
    A = [30, 30, 25, 15 + Math.min(10, this.floor * 1.5)],
    e = ["herb", "scrap", "cloth", "dust"];
  let C = u(0, A[0] + A[1] + A[2] + A[3]),
    g = 0;
  for (; g < 3 && !((C -= A[g]) <= 0); g++);
  const s = e[g],
    i = u(0, M),
    B = u(240, 620),
    E = t.x + Math.cos(i) * B,
    I = t.y + Math.sin(i) * B * 0.72;
  (this.nodes.push({ x: E, y: I, id: s, t: 0, prog: 0 }),
    this.fx.ring(E, I, 4, 60, 0.5, bA[s].rgb, 3),
    this.tip(
      "node",
      "반짝이는 재료가 생겼어요! 가까이 가서 F 키를 꾹 눌러 모아요",
    ));
}
function In(t) {
  const A = this.nodes.splice(t, 1)[0],
    e = bA[A.id],
    C =
      A.id === "dust"
        ? 1
        : A.id === "scrap"
          ? 1 + Math.floor(Math.random() * 3)
          : 1 + Math.floor(Math.random() * 2);
  (this.fx.burst(A.x, A.y - 8, e.rgb, 20, 300, 0.6, 4),
    this.fx.ring(A.x, A.y, 6, 90, 0.4, e.rgb, 4),
    this.addMat(A.id, C, A.x, A.y - 20),
    (this.nearNode = -1));
}
function Qn() {
  const t = [];
  if (
    (this.canWitch && t.push("witch"),
    this.canSmith && t.push("smith"),
    !t.length)
  ) {
    this.vendorT = 120;
    return;
  }
  const A = t.filter((I) => I !== this.lastVendor),
    e = A.length ? A : t,
    C =
      !this.lastVendor && t.includes("smith")
        ? "smith"
        : e[Math.floor(Math.random() * e.length)],
    g = this.hero,
    s = u(0, M),
    i = u(300, 400),
    B = g.x + Math.cos(s) * i,
    E = g.y + Math.sin(s) * i * 0.75;
  ((this.vendor = { kind: C, x: B, y: E, t: 85, max: 85, offers: [] }),
    (this.lastVendor = C),
    this.fx.ring(B, E, 10, 200, 0.7, r.gold, 7),
    this.fx.burst(B, E - 30, r.gold, 30, 380, 0.8, 4),
    this.say(`${oC[C]}이 찾아왔어요! 가까이 가서 F 키를 눌러요`, r.gold),
    this.snd.play("bell"));
}
function nn(t) {
  const A = this.vendor;
  if (!A) {
    ((this.vendorT -= t),
      this.vendorT <= 0 &&
        !this.cine &&
        this.time < fA - 75 &&
        this.spawnVendor());
    return;
  }
  (this.hold || (A.t -= t),
    Math.random() < t * 6 &&
      this.fx.emit(
        A.x + u(-30, 30),
        A.y - u(20, 120),
        u(-8, 8),
        u(-30, -12),
        1,
        3,
        r.gold,
        1,
        0,
      ),
    !(A.t > 0) &&
      (this.fx.burst(A.x, A.y - 40, r.gold, 24, 300, 0.7, 4),
      this.say(`${oC[A.kind]}이 다음 가게로 떠났어요`, r.cyan),
      (this.vendor = null),
      (this.vendorT = u(150, 210))));
}
function on(t) {
  const A = this.hero,
    e = this.magnetR * 0.6;
  for (let C = this.drops.length - 1; C >= 0; C--) {
    const g = this.drops[C];
    g.t += t;
    const s = A.x - g.x,
      i = A.y - g.y,
      B = Math.hypot(s, i) || 1;
    ((B < e || g.vs > 0) &&
      ((g.vs = Math.min(900, g.vs + 1500 * t)),
      (g.x += (s / B) * g.vs * t),
      (g.y += (i / B) * g.vs * t)),
      B < 30
        ? (this.addMat(g.id, 1, g.x, g.y), this.drops.splice(C, 1))
        : g.t > 40 && this.drops.splice(C, 1));
  }
}
function rn(t) {
  const A = this.hero,
    e = this.bag;
  if (
    ((this.potionCd = Math.max(0, this.potionCd - t)),
    (this.bombCd = Math.max(0, this.bombCd - t)),
    (this.shroomT -= t),
    this.shroomT <= 0)
  ) {
    if (this.shrooms.length < 3) {
      const I = u(0, M),
        Q = u(280, 520),
        n = A.x + Math.cos(I) * Q,
        o = A.y + Math.sin(I) * Q * 0.8;
      (this.shrooms.push({ x: n, y: o, t: u(0, 6) }),
        this.fx.ring(n, o, 6, 90, 0.6, "255,140,230", 4));
    }
    this.shroomT = u(20, 30);
  }
  ((this.nodeT -= t),
    this.nodeT <= 0 &&
      (this.nodes.length < __DV(this, "nodeMax") && this.spawnNode(),
      (this.nodeT = u(9, 14) / __DV(this, "nodeRegen"))),
    (this.near = -1));
  let C = 74;
  for (let I = this.shrooms.length - 1; I >= 0; I--) {
    const Q = this.shrooms[I];
    Q.t += t;
    const n = Math.hypot(Q.x - A.x, Q.y - A.y);
    if (n > 1700) {
      this.shrooms.splice(I, 1);
      continue;
    }
    (n < C && ((C = n), (this.near = I)),
      Math.random() < t * 4 &&
        this.fx.emit(
          Q.x + u(-18, 18),
          Q.y - u(10, 40),
          u(-8, 8),
          u(-36, -14),
          0.9,
          2.6,
          "255,150,235",
          1,
          0,
        ));
  }
  this.nearNode = -1;
  let g = 82;
  for (let I = this.nodes.length - 1; I >= 0; I--) {
    const Q = this.nodes[I];
    Q.t += t;
    const n = Math.hypot(Q.x - A.x, Q.y - A.y);
    if (n > 1700 || Q.t > 80) {
      this.nodes.splice(I, 1);
      continue;
    }
    (n < g && ((g = n), (this.nearNode = I)),
      Math.random() < t * 3 &&
        this.fx.emit(
          Q.x + u(-14, 14),
          Q.y - u(4, 30),
          u(-6, 6),
          u(-30, -12),
          0.8,
          2.4,
          bA[Q.id].rgb,
          1,
          0,
        ));
  }
  this.updateVendor(t);
  const s = this.vendor,
    i = s ? Math.hypot(s.x - A.x, s.y - A.y) : 1 / 0;
  this.target =
    i < 140
      ? "vendor"
      : this.near >= 0
        ? "shroom"
        : this.nearNode >= 0
          ? "node"
          : "";
  const B = this.car;
  B &&
    !B.wreck &&
    (B.occ || (this.target === "" && BB(B, A))) &&
    (this.target = "car");
  const E = this.input.gather;
  if (
    ((this.input.gather = !1),
    E &&
      (this.target === "vendor"
        ? (this.wantMarket = !0)
        : this.target === "shroom"
          ? this.gather(this.near)
          : this.target === "car" && GI(this)),
    this.target === "node" && this.input.gatherHold)
  ) {
    const I = this.nodes[this.nearNode];
    if (((I.prog += t / bA[I.id].hold), Math.random() < t * 40)) {
      const Q = u(0, M);
      this.fx.emit(
        I.x + Math.cos(Q) * 46,
        I.y - 10 + Math.sin(Q) * 30,
        -Math.cos(Q) * 80,
        -Math.sin(Q) * 50,
        0.4,
        3,
        bA[I.id].rgb,
        1,
        0,
      );
    }
    I.prog >= 1 && this.collectNode(this.nearNode);
  } else
    for (const I of this.nodes)
      I.prog > 0 && (I.prog = Math.max(0, I.prog - t * 1.6));
  if (this.finale("regen") && ((this.shieldT -= t), this.shieldT <= 0)) {
    this.shieldT = 30;
    const I = VA(e.shield).max;
    e.dur < I &&
      (e.dur++,
      this.fx.text(A.x, A.y - 110, `방패 +1  (${e.dur}/${I})`, "#bfa8ff", 22),
      this.fx.ring(A.x, A.y, 10, 120, 0.5, r.violet, 5));
  }
}
function an(t) {
  const A = this.shrooms.splice(t, 1)[0],
    e = this.hero,
    C = this.fx,
    g = "255,150,235";
  (C.burst(A.x, A.y - 10, g, 22, 320, 0.7, 4),
    C.ring(A.x, A.y, 8, 110, 0.5, g, 5),
    (this.near = -1));
  const s = Math.random();
  if (s < 0.36) {
    const i = 4 + Math.floor(Math.random() * 3);
    for (let B = 0; B < i; B++)
      this.dropGem(A.x + u(-30, 30), A.y + u(-30, 10), 3, !1, !0);
    (C.text(A.x, A.y - 50, "캐시 발견!", "#ffe27a", 26), this.snd.play("heal"));
  } else if (s < 0.65) {
    const i = Math.round(e.xpNext * u(0.3, 0.45));
    ((e.xp += i),
      C.text(A.x, A.y - 50, `경험치 +${i}`, "#7ae8ff", 26),
      C.burst(A.x, A.y - 10, r.cyan, 20, 300, 0.6, 4),
      this.snd.play("level"));
  } else
    s < 0.84
      ? (this.pending++,
        C.flash(r.gold, 0.35),
        C.burst(A.x, A.y - 10, r.gold, 40, 460, 0.9, 5),
        this.say("행운! 스킬 카드를 하나 얻었어요", r.gold),
        this.snd.play("level"))
      : (this.mp === "guest"
          ? this.reqs.push([Math.round(e.x), Math.round(e.y)])
          : this.spawnPack(e.x, e.y),
        C.flash(r.pink, 0.3),
        C.shake(0.3),
        this.say("독버섯이었어요! 몬스터가 튀어나와요", r.pink),
        this.snd.play("warn"));
}
const ln = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      addMat: Bn,
      collectNode: In,
      dropMat: Cn,
      dropMats: sn,
      gather: an,
      putMat: gn,
      spawnNode: En,
      spawnVendor: Qn,
      updateDrops: on,
      updateField: rn,
      updateVendor: nn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function cn(t, A, e, C, g, s = {}) {
  const i = s.speed ?? 640;
  this.shots.push({
    x: t,
    y: A,
    vx: Math.cos(e) * i,
    vy: Math.sin(e) * i,
    dmg: C,
    pierce: g,
    life: s.life ?? 1.3,
    r: s.r ?? 9,
    hostile: !1,
    rgb: s.rgb ?? r.violet,
    hits: [],
    homing: s.homing ?? 3,
  });
}
function hn(t, A, e, C, g, s = r.pink, i = 8) {
  if (this.shots.length > 360) return;
  const B = Math.cos(e) * C,
    E = Math.sin(e) * C;
  (this.shots.push({
    x: t,
    y: A,
    vx: B,
    vy: E,
    dmg: g,
    pierce: 1,
    life: 7,
    r: i,
    hostile: !0,
    rgb: s,
    hits: [],
    homing: 0,
  }),
    this.mp === "host" &&
      this.evs.push({
        k: "hs",
        v: [
          Math.round(t),
          Math.round(A),
          Math.round(B),
          Math.round(E),
          Math.round(g * 10) / 10,
          i,
          s,
        ],
      }));
}
function fn(t) {
  (this.strikes.push(t),
    this.mp === "host" &&
      this.evs.push({
        k: "st",
        v: [
          Math.round(t.x),
          Math.round(t.y),
          t.delay,
          t.r,
          Math.round(t.dmg * 10) / 10,
          t.rgb || "",
          t.spawn ?? 4,
        ],
      }));
}
function dn(t) {
  const A = this.hero;
  for (let e = this.shots.length - 1; e >= 0; e--) {
    const C = this.shots[e];
    if (((C.life -= t), C.homing > 0)) {
      const s = this.nearest(C.x, C.y, 1, 260)[0];
      if (s) {
        const i = Math.hypot(C.vx, C.vy),
          B = Math.atan2(C.vy, C.vx);
        let E = Math.atan2(s.y - C.y, s.x - C.x) - B;
        E = Math.atan2(Math.sin(E), Math.cos(E));
        const I = B + L(E, -C.homing * t, C.homing * t);
        ((C.vx = Math.cos(I) * i), (C.vy = Math.sin(I) * i));
      }
    }
    ((C.x += C.vx * t),
      (C.y += C.vy * t),
      (!C.hostile || Math.random() < 0.3) &&
        this.fx.emit(
          C.x,
          C.y,
          0,
          0,
          C.hostile ? 0.25 : 0.28,
          C.r * 0.5,
          C.rgb,
          0,
          0,
        ));
    let g = C.life <= 0;
    if (C.hostile)
      Math.hypot(C.x - A.x, C.y - A.y) < C.r + 12 &&
        (this.hurtHero(C.dmg), (g = !0));
    else
      for (const s of this.enemies)
        if (
          !(s.dead || C.hits.includes(s)) &&
          !(Math.abs(s.x - C.x) > s.r + 20 || Math.abs(s.y - C.y) > s.r + 20) &&
          Math.hypot(s.x - C.x, s.y - C.y) < s.r + C.r &&
          (C.hits.push(s),
          this.hurtEnemy(s, C.dmg, { kx: C.vx * 0.3, ky: C.vy * 0.3 }),
          this.fx.burst(C.x, C.y, C.rgb, 7, 260, 0.3, 3, !0),
          this.fx.ring(C.x, C.y, 4, 26, 0.2, C.rgb, 2),
          --C.pierce <= 0)
        ) {
          g = !0;
          break;
        }
    g &&
      (C.hostile || this.fx.burst(C.x, C.y, C.rgb, 4, 120, 0.3, 3),
      (this.shots[e] = this.shots[this.shots.length - 1]),
      this.shots.pop());
  }
}
function un(t, A, e, C) {
  const g = this.fx;
  for (const s of this.enemies) {
    if (s.dead) continue;
    const i = Math.hypot(s.x - t, s.y - A);
    if (i < e + s.r) {
      const B = 360 / (i || 1);
      this.hurtEnemy(s, C, { kx: (s.x - t) * B, ky: (s.y - A) * B });
    }
  }
  (g.ring(t, A, 10, e * 1.15, 0.45, r.fire, 8),
    g.ring(t, A, 6, e * 0.8, 0.35, r.gold, 5),
    g.burst(t, A, r.fire, 40, 420, 0.8, 6),
    g.burst(t, A, r.gold, 24, 520, 0.6, 3, !0),
    g.shake(0.35),
    g.flash(r.fire, 0.16),
    this.decals.push({ x: t, y: A, r: e * 0.7, life: 6, max: 6, rgb: r.fire }),
    (this.hero.weapons.meteor || 0) >= 10 &&
      this.addZone({
        x: t,
        y: A,
        r: e * 0.75,
        life: 4.5,
        max: 4.5,
        kind: "fire",
        dmg: 7 + this.hero.lvl * 0.4,
      }),
    this.snd.play("boom"));
}
function pn(t) {
  const A = this.hero;
  for (let e = this.strikes.length - 1; e >= 0; e--) {
    const C = this.strikes[e];
    if (((C.t += t), C.kind === "meteor" && C.t > 0.2 && C.t < C.delay)) {
      const g = (C.t - 0.2) / (C.delay - 0.2),
        s = C.x + 420 * (1 - g),
        i = C.y - 760 * (1 - g);
      (this.fx.emit(
        s,
        i,
        u(-30, 30),
        u(-30, 30),
        0.5,
        7,
        Math.random() < 0.5 ? r.fire : r.gold,
        2,
        0,
      ),
        this.fx.emit(s, i, u(-60, 60), u(-60, 60), 0.3, 4, r.white, 3, 0));
    }
    if (C.t >= C.delay && !C.hit)
      if (((C.hit = !0), C.kind === "meteor"))
        this.explode(C.x, C.y, C.r, C.dmg);
      else {
        const g = this.fx;
        Math.hypot(A.x - C.x, A.y + 30 - C.y) < C.r && this.hurtHero(C.dmg);
        const s = C.rgb || r.green;
        (g.ring(C.x, C.y, 10, C.r * 1.3, 0.5, s, 9),
          g.ring(C.x, C.y, 10, C.r * 0.9, 0.4, r.white, 5),
          g.burst(C.x, C.y, s, 40, 500, 0.7, 6),
          g.shake(0.6),
          this.snd.play("boom"));
        const i = C.spawn ?? 4;
        for (let B = 0; B < i; B++) {
          const E = (B / i) * M + u(0, 1);
          this.enemies.length < 420 &&
            this.spawnEnemy(
              "slime",
              C.x + Math.cos(E) * 120,
              C.y + Math.sin(E) * 90,
            );
        }
      }
    C.t >= C.delay + 0.05 &&
      ((this.strikes[e] = this.strikes[this.strikes.length - 1]),
      this.strikes.pop());
  }
}
function mn(t) {
  for (let A = this.waves.length - 1; A >= 0; A--) {
    const e = this.waves[A];
    ((e.r += e.speed * t),
      (e.x += (this.hero.x - e.x) * Math.min(1, t * 5)),
      (e.y += (this.hero.y - e.y) * Math.min(1, t * 5)));
    for (const g of this.enemies) {
      if (g.dead || e.hits.includes(g)) continue;
      const s = Math.hypot(g.x - e.x, g.y - e.y);
      if (Math.abs(s - e.r) < g.r + 26) {
        (e.hits.push(g),
          this.status(g, { slow: 2.4, frozen: e.fin && !g.boss ? 2.4 : 0 }),
          e.fin &&
            !g.boss &&
            this.fx.burst(g.x, g.y, r.white, 8, 220, 0.5, 3, !0));
        const i = 380 / (s || 1);
        (this.hurtEnemy(g, e.dmg, { kx: (g.x - e.x) * i, ky: (g.y - e.y) * i }),
          this.fx.burst(g.x, g.y, r.ice, 6, 200, 0.5, 3));
      }
    }
    const C = u(0, M);
    (this.fx.emit(
      e.x + Math.cos(C) * e.r,
      e.y + Math.sin(C) * e.r,
      u(-20, 20),
      u(-20, 20),
      0.6,
      3,
      r.ice,
      1,
      0,
    ),
      e.r >= e.max &&
        ((this.waves[A] = this.waves[this.waves.length - 1]),
        this.waves.pop()));
  }
}
const bn = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      explode: un,
      orb: hn,
      shoot: cn,
      strike: fn,
      updateShots: dn,
      updateStrikes: pn,
      updateWaves: mn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function yn(t, A, e) {
  ((this.mp = t),
    (this.meSlot = A),
    (this.meName = e.find((s) => s.slot === A)?.name ?? ""),
    (this.coop = Math.max(1, e.length)),
    (this.allies = e
      .filter((s) => s.slot !== A)
      .map((s) => ({
        slot: s.slot,
        name: s.name,
        ci: s.slot,
        x: 0,
        y: 0,
        tx: 0,
        ty: 0,
        vx: 0,
        vy: 0,
        face: 1,
        hp: 100,
        maxHp: 100,
        lvl: 1,
        kills: 0,
        down: 0,
        parry: 0,
        inv: !1,
        dash: !1,
        anim: 0,
        maker: !1,
        seen: !1,
        raw: [],
      }))));
  const C = [-70, 70, -70, 70][A] ?? 0,
    g = [-30, -30, 50, 50][A] ?? 0;
  ((this.hero.x = C), (this.hero.y = g), (this.cam = { x: C, y: g }));
}
function vn() {
  ((this.mp = ""),
    (this.duel = null),
    (this.meSlot = 0),
    (this.meName = ""),
    (this.coop = 1),
    (this.allies = []),
    this.clearNet());
}
function kn() {
  ((this.down = 0),
    (this.hold = !1),
    (this.evs = []),
    (this.hits = []),
    (this.viz = []),
    (this.stat = []),
    (this.reqs = []),
    (this.allyArcs = []),
    (this.dstrikes = []),
    (this.dev = []),
    this.mirror.clear(),
    (this.rec = null));
}
function wn() {
  const t = this.hero;
  if (!this.allies.length) return [t];
  const A = this.down > 0 ? [] : [t];
  for (const e of this.allies) e.down <= 0 && A.push(e);
  return A.length ? A : [t];
}
function Mn() {
  const t = this.heroes();
  return t.length === 1 ? t[0] : t[Math.floor(Math.random() * t.length)];
}
function xn() {
  const t = this.hero,
    A = this.fx;
  ((t.hp = 0),
    (this.down = hs),
    (t.vx = t.vy = 0),
    (t.dashT = 0),
    (t.parryT = 0),
    (this.arcs = []),
    (this.blades.length = 0),
    A.burst(t.x, t.y, r.pink, 60, 600, 1.2, 5),
    A.burst(t.x, t.y, r.white, 24, 460, 0.7, 4, !0));
  for (let e = 0; e < 3; e++)
    A.ring(
      t.x,
      t.y,
      10,
      200 + e * 120,
      0.8 + e * 0.2,
      e % 2 ? r.violet : r.pink,
      6,
    );
  (A.shake(0.8),
    this.snd.play("boom"),
    this.say(`쓰러졌어요! ${hs}초 뒤 동료 곁에서 일어나요`, r.pink));
}
function Sn(t) {
  if (((this.down -= t), this.down > 0)) return;
  this.down = 0;
  const A = this.hero,
    e = this.allies.find((C) => C.down <= 0);
  (e && ((A.x = e.x + u(-70, 70)), (A.y = e.y + u(-50, 50))),
    (A.hp = A.maxHp * 0.5),
    (A.inv = 2.5),
    this.fx.flash(r.white, 0.4),
    this.fx.ring(A.x, A.y, 10, 380, 0.8, r.cyan, 8),
    this.fx.burst(A.x, A.y, r.cyan, 40, 560, 0.9, 5),
    this.fx.text(A.x, A.y - 90, "다시 일어났어요!", "#bff4ff", 32),
    this.say("다시 일어났어요! 잠깐은 안전해요", r.cyan),
    this.snd.play("level"));
}
function Fn() {
  if (this.state !== "play") return;
  this.mp === "host" && this.evs.push({ k: "over" });
  const t = this.hero;
  ((t.hp = 0),
    (this.down = 0),
    (this.state = "dead"),
    (this.endT = 0),
    this.fx.burst(t.x, t.y, r.pink, 80, 700, 1.4, 6),
    this.fx.shake(1),
    this.snd.play("over"));
}
function Tn(t) {
  const A = Math.min(1, t * 12);
  for (const e of this.allies)
    ((e.x += (e.tx - e.x) * A),
      (e.y += (e.ty - e.y) * A),
      (e.anim += t * (Math.hypot(e.vx, e.vy) > 30 ? 9 : 2.2)),
      e.down > 0 && !this.duel && (e.down = Math.max(0.01, e.down - t)));
  for (let e = this.allyArcs.length - 1; e >= 0; e--)
    (this.allyArcs[e].t += t) >= this.allyArcs[e].max &&
      this.allyArcs.splice(e, 1);
}
function Rn(t) {
  const A = Math.min(1, t * 14);
  for (const e of this.enemies)
    e.dead ||
      e.nx === void 0 ||
      ((e.x += (e.nx - e.x) * A),
      (e.y += (e.ny - e.y) * A),
      (e.t += t),
      (e.flash -= t),
      (e.bladeCd -= t));
}
const Dn = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      clearNet: kn,
      downTick: Sn,
      endMulti: vn,
      focus: Mn,
      follow: Rn,
      goDown: xn,
      heroes: wn,
      setupMulti: yn,
      tweenAllies: Tn,
      wipe: Fn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Ln() {
  const t = this.hero;
  return [
    Math.round(t.x),
    Math.round(t.y),
    Math.round(t.vx),
    Math.round(t.vy),
    t.face,
    Math.round(t.hp),
    Math.round(t.maxHp),
    t.lvl,
    t.kills,
    Math.ceil(this.down),
    t.parryT > 0 ? 1 : this.duel && this.duel.stun > 0 ? 2 : 0,
    t.inv > 0 && t.dashT <= 0 ? 1 : 0,
    t.dashT > 0 ? 1 : 0,
    this.bag.maker ? 1 : 0,
  ];
}
function Jn(t, A) {
  const e = this.allies.find((C) => C.slot === t);
  !e ||
    A.length < 14 ||
    (this.duel && this.duel.mute > 0) ||
    (this.duel &&
      e.seen &&
      A[5] <= e.hp - 5 &&
      this.duel.ph === "fight" &&
      (this.fx.text(
        e.x,
        e.y - 122,
        `-${Math.round(e.hp - A[5])}`,
        "#ff8a9a",
        24,
      ),
      this.fx.burst(e.x, e.y, r.red, 10, 300, 0.4, 3)),
    (e.raw = A),
    (e.tx = A[0]),
    (e.ty = A[1]),
    (e.vx = A[2]),
    (e.vy = A[3]),
    (e.face = A[4]),
    (e.hp = A[5]),
    (e.maxHp = A[6]),
    (e.lvl = A[7]),
    (e.kills = A[8]),
    (e.down = A[9]),
    (e.parry = A[10]),
    (e.inv = !!A[11]),
    (e.dash = !!A[12]),
    (e.maker = !!A[13]),
    e.seen || ((e.seen = !0), (e.x = e.tx), (e.y = e.ty)));
}
function On(t, A) {
  const e = this.allies.find((E) => E.slot === t),
    C = e ? e.tx : this.hero.x,
    g = e ? e.ty : this.hero.y,
    s = [],
    i = [];
  for (const E of this.enemies) {
    if (
      E.dead ||
      (!E.boss && (Math.abs(E.x - C) > 1150 || Math.abs(E.y - g) > 700))
    )
      continue;
    const I =
        (E.boss ? 1 : 0) |
        (E.big ? 2 : 0) |
        (E.frozen > 0 ? 4 : 0) |
        (E.burn > 0 ? 8 : 0) |
        (E.poi > 0 ? 16 : 0) |
        (E.slow > 0 ? 32 : 0) |
        (E.face > 0 ? 64 : 0),
      Q = [
        E.id,
        aB.indexOf(E.type),
        Math.round(E.x),
        Math.round(E.y),
        Math.max(1, Math.round(E.hp)),
        I,
      ];
    (A.has(E.id) ||
      Q.push(Math.round(E.maxHp), Math.round(E.dmg * 10) / 10, E.tier),
      i.push(E.id),
      s.push(Q));
  }
  A.clear();
  for (const E of i) A.add(E);
  const B = [[0, ...this.me()]];
  for (const E of this.allies)
    E.slot !== t && E.seen && B.push([E.slot, ...E.raw]);
  return { t: "s", ti: Math.round(this.time * 100) / 100, e: s, a: B };
}
function Pn(t) {
  if (this.state !== "play") return;
  this.time = t.ti;
  for (const e of t.a) this.setAlly(e[0], e.slice(1));
  const A = new Set();
  for (const e of t.e) {
    const C = e[0],
      g = aB[e[1]];
    if (!g) continue;
    A.add(C);
    const s = e[5];
    let i = this.mirror.get(C);
    if (i)
      (e.length > 6 && ((i.maxHp = e[6]), (i.dmg = e[7]), (i.tier = e[8])),
        e[4] < i.hp - 0.5 && (i.flash = Math.max(i.flash, 0.09)));
    else {
      const B = gA[g];
      ((i = {
        id: C,
        type: g,
        x: e[2],
        y: e[3],
        nx: e[2],
        ny: e[3],
        r: B.r,
        hp: e[4],
        maxHp: e[6] ?? e[4],
        speed: B.speed,
        dmg: e[7] ?? 10,
        xp: 0,
        flash: 0,
        slow: 0,
        t: u(0, 5),
        face: s & 64 ? 1 : -1,
        cd: 0,
        bladeCd: 0,
        boss: !1,
        tier: e[8] ?? 0,
        burn: 0,
        burnD: 0,
        poi: 0,
        poiD: 0,
        dotT: 0,
        dead: !1,
        kx: 0,
        ky: 0,
        phase: u(0, M),
        ai: 0,
        ai2: 0,
        big: B.r > 30,
        frozen: 0,
      }),
        this.mirror.set(C, i),
        this.enemies.push(i));
    }
    ((i.nx = e[2]),
      (i.ny = e[3]),
      (i.hp = e[4]),
      (i.face = s & 64 ? 1 : -1),
      (i.boss = !!(s & 1)),
      (i.frozen = s & 4 ? 1 : 0),
      (i.burn = s & 8 ? 1 : 0),
      (i.poi = s & 16 ? 1 : 0),
      (i.slow = s & 32 ? 1 : 0));
  }
  for (const [e, C] of this.mirror)
    A.has(e) || ((C.dead = !0), this.mirror.delete(e));
}
function Un(t) {
  switch (t.k) {
    case "hs": {
      const A = t.v;
      this.shots.length <= 360 &&
        this.shots.push({
          x: A[0],
          y: A[1],
          vx: A[2],
          vy: A[3],
          dmg: A[4],
          pierce: 1,
          life: 7,
          r: A[5],
          hostile: !0,
          rgb: A[6],
          hits: [],
          homing: 0,
        });
      break;
    }
    case "st": {
      const A = t.v;
      this.strikes.push({
        x: A[0],
        y: A[1],
        t: 0,
        delay: A[2],
        r: A[3],
        dmg: A[4],
        kind: "slam",
        hit: !1,
        rgb: A[5] || void 0,
        spawn: 0,
      });
      break;
    }
    case "say":
      (this.say(t.s, t.c),
        t.w && (this.fx.flash(t.c, 0.25), this.snd.play("warn")));
      break;
    case "die": {
      const A = t.ty,
        e = this.mirror.get(t.i);
      e && ((e.dead = !0), this.mirror.delete(t.i));
      const C = Math.hypot(this.hero.x - t.x, this.hero.y - t.y) < 1e3;
      ((t.b || C) &&
        this.killFx({ type: A, x: t.x, y: t.y, r: gA[A].r, boss: !!t.b }),
        this.reward(t.x, t.y, t.g, t.m));
      break;
    }
    case "v":
      this.addViz(t.s, t.l);
      break;
    case "dr":
      this.duelRound(t.rd, t.wins || {}, t.order);
      break;
    case "de":
      this.duelEnd(t.win, t.wins || {}, !!t.over);
      break;
    case "clear":
      this.endFloor();
      break;
    case "over":
      this.wipe();
      break;
  }
}
function Vn(t, A, e = !1) {
  const C = this.allies.find((g) => g.slot === t);
  if (C) {
    for (const g of A) {
      if (g.k !== "arc" || this.allyArcs.length > 40) continue;
      const [s, i, B, E, I] = g.v;
      this.duel && I
        ? (this.allyArcs.push({
            ally: C,
            a: s,
            t: -I,
            max: 0.22,
            rgb: E,
            half: i,
            R: B,
          }),
          this.duelArc(C, s, i, B, I))
        : this.allyArcs.push({
            ally: C,
            a: s,
            t: 0,
            max: 0.22,
            rgb: E,
            half: i,
            R: B,
          });
    }
    e && A.length && this.evs.push({ k: "v", s: t, l: A });
  }
}
function Kn(t, A) {
  if (!t.length && !A.length) return;
  const e = new Map();
  for (const C of this.enemies) C.dead || e.set(C.id, C);
  for (const C of t) {
    const g = e.get(C[0]);
    g && C[1] > 0 && C[1] < 1e6 && this.land(g, C[1], C[2], C[3], !!C[4]);
  }
  for (const C of A) {
    const g = e.get(C[0]);
    !g ||
      g.dead ||
      this.status(
        g,
        {
          burn: C[1] >= 0 ? C[1] : void 0,
          burnD: C[2],
          poi: C[3] >= 0 ? C[3] : void 0,
          poiD: C[4],
          slow: C[5],
          frozen: C[6],
        },
        !1,
      );
  }
}
const Yn = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      addViz: Vn,
      applyEv: Un,
      applyHits: Kn,
      applySnap: Pn,
      me: Ln,
      setAlly: Jn,
      snapFor: On,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function zn(t, A, e) {
  (this.setupMulti(t, A, e),
    (this.duel = {
      ph: "count",
      rd: 0,
      cnt: oB,
      ft: 0,
      stun: 0,
      mute: 0,
      wins: {},
      win: -2,
      order: e.map((C) => C.slot).sort((C, g) => C - g),
      zoneT: 0,
      over: !1,
    }),
    (this.floorIntro = 0),
    (this.hero.maxHp = this.hero.hp = Ht),
    (this.cam = { x: 0, y: 0 }),
    (this.dstrikes = []),
    (this.dev = []));
}
function Hn(t) {
  const A = this.duel,
    e = A.order.length,
    C = Math.max(0, A.order.indexOf(t)),
    g =
      e === 2
        ? C === 0
          ? Math.PI
          : 0
        : -Math.PI / 2 + (C * M) / e + (e === 4 ? Math.PI / 4 : 0);
  return {
    x: Math.round(MA.cx + MA.a * 0.55 * Math.cos(g)),
    y: Math.round(MA.cy + MA.b * 0.55 * Math.sin(g)),
  };
}
function Wn(t, A, e) {
  const C = this.duel;
  if (!C) return;
  (e && e.length && (C.order = e.slice()),
    (C.rd = t),
    (C.wins = { ...A }),
    (C.ph = "count"),
    (C.cnt = oB),
    (C.ft = 0),
    (C.stun = 0),
    (C.win = -2),
    (C.mute = 0.45),
    (C.zoneT = 0),
    (C.over = !1));
  const g = this.hero,
    s = this.duelSpawn(this.meSlot);
  ((g.x = s.x),
    (g.y = s.y),
    (g.vx = g.vy = 0),
    (g.hp = g.maxHp = Ht),
    (g.inv = 0),
    (g.dashT = 0),
    (g.dashCd = 0),
    (g.slashCd = 0),
    (g.parryT = 0),
    (g.parryCd = 0),
    (g.parryFx = 0),
    (g.face = s.x < 0 ? 1 : -1),
    (this.down = 0),
    (this.arcs = []),
    (this.dstrikes = []),
    (this.allyArcs = []),
    (this.ghosts = []),
    (this.input.slash = this.input.parry = this.input.dash = !1));
  for (const i of this.allies) {
    const B = this.duelSpawn(i.slot);
    ((i.x = i.tx = B.x),
      (i.y = i.ty = B.y),
      (i.vx = i.vy = 0),
      (i.hp = i.maxHp = Ht),
      (i.down = 0),
      (i.parry = 0),
      (i.inv = !1),
      (i.dash = !1),
      (i.seen = !0),
      (i.face = B.x < 0 ? 1 : -1),
      (i.raw = [B.x, B.y, 0, 0, i.face, Ht, Ht, 1, i.kills, 0, 0, 0, 0, 0]));
  }
  (this.fx.clear(), this.snd.play("bell"));
}
function Nn() {
  const t = this.duel;
  t &&
    ((t.ph = "fight"),
    (t.ft = 0),
    (t.cnt = 0),
    (this.hero.inv = 0),
    this.fx.ring(this.hero.x, this.hero.y, 10, 260, 0.5, r.gold, 6),
    this.snd.play("warn"));
}
function Xn(t, A, e = !1) {
  const C = this.duel;
  if (!C) return;
  ((C.ph = "end"), (C.win = t), (C.wins = { ...A }), (C.over = e));
  const g = this.hero;
  if (((g.inv = Math.max(g.inv, 5)), t === this.meSlot && this.down <= 0)) {
    for (let s = 0; s < 4; s++)
      this.fx.ring(
        g.x,
        g.y,
        10,
        220 + s * 140,
        0.8 + s * 0.15,
        s % 2 ? r.white : r.gold,
        7,
      );
    (this.fx.burst(g.x, g.y, r.gold, 50, 560, 1, 5), this.snd.play("win"));
  } else this.snd.play("bell");
}
function qn() {
  const t = [];
  this.down <= 0 && t.push(this.meSlot);
  for (const A of this.allies) A.down <= 0 && A.hp > 0 && t.push(A.slot);
  return t;
}
function Gn(t) {
  return t === this.meSlot
    ? this.hero.hp
    : (this.allies.find((A) => A.slot === t)?.hp ?? 0);
}
function jn() {
  const t = this.hero,
    A = MA.a - 26,
    e = MA.b - 20,
    C = (t.x - MA.cx) / A,
    g = (t.y - MA.cy) / e,
    s = Math.hypot(C, g);
  if (s <= 1) return;
  ((t.x = MA.cx + (C / s) * A), (t.y = MA.cy + (g / s) * e));
  const i = C / A,
    B = g / e,
    E = Math.hypot(i, B) || 1,
    I = (t.vx * i + t.vy * B) / E;
  I > 0 && ((t.vx -= (i / E) * I), (t.vy -= (B / E) * I));
}
function Zn(t) {
  const A = this.duel,
    e = this.hero,
    C = this.fx,
    g = this.input;
  ((this.time += t), (this.hitstop = 0));
  for (let B = this.timers.length - 1; B >= 0; B--)
    if ((this.timers[B].t -= t) <= 0) {
      const E = this.timers[B];
      (this.timers.splice(B, 1), E.fn());
    }
  (A.mute > 0 && (A.mute -= t),
    A.ph === "count"
      ? ((A.cnt = Math.max(0, A.cnt - t)), A.cnt <= 0 && this.duelFight())
      : A.ph === "fight" && (A.ft += t),
    A.stun > 0 && (A.stun -= t));
  const s = A.ph === "fight",
    i = this.down > 0;
  ((g.potion = g.bomb = g.gather = g.gatherHold = !1),
    (!s || i || A.stun > 0) &&
      ((g.dash = g.slash = g.parry = !1), (g.x = g.y = 0)),
    s || (e.inv = Math.max(e.inv, 0.3)),
    i
      ? ((e.vx = e.vy = 0), (e.dashT = 0))
      : (this.moveHero(t), this.combat(t), this.keepInArena()),
    s &&
      !i &&
      !rB(e.x, e.y, Fg(A.ft)) &&
      ((e.hp -= tQ * t),
      (A.zoneT -= t) <= 0 &&
        ((A.zoneT = 0.45),
        C.burst(e.x, e.y + 30, r.red, 8, 260, 0.4, 3),
        C.flash(r.red, 0.14),
        this.snd.play("hurt", 0.5)),
      e.hp <= 0 && this.duelKO()));
  for (let B = this.dstrikes.length - 1; B >= 0; B--) {
    const E = this.dstrikes[B];
    (E.t += t) >= E.max && (this.dstrikes.splice(B, 1), this.duelLand(E));
  }
  this.tweenAllies(t);
  for (let B = this.ghosts.length - 1; B >= 0; B--)
    (this.ghosts[B].life -= t) <= 0 && this.ghosts.splice(B, 1);
  ((this.cam.x = 0), (this.cam.y = 0), C.update(t));
}
function _n() {
  const t = this.hero,
    A = this.aimAngle(),
    e = Et[0];
  ((t.slashCd = _I),
    Math.abs(Math.cos(A)) > 0.25 && (t.face = Math.cos(A) > 0 ? 1 : -1),
    t.dashT <= 0 && ((t.vx += Math.cos(A) * 200), (t.vy += Math.sin(A) * 200)),
    this.arcs.push({
      a: A,
      t: 0,
      max: 0.22,
      rgb: e.rgb,
      half: e.half,
      R: e.range,
    }),
    this.viz.push({
      k: "arc",
      v: [Math.round(A * 100) / 100, e.half, e.range, e.rgb, nB],
    }),
    this.snd.play("blade", 0.55));
}
function $n(t, A, e, C, g) {
  const s = this.duel;
  !s ||
    s.ph !== "fight" ||
    this.dstrikes.length > 12 ||
    this.dstrikes.push({
      x: t.x,
      y: t.y,
      a: A,
      half: e,
      R: C,
      t: 0,
      max: g,
      rgb: xA[t.ci % xA.length],
      from: t.slot,
    });
}
function Ao(t) {
  const A = this.duel,
    e = this.hero;
  if (A.ph !== "fight" || this.down > 0) return;
  const C = e.x - t.x,
    g = e.y - t.y,
    s = Math.hypot(C, g);
  if (s > t.R + ds) return;
  let i = Math.atan2(g, C) - t.a;
  if (
    ((i = Math.atan2(Math.sin(i), Math.cos(i))),
    Math.abs(i) > t.half + Math.atan2(ds, Math.max(s, 1)))
  )
    return;
  const B = this.fx;
  if (e.parryT > 0) {
    (this.parrySuccess(), this.dev.push(["pry", t.from]));
    return;
  }
  if (e.inv > 0 || e.dashT > 0) {
    B.text(e.x, e.y - 122, "회피!", "#9fe8ff", 26);
    return;
  }
  ((e.hp -= vC), (e.inv = 0.5));
  const E = s || 1;
  ((e.vx += (C / E) * 800),
    (e.vy += (g / E) * 800),
    this.rumble(0.7, 220),
    B.shake(0.5),
    B.flash(r.red, 0.35),
    B.burst(e.x, e.y, r.red, 16, 340, 0.5, 4),
    B.ring(e.x, e.y, 10, 90, 0.35, r.red, 5),
    B.text(e.x, e.y - 122, `-${vC}`, "#ff6a7a", 28),
    this.snd.play("hurt"),
    this.dev.push(["hit", t.from, vC]),
    e.hp <= 0 && this.duelKO());
}
function to() {
  const t = this.hero,
    A = this.fx;
  ((t.hp = 0),
    (this.down = 1),
    (t.vx = t.vy = 0),
    (t.dashT = 0),
    (t.parryT = 0),
    (this.arcs = []),
    A.burst(t.x, t.y, r.pink, 60, 600, 1.2, 5),
    A.burst(t.x, t.y, r.white, 24, 460, 0.7, 4, !0));
  for (let e = 0; e < 3; e++)
    A.ring(
      t.x,
      t.y,
      10,
      200 + e * 120,
      0.8 + e * 0.2,
      e % 2 ? r.violet : r.pink,
      6,
    );
  (A.shake(0.8), this.snd.play("boom"));
}
function eo(t, A) {
  const e = this.duel;
  if (!e || e.ph === "count") return;
  const C = this.allies.find((s) => s.slot === t),
    g = this.hero;
  if (A[0] === "hit")
    (g.kills++,
      this.snd.play("kill", 1.2),
      this.rumble(0.35, 90),
      C && this.fx.burst(C.x, C.y, r.gold, 12, 360, 0.4, 3, !0));
  else if (A[0] === "pry" && this.down <= 0 && e.ph === "fight") {
    if (
      ((e.stun = fs),
      (g.dashT = 0),
      (g.slashCd = Math.max(g.slashCd, fs)),
      (g.vx = g.vy = 0),
      C)
    ) {
      const s = g.x - C.x,
        i = g.y - C.y,
        B = Math.hypot(s, i) || 1;
      ((g.vx = (s / B) * 520), (g.vy = (i / B) * 520));
    }
    (this.fx.text(g.x, g.y - 140, "패링당했어요!", "#ff9aaa", 26),
      this.fx.ring(g.x, g.y, 10, 160, 0.4, r.pink, 5),
      this.fx.shake(0.4),
      this.snd.play("zap"));
  }
}
const Co = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      duelAlive: qn,
      duelArc: $n,
      duelEnd: Xn,
      duelEvent: eo,
      duelFight: Nn,
      duelHp: Gn,
      duelKO: to,
      duelLand: Ao,
      duelRound: Wn,
      duelSlash: _n,
      duelSpawn: Hn,
      keepInArena: jn,
      setupDuel: zn,
      stepDuel: Zn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
class dB {
  fx;
  snd;
  hero;
  enemies = [];
  shots = [];
  gems = [];
  strikes = [];
  waves = [];
  decals = [];
  ghosts = [];
  blades = [];
  timers = [];
  bladeAng = 0;
  input = {
    x: 0,
    y: 0,
    fwd: !1,
    back: !1,
    left: !1,
    right: !1,
    art1: !1,
    art2: !1,
    dash: !1,
    slash: !1,
    parry: !1,
    gather: !1,
    gatherHold: !1,
    potion: !1,
    bomb: !1,
    taps: 0,
    aim: !1,
    ax: 0,
    ay: 0,
  };
  shrooms = [];
  nodes = [];
  drops = [];
  bombs = [];
  zones = [];
  bag = YC();
  car = null;
  vendor = null;
  vendorT = 90;
  lastVendor = "";
  makerShield = !1;
  canWitch = !0;
  canSmith = !0;
  wantMarket = !1;
  target = "";
  nearNode = -1;
  nodeT = 3;
  potionCd = 0;
  bombCd = 0;
  parryPaid = !1;
  hintT = 0;
  fin = {};
  shieldT = 30;
  arcs = [];
  cine = null;
  near = -1;
  sword = Et[0];
  perks = {};
  revived = !1;
  shroomT = 12;
  rumble = () => {};
  cam = { x: 0, y: 0 };
  camV = { x: 0, y: 0 };
  lead = { x: 0, y: 0 };
  zoom = 1;
  zoomV = 0;
  calm = !1;
  time = 0;
  state = "play";
  floor = 1;
  floorCash = 0;
  floorIntro = 0;
  endT = 0;
  pending = 0;
  choices = [];
  hitstop = 0;
  slowT = 0;
  banner = { text: "", t: 0, rgb: r.gold };
  acc = 0;
  evIdx = 0;
  gemCombo = 0;
  gemT = 0;
  grid = Array.from({ length: 4096 }, () => []);
  used = [];
  mp = "";
  meSlot = 0;
  meName = "";
  allies = [];
  coop = 1;
  down = 0;
  hold = !1;
  evs = [];
  hits = [];
  viz = [];
  allyArcs = [];
  eid = 1;
  mirror = new Map();
  duel = null;
  dstrikes = [];
  dev = [];
  rec = null;
  stat = [];
  reqs = [];
  constructor(A, e) {
    ((this.fx = A), (this.snd = e), this.reset());
  }
  reset(A = 0, e = 1) {
    ((this.hero = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      hp: 100 + 12 * (this.perks.hp || 0),
      maxHp: 100 + 12 * (this.perks.hp || 0),
      face: 1,
      inv: 0,
      dashT: 0,
      dashCd: 0,
      dashDx: 1,
      dashDy: 0,
      ghostT: 0,
      lvl: 1,
      xp: 0,
      xpNext: fB(1),
      kills: 0,
      anim: 0,
      weapons: { bolt: 1 },
      passives: {},
      cd: {},
      cash: 0,
      rerolls: 0,
      slashCd: 0,
      parryT: 0,
      parryCd: 0,
      parryFx: 0,
    }),
      (this.revived = !1),
      (this.duel = null),
      (this.car = null),
      this.clearNet(),
      (this.shrooms = []),
      (this.arcs = []),
      (this.cine = null),
      (this.near = -1),
      (this.shroomT = 12),
      (this.input.slash = !1),
      (this.input.parry = !1),
      (this.input.gather = !1),
      (this.input.gatherHold = !1),
      (this.input.potion = !1),
      (this.input.bomb = !1),
      (this.bag = __dalmuriDev.bag(YC(), _s, this)),
      (this.bag.maker = this.makerShield),
      this.resetField(),
      (this.vendorT = u(80, 110)),
      (this.lastVendor = ""),
      (this.enemies = []),
      (this.shots = []),
      (this.gems = []),
      (this.strikes = []),
      (this.waves = []),
      (this.decals = []),
      (this.ghosts = []),
      (this.blades = []),
      (this.timers = []),
      (this.time = A),
      (this.state = "play"),
      (this.endT = 0),
      (this.pending = 0),
      (this.choices = []),
      (this.hitstop = 0),
      (this.slowT = 0),
      (this.acc = 0),
      (this.bladeAng = 0),
      (this.gemCombo = 0),
      (this.floor = e),
      (this.floorCash = 0),
      (this.floorIntro = gC),
      (this.evIdx = Wt.filter((C) => C.t < A).length),
      (this.cam = { x: 0, y: 0 }),
      (this.banner.t = 0),
      this.fx.clear());
  }
  pl(A) {
    return this.hero.passives[A] || 0;
  }
  fl(A) {
    return Math.min(9, this.pl(A));
  }
  finale(A) {
    return this.pl(A) >= 10;
  }
  get dmgMul() {
    return 1 + 0.12 * this.fl("power") + (this.finale("power") ? 0.48 : 0);
  }
  get cdMul() {
    return Math.pow(0.93, this.fl("haste")) * (this.finale("haste") ? 0.8 : 1);
  }
  get speedMul() {
    return (
      1 +
      0.06 * this.fl("speed") +
      (this.finale("speed") ? 0.26 : 0) +
      0.03 * (this.perks.speed || 0)
    );
  }
  get magnetR() {
    return (
      95 *
      (1 +
        0.35 * this.fl("magnet") +
        (this.finale("magnet") ? 1.3 : 0) +
        0.15 * (this.perks.magnet || 0)) *
      (this.car?.occ ? 1.9 : 1)
    );
  }
  get xpMul() {
    return (
      __DV(this, "xp") *
      (1 +
        0.12 * this.fl("wisdom") +
        (this.finale("wisdom") ? 0.6 : 0) +
        0.06 * (this.perks.wisdom || 0))
    );
  }
  get cashMul() {
    return __DV(this, "cash") * (1 + 0.15 * (this.perks.coin || 0));
  }
  get critP() {
    return (
      0.1 + 0.04 * (this.perks.crit || 0) + (this.finale("power") ? 0.15 : 0)
    );
  }
  addCash(A) {
    __RK.cash(this, A);
    const e = __RK.pay(this, Math.max(A, Math.round(A * this.cashMul)));
    ((this.hero.cash += e), (this.floorCash += e));
  }
  resetField() {
    ((this.nodes = []),
      (this.drops = []),
      (this.bombs = []),
      (this.zones = []),
      (this.vendor = null),
      (this.wantMarket = !1),
      (this.target = ""),
      (this.nearNode = -1),
      (this.nodeT = 2),
      (this.potionCd = 0),
      (this.bombCd = 0),
      (this.parryPaid = !1),
      (this.hintT = 0),
      (this.fin = {}),
      (this.shieldT = 30));
  }
  after(A, e) {
    this.timers.push({ t: A, fn: e });
  }
  tips = {};
  onTip = () => {};
  tip(A, e, C = r.cyan) {
    this.tips[A] ||
      this.banner.t > 0 ||
      ((this.tips[A] = !0), this.onTip(), this.say(e, C));
  }
  hint(A, e = r.pink) {
    this.hintT > 0 || ((this.hintT = 2.2), this.say(A, e));
  }
  say(A, e = r.gold) {
    this.banner = { text: A, t: 2.6, rgb: e };
  }
  nearest(A, e, C, g) {
    const s = [],
      i = [];
    for (const B of this.enemies) {
      if (B.dead) continue;
      const E = Math.hypot(B.x - A, B.y - e) - B.r;
      if (E > g) continue;
      let I = 0;
      for (; I < s.length && i[I] < E; ) I++;
      I < C &&
        (s.splice(I, 0, B),
        i.splice(I, 0, E),
        s.length > C && (s.pop(), i.pop()));
    }
    return s;
  }
  shout(A, e = r.gold, C = !1) {
    (this.say(A, e),
      this.mp === "host" &&
        this.evs.push({ k: "say", s: A, c: e, w: C ? 1 : 0 }));
  }
  get hpCoop() {
    return 1 + 0.4 * (this.coop - 1);
  }
  get rerollCost() {
    return 10 + 5 * this.hero.rerolls;
  }
  get parryDur() {
    return (this.bag.maker ? CQ : eQ) + 0.04 * (this.perks.parry || 0);
  }
  get parryCdMax() {
    return this.bag.maker ? gQ : cB;
  }
  update(A, e = 1) {
    const C = this.fx;
    if (
      (this.banner.t > 0 && (this.banner.t -= A),
      this.floorIntro > 0 && (this.floorIntro -= A),
      this.duel)
    ) {
      this.stepDuel(A);
      return;
    }
    if (this.state !== "play") {
      ((this.endT += A), C.update(A));
      return;
    }
    if (this.cine) {
      this.updateCine(A);
      return;
    }
    if (this.hitstop > 0)
      if (this.mp) this.hitstop = 0;
      else {
        ((this.hitstop -= A), C.update(A * 0.15));
        return;
      }
    this.hintT = Math.max(0, this.hintT - A);
    const g = this.floorIntro > 0 ? 1 : Math.max(1, Math.floor(e));
    for (
      let s = 0;
      s < g &&
      (this.step(A),
      !(
        this.state !== "play" ||
        this.cine ||
        this.hitstop > 0 ||
        this.pending > 0 ||
        this.wantMarket
      ));
      s++
    );
  }
  step(A) {
    const e = this.fx,
      C = this.mp === "guest",
      g = this.hero;
    (this.slowT > 0 && (this.slowT -= A), (this.time += A * __DV(this, "ts")));
    for (let I = this.timers.length - 1; I >= 0; I--)
      if ((this.timers[I].t -= A) <= 0) {
        const Q = this.timers[I];
        (this.timers.splice(I, 1), Q.fn());
      }
    if (this.hold || this.down > 0) {
      const I = this.input;
      ((I.x = I.y = 0),
        (I.dash =
          I.slash =
          I.parry =
          I.potion =
          I.bomb =
          I.gather =
          I.gatherHold =
            !1),
        (I.fwd = I.back = I.left = I.right = I.art1 = I.art2 = !1),
        (g.vx = g.vy = 0),
        (g.dashT = 0),
        (g.inv = Math.max(g.inv, 0.4)));
    }
    const s = this.down <= 0;
    if (
      (s ? (this.moveHero(A), this.combat(A)) : this.downTick(A),
      this.car && jI(this, A),
      C || this.tickDots(A),
      this.updateField(A),
      C)
    )
      this.follow(A);
    else {
      for (; this.evIdx < Wt.length && this.time >= Wt[this.evIdx].t; )
        this.runEvent(Wt[this.evIdx++]);
      const I = this.time;
      this.acc +=
        A *
        __DV(this, "spawn") *
        (1.7 + (I / 60) * 1.5 + (I > 420 ? ((I - 420) / 60) * 1.4 : 0)) *
        (1 + 0.5 * (this.coop - 1));
      const Q =
        Math.min(380, 70 + I * 0.8) *
        (1 + 0.45 * (this.coop - 1)) *
        __DV(this, "cap");
      for (; this.acc >= 1; )
        ((this.acc -= 1), this.enemies.length < Q && this.spawnOne());
      cI(this, A);
    }
    (this.allies.length && this.tweenAllies(A),
      s && ZI(this, A),
      this.updateShots(A),
      this.updateStrikes(A),
      this.updateWaves(A),
      this.updateGems(A),
      this.updateDrops(A),
      this.updateBombs(A),
      this.updateZones(A),
      s && this.contact());
    let i = 0;
    for (const I of this.enemies) I.dead || (this.enemies[i++] = I);
    this.enemies.length = i;
    for (let I = this.decals.length - 1; I >= 0; I--)
      (this.decals[I].life -= A) <= 0 && this.decals.splice(I, 1);
    for (let I = this.ghosts.length - 1; I >= 0; I--)
      (this.ghosts[I].life -= A) <= 0 && this.ghosts.splice(I, 1);
    const B = s ? g : this.allies.find((I) => I.down <= 0) || g,
      E = this.car;
    (E?.occ && !E.wreck
      ? this.driveCam(E, B, A)
      : ((this.camV.x = this.camV.y = this.zoomV = 0),
        (this.lead.x = this.lead.y = 0),
        (this.zoom += (1 - this.zoom) * Math.min(1, A * 4)),
        (this.cam.x += (B.x + B.vx * 0.2 - this.cam.x) * Math.min(1, A * 7)),
        (this.cam.y += (B.y + B.vy * 0.2 - this.cam.y) * Math.min(1, A * 7))),
      e.update(A),
      !C && this.time >= fA && this.state === "play" && this.endFloor(),
      this.mp === "host" &&
        this.down > 0 &&
        this.state === "play" &&
        this.allies.every((I) => I.down > 0) &&
        this.wipe());
  }
  driveCam(A, e, C) {
    const g = Math.hypot(A.vx, A.vy),
      s = Math.cos(A.ang),
      i = Math.sin(A.ang),
      B = 1 - 0.65 * A.drift,
      E = Math.min(1, C * 2.2),
      I = L((g - 840) / 690, 0, 1);
    ((this.lead.x +=
      (L(A.vx * 0.3 + s * g * 0.1, -330 - 240 * I, 330 + 240 * I) * B -
        this.lead.x) *
      E),
      (this.lead.y +=
        (L(A.vy * 0.3 + i * g * 0.1, -190 - 150 * I, 190 + 150 * I) * B -
          this.lead.y) *
        E));
    const Q = e.x + this.lead.x,
      n = e.y + this.lead.y,
      o = this.calm ? 14.8 : 8.6,
      l = Math.max(1, Math.ceil(C / 0.025)),
      a = C / l;
    for (let y = 0; y < l; y++)
      ((this.camV.x += ((Q - this.cam.x) * 55 - this.camV.x * o) * a),
        (this.camV.y += ((n - this.cam.y) * 55 - this.camV.y * o) * a),
        (this.cam.x += this.camV.x * a),
        (this.cam.y += this.camV.y * a));
    const h =
      1 -
      0.15 * Math.min(1, g / 840) -
      0.1 * A.boostK -
      0.11 * I -
      0.05 * A.heat;
    ((this.zoomV += ((h - this.zoom) * 40 - this.zoomV * 8) * C),
      (this.zoom = L(this.zoom + this.zoomV * C, 0.62, 1.1)));
  }
  kickCam(A, e, C = 0) {
    this.calm ||
      ((this.camV.x += A * 13), (this.camV.y += e * 13), (this.zoomV += C * 8));
  }
}
ig(dB, cQ, wQ, PQ, en, ln, bn, Dn, Yn, Co);
function f(t, A, e, C, g, s = "#fff", i = "left", B = 800) {
  ((t.font = `${B} ${g}px ${KA}`),
    (t.textAlign = i),
    (t.textBaseline = "middle"),
    (t.fillStyle = s),
    t.fillText(A, e, C));
}
function z(t, A, e, C, g, s, i = "center") {
  ((t.font = `900 ${g}px ${KA}`),
    (t.textAlign = i),
    (t.textBaseline = "middle"),
    (t.lineJoin = "round"),
    (t.lineWidth = Math.max(4, g / 7)),
    (t.strokeStyle = "rgba(8,4,28,.92)"),
    t.strokeText(A, e, C),
    (t.fillStyle = s),
    t.fillText(A, e, C));
}
function _(t, A, e, C, g, s = r.violet, i = 0.72) {
  (t.beginPath(),
    t.roundRect(A, e, C, g, 14),
    (t.fillStyle = `rgba(10,6,30,${i})`),
    t.fill(),
    (t.strokeStyle = `rgba(${s},.55)`),
    (t.lineWidth = 1.5),
    t.stroke());
}
function V(t, A, e, C, g, s, i, B, E = !1, I = 22, Q = {}) {
  const n = !!Q.disabled,
    o = !n && t.mx >= e && t.mx <= e + g && t.my >= C && t.my <= C + s,
    l = E || !!Q.danger;
  (!n &&
    (l || o) &&
    (A.save(),
    (A.globalCompositeOperation = "lighter"),
    (A.globalAlpha = o ? 0.55 : 0.32),
    A.drawImage(
      dt(Q.danger ? r.red : E ? r.gold : r.violet),
      e - 36,
      C - 30,
      g + 72,
      s + 60,
    ),
    A.restore()),
    A.save(),
    A.beginPath(),
    A.roundRect(e, C, g, s, s / 2.4));
  const a = A.createLinearGradient(0, C, 0, C + s);
  (n
    ? (a.addColorStop(0, "rgba(44,36,88,.72)"),
      a.addColorStop(1, "rgba(26,20,60,.78)"))
    : Q.danger
      ? (a.addColorStop(0, o ? "#ff8a98" : "#ff6a7c"),
        a.addColorStop(1, o ? "#e0405c" : "#c42a48"))
      : E
        ? (a.addColorStop(0, o ? "#ffe27a" : "#ffd24a"),
          a.addColorStop(1, o ? "#ffb03a" : "#f29a22"))
        : (a.addColorStop(0, o ? "rgba(120,100,230,.9)" : "rgba(70,55,150,.8)"),
          a.addColorStop(1, o ? "rgba(70,50,170,.9)" : "rgba(36,24,92,.85)")),
    (A.fillStyle = a),
    A.fill(),
    (A.strokeStyle = n
      ? "rgba(150,130,220,.28)"
      : l
        ? "rgba(255,255,255,.7)"
        : "rgba(190,170,255,.6)"),
    (A.lineWidth = 1.5),
    A.stroke(),
    A.restore());
  const h = E && !Q.danger && !n,
    y = n ? "#7a72a8" : h ? "#2a1604" : "#fff";
  (Q.sub
    ? (f(A, i, e + g / 2, C + s * 0.37, I, y, "center", 900),
      f(
        A,
        Q.sub,
        e + g / 2,
        C + s * 0.76,
        Math.max(12, Math.round(I * 0.56)),
        n
          ? "#6a6298"
          : h
            ? "rgba(42,22,4,.74)"
            : Q.danger
              ? "#ffe0e4"
              : "#d4ceff",
        "center",
        700,
      ))
    : f(A, i, e + g / 2, C + s / 2 + 1, I, y, "center", 900),
    o &&
      ((t.cursor = "pointer"),
      t.clicked && ((t.clicked = !1), t.snd.play("click"), B())));
}
function ee(t, A, e, C, g, s) {
  (t.save(),
    t.translate(e, C),
    t.scale(g / 40, g / 40),
    (t.lineCap = "round"),
    (t.lineJoin = "round"),
    (t.strokeStyle = `rgb(${s})`),
    (t.fillStyle = `rgb(${s})`),
    (t.lineWidth = 3.4));
  const i = (B, E = !1) => {
    t.beginPath();
    for (let I = 0; I < B.length; I += 2)
      (I ? t.lineTo : t.moveTo).call(t, B[I], B[I + 1]);
    E && t.closePath();
  };
  switch (A) {
    case "bolt":
      (t.beginPath(),
        t.arc(6, -4, 8, 0, M),
        t.fill(),
        i([-6, 6, -18, 16]),
        t.stroke(),
        i([-2, 2, -12, 12]),
        t.stroke());
      break;
    case "blades":
      (i([0, -17, 6, 0, 0, 17, -6, 0], !0),
        t.stroke(),
        i([-17, 0, 0, -6, 17, 0, 0, 6], !0),
        t.stroke());
      break;
    case "lightning":
      (i([4, -18, -8, 2, 0, 2, -5, 18, 9, -4, 1, -4], !0), t.fill());
      break;
    case "meteor":
      (t.beginPath(),
        t.arc(7, 7, 9, 0, M),
        t.fill(),
        i([-2, -2, -17, -17]),
        t.stroke(),
        i([0, -8, -8, -17]),
        t.stroke(),
        i([-8, 0, -17, -8]),
        t.stroke());
      break;
    case "nova":
      for (let B = 0; B < 3; B++)
        (t.beginPath(),
          t.arc(0, 0, 6 + B * 6, 0, M),
          (t.globalAlpha = 1 - B * 0.28),
          t.stroke());
      t.globalAlpha = 1;
      break;
    case "hp":
    case "heal":
      (t.beginPath(),
        t.moveTo(0, 15),
        t.bezierCurveTo(-24, 0, -14, -18, 0, -8),
        t.bezierCurveTo(14, -18, 24, 0, 0, 15),
        t.fill());
      break;
    case "speed":
      (i([-14, -10, -2, 0, -14, 10]),
        t.stroke(),
        i([0, -10, 12, 0, 0, 10]),
        t.stroke());
      break;
    case "power":
      for (let B = 0; B < 8; B++) {
        const E = (B / 8) * M;
        (i([
          Math.cos(E) * 6,
          Math.sin(E) * 6,
          Math.cos(E) * 17,
          Math.sin(E) * 17,
        ]),
          t.stroke());
      }
      (t.beginPath(), t.arc(0, 0, 5, 0, M), t.fill());
      break;
    case "haste":
      (t.beginPath(),
        t.arc(0, 0, 15, 0, M),
        t.stroke(),
        i([0, -9, 0, 0, 7, 5]),
        t.stroke());
      break;
    case "magnet":
      (t.beginPath(),
        t.arc(0, 0, 11, Math.PI, 0),
        t.lineTo(11, 14),
        t.moveTo(-11, 0),
        t.lineTo(-11, 14),
        t.stroke());
      break;
    case "regen":
      (i([0, -14, 0, 14]), t.stroke(), i([-14, 0, 14, 0]), t.stroke());
      break;
    case "wisdom":
      (i([0, -17, 5, -5, 17, 0, 5, 5, 0, 17, -5, 5, -17, 0, -5, -5], !0),
        t.fill());
      break;
    case "coin":
      (t.beginPath(),
        t.arc(0, 0, 15, 0, M),
        t.stroke(),
        t.beginPath(),
        t.arc(0, 0, 7, 0, M),
        t.fill());
      break;
    case "crit":
      (t.beginPath(),
        t.arc(0, 0, 10, 0, M),
        t.stroke(),
        i([0, -19, 0, -12]),
        t.stroke(),
        i([0, 12, 0, 19]),
        t.stroke(),
        i([-19, 0, -12, 0]),
        t.stroke(),
        i([12, 0, 19, 0]),
        t.stroke(),
        t.beginPath(),
        t.arc(0, 0, 2.8, 0, M),
        t.fill());
      break;
    case "slash":
      (i([-14, -16, 4, 16]),
        t.stroke(),
        i([-5, -17, 13, 11]),
        t.stroke(),
        i([4, -16, 18, 6]),
        t.stroke());
      break;
    case "dash":
      (i([-17, -9, -5, -9]),
        t.stroke(),
        i([-19, 0, -3, 0]),
        t.stroke(),
        i([-17, 9, -5, 9]),
        t.stroke(),
        i([3, -13, 17, 0, 3, 13]),
        t.stroke());
      break;
    case "parry":
      (t.beginPath(),
        t.moveTo(0, -17),
        t.lineTo(14, -11),
        t.lineTo(13, 4),
        t.quadraticCurveTo(10, 14, 0, 18),
        t.quadraticCurveTo(-10, 14, -13, 4),
        t.lineTo(-14, -11),
        t.closePath(),
        t.stroke());
      break;
    case "revive":
      (t.beginPath(),
        t.moveTo(0, 15),
        t.bezierCurveTo(-24, 0, -14, -18, 0, -8),
        t.bezierCurveTo(14, -18, 24, 0, 0, 15),
        t.stroke(),
        i([0, -2, 0, 8]),
        t.stroke(),
        i([-5, 3, 5, 3]),
        t.stroke());
      break;
  }
  t.restore();
}
function Ct(t, A, e, C, g, s) {
  const i = g * 0.95,
    B = A.id === "great" ? g * 0.2 : A.id === "poison" ? g * 0.07 : g * 0.12;
  (t.save(),
    t.translate(e, C),
    (t.globalCompositeOperation = "lighter"),
    O(
      t,
      A.rgb,
      0,
      0,
      g * (A.id === "moon" ? 1.1 : 0.8),
      0.35 + 0.12 * Math.sin(s * 3),
    ),
    (t.globalCompositeOperation = "source-over"),
    t.rotate(-Math.PI / 4),
    (t.fillStyle = "#5a3a22"),
    t.fillRect(-g * 0.04, i * 0.34, g * 0.08, g * 0.26),
    (t.fillStyle = "#e0b45a"),
    t.fillRect(-g * 0.2, i * 0.3, g * 0.4, g * 0.06),
    (t.fillStyle = A.blade),
    t.beginPath(),
    t.moveTo(-B, i * 0.3),
    t.lineTo(-B, -i * 0.4),
    t.lineTo(0, -i * 0.62),
    t.lineTo(B, -i * 0.4),
    t.lineTo(B, i * 0.3),
    t.closePath(),
    t.fill(),
    (t.fillStyle = "rgba(255,255,255,.55)"),
    t.fillRect(-B * 0.2, -i * 0.5, B * 0.4, i * 0.78),
    t.restore());
}
function tt(t, A, e, C, g, s) {
  const i = t.renderer,
    B = g / St;
  ((A.globalCompositeOperation = "lighter"),
    A.save(),
    A.translate(e, C),
    A.scale(1, 0.32),
    A.rotate(s * 0.4),
    (A.globalAlpha = 0.9));
  const E = g * 0.9;
  (A.drawImage(i.circle, -E / 2, -E / 2, E, E),
    A.restore(),
    O(A, r.violet, e, C - g * 0.5, g * 0.7, 0.35),
    (A.globalCompositeOperation = "source-over"),
    A.save(),
    A.translate(e, C),
    A.scale(B, B),
    i.drawHeroSprite(A, 0, Math.sin(s * 2) * -3, 1, 1, 0, 1, 1, i.hero.big),
    A.restore());
}
const oe = 60;
let kC = null;
function go() {
  if (kC) return kC;
  const { c: t, g: A } = G(620, 340);
  ((A.shadowColor = "rgba(140,120,255,.9)"), (A.shadowBlur = 36));
  const e = A.createLinearGradient(0, oe, 0, oe + 180);
  return (
    e.addColorStop(0, "#ffffff"),
    e.addColorStop(0.6, "#c4b6ff"),
    e.addColorStop(1, "#8672ff"),
    (A.fillStyle = e),
    (A.font = `900 108px ${KA}`),
    (A.textAlign = "left"),
    (A.textBaseline = "middle"),
    A.fillText("달무리", oe, 115),
    A.fillText("서바이버", oe, 225),
    (kC = t),
    t
  );
}
const so = { king: "슬라임 킹", queen: "슬라임 퀸" };
function Be(t, A, e = !1) {
  const C = t.world,
    g = C.hero;
  ((A.fillStyle = "rgba(0,0,0,.55)"), A.fillRect(0, 0, c, 14));
  const s = A.createLinearGradient(0, 0, c, 0);
  (s.addColorStop(0, "#52e0ff"),
    s.addColorStop(1, "#a07cff"),
    (A.fillStyle = s));
  const i = c * Math.min(1, g.xp / g.xpNext);
  if (
    (A.fillRect(0, 0, i, 14),
    (A.globalCompositeOperation = "lighter"),
    (A.globalAlpha = 0.7),
    A.drawImage(dt(r.cyan), i - 30, -18, 60, 50),
    (A.globalAlpha = 1),
    (A.globalCompositeOperation = "source-over"),
    z(A, `Lv.${g.lvl}`, 18, 38, 24, "#fff", "left"),
    z(A, WA(Math.min(C.time, fA) / __DV(C, "ts")), c / 2, 40, 38, "#fff"),
    z(A, `${C.floor}층`, c / 2 - 74, 40, 26, "#ffe27a", "right"),
    t.gadgetOn("fast") && !t.mp)
  ) {
    ((A.lineJoin = "round"), (A.lineWidth = 4));
    for (let d = 0; d < 2; d++) {
      const k = c / 2 + 76 + d * 13;
      (A.beginPath(),
        A.moveTo(k, 31),
        A.lineTo(k + 11, 40),
        A.lineTo(k, 49),
        A.closePath(),
        (A.strokeStyle = "rgba(8,4,28,.92)"),
        A.stroke(),
        (A.fillStyle = "#9fe8ff"),
        A.fill());
    }
    z(A, `${ce}배속`, c / 2 + 108, 40, 22, "#9fe8ff", "left");
  }
  (z(A, `처치 ${g.kills}`, c - 18, 38, 22, "#ffe27a", "right"),
    (A.fillStyle = "#c98a0a"),
    A.beginPath(),
    A.arc(27, 72, 10, 0, M),
    A.fill(),
    (A.fillStyle = "#ffd84a"),
    A.beginPath(),
    A.arc(27, 72, 8, 0, M),
    A.fill(),
    z(A, `${g.cash}`, 44, 73, 22, "#ffe27a", "left"),
    io(t, A),
    e || Bo(t, A));
  const B = e ? [] : C.enemies.filter((d) => d.boss && !d.dead).slice(0, 2),
    E = B.length > 0;
  (B.forEach((d, k) => {
    const x = B.length > 1 ? 400 : 560,
      T = B.length > 1 ? c / 2 + (k ? 215 : -215) : c / 2;
    (_(A, T - x / 2 - 10, 66, x + 20, 46, r.red, 0.7),
      f(A, so[d.type] || "보스", T, 78, 15, "#ffb0b8", "center", 800),
      (A.fillStyle = "rgba(0,0,0,.6)"),
      A.fillRect(T - x / 2, 92, x, 12),
      (A.fillStyle = "#ff4a64"),
      A.fillRect(T - x / 2, 92, x * Math.max(0, d.hp / d.maxHp), 12));
  }),
    C.banner.t > 0 &&
      !e &&
      ((A.globalAlpha = Math.min(1, C.banner.t * 2)),
      z(A, C.banner.text, c / 2, E ? 162 : 158, 34, `rgb(${C.banner.rgb})`),
      (A.globalAlpha = 1)),
    _(A, 14, w - 118, 440, 104, r.violet, 0.7),
    A.save(),
    A.beginPath(),
    A.arc(70, w - 66, 42, 0, M),
    A.clip(),
    (A.fillStyle = "#1b1240"),
    A.fillRect(20, w - 116, 100, 100),
    A.drawImage(t.renderer.hero.face, 28, w - 108, 84, 84),
    A.restore(),
    (A.strokeStyle = g.inv > 0 ? "#ff6a7a" : "#c9b8ff"),
    (A.lineWidth = 3),
    A.beginPath(),
    A.arc(70, w - 66, 42, 0, M),
    A.stroke());
  const I = Math.max(0, g.hp / g.maxHp);
  ((A.fillStyle = "rgba(0,0,0,.6)"), A.fillRect(126, w - 98, 310, 24));
  const Q = A.createLinearGradient(0, w - 98, 0, w - 74);
  (Q.addColorStop(0, I < 0.3 ? "#ff7a7a" : "#ff6a9a"),
    Q.addColorStop(1, I < 0.3 ? "#d01a2a" : "#d81e5a"),
    (A.fillStyle = Q),
    A.fillRect(126, w - 98, 310 * I, 24),
    f(
      A,
      `${Math.ceil(g.hp)} / ${g.maxHp}`,
      281,
      w - 85,
      15,
      "#fff",
      "center",
      800,
    ));
  const n = 1 - Math.max(0, g.dashCd) / 1.4;
  ((A.fillStyle = "rgba(0,0,0,.6)"),
    A.fillRect(126, w - 60, 310, 10),
    (A.fillStyle = n >= 1 ? "#7ae8ff" : "#4a7ab0"),
    A.fillRect(126, w - 60, 310 * n, 10));
  const o = (d, k, x, T = !1) => {
    const P = x >= 1;
    (f(
      A,
      d,
      k,
      w - 40,
      13,
      T ? "#ff8aa0" : P ? "#e8e2ff" : "#7a72a8",
      "left",
      700,
    ),
      (A.fillStyle = "rgba(0,0,0,.6)"),
      A.fillRect(k, w - 31, 92, 4),
      (A.fillStyle = T ? "#5a3a58" : P ? "#7ae8ff" : "#4a7ab0"),
      A.fillRect(k, w - 31, 92 * (T ? 1 : Math.max(0, Math.min(1, x))), 4));
  };
  (o("대시 Shift", 126, n),
    o(
      C.sword.name.length > 5 ? C.sword.name : `${C.sword.name} 클릭`,
      232,
      1 - Math.max(0, g.slashCd) / C.sword.cd,
    ));
  const l = rE(C.bag),
    a = Bg(C.bag);
  if (
    (o(
      a ? "방패 부서짐!" : "패링 우클릭",
      338,
      g.parryT > 0 ? 1 : 1 - Math.max(0, g.parryCd) / C.parryCdMax,
      a,
    ),
    C.bag.maker
      ? wC(A, 338, w - 24, 92, 1, 1, l.rgb, !1, 0)
      : wC(A, 338, w - 24, 92, l.max, C.bag.dur, l.rgb, C.bag.dur <= 2, ps(t)),
    C.sword.dur)
  ) {
    const d = ht(C.bag, C.sword),
      k = d <= C.sword.dur * 0.1;
    ((A.fillStyle = "rgba(255,255,255,.16)"),
      A.fillRect(232, w - 24, 92, 7),
      (A.fillStyle = k
        ? `rgb(255,${Math.round(120 + 70 * ps(t))},100)`
        : `rgb(${C.sword.rgb})`),
      A.fillRect(232, w - 24, 92 * (d / C.sword.dur), 7));
  } else C.sword.maker && wC(A, 232, w - 24, 92, 1, 1, C.sword.rgb, !1, 0);
  const h = 576,
    y = Object.keys(g.weapons).concat(Object.keys(g.passives)),
    m = Math.min(58, h / Math.max(1, y.length)),
    b = Math.min(52, m - 6);
  let v = 478;
  for (const d of y) {
    const k = QI(d),
      x = g.weapons[d] || g.passives[d],
      T = x >= 10;
    (_(A, v, w - 70, b, 56, T ? r.gold : k.rgb, 0.7),
      (A.globalCompositeOperation = "lighter"),
      O(A, T ? r.gold : k.rgb, v + b / 2, w - 50, 26, T ? 0.65 : 0.4),
      (A.globalCompositeOperation = "source-over"),
      ee(A, d, v + b / 2, w - 50, 30, k.rgb),
      f(
        A,
        T ? "종결" : `Lv${x}`,
        v + b / 2,
        w - 24,
        13,
        T ? "#ffe27a" : "#fff",
        "center",
        800,
      ),
      (v += m));
  }
  (_(A, c - 218, w - 118, 204, 104, r.gold, 0.7),
    ms(
      A,
      "1",
      c - 214,
      "potion",
      C.bag.potion,
      "회복약",
      C.potionCd > 0 || g.hp >= g.maxHp - 0.5,
    ),
    ms(A, "2", c - 114, "bomb", C.bag.bomb, "달빛 폭탄", C.bombCd > 0));
}
const ps = (t) => 0.5 + 0.5 * Math.sin(t.t * 8);
function wC(t, A, e, C, g, s, i, B, E) {
  const I = g > 10 ? 1.5 : 2,
    Q = (C - I * (g - 1)) / g;
  for (let n = 0; n < g; n++)
    ((t.fillStyle =
      n < s
        ? B
          ? `rgba(255,${Math.round(120 + 70 * E)},100,1)`
          : `rgb(${i})`
        : "rgba(255,255,255,.16)"),
      t.fillRect(A + n * (Q + I), e, Q, 7));
}
function ms(t, A, e, C, g, s, i) {
  const B = w - 114,
    E = 94,
    I = 96;
  (t.save(),
    (t.globalAlpha = g > 0 ? 1 : 0.42),
    t.beginPath(),
    t.roundRect(e, B, E, I, 12),
    (t.fillStyle = "rgba(36,24,90,.75)"),
    t.fill(),
    (t.strokeStyle =
      C === "potion" ? "rgba(255,106,154,.6)" : "rgba(160,124,255,.7)"),
    (t.lineWidth = 1.5),
    t.stroke(),
    rC(t, C, e + E / 2, B + 44, 46),
    g > 0 &&
      i &&
      ((t.fillStyle = "rgba(4,2,20,.5)"),
      t.beginPath(),
      t.roundRect(e, B, E, I, 12),
      t.fill()),
    t.restore(),
    t.beginPath(),
    t.arc(e + 17, B + 17, 11, 0, M),
    (t.fillStyle = "rgba(255,255,255,.9)"),
    t.fill(),
    f(t, A, e + 17, B + 18, 15, "#1b1240", "center", 900),
    f(
      t,
      `×${g}`,
      e + E - 10,
      B + 18,
      18,
      g > 0 ? "#fff" : "#8a82b8",
      "right",
      900,
    ),
    f(
      t,
      s,
      e + E / 2,
      B + I - 11,
      14,
      g > 0 ? "#e8e2ff" : "#8a82b8",
      "center",
      800,
    ));
}
function io(t, A) {
  const e = t.world.bag.mats;
  (_(A, 14, 92, 296, 40, r.violet, 0.62),
    dA.forEach((C, g) => {
      const s = 26 + g * 72;
      (Ft(A, C, s + 12, 113, 28),
        f(
          A,
          String(e[C]),
          s + 32,
          113,
          20,
          e[C] >= $A ? "#ffe27a" : e[C] > 0 ? "#fff" : "#7a72a8",
          "left",
          900,
        ));
    }));
}
function Le(t, A, e, C, g, s = 1, i = "") {
  const B = t.world,
    E = B.hero,
    I = (e - B.cam.x) * B.zoom + c / 2,
    Q = (C - B.cam.y) * B.zoom + w / 2;
  if (I > 30 && I < c - 30 && Q > 90 && Q < w - 130) return;
  const n = Math.atan2(C - E.y, e - E.x),
    o = Math.min(c / 2 - 46, Math.max(-594, Math.cos(n) * 2e3)),
    l = Math.min(w / 2 - 150, Math.max(-240, Math.sin(n) * 2e3)),
    a = Math.min(
      Math.abs(o) / (Math.abs(Math.cos(n)) * 2e3 || 1),
      Math.abs(l) / (Math.abs(Math.sin(n)) * 2e3 || 1),
    ),
    h = c / 2 + Math.cos(n) * 2e3 * a,
    y = w / 2 - 10 + Math.sin(n) * 2e3 * a;
  (A.save(),
    A.translate(h, y),
    A.save(),
    A.rotate(n),
    A.scale(s, s),
    (A.globalCompositeOperation = "lighter"),
    (A.globalAlpha = 0.6 + 0.3 * Math.sin(t.t * 6)),
    A.drawImage(dt(g), -36, -36, 72, 72),
    (A.globalCompositeOperation = "source-over"),
    (A.globalAlpha = 1),
    (A.fillStyle = `rgb(${g})`),
    A.beginPath(),
    A.moveTo(14, 0),
    A.lineTo(-8, -10),
    A.lineTo(-8, 10),
    A.closePath(),
    A.fill(),
    A.restore(),
    i && z(A, i, -Math.cos(n) * 46, -Math.sin(n) * 30, 17, `rgb(${g})`),
    A.restore());
}
function Bo(t, A) {
  const e = t.world,
    C = (i, B) => [
      (i - e.cam.x) * e.zoom + c / 2,
      (B - e.cam.y) * e.zoom + w / 2,
    ];
  (e.shrooms.forEach((i, B) => {
    if (B === e.near && e.target === "shroom") {
      const [E, I] = C(i.x, i.y);
      z(A, "F  채집", E, I - 96, 22, "#ffd0f5");
    } else Le(t, A, i.x, i.y, "255,150,235");
  }),
    e.nodes.forEach((i, B) => {
      const E = bA[i.id];
      if (B === e.nearNode && e.target === "node") {
        const [I, Q] = C(i.x, i.y);
        z(A, `F 꾹 누르기  ·  ${E.name}`, I, Q - 84, 21, `rgb(${E.rgb})`);
      } else Le(t, A, i.x, i.y, E.rgb, 0.8);
    }));
  const g = e.car;
  if (g && !g.wreck && !g.occ)
    if (e.target === "car") {
      const [i, B] = C(g.x, g.y);
      z(A, "F  자동차 타기", i, B - 118, 24, "#bfeaff");
    } else Le(t, A, g.x, g.y, "140,220,255", 1.1, "자동차");
  const s = e.vendor;
  if (s)
    if (e.target === "vendor") {
      const [i, B] = C(s.x, s.y);
      z(A, "F  야시장 열기", i, B - 206, 24, "#ffe27a");
    } else Le(t, A, s.x, s.y, r.gold, 1.3, "야시장");
}
function Eo(t, A) {
  const e = A.t,
    C = Math.min(1, e / 0.5) * Math.min(1, (A.dur - e) / 0.5),
    g = 96 * Math.max(0, C);
  ((t.fillStyle = "#000"),
    t.fillRect(0, 0, c, g),
    t.fillRect(0, w - g, c, g),
    (t.fillStyle = `rgba(120,0,30,${0.22 * Math.max(0, C)})`),
    t.fillRect(0, g, c, w - g * 2),
    e < 1.4 &&
      ((t.globalAlpha = Math.sin(e * 16) > 0 ? 1 : 0.25),
      z(t, "경고", c / 2, g + 56, 44, "#ff5a70"),
      (t.globalAlpha = 1)));
  const s =
    Math.max(0, Math.min(1, (e - 0.9) / 0.5)) * Math.min(1, (A.dur - e) / 0.4);
  if (s > 0) {
    (t.save(), (t.globalAlpha = s));
    const i = 1 + (1 - Math.min(1, (e - 0.9) / 0.5)) * 0.25;
    (t.translate(c / 2, w - g - 120),
      t.scale(i, i),
      (t.globalCompositeOperation = "lighter"),
      t.drawImage(dt(r.red), -420, -90, 840, 180),
      (t.globalCompositeOperation = "source-over"),
      z(t, A.title, 0, 0, 78, "#ffd0d6"),
      f(t, A.sub, 0, 58, 22, "#ffb0b8", "center", 700),
      t.restore());
  }
  e > 0.8 &&
    f(
      t,
      "Enter · 클릭으로 건너뛰기",
      c - 24,
      w - 22,
      14,
      "#c9c2ff",
      "right",
      600,
    );
}
function Io(t, A, e, C, g, s, i, B, E) {
  const I = t.mx >= g && t.mx <= g + i && t.my >= s && t.my <= s + B;
  I && (t.sel = C);
  const Q = t.sel === C,
    n =
      e.id === "heal"
        ? 0
        : (e.kind === "weapon" ? t.world.hero.weapons : t.world.hero.passives)[
            e.id
          ] || 0,
    o = e.id !== "heal" && mg(e, n),
    l = o ? r.gold : e.rgb,
    a = Q ? -10 + Math.sin(E * 6) * 2 : 0;
  (A.save(),
    A.translate(0, a),
    (A.globalCompositeOperation = "lighter"),
    (A.globalAlpha = (Q ? 0.75 : 0.3) + (o ? 0.25 + 0.1 * Math.sin(E * 5) : 0)),
    A.drawImage(dt(l), g - 50, s - 50, i + 100, B + 100),
    (A.globalAlpha = 1),
    (A.globalCompositeOperation = "source-over"),
    A.beginPath(),
    A.roundRect(g, s, i, B, 18));
  const h = A.createLinearGradient(0, s, 0, s + B);
  if (
    (h.addColorStop(0, Q ? "rgba(60,44,140,.97)" : "rgba(30,20,80,.94)"),
    h.addColorStop(1, "rgba(12,8,40,.97)"),
    (A.fillStyle = h),
    A.fill(),
    (A.strokeStyle = `rgba(${l},${Q || o ? 1 : 0.6})`),
    (A.lineWidth = o ? 4 : Q ? 3 : 1.5),
    A.stroke(),
    (A.globalCompositeOperation = "lighter"),
    O(A, l, g + i / 2, s + 100, 80, Q ? 0.55 : 0.3),
    (A.globalCompositeOperation = "source-over"),
    ee(A, e.id, g + i / 2, s + 100, 74, o ? "255,236,150" : e.rgb),
    f(
      A,
      String(C + 1),
      g + 18,
      s + 24,
      20,
      "rgba(255,255,255,.55)",
      "left",
      900,
    ),
    o)
  ) {
    (A.beginPath(), A.roundRect(g + i - 66, s + 12, 52, 26, 13));
    const b = A.createLinearGradient(0, s + 12, 0, s + 38);
    (b.addColorStop(0, "#ffe27a"),
      b.addColorStop(1, "#f29a22"),
      (A.fillStyle = b),
      A.fill(),
      f(A, "종결", g + i - 40, s + 26, 16, "#2a1604", "center", 900));
  }
  f(
    A,
    o ? e.finale.name : e.name,
    g + i / 2,
    s + 180,
    26,
    o ? "#ffe9a0" : "#fff",
    "center",
    900,
  );
  const y =
    e.id === "heal"
      ? "체력 회복"
      : o
        ? `Lv.${n} → Lv.${n + 1}  ·  ${e.name} 종결!`
        : n === 0
          ? e.kind === "weapon"
            ? "새로운 마법!"
            : "새로운 축복!"
          : `Lv.${n} → Lv.${n + 1}`;
  f(
    A,
    y,
    g + i / 2,
    s + 212,
    o ? 15 : 16,
    n === 0 && e.id !== "heal" ? "#ffe27a" : `rgb(${l})`,
    "center",
    800,
  );
  const m = e.id === "heal" ? e.desc[0] : nI(e, n);
  (Qo(A, m, g + i / 2, s + 258, i - 40, 22, 17),
    A.restore(),
    I && t.clicked && ((t.clicked = !1), t.pickCard(C)));
}
function Qo(t, A, e, C, g, s, i) {
  ((t.font = `600 ${i}px ${KA}`),
    (t.textAlign = "center"),
    (t.textBaseline = "middle"),
    (t.fillStyle = "#d8d2ff"));
  let B = "",
    E = C;
  for (const I of A.split(" ")) {
    const Q = B ? `${B} ${I}` : I;
    t.measureText(Q).width > g && B
      ? (t.fillText(B, e, E), (B = I), (E += s))
      : (B = Q);
  }
  t.fillText(B, e, E);
}
function no(t, A, e) {
  const C = t.world;
  ((A.fillStyle = "rgba(4,2,20,.8)"),
    A.fillRect(0, 0, c, w),
    tt(t, A, 214, 596, 470, e),
    z(A, "정령의 축복", 810, 96, 56, "#ffe27a"),
    f(
      A,
      "레벨 업! 마음에 드는 힘을 하나 골라요  ·  1 2 3 또는 ← → Enter",
      810,
      150,
      17,
      "#c9c2ff",
      "center",
      600,
    ));
  const g = 262,
    s = 22,
    i = 810 - (g * 3 + s * 2) / 2;
  (C.choices.forEach((I, Q) => Io(t, A, I, Q, i + Q * (g + s), 190, g, 340, e)),
    t.lockT > 0 &&
      ((A.fillStyle = `rgba(4,2,20,${0.6 * Math.min(1, t.lockT / 0.6)})`),
      A.fillRect(i - 40, 150, g * 3 + s * 2 + 80, 410)));
  const B = C.rerollCost,
    E = C.hero.cash >= B;
  (V(
    t,
    A,
    650,
    560,
    320,
    54,
    `다시 뽑기 (R) · 캐시 ${B}`,
    () => t.reroll(),
    E,
    20,
  ),
    t.rerollFail > 0
      ? f(A, "캐시가 모자라요", 810, 636, 18, "#ff8aa0", "center", 800)
      : f(
          A,
          `보유 캐시 ${C.hero.cash}`,
          810,
          636,
          18,
          "#ffe27a",
          "center",
          800,
        ),
    C.pending > 1 &&
      f(
        A,
        `남은 선택 ${C.pending - 1}번`,
        810,
        672,
        18,
        "#ffe27a",
        "center",
        800,
      ));
}
function oo(t, A) {
  const e = t.litRun;
  ((A.fillStyle = "rgba(4,2,20,.82)"),
    A.fillRect(0, 0, c, w),
    z(A, "일시정지", c / 2, 120, 60, "#fff"),
    f(
      A,
      e
        ? `빛의 한 판  ·  ${WA(Math.min(t.world.time, fA) / __DV(t.world, "ts"))}`
        : `${t.world.floor}층  ·  ${WA(Math.min(t.world.time, fA) / __DV(t.world, "ts"))}`,
      c / 2,
      174,
      20,
      "#ffe27a",
      "center",
      800,
    ),
    f(
      A,
      t.pauseSaved ? "지금까지의 진행을 저장했어요" : "",
      c / 2,
      202,
      16,
      "#9fe8ff",
      "center",
      700,
    ));
  const C = c / 2 - 160;
  (V(t, A, C, 228, 320, 64, "계속하기", () => t.resume(), !0, 26),
    V(t, A, C, 306, 320, 54, "가방 (B)", () => t.openInv("pause"), !1, 21));
  const g = t.isArmed("restart");
  (V(
    t,
    A,
    C,
    374,
    320,
    54,
    g
      ? e
        ? "한 번 더 누르면 처음부터"
        : "한 번 더 누르면 1층부터"
      : "다시 시작",
    () => t.restart(),
    !1,
    g ? 20 : 21,
    { danger: g },
  ),
    V(t, A, C, 442, 320, 54, "설정", () => t.openSettings("pause"), !1, 21),
    V(
      t,
      A,
      C,
      510,
      320,
      54,
      e ? "타이틀로" : "저장하고 타이틀로",
      () => t.toTitle(),
      !1,
      21,
    ),
    f(
      A,
      e
        ? "Esc 로 돌아가요  ·  빛의 한 판은 저장하지 않아요"
        : "Esc 로 돌아가요  ·  타이틀의 '이어서 하기'로 다시 이어 할 수 있어요",
      c / 2,
      604,
      15,
      "#9a92d8",
      "center",
      600,
    ));
}
function Ee(t, A, e, C, g, s, i = "#fff") {
  (_(t, A, e, C, 96, r.violet, 0.8),
    f(t, g, A + C / 2, e + 28, 17, "#b9b0ff", "center", 700),
    f(t, s, A + C / 2, e + 64, 32, i, "center", 900));
}
function ro(t, A, e, C) {
  const g = t.world,
    s = WA(Math.min(g.time, fA) / __DV(g, "ts")),
    i = g.sword,
    B = t.gain,
    E = t.best;
  ((A.fillStyle = C ? "rgba(20,14,50,.86)" : "rgba(18,2,14,.88)"),
    A.fillRect(0, 0, c, w));
  const I = t.newBest
      ? "새 기록이에요!"
      : E.floor > 0
        ? `최고 기록  ${E.floor}층 · ${WA(E.time)} 생존 · ${E.kills}마리 처치`
        : "",
    Q =
      B.total > 0
        ? `이번에 번 캐시  +${B.total}   (모은 금화 ${B.cash} · 생존 ${B.time}${B.bonus ? ` · 보너스 ${B.bonus}` : ""})`
        : "";
  if (C) {
    tt(t, A, 230, 700, 520, e);
    const d = 840;
    (z(A, "탑의 꼭대기에 올랐어요!", d, 84, 56, "#ffe27a"),
      f(
        A,
        "소원을 이룬 은빛 엘프의 이야기는 여기까지예요",
        d,
        134,
        18,
        "#c9c2ff",
        "center",
        700,
      ),
      _(A, d - 260, 160, 520, 300, r.violet, 0.8));
    const k = (x, T, P, K = "#fff") => {
      (f(A, x, d - 220, P, 21, "#b9b0ff", "left", 700),
        f(A, T, d + 220, P, 26, K, "right", 900));
    };
    (k("오른 층", `${NA}층 완료`, 206, "#ffe27a"),
      k("처치한 몬스터", `${g.hero.kills}마리`, 256),
      k("도달 레벨", `Lv.${g.hero.lvl}`, 306),
      (A.fillStyle = "rgba(255,255,255,.12)"),
      A.fillRect(d - 220, 340, 440, 1),
      k("쓴 칼", i.name, 394, `rgb(${i.rgb})`),
      Ct(A, i, d - 112, 394, 52, e),
      f(A, I, d, 494, 19, t.newBest ? "#ffe27a" : "#c9c2ff", "center", 900),
      f(A, Q, d, 524, 17, "#ffe27a", "center", 800),
      V(t, A, d - 260, 560, 300, 62, "다시 하기", () => t.startRun(), !0, 24),
      V(t, A, d + 60, 560, 200, 62, "타이틀로", () => t.toTitle(), !1, 22));
    return;
  }
  const n = t.renderer.hero.down,
    o = 3,
    l = n.width * o,
    a = n.height * o,
    h = (c - l) / 2,
    y = 292;
  ((A.globalCompositeOperation = "lighter"),
    O(A, "255,90,140", c / 2, y + a * 0.65, 560, 0.28),
    (A.globalCompositeOperation = "source-over"),
    (A.fillStyle = "rgba(0,0,0,.45)"),
    A.beginPath(),
    A.ellipse(c / 2, y + a - 6, l * 0.46, 22, 0, 0, M),
    A.fill(),
    (A.imageSmoothingEnabled = !1),
    A.drawImage(n, h, y, l, a),
    (A.imageSmoothingEnabled = !0),
    z(A, "쓰러졌어요…", c / 2, 58, 56, "#ff8aa0"));
  const m = 208,
    b = 14,
    v = (c - (m * 5 + b * 4)) / 2;
  (Ee(A, v, 100, m, "도달한 층", `${g.floor}층`, "#ffe27a"),
    Ee(A, v + (m + b), 100, m, "버틴 시간", s),
    Ee(A, v + (m + b) * 2, 100, m, "처치한 몬스터", `${g.hero.kills}마리`),
    Ee(A, v + (m + b) * 3, 100, m, "도달 레벨", `Lv.${g.hero.lvl}`),
    Ee(A, v + (m + b) * 4, 100, m, "쓴 칼", i.name, `rgb(${i.rgb})`),
    f(A, I, c / 2, 226, 18, t.newBest ? "#ffe27a" : "#c9c2ff", "center", 800),
    f(A, Q, c / 2, 255, 17, "#ffe27a", "center", 800),
    V(t, A, c / 2 - 250, 640, 240, 60, "다시 하기", () => t.startRun(), !0, 24),
    V(t, A, c / 2 + 10, 640, 240, 60, "타이틀로", () => t.toTitle(), !1, 22));
}
const uA = 400,
  GA = 668,
  Me = 238,
  xe = 349,
  kt = 130,
  jt = 220,
  HA = 216,
  At = 256,
  ao = 3.4,
  ue = 0.6,
  uB = 1 / 30;
let Ot = null,
  bs = null,
  MC = -9,
  xC = -9;
const SC = (t) =>
  new Promise((A, e) => {
    const C = new Image();
    ((C.onload = () => {
      const { c: g, g: s } = G(C.naturalWidth, C.naturalHeight);
      (s.drawImage(C, 0, 0), A(s.getImageData(0, 0, g.width, g.height)));
    }),
      (C.onerror = e),
      (C.src = t));
  });
function lo() {
  return (
    (bs ??= Promise.all([SC(gI), SC(sI), SC(iI)])
      .then(([t, A, e]) => {
        Ot = co(t, A, e);
      })
      .catch(() => {})),
    bs
  );
}
function ys(t, A, e, C) {
  const g = Float32Array.from(t),
    s = new Float32Array(t.length),
    i = 1 / (2 * C + 1);
  for (let B = 0; B < 3; B++) {
    for (let E = 0; E < e; E++) {
      const I = E * A;
      let Q = 0;
      for (let n = -C; n <= C; n++) Q += g[I + L(n, 0, A - 1)];
      for (let n = 0; n < A; n++)
        ((s[I + n] = Q * i),
          (Q += g[I + Math.min(A - 1, n + C + 1)] - g[I + Math.max(0, n - C)]));
    }
    for (let E = 0; E < A; E++) {
      let I = 0;
      for (let Q = -C; Q <= C; Q++) I += s[L(Q, 0, e - 1) * A + E];
      for (let Q = 0; Q < e; Q++)
        ((g[Q * A + E] = I * i),
          (I +=
            s[Math.min(e - 1, Q + C + 1) * A + E] -
            s[Math.max(0, Q - C) * A + E]));
    }
  }
  return g;
}
function co(t, A, e) {
  const C = t.data,
    g = A.data,
    s = e.data;
  let i = 0;
  for (let R = 0; R < uA * GA; R++) C[R * 4 + 3] > 127 && i++;
  const B = new Uint32Array(i),
    E = new Uint16Array(i),
    I = new Uint16Array(i),
    Q = new Float32Array(i),
    n = new Float32Array(i),
    o = new Float32Array(i),
    l = new Float32Array(i),
    a = new Float32Array(i),
    h = new Float32Array(i);
  let y = 0;
  for (let R = 0; R < GA; R++)
    for (let q = 0; q < uA; q++) {
      const eA = R * uA + q,
        tA = eA * 4;
      if (C[tA + 3] <= 127) continue;
      ((B[y] = eA), (E[y] = q), (I[y] = R));
      const oA = g[tA] / 127.5 - 1,
        sA = g[tA + 1] / 127.5 - 1,
        TA = g[tA + 2] / 127.5 - 1,
        IA = Math.hypot(oA, sA, TA) || 1;
      ((Q[y] = oA / IA),
        (n[y] = sA / IA),
        (o[y] = TA / IA),
        (l[y] = (C[tA] / 255) ** 2),
        (a[y] = (C[tA + 1] / 255) ** 2),
        (h[y] = (C[tA + 2] / 255) ** 2),
        y++);
    }
  const m = new Uint8Array(HA * At),
    b = new Uint8Array(HA * At),
    v = new Uint8Array(HA * At),
    d = new Float32Array(HA * At);
  for (let R = 0; R < At; R++)
    for (let q = 0; q < HA; q++) {
      const eA = R * HA + q,
        tA = ((jt + R) * uA + kt + q) * 4;
      ((m[eA] = C[tA + 3] > 127 ? 1 : 0),
        (b[eA] = s[tA + 3] > 127 ? 1 : 0),
        (d[eA] = b[eA]),
        (v[eA] =
          Math.floor(
            ((((Math.atan2(jt + R - xe, kt + q - Me) / M) % 1) + 1) % 1) * 256,
          ) & 255));
    }
  const k = ys(d, HA, At, 2),
    x = ys(d, HA, At, 9);
  for (let R = 0; R < k.length; R++)
    ((k[R] = Math.min(1.2, k[R] * 4.2)), (x[R] = Math.min(1.2, x[R] * 5.5)));
  const { c: T, g: P } = G(uA, GA),
    K = new ImageData(uA, GA),
    p = new Uint32Array(uA * GA);
  for (let R = 0; R < uA * GA; R++) {
    const q = R * 4;
    C[q + 3] > 127 &&
      (p[R] = 4278190080 | (C[q + 2] << 16) | (C[q + 1] << 8) | C[q]);
  }
  const { c: S, g: D } = G(uA, GA),
    Y = new ImageData(uA, GA),
    N = new Uint32Array(Y.data.buffer);
  return (
    N.set(p),
    D.putImageData(Y, 0, 0),
    {
      n: i,
      at: B,
      xs: E,
      ys: I,
      nx: Q,
      ny: n,
      nz: o,
      ar: l,
      ag: a,
      ab: h,
      body: m,
      line: b,
      near: k,
      far: x,
      phase: v,
      lit: T,
      lg: P,
      img: K,
      px: new Uint32Array(K.data.buffer),
      orig: p,
      flat: S,
      flatG: D,
      flatImg: Y,
      flatPx: N,
    }
  );
}
function pB(t, A, e) {
  const C = (((t % 360) + 360) % 360) / 60,
    g = (1 - Math.abs(2 * e - 1)) * A,
    s = g * (1 - Math.abs((C % 2) - 1)),
    i = e - g / 2,
    [B, E, I] =
      C < 1
        ? [g, s, 0]
        : C < 2
          ? [s, g, 0]
          : C < 3
            ? [0, g, s]
            : C < 4
              ? [0, s, g]
              : C < 5
                ? [s, 0, g]
                : [g, 0, s];
  return [B + i, E + i, I + i];
}
const sC = new Float32Array(256),
  iC = new Float32Array(256),
  BC = new Float32Array(256);
for (let t = 0; t < 256; t++)
  [sC[t], iC[t], BC[t]] = pB((t / 256) * 360, 1, 0.56);
const mB = new Uint8Array(256);
for (let t = 0; t < 256; t++)
  mB[t] = Math.round(72 * (0.5 + 0.5 * Math.sin((t / 256) * M)));
const Xe = new Uint8Array(1024),
  qe = 1023 / 3.2;
for (let t = 0; t < 1024; t++)
  Xe[t] = Math.round(255 * Math.sqrt(1 - Math.exp(-(t / qe) * 1.1)));
function bB(t) {
  const [A, e, C] = t.split(",").map(Number),
    g = Math.max(A, e, C),
    s = g - Math.min(A, e, C);
  return s < 12
    ? 215
    : ((((g === A
        ? ((e - C) / s) % 6
        : g === e
          ? (C - A) / s + 2
          : (A - e) / s + 4) *
        60) %
        360) +
        360) %
        360;
}
const ct = (t, A = 0.6) => pB(t, 1, A).map((e) => Math.round(e * 255)),
  JA = (t) => {
    const A = L(t, 0, 1);
    return A * A * (3 - 2 * A);
  },
  EC = (t, A, e) => {
    const C = Math.hypot(t, A, e);
    return [t / C, A / C, e / C];
  },
  Ge = EC(-0.5, 0.62, 0.6),
  ho = EC(Ge[0], Ge[1], Ge[2] + 1);
function fo(t, A) {
  const e = ((Math.round((A.hue / 360) * 256) % 256) + 256) % 256,
    C = (e + 32) & 255,
    g = (e + 96) & 255,
    [s, i, B] = EC(Math.cos(A.spin) * 0.8, Math.sin(A.spin) * 0.55 + 0.15, 0.5),
    E = 0.25 + 1 * A.glow + 1 * A.flash,
    I = sC[C] * E,
    Q = iC[C] * E,
    n = BC[C] * E,
    o = sC[g] * 0.5,
    l = iC[g] * 0.5,
    a = BC[g] * 0.5,
    [h, y, m] = A.key ?? Ge,
    [b, v, d] = A.key ? EC(A.key[0], A.key[1], A.key[2] + 1) : ho,
    k = 46,
    x = k * k,
    T = 1 / 4900,
    {
      n: P,
      at: K,
      xs: p,
      ys: S,
      nx: D,
      ny: Y,
      nz: N,
      ar: R,
      ag: q,
      ab: eA,
      px: tA,
    } = t;
  for (let oA = 0; oA < P; oA++) {
    const sA = D[oA],
      TA = Y[oA],
      IA = N[oA];
    let X = sA * h + TA * y + IA * m;
    X < 0 && (X = 0);
    let rA = sA * s + TA * i + IA * B;
    rA < 0 && (rA = 0);
    const gt = Me - p[oA],
      lA = S[oA] - xe,
      XA = gt * gt + lA * lA;
    let vA = (sA * gt + TA * lA + IA * k) / Math.sqrt(XA + x) / (1 + XA * T);
    vA < 0 && (vA = 0);
    let QA = sA * b + TA * v + IA * d;
    (QA < 0 && (QA = 0),
      (QA *= QA),
      (QA *= QA),
      (QA *= QA),
      (QA *= QA),
      (QA *= 0.34));
    const F = 0.17 + 0.66 * X + o * rA + I * vA,
      H = 0.14 + 0.63 * X + l * rA + Q * vA,
      j = 0.27 + 0.83 * X + a * rA + n * vA;
    let W = (R[oA] * F + QA * 1) * qe,
      Z = (q[oA] * H + QA * 0.93) * qe,
      iA = (eA[oA] * j + QA * 0.8) * qe;
    (W > 1023 && (W = 1023),
      Z > 1023 && (Z = 1023),
      iA > 1023 && (iA = 1023),
      (tA[K[oA]] =
        4278190080 | (Xe[iA | 0] << 16) | (Xe[Z | 0] << 8) | Xe[W | 0]));
  }
  yB(t, tA, A);
}
function yB(t, A, e, C = !1) {
  const g = ((Math.round((e.hue / 360) * 256) % 256) + 256) % 256,
    s = 0.55 * e.glow + 0.45 * e.flash,
    i = 0.34 * e.glow + 0.7 * e.flash,
    B = 1 * e.glow + 1.1 * e.flash,
    E = 0.32 * Math.min(1.5, e.glow + e.flash),
    I = 0.55 * Math.min(1.5, e.glow + e.flash),
    { body: Q, line: n, near: o, far: l, phase: a } = t,
    h = Math.round((e.spin / M) * 256) & 255;
  for (let y = 0; y < At; y++)
    for (let m = 0; m < HA; m++) {
      const b = y * HA + m,
        v = (jt + y) * uA + kt + m,
        d = n[b],
        k = o[b] * s + l[b] * i + d * B;
      if (k < 0.012) {
        Q[b] || (A[v] = 0);
        continue;
      }
      const x = (g + mB[(a[b] + h) & 255]) & 255,
        T = sC[x],
        P = iC[x],
        K = BC[x];
      if (Q[b] && C) {
        const p = A[v],
          S = (p & 255) / 255,
          D = ((p >>> 8) & 255) / 255,
          Y = ((p >>> 16) & 255) / 255,
          N = d * I,
          R = T + (1 - T) * N,
          q = P + (1 - P) * N,
          eA = K + (1 - K) * N,
          tA = d ? Math.min(1, k) : Math.min(0.5, k * 0.45);
        A[v] =
          4278190080 |
          (((Y + (eA - Y) * tA) * 255) << 16) |
          (((D + (q - D) * tA) * 255) << 8) |
          ((S + (R - S) * tA) * 255);
      } else if (Q[b]) {
        const p = A[v],
          S = d * E,
          D = Math.min(255, (p & 255) + (T * k + S) * 255),
          Y = Math.min(255, ((p >>> 8) & 255) + (P * k + S) * 255),
          N = Math.min(255, ((p >>> 16) & 255) + (K * k + S) * 255);
        A[v] = 4278190080 | ((N | 0) << 16) | ((Y | 0) << 8) | (D | 0);
      } else {
        const p = Math.min(0.96, k * 0.8) * 250;
        A[v] =
          ((p | 0) << 24) |
          (((K * 255) | 0) << 16) |
          (((P * 255) | 0) << 8) |
          ((T * 255) | 0);
      }
    }
}
function uo(t, A, e, C, g, s, i) {
  const B = Ot;
  ((A - MC >= uB || A < MC) &&
    (fo(B, i), B.lg.putImageData(B.img, 0, 0), (MC = A)),
    t.save(),
    (t.imageSmoothingEnabled = !0),
    (t.imageSmoothingQuality = "high"),
    (t.globalAlpha = s),
    t.drawImage(B.lit, e, C, uA * g, GA * g),
    t.restore());
}
function vB(t, A, e, C, g, s, i) {
  const B = Ot;
  if (A - xC >= uB || A < xC) {
    const { orig: E, flatPx: I } = B;
    for (let Q = jt; Q < jt + At; Q++)
      I.set(E.subarray(Q * uA + kt, Q * uA + kt + HA), Q * uA + kt);
    (yB(B, I, i, !0),
      B.flatG.putImageData(B.flatImg, 0, 0, kt, jt, HA, At),
      (xC = A));
  }
  (t.save(),
    (t.imageSmoothingEnabled = !0),
    (t.imageSmoothingQuality = "high"),
    (t.globalAlpha = s),
    t.drawImage(B.flat, e, C, uA * g, GA * g),
    t.restore());
}
function tg(t, A, e, C, g, s, i) {
  if (i <= 0.004) return;
  const [B, E, I] = ct(A);
  (t.save(),
    (t.globalCompositeOperation = "lighter"),
    t.translate(e, C),
    t.scale(1, s / g));
  const Q = t.createRadialGradient(0, 0, 0, 0, 0, g);
  (Q.addColorStop(0, `rgba(${B},${E},${I},${i})`),
    Q.addColorStop(0.4, `rgba(${B},${E},${I},${i * 0.38})`),
    Q.addColorStop(1, `rgba(${B},${E},${I},0)`),
    (t.fillStyle = Q),
    t.fillRect(-g, -g, g * 2, g * 2),
    t.restore());
}
function FC(t, A, e, C, g, s, i) {
  if (s <= 0 || s >= 1) return;
  const E = (34 + 230 * (1 - (1 - s) * (1 - s))) * g,
    [I, Q, n] = ct(A + 30, 0.66);
  (t.save(),
    (t.globalCompositeOperation = "lighter"),
    (t.globalAlpha = (1 - s) * (1 - s) * i),
    (t.strokeStyle = `rgb(${I},${Q},${n})`),
    (t.lineWidth = Math.max(1.5, 3.2 * g * (1 - s))),
    t.beginPath(),
    t.ellipse(e, C, E * 0.62, E, 0.32, 0, M),
    t.stroke(),
    t.restore());
}
function po(t, A, e, C, g, s, i, B, E) {
  if (!(E <= 0.01)) {
    (t.save(), (t.globalCompositeOperation = "lighter"));
    for (let I = 0; I < B; I++) {
      const Q = (A * (0.07 + J(I, 1) * 0.12) + J(I, 2)) % 1,
        n =
          C +
          s * (0.08 + J(I, 3) * 0.84) +
          Math.sin(A * (0.7 + J(I, 4)) + I * 1.7) * 12,
        o = g + i * (1 - Q),
        l = Math.sin(Q * Math.PI) * E * (0.35 + J(I, 5) * 0.65),
        [a, h, y] = ct(e + J(I, 6) * 110, 0.68),
        m = 1 + J(I, 7) * 2.2;
      ((t.fillStyle = `rgba(${a},${h},${y},${l * 0.22})`),
        t.beginPath(),
        t.arc(n, o, m * 3.2, 0, M),
        t.fill(),
        (t.fillStyle = `rgba(${a},${h},${y},${l})`),
        t.beginPath(),
        t.arc(n, o, m, 0, M),
        t.fill());
    }
    t.restore();
  }
}
const Ae = new WeakMap();
function kB(t) {
  let A = Ae.get(t);
  return (
    A ||
      ((A = {
        buy: null,
        seen: -9,
        born: 0,
        last: 0,
        pull: 0,
        pullHue: 0,
        focus: "",
        pulseAt: -9,
      }),
      Ae.set(t, A)),
    A
  );
}
function mo(t, A, e) {
  Ot &&
    ((kB(t).buy = {
      t0: t.t,
      out: t.t + ao - ue,
      hue: bB(A.rgb),
      rgb: A.rgb,
      perk: A,
      lv: e,
    }),
    t.snd.play("runeBuy"));
}
function cC(t) {
  const A = Ae.get(t);
  A && (A.buy = null);
}
function Dg(t) {
  const A = Ae.get(t)?.buy;
  return A
    ? t.t >= A.out + ue
      ? (cC(t), !1)
      : (t.t - A.t0 > 0.45 && t.t < A.out && (A.out = t.t), !0)
    : !1;
}
function bo(t) {
  const A = Ae.get(t)?.buy;
  if (A) {
    if (t.t >= A.out + ue) {
      cC(t);
      return;
    }
    t.clicked && t.t < A.out && ((t.clicked = !1), Dg(t));
  }
}
function yo(t, A, e) {
  const C = Ae.get(t)?.buy;
  if (!C || !Ot) return;
  const g = e - C.t0;
  if (e >= C.out + ue) {
    cC(t);
    return;
  }
  const s = 1 - JA((e - C.out) / ue),
    i = 1 - JA((e - C.out) / 0.28),
    B = JA((g - 0.12) / 0.7),
    E = JA((g - 0.55) / 0.6),
    I = JA((g - 0.2) / 0.35) * 0.3,
    Q = g > 0.55 ? Math.exp(-(g - 0.55) * 4.5) : 0,
    n = I * (1 - E) + E * (0.86 + 0.12 * Math.sin(g * 5.2)),
    o = C.hue + Math.max(0, g - 0.55) * 62;
  (A.save(),
    (A.fillStyle = `rgba(4,2,20,${0.94 * JA(g / 0.3) * s})`),
    A.fillRect(0, 0, c, w));
  const l = 1,
    a = Gi(l),
    h = 190,
    y = 52 + (1 - B) * 46,
    m = h + Me * l,
    b = y + xe * l,
    v = B * i,
    d = (0.34 * n + 0.5 * Q) * v;
  (qt(A, o + 40, h + 200, y + 360, 330, 420, 0.2 * n * v, a),
    qt(A, o + 45, m, b, 230, 250, d, a),
    vB(A, e, h, y, l, v, { hue: o, glow: n, flash: Q, spin: e * 0.55 }),
    qt(A, o + 45, m, b, 230, 250, d * 0.4, a));
  for (let T = 0; T < 3; T++)
    ZC(A, o + T * 40, m, b, l, (g - 0.55 - T * 0.42) / 1.5, 0.85 * v, a);
  (ji(A, e, o, h + 30, y + 60, 340, 600, 34, E * i, a),
    Q > 0.02 &&
      ((A.globalCompositeOperation = "lighter"),
      (A.fillStyle = `rgba(255,255,255,${0.2 * Q * s})`),
      A.fillRect(0, 0, c, w),
      (A.globalCompositeOperation = "source-over")));
  const k = JA((g - 0.95) / 0.5) * i;
  if (k > 0.01) {
    (A.save(),
      (A.globalAlpha = k),
      A.translate((1 - k) * 40, 0),
      f(A, "마법진이 깨어났어요", 700, 168, 20, "#b9b0ff", "left", 800));
    const P = 262;
    (tg(A, C.hue, 752, P, 110, 110, 0.5),
      A.beginPath(),
      A.arc(752, P, 48, 0, M),
      (A.fillStyle = "rgba(14,8,40,.86)"),
      A.fill(),
      (A.strokeStyle = `rgb(${C.rgb})`),
      (A.lineWidth = 3),
      A.stroke(),
      ee(A, C.perk.id, 752, P, 64, C.rgb),
      z(A, C.perk.name, 824, P - 12, 56, "#fff", "left"),
      f(
        A,
        `Lv.${C.lv - 1}  →  Lv.${C.lv}`,
        828,
        P + 32,
        24,
        `rgb(${C.rgb})`,
        "left",
        900,
      ));
    for (let K = 0; K < C.perk.max; K++)
      (A.beginPath(),
        A.arc(710 + K * 22, 352, 7, 0, M),
        (A.fillStyle = K < C.lv ? `rgb(${C.rgb})` : "rgba(255,255,255,.2)"),
        A.fill());
    (f(A, C.perk.desc, 700, 400, 20, "#d8d2ff", "left", 700),
      f(
        A,
        `합계  ${Zt[C.perk.id](C.lv)}`,
        700,
        442,
        30,
        "#9fe8ff",
        "left",
        900,
      ),
      A.restore());
  }
  const x = JA((g - 1.5) / 0.4) * i;
  (x > 0.01 &&
    f(
      A,
      "클릭하거나 Enter 를 누르면 닫혀요",
      c - 60,
      w - 40,
      15,
      `rgba(185,176,255,${0.8 * x})`,
      "right",
      700,
    ),
    A.restore());
}
const vo = () => !!Ot;
function wB(t, A, e) {
  const C = kB(t);
  A - C.seen > 0.3 &&
    ((C.born = A), (C.pull = 0), (C.focus = ""), t.snd.play("runeLook"));
  const g = L(A - C.last, 0, 0.1);
  ((C.last = A),
    (C.seen = A),
    e
      ? (C.focus !== e.id &&
          ((C.focus = e.id),
          (C.pullHue = bB(e.rgb)),
          (C.pulseAt = A),
          t.snd.play(
            "runeTick",
            0.85 + J(e.id.length, e.id.charCodeAt(0)) * 0.35,
          )),
        (C.pull += (1 - C.pull) * (1 - Math.exp(-g * 7))))
      : ((C.focus = ""), (C.pull -= C.pull * (1 - Math.exp(-g * 3)))));
  const s = A - C.born,
    i = (A * 38) % 360,
    B = ((((C.pullHue - i) % 360) + 540) % 360) - 180,
    E = i + B * C.pull,
    I =
      (s > 0.5 ? Math.exp(-(s - 0.5) * 4) * 0.9 : 0) +
      Math.exp(-(A - C.pulseAt) * 6) * 0.5,
    Q =
      JA((s - 0.3) / 0.8) *
        (0.84 + 0.1 * Math.sin(A * 2.3) + 0.06 * Math.sin(A * 7.1)) +
      C.pull * 0.2,
    n = JA(s / 0.7);
  return { age: s, hue: E, flash: I, glow: Q, show: n };
}
function ko(t, A, e, C, g, s, i, B) {
  if (!Ot) return;
  const { age: E, hue: I, flash: Q, glow: n, show: o } = wB(t, e, B),
    l = 0.75,
    a = Gi(l),
    h = C + s / 2 - 192.5 * l,
    y = g + i + 6 - 668 * l,
    m = h + Me * l,
    b = y + xe * l;
  (A.save(), A.beginPath(), A.roundRect(C, g, s, i, 14), A.clip());
  const v = (0.3 * n + 0.4 * Q) * o;
  (qt(A, I + 40, C + s / 2, g + i * 0.52, s * 0.78, i * 0.62, 0.2 * n * o, a),
    qt(A, I + 45, m, b, 150, 165, v, a),
    vB(A, e, h, y, l, o, { hue: I, glow: n, flash: Q, spin: e * 0.55 }),
    qt(A, I + 45, m, b, 150, 165, v * 0.4, a));
  const d = (E - 0.5) % 2.6;
  (E > 0.5 && ZC(A, I, m, b, l, d / 2.2, 0.55 * o, a),
    E > 0.5 && E < 1.6 && ZC(A, I + 40, m, b, l, (E - 0.5) / 1.1, 0.8, a),
    ji(A, e, I, C + 14, g + 40, s - 28, i - 80, 22, o * n, a));
  const k = A.createLinearGradient(0, g + i - 120, 0, g + i);
  (k.addColorStop(0, "rgba(8,5,26,0)"),
    k.addColorStop(1, "rgba(8,5,26,.96)"),
    (A.fillStyle = k),
    A.fillRect(C, g + i - 120, s, 120),
    A.restore());
  const [x, T, P] = ct(I + 30, 0.66);
  (A.beginPath(),
    A.roundRect(C + 1, g + 1, s - 2, i - 2, 13),
    (A.strokeStyle = `rgba(${x},${T},${P},${0.28 * o})`),
    (A.lineWidth = 1.5),
    A.stroke(),
    f(A, "달빛 마법진", C + 26, g + 34, 20, "#b9b0ff", "left", 800));
  const K = B
    ? `「${B.name}」에 마법진이 반응해요`
    : "패시브에 마우스를 올려 보세요";
  f(
    A,
    K,
    C + s / 2,
    g + i - 26,
    14,
    B ? `rgb(${x},${T},${P})` : "#9a92d8",
    "center",
    700,
  );
}
function st(t, A, e, C) {
  const g = t.createLinearGradient(0, A, 0, e);
  for (const [s, i] of C) g.addColorStop(s, i);
  return g;
}
function $(t, A, e, C, g, s, i = 0) {
  ((t.fillStyle = s),
    t.beginPath(),
    t.ellipse(A, e, C, g, i, 0, Math.PI * 2),
    t.fill());
}
function TC(t, A, e, C, g, s = 0, i = 1.5) {
  for (const B of [-1, 1])
    ($(t, 50 + B * e, A, C, C * 1.1, "#fff"),
      $(t, 50 + B * e + s, A + i, g, g * 1.15, "#1a0c2e"),
      $(
        t,
        50 + B * e + s - g * 0.3,
        A + i - g * 0.4,
        g * 0.32,
        g * 0.32,
        "#fff",
      ));
}
const RC = (t, A, e, C, g) => {
    const s = A ? 4 : 0;
    (t.beginPath(),
      t.moveTo(50 - e, 80),
      t.bezierCurveTo(50 - e - 4, C + 24 - s, 50 - e * 0.55, C - s, 50, C - s),
      t.bezierCurveTo(50 + e * 0.55, C - s, 50 + e + 4, C + 24 - s, 50 + e, 80),
      t.quadraticCurveTo(50, 92 + s * 0.4, 50 - e, 80),
      (t.fillStyle = st(t, C, 90, [
        [0, g[0]],
        [0.4, g[1]],
        [1, g[2]],
      ])),
      t.fill(),
      (t.lineWidth = 3),
      (t.strokeStyle = g[3]),
      t.stroke(),
      $(t, 50 - e * 0.4, C + 16, e * 0.22, 6, "rgba(255,255,255,.55)", -0.5),
      $(t, 50 + e * 0.2, C + 10, 3, 2, "rgba(255,255,255,.5)"));
  },
  vs = {
    slime: (t, A) => {
      (RC(t, A, 38, 26, ["#c4ffd9", "#35d487", "#157a58", "#0a4a38"]),
        TC(t, 58, 12, 8.5, 4.2),
        (t.strokeStyle = "#0a4a38"),
        (t.lineWidth = 2),
        t.beginPath(),
        t.arc(50, 70, 5, 0.2, Math.PI - 0.2),
        t.stroke());
    },
    bat: (t, A) => {
      const e = A ? 62 : 26;
      for (const C of [-1, 1])
        (t.beginPath(),
          t.moveTo(50 + C * 8, 54),
          t.quadraticCurveTo(50 + C * 30, e - 12, 50 + C * 46, e),
          t.quadraticCurveTo(50 + C * 38, e + 12, 50 + C * 34, e + 6),
          t.quadraticCurveTo(50 + C * 28, e + 22, 50 + C * 22, e + 14),
          t.quadraticCurveTo(50 + C * 16, e + 26, 50 + C * 8, 66),
          (t.fillStyle = st(t, 20, 70, [
            [0, "#9b4bd0"],
            [1, "#4a1d78"],
          ])),
          t.fill(),
          (t.strokeStyle = "#220c3d"),
          (t.lineWidth = 2.5),
          t.stroke());
      $(
        t,
        50,
        56,
        13,
        16,
        st(t, 40, 72, [
          [0, "#6a3a9a"],
          [1, "#2c1450"],
        ]),
      );
      for (const C of [-1, 1])
        ((t.fillStyle = "#3b1d63"),
          t.beginPath(),
          t.moveTo(50 + C * 5, 44),
          t.lineTo(50 + C * 11, 30),
          t.lineTo(50 + C * 13, 46),
          t.fill(),
          $(t, 50 + C * 5, 52, 3.4, 3.4, "#ff7a9a"),
          $(t, 50 + C * 5, 52, 1.4, 1.4, "#fff"));
      ((t.fillStyle = "#fff"),
        t.fillRect(47, 63, 2, 4),
        t.fillRect(52, 63, 2, 4));
    },
    ghost: (t, A) => {
      const e = A ? 3 : -3;
      (t.beginPath(),
        t.moveTo(20, 60),
        t.arc(50, 52, 30, Math.PI, 0),
        t.lineTo(80, 88 + e));
      for (let C = 0; C < 3; C++)
        t.quadraticCurveTo(
          73 - C * 20,
          98 - e,
          66 - C * 20 + (C === 2 ? -6 : 0),
          88 + e,
        );
      (t.lineTo(20, 88 - e),
        t.closePath(),
        (t.fillStyle = st(t, 20, 90, [
          [0, "rgba(255,255,255,.96)"],
          [1, "rgba(150,215,255,.72)"],
        ])),
        t.fill(),
        (t.lineWidth = 2.5),
        (t.strokeStyle = "rgba(90,170,230,.9)"),
        t.stroke(),
        $(t, 40, 52, 5, 8, "#10223a"),
        $(t, 60, 52, 5, 8, "#10223a"),
        $(t, 50, 68, 4, 6 + e * 0.3, "#10223a"),
        $(t, 38, 50, 1.6, 2, "#8fe8ff"),
        $(t, 58, 50, 1.6, 2, "#8fe8ff"));
    },
    skull: (t, A) => {
      for (const [e, C, g] of [
        [36, 28, "#ff6a1f"],
        [50, 40, "#ff9a2e"],
        [64, 28, "#ff6a1f"],
      ]) {
        const s = A ? 5 : 0;
        ((t.fillStyle = g),
          t.beginPath(),
          t.moveTo(e - 9, 42),
          t.quadraticCurveTo(e - 6, 28, e, 42 - C - s),
          t.quadraticCurveTo(e + 6, 28, e + 9, 42),
          t.fill());
      }
      ($(
        t,
        50,
        56,
        25,
        24,
        st(t, 32, 80, [
          [0, "#fff6e8"],
          [1, "#cdbfae"],
        ]),
      ),
        (t.fillStyle = "#d9ccba"),
        t.beginPath(),
        t.roundRect(37, 70, 26, 14, 4),
        t.fill(),
        (t.strokeStyle = "#7a6a58"),
        (t.lineWidth = 1.6));
      for (let e = 42; e < 62; e += 5)
        (t.beginPath(), t.moveTo(e, 73), t.lineTo(e, 83), t.stroke());
      ($(t, 40, 56, 7.5, 8.5, "#1a0a08"),
        $(t, 60, 56, 7.5, 8.5, "#1a0a08"),
        $(t, 40, 57, 3.2, 3.2, "#ffb347"),
        $(t, 60, 57, 3.2, 3.2, "#ffb347"),
        (t.fillStyle = "#3a2218"),
        t.beginPath(),
        t.moveTo(50, 63),
        t.lineTo(46, 70),
        t.lineTo(54, 70),
        t.fill());
    },
    mage: (t, A) => {
      (t.beginPath(),
        t.moveTo(50, 12),
        t.bezierCurveTo(30, 18, 26, 40, 20, 62),
        t.lineTo(10, 92),
        t.quadraticCurveTo(30, 86, 50, 94),
        t.quadraticCurveTo(70, 86, 90, 92),
        t.lineTo(80, 62),
        t.bezierCurveTo(74, 40, 70, 18, 50, 12),
        (t.fillStyle = st(t, 12, 94, [
          [0, "#6a3cc0"],
          [0.5, "#3a1d78"],
          [1, "#150a32"],
        ])),
        t.fill(),
        (t.lineWidth = 2.5),
        (t.strokeStyle = "#c9a8ff"),
        t.stroke(),
        $(t, 50, 40, 14, 17, "#07030f"));
      for (const C of [-1, 1])
        ($(t, 50 + C * 6, 41, 3.6, 3, "#ff6bd0"),
          $(t, 50 + C * 6, 41, 1.5, 1.2, "#fff"));
      const e = A ? -4 : 0;
      ($(t, 80, 62 + e, 11, 11, "rgba(255,110,208,.35)"),
        $(t, 80, 62 + e, 6, 6, "#ff7ad8"),
        $(t, 78, 60 + e, 2.4, 2.4, "#fff"));
    },
    golem: (t, A) => {
      const e = A ? 4 : 0;
      for (const C of [-1, 1])
        ($(
          t,
          50 + C * 36,
          56 + e * C,
          15,
          17,
          st(t, 40, 76, [
            [0, "#7a6866"],
            [1, "#3a2d30"],
          ]),
        ),
          (t.strokeStyle = "#ff7a2a"),
          (t.lineWidth = 2),
          t.beginPath(),
          t.moveTo(50 + C * 32, 48 + e * C),
          t.lineTo(50 + C * 38, 58 + e * C),
          t.lineTo(50 + C * 33, 66 + e * C),
          t.stroke(),
          (t.fillStyle = "#2a2024"),
          t.fillRect(50 + C * 20 - 8, 80, 16, 14));
      (t.beginPath(),
        t.roundRect(24, 32, 52, 52, 12),
        (t.fillStyle = st(t, 32, 84, [
          [0, "#8a7674"],
          [1, "#43353a"],
        ])),
        t.fill(),
        (t.strokeStyle = "#241a1e"),
        (t.lineWidth = 3),
        t.stroke(),
        t.beginPath(),
        t.roundRect(35, 12, 30, 26, 8),
        (t.fillStyle = st(t, 12, 38, [
          [0, "#9a8684"],
          [1, "#54444a"],
        ])),
        t.fill(),
        t.stroke(),
        (t.fillStyle = "#ffb04a"),
        (t.shadowColor = "#ff6a1a"),
        (t.shadowBlur = 8),
        t.fillRect(40, 22, 20, 5),
        (t.strokeStyle = "#ff7a2a"),
        (t.lineWidth = 2.4),
        t.beginPath(),
        t.moveTo(34, 44),
        t.lineTo(44, 52),
        t.lineTo(40, 62),
        t.lineTo(52, 70),
        t.moveTo(66, 42),
        t.lineTo(58, 54),
        t.lineTo(64, 66),
        t.stroke(),
        (t.shadowBlur = 0));
    },
    king: (t, A) => {
      (RC(t, A, 44, 28, ["#bfffd8", "#2fcf7f", "#0e6a4c", "#073a2c"]),
        (t.fillStyle = "#ffd75a"),
        (t.strokeStyle = "#8a5a10"),
        (t.lineWidth = 2),
        t.beginPath(),
        t.moveTo(30, 34),
        t.lineTo(32, 14),
        t.lineTo(42, 26),
        t.lineTo(50, 8),
        t.lineTo(58, 26),
        t.lineTo(68, 14),
        t.lineTo(70, 34),
        t.closePath(),
        t.fill(),
        t.stroke(),
        $(t, 50, 24, 3, 3, "#ff4a6a"),
        $(t, 36, 28, 2.2, 2.2, "#4aa8ff"),
        $(t, 64, 28, 2.2, 2.2, "#4aa8ff"),
        TC(t, 56, 14, 9, 4.6),
        (t.strokeStyle = "#073a2c"),
        (t.lineWidth = 3.4),
        t.beginPath(),
        t.moveTo(30, 46),
        t.lineTo(44, 52),
        t.moveTo(70, 46),
        t.lineTo(56, 52),
        t.stroke(),
        (t.fillStyle = "#fff"),
        t.beginPath(),
        t.moveTo(40, 70),
        t.lineTo(60, 70),
        t.lineTo(56, 78),
        t.lineTo(50, 72),
        t.lineTo(44, 78),
        t.fill());
    },
    queen: (t, A) => {
      RC(t, A, 44, 30, ["#ffe0f2", "#ff86c8", "#b8308a", "#5e0f48"]);
      for (let e = 0; e < 7; e++)
        $(
          t,
          34 + e * 5.3,
          73 + 5 * Math.sin((e / 6) * Math.PI),
          2.6,
          2.6,
          "#fff6fb",
        );
      ((t.fillStyle = "#ffe27a"),
        (t.strokeStyle = "#9a6a12"),
        (t.lineWidth = 2),
        t.beginPath(),
        t.moveTo(31, 38),
        t.lineTo(33, 22),
        t.lineTo(41, 30),
        t.lineTo(50, 12),
        t.lineTo(59, 30),
        t.lineTo(67, 22),
        t.lineTo(69, 38),
        t.closePath(),
        t.fill(),
        t.stroke(),
        (t.fillStyle = "#ff3f86"),
        t.beginPath(),
        t.moveTo(50, 34),
        t.bezierCurveTo(41, 28, 45, 20, 50, 25),
        t.bezierCurveTo(55, 20, 59, 28, 50, 34),
        t.fill(),
        $(t, 36, 30, 2.2, 2.2, "#7ad8ff"),
        $(t, 64, 30, 2.2, 2.2, "#7ad8ff"),
        TC(t, 56, 13, 8.6, 4.6),
        (t.strokeStyle = "#3a0a2c"),
        (t.lineWidth = 2.6));
      for (const e of [-1, 1]) {
        for (const [C, g] of [
          [8, -2],
          [11, -7],
          [13, -12],
        ])
          (t.beginPath(),
            t.moveTo(50 + e * (13 + C * 0.6), 52 + g * 0.2),
            t.lineTo(50 + e * (13 + C + 4), 48 + g),
            t.stroke());
        $(t, 50 + e * 26, 66, 6, 3.4, "rgba(255,70,130,.5)");
      }
      ((t.lineWidth = 2.4),
        t.beginPath(),
        t.arc(50, 66, 6.5, 0.2 * Math.PI, 0.8 * Math.PI),
        t.stroke());
    },
  };
function ks(t) {
  const { c: A, g: e } = G(t.width, t.height);
  return (e.translate(t.width, 0), e.scale(-1, 1), e.drawImage(t, 0, 0), A);
}
function wo() {
  const t = {};
  for (const A of Object.keys(vs)) {
    const e = gA[A].size * 2,
      C = [],
      g = [];
    for (let s = 0; s < 2; s++) {
      const { c: i, g: B } = G(e, e);
      (B.scale(e / 100, e / 100), vs[A](B, s), C.push(i));
      const { c: E, g: I } = G(e, e);
      (I.drawImage(i, 0, 0),
        (I.globalCompositeOperation = "source-atop"),
        (I.fillStyle = "rgba(255,255,255,.88)"),
        I.fillRect(0, 0, e, e),
        g.push(E));
    }
    t[A] = { frames: [C, C.map(ks)], flash: [g, g.map(ks)] };
  }
  return t;
}
const Mo = [760, 1020, 1350],
  xo = [0.2, 0.26, 0.32];
function MB(t, A) {
  const e = Math.min(1, A.t / 0.5),
    C = Math.pow(1 - e, 1.4);
  if (C <= 0.01) return;
  const g = Mo[A.lv - 1],
    s = Math.tan(xo[A.lv - 1]),
    i = 0.55 + 0.45 * Math.min(1, e * 5);
  (t.save(),
    (t.globalCompositeOperation = "lighter"),
    t.translate(A.x, A.y),
    t.rotate(A.ang));
  const B = t.createLinearGradient(40, 0, g, 0);
  (B.addColorStop(0, `rgba(255,250,225,${0.95 * C})`),
    B.addColorStop(0.55, `rgba(255,228,150,${0.42 * C})`),
    B.addColorStop(1, "rgba(255,200,120,0)"),
    (t.fillStyle = B),
    t.beginPath(),
    t.moveTo(40, -10),
    t.lineTo(g, -s * g * i),
    t.lineTo(g, s * g * i),
    t.lineTo(40, 10),
    t.closePath(),
    t.fill());
  const E = t.createLinearGradient(40, 0, g * 0.9, 0);
  (E.addColorStop(0, `rgba(255,255,255,${C})`),
    E.addColorStop(1, "rgba(255,255,255,0)"),
    (t.fillStyle = E),
    t.beginPath(),
    t.moveTo(40, -16),
    t.lineTo(g * 0.9, -s * g * 0.18 * i),
    t.lineTo(g * 0.9, s * g * 0.18 * i),
    t.lineTo(40, 16),
    t.closePath(),
    t.fill(),
    t.restore());
}
const It = 560,
  So = ["crystal", "mushroom", "stone", "pillar"],
  Qt = (t, A) => ((t % A) + A) % A,
  pt = 360,
  Nt = 380;
function Fo() {
  const t = G(pt, Nt),
    A = t.g;
  for (let e = 0; e < 7; e++) {
    const C = 0.12 + e * 0.05,
      g = A.createLinearGradient(0, 0, pt, 0);
    (g.addColorStop(0, "rgba(255,246,214,.2)"),
      g.addColorStop(0.55, "rgba(255,240,200,.07)"),
      g.addColorStop(1, "rgba(255,236,190,0)"),
      (A.fillStyle = g),
      A.beginPath(),
      A.moveTo(0, Nt / 2),
      A.lineTo(pt, Nt / 2 - Math.tan(C) * pt),
      A.lineTo(pt, Nt / 2 + Math.tan(C) * pt),
      A.closePath(),
      A.fill());
  }
  return t.c;
}
function To(t, A, e, C, g, s) {
  const i = A.car;
  if (!i || !i.skids.length) return;
  ((t.lineCap = "round"), (t.lineWidth = 6.5));
  const B = [0.26, 0.46, 0.66];
  for (let E = 0; E < 3; E++) {
    t.beginPath();
    let I = !1;
    for (const Q of i.skids) {
      const n = Math.min(1, Q.life / 5) * Q.a;
      (n > 0.66 ? 2 : n > 0.33 ? 1 : 0) === E &&
        ((Q.x0 < e && Q.x1 < e) ||
          (Q.x0 > C && Q.x1 > C) ||
          (Q.y0 < g && Q.y1 < g) ||
          (Q.y0 > s && Q.y1 > s) ||
          (t.moveTo(Q.x0, Q.y0), t.lineTo(Q.x1, Q.y1), (I = !0)));
    }
    I && ((t.strokeStyle = `rgba(4,2,12,${B[E]})`), t.stroke());
  }
  t.lineCap = "butt";
}
function Ro(t, A) {
  const e = A.car;
  if (!e || e.born < 0.2) return;
  const C = e.airH;
  (t.save(),
    t.translate(e.x + 6 + C * 0.25, e.y + 10 + C * 0.3),
    t.rotate(e.ang),
    C > 1 && t.scale(1 - C / 1200, 1 - C / 1200),
    (t.fillStyle = `rgba(2,0,12,${0.38 * e.born * (1 - Math.min(0.55, C / 420))})`),
    t.beginPath(),
    t.roundRect(-70 * EA, -37 * EA, 140 * EA, 74 * EA, 26),
    t.fill(),
    t.restore());
}
function Do(t, A, e, C, g, s) {
  const i = A.car,
    B = QB();
  if (
    !i ||
    !B ||
    i.x < e - 120 ||
    i.x > C + 120 ||
    i.y < g - 120 ||
    i.y > s + 120
  )
    return;
  const E = i.airH,
    I = EA * (1 + (1 - i.born) * 0.5) * iB(i),
    Q = tC * I,
    n = bg * I,
    o = -72.5 * I;
  t.save();
  const l = i.jit;
  if (
    (t.translate(
      i.x + (l > 0.01 ? (Math.random() - 0.5) * l * 3 : 0),
      i.y - E * Mg + (l > 0.01 ? (Math.random() - 0.5) * l * 3 : 0),
    ),
    t.rotate(
      i.ang - Math.PI / 2 + (l > 0.01 ? (Math.random() - 0.5) * l * 0.012 : 0),
    ),
    i.art === "jump" &&
      i.heat > 0.02 &&
      t.scale(1 + 0.06 * i.heat, 1 - 0.05 * i.heat),
    (t.globalAlpha = i.born),
    t.drawImage(B.img, -Q / 2, o, Q, n),
    this.lit &&
      ((t.globalAlpha = 0.5 * i.born),
      t.drawImage(B.dark, -Q / 2, o, Q, n),
      (t.globalAlpha = i.born)),
    i.wreck)
  )
    ((t.globalAlpha = 0.74), t.drawImage(B.dark, -Q / 2, o, Q, n));
  else {
    const a = Math.max(0, 0.62 - i.hp / i.maxHp) * 0.7;
    (a > 0.01 && ((t.globalAlpha = a), t.drawImage(B.dark, -Q / 2, o, Q, n)),
      i.flash > 0 &&
        ((t.globalAlpha = Math.min(1, i.flash) * 0.75),
        t.drawImage(B.sil, -Q / 2, o, Q, n)),
      i.art &&
        i.heat > 0.04 &&
        ((t.globalCompositeOperation = "lighter"),
        (t.globalAlpha =
          Math.min(0.5, 0.06 + 0.4 * i.heat) *
          (0.75 + 0.25 * Math.sin(i.t * 34))),
        t.drawImage(i.artLv ? B.heat[i.artLv - 1] : B.sil, -Q / 2, o, Q, n),
        (t.globalCompositeOperation = "source-over")),
      i.beamK > 0.04 &&
        ((t.globalCompositeOperation = "lighter"),
        O(
          t,
          "255,244,205",
          0,
          58 * I,
          36 + 60 * i.beamK,
          0.25 + 0.45 * i.beamK,
        ),
        (t.globalCompositeOperation = "source-over")));
  }
  t.restore();
}
function Lo(t, A) {
  const e = A.car;
  if (!(!e || !e.puffs.length)) {
    if (!this.puffImg) {
      const C = G(64, 64),
        g = C.g.createRadialGradient(32, 32, 2, 32, 32, 32);
      (g.addColorStop(0, "rgba(214,208,240,.9)"),
        g.addColorStop(0.55, "rgba(190,184,226,.45)"),
        g.addColorStop(1, "rgba(170,164,210,0)"),
        (C.g.fillStyle = g),
        C.g.fillRect(0, 0, 64, 64),
        (this.puffImg = C.c));
    }
    for (const C of e.puffs) {
      const g = C.life / C.max,
        s = C.r * (1 + 3 * (1 - g));
      ((t.globalAlpha = 0.5 * Math.min(1, C.k + 0.25) * Math.pow(g, 1.3)),
        t.drawImage(this.puffImg, C.x - s, C.y - s, s * 2, s * 2));
    }
    t.globalAlpha = 1;
  }
}
function Jo(t, A) {
  const e = A.car;
  if (!(!e || e.trail.length < 2)) {
    (t.save(), (t.globalCompositeOperation = "lighter"), (t.lineCap = "round"));
    for (let C = 1; C < e.trail.length; C++) {
      const g = e.trail[C - 1],
        s = e.trail[C],
        i = s.life / 0.5,
        B = s.k > 1,
        E = B ? CA[Math.min(2, Math.max(0, Math.round(s.k) - 2))] : r.red;
      (B &&
        ((t.globalAlpha = 0.16 * i),
        (t.fillStyle = `rgb(${E})`),
        t.beginPath(),
        t.moveTo(g.x0, g.y0),
        t.lineTo(s.x0, s.y0),
        t.lineTo(s.x1, s.y1),
        t.lineTo(g.x1, g.y1),
        t.closePath(),
        t.fill()),
        (t.strokeStyle = `rgb(${E})`),
        (t.globalAlpha = Math.min(1, i * (B ? 0.9 : 0.3 + 0.55 * s.k))),
        (t.lineWidth = (B ? 6 : 3.5) * (0.3 + 0.7 * i)),
        t.beginPath(),
        t.moveTo(g.x0, g.y0),
        t.lineTo(s.x0, s.y0),
        t.moveTo(g.x1, g.y1),
        t.lineTo(s.x1, s.y1),
        t.stroke());
    }
    t.restore();
  }
}
function Oo(t, A) {
  const e = A.car;
  if (!(!e || e.wreck || !e.lamps || e.born < 0.5)) {
    (t.save(), (t.globalCompositeOperation = "lighter"));
    for (const [C, g] of Ag) {
      const s = DA(e, C, g);
      (t.save(),
        t.translate(s.x, s.y),
        t.rotate(e.ang),
        (t.globalAlpha = 0.4),
        t.drawImage(this.beam, 0, (-Nt * 0.9) / 2, pt * 1.5, Nt * 0.9),
        t.restore(),
        O(t, "255,244,205", s.x, s.y, 36, 0.5));
    }
    for (const [C, g] of vt) {
      const s = DA(e, C, g);
      O(t, r.red, s.x, s.y, 46 + 46 * e.brake, 0.45 + 0.5 * e.brake);
    }
    t.restore();
  }
}
const Po = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      drawCar: Do,
      drawCarLight: Oo,
      drawCarShadow: Ro,
      drawCarSmoke: Lo,
      drawCarTrail: Jo,
      drawSkids: To,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Uo(t, A, e, C, g) {
  const s = A.duel,
    i = s.ph === "fight",
    B = i ? Fg(s.ft) : 1,
    { cx: E, cy: I, a: Q, b: n } = MA,
    o = 0.5 + 0.5 * Math.sin(e * 6);
  ((t.fillStyle = "rgba(4,1,16,.93)"),
    t.beginPath(),
    t.rect(C - c, g - w, c * 2, w * 2),
    t.moveTo(E + Q, I),
    t.ellipse(E, I, Q, n, 0, 0, M),
    t.fill("evenodd"),
    B < 0.999 &&
      ((t.fillStyle = `rgba(255,40,80,${0.15 + 0.08 * o})`),
      t.beginPath(),
      t.moveTo(E + Q, I),
      t.ellipse(E, I, Q, n, 0, 0, M),
      t.moveTo(E + Q * B, I),
      t.ellipse(E, I, Q * B, n * B, 0, 0, M),
      t.fill("evenodd"),
      (t.strokeStyle = `rgba(255,120,150,${0.75 + 0.25 * o})`),
      (t.lineWidth = 4),
      t.setLineDash([18, 10]),
      t.beginPath(),
      t.ellipse(E, I, Q * B, n * B, 0, 0, M),
      t.stroke(),
      t.setLineDash([])));
  const l = i && B >= 0.999 && s.ft > Sg - 5;
  ((t.globalCompositeOperation = "lighter"),
    (t.strokeStyle = l
      ? `rgba(255,80,110,${0.3 + 0.3 * o})`
      : `rgba(${r.violet},.35)`),
    (t.lineWidth = 16),
    t.beginPath(),
    t.ellipse(E, I, Q + 4, n + 4, 0, 0, M),
    t.stroke(),
    (t.strokeStyle = l
      ? `rgba(255,120,140,${0.7 + 0.3 * o})`
      : `rgba(${r.cyan},.85)`),
    (t.lineWidth = 3),
    t.beginPath(),
    t.ellipse(E, I, Q, n, 0, 0, M),
    t.stroke(),
    (t.globalCompositeOperation = "source-over"));
}
function Vo(t, A) {
  for (const e of A.dstrikes) {
    const C = Math.min(1, Math.max(0, e.t / Math.max(0.01, e.max || nB)));
    ((t.fillStyle = `rgba(255,70,100,${0.1 + 0.26 * C})`),
      t.beginPath(),
      t.moveTo(e.x, e.y + 10),
      t.arc(e.x, e.y + 10, e.R, e.a - e.half, e.a + e.half),
      t.closePath(),
      t.fill(),
      (t.strokeStyle = `rgba(255,150,165,${0.4 + 0.5 * C})`),
      (t.lineWidth = 2.5),
      t.stroke());
  }
}
function Ko(t, A, e, C) {
  ((t.globalCompositeOperation = "lighter"),
    O(t, r.gold, A, e + 10, 90, 0.35),
    (t.globalCompositeOperation = "source-over"),
    (t.strokeStyle = "rgba(255,226,122,.9)"),
    (t.lineWidth = 3));
  for (let g = 0; g < 3; g++) {
    const s = C * 7 + (g * M) / 3;
    (t.beginPath(),
      t.arc(A + Math.cos(s) * 30, e - 58 + Math.sin(s) * 9, 6, 0, M),
      t.stroke());
  }
}
const Yo = Object.freeze(
    Object.defineProperty(
      { __proto__: null, drawArena: Uo, drawDuelStrikes: Vo, drawStun: Ko },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  eg = 300,
  je = 420,
  Je = 1.5;
function hA(t, A, e, C) {
  const g = t.createLinearGradient(0, A, 0, e);
  for (const [s, i] of C) g.addColorStop(s, i);
  return g;
}
function AA(t, A, e, C, g, s, i = 0) {
  ((t.fillStyle = s), t.beginPath(), t.ellipse(A, e, C, g, i, 0, M), t.fill());
}
function Oe(t, A, e, C, g) {
  ((t.fillStyle = g), t.beginPath());
  for (let s = 0; s < 8; s++) {
    const i = (s / 8) * M - Math.PI / 2,
      B = s % 2 ? C * 0.36 : C;
    (s ? t.lineTo : t.moveTo).call(t, A + Math.cos(i) * B, e + Math.sin(i) * B);
  }
  (t.closePath(), t.fill());
}
function Pe(t, A, e, C, g) {
  ((t.lineCap = "round"), (t.lineJoin = "round"));
  for (const [s, i] of [
    [e + 6, g],
    [e, C],
  ]) {
    ((t.strokeStyle = i),
      (t.lineWidth = s),
      t.beginPath(),
      t.moveTo(A[0], A[1]));
    for (let B = 2; B < A.length; B += 2) t.lineTo(A[B], A[B + 1]);
    t.stroke();
  }
}
function zo(t) {
  (AA(t, 150, 408, 96, 12, "rgba(0,0,0,.38)"),
    t.beginPath(),
    t.moveTo(102, 118),
    t.bezierCurveTo(66, 180, 66, 262, 92, 318),
    t.lineTo(208, 318),
    t.bezierCurveTo(234, 262, 234, 180, 198, 118),
    t.closePath(),
    (t.fillStyle = hA(t, 118, 318, [
      [0, "#3b1c7e"],
      [1, "#150a36"],
    ])),
    t.fill(),
    t.beginPath(),
    t.moveTo(114, 212),
    t.bezierCurveTo(96, 280, 60, 342, 46, 404),
    t.quadraticCurveTo(150, 430, 254, 404),
    t.bezierCurveTo(240, 342, 204, 280, 186, 212),
    t.closePath(),
    (t.fillStyle = hA(t, 212, 410, [
      [0, "#6a3fc6"],
      [0.45, "#3a1a86"],
      [1, "#170a3c"],
    ])),
    t.fill(),
    (t.strokeStyle = "#10062a"),
    (t.lineWidth = 3.2),
    t.stroke(),
    (t.strokeStyle = "#f2c24a"),
    (t.lineWidth = 4.5),
    (t.lineCap = "round"),
    t.beginPath(),
    t.moveTo(50, 397),
    t.quadraticCurveTo(150, 423, 250, 397),
    t.stroke());
  for (const [A, e, C] of [
    [104, 296, 5],
    [196, 326, 6],
    [146, 358, 5],
    [212, 270, 4],
    [88, 346, 4],
    [160, 292, 3.4],
  ])
    Oe(t, A, e, C, "#ffd75a");
  (t.beginPath(),
    t.moveTo(116, 214),
    t.bezierCurveTo(92, 238, 74, 270, 62, 304),
    t.lineTo(104, 314),
    t.bezierCurveTo(110, 280, 128, 254, 140, 236),
    t.closePath(),
    (t.fillStyle = hA(t, 214, 314, [
      [0, "#7a4ad8"],
      [1, "#3a1c86"],
    ])),
    t.fill(),
    (t.strokeStyle = "#10062a"),
    (t.lineWidth = 3),
    t.stroke(),
    t.beginPath(),
    t.moveTo(184, 214),
    t.bezierCurveTo(210, 226, 230, 246, 240, 270),
    t.lineTo(214, 290),
    t.bezierCurveTo(204, 266, 192, 250, 170, 240),
    t.closePath(),
    (t.fillStyle = hA(t, 214, 290, [
      [0, "#7a4ad8"],
      [1, "#3a1c86"],
    ])),
    t.fill(),
    t.stroke(),
    AA(t, 80, 312, 11, 10, "#f6d3bd"),
    (t.fillStyle = "rgba(120,230,255,.28)"),
    t.beginPath(),
    t.arc(76, 284, 24, 0, M),
    t.fill(),
    AA(t, 76, 284, 10, 10, "#c8f6ff"),
    AA(t, 73, 281, 3.4, 3.4, "#fff"),
    AA(t, 226, 284, 11, 10, "#f6d3bd"),
    (t.fillStyle = "#a06a3a"),
    t.fillRect(220, 226, 14, 12),
    (t.fillStyle = "#e8e0ff"),
    t.fillRect(219, 236, 16, 14),
    AA(
      t,
      227,
      262,
      19,
      19,
      hA(t, 244, 282, [
        [0, "#ff9ae0"],
        [1, "#a02a9a"],
      ]),
    ),
    (t.strokeStyle = "#e8d8ff"),
    (t.lineWidth = 2.4),
    t.beginPath(),
    t.arc(227, 262, 19, 0, M),
    t.stroke(),
    AA(t, 220, 255, 4, 6, "rgba(255,255,255,.7)", -0.5),
    AA(t, 232, 270, 2.4, 2.4, "rgba(255,255,255,.55)"),
    (t.fillStyle = "#f2d0b8"),
    t.fillRect(138, 184, 24, 34),
    AA(
      t,
      150,
      146,
      47,
      45,
      hA(t, 100, 190, [
        [0, "#ffe9d8"],
        [1, "#f0c2a4"],
      ]),
    ),
    t.beginPath(),
    t.moveTo(100, 140),
    t.bezierCurveTo(100, 110, 128, 100, 152, 100),
    t.bezierCurveTo(176, 100, 200, 110, 200, 140),
    t.bezierCurveTo(196, 126, 186, 124, 176, 130),
    t.bezierCurveTo(168, 120, 158, 122, 150, 130),
    t.bezierCurveTo(140, 122, 130, 122, 124, 130),
    t.bezierCurveTo(114, 124, 104, 126, 100, 140),
    t.closePath(),
    (t.fillStyle = hA(t, 100, 142, [
      [0, "#3a1c80"],
      [1, "#24104e"],
    ])),
    t.fill(),
    (t.strokeStyle = "#c8b0ff"),
    (t.lineWidth = 2.4),
    t.beginPath(),
    t.moveTo(128, 108),
    t.quadraticCurveTo(122, 124, 134, 134),
    t.stroke());
  for (const A of [-1, 1])
    (t.beginPath(),
      t.moveTo(150 + A * 48, 130),
      t.bezierCurveTo(150 + A * 60, 170, 150 + A * 56, 212, 150 + A * 40, 232),
      t.bezierCurveTo(150 + A * 36, 200, 150 + A * 38, 170, 150 + A * 40, 150),
      t.closePath(),
      (t.fillStyle = "#2a1260"),
      t.fill());
  for (const A of [-1, 1]) {
    const e = 150 + A * 19;
    (AA(t, e, 150, 10.5, 12, "#fff"),
      AA(
        t,
        e + A * 0.6,
        152,
        7.6,
        9.6,
        hA(t, 142, 162, [
          [0, "#9a6cff"],
          [1, "#4a22b8"],
        ]),
      ),
      AA(t, e + A * 0.6, 153, 3.6, 5.2, "#140632"),
      AA(t, e - 2.4, 147, 2.8, 2.8, "#fff"),
      AA(t, e + 2.6, 156, 1.4, 1.4, "rgba(255,255,255,.8)"),
      (t.strokeStyle = "#1c0a3e"),
      (t.lineWidth = 3.2),
      (t.lineCap = "round"),
      t.beginPath(),
      t.moveTo(e - 11, 146),
      t.quadraticCurveTo(e, 136, e + 11, 146),
      t.stroke(),
      (t.lineWidth = 2.2),
      t.beginPath(),
      t.moveTo(e + A * 11, 146),
      t.lineTo(e + A * 16, 141),
      t.stroke(),
      AA(t, 150 + A * 31, 168, 8, 4.6, "rgba(255,110,150,.5)"));
  }
  ((t.strokeStyle = "#a0405a"),
    (t.lineWidth = 2.6),
    t.beginPath(),
    t.arc(150, 170, 6.5, 0.2 * Math.PI, 0.8 * Math.PI),
    t.stroke(),
    t.beginPath(),
    t.ellipse(150, 106, 102, 27, 0, 0, M),
    (t.fillStyle = hA(t, 80, 132, [
      [0, "#4a28a0"],
      [1, "#1a0a42"],
    ])),
    t.fill(),
    (t.strokeStyle = "#0e0524"),
    (t.lineWidth = 3),
    t.stroke(),
    t.beginPath(),
    t.moveTo(94, 104),
    t.bezierCurveTo(100, 62, 146, 36, 178, -6),
    t.bezierCurveTo(176, 30, 208, 64, 206, 104),
    t.quadraticCurveTo(150, 124, 94, 104),
    t.closePath(),
    (t.fillStyle = hA(t, -6, 120, [
      [0, "#6a3cc8"],
      [0.55, "#34187c"],
      [1, "#1c0c48"],
    ])),
    t.fill(),
    t.stroke(),
    t.beginPath(),
    t.moveTo(96, 96),
    t.quadraticCurveTo(150, 116, 204, 96),
    t.lineTo(206, 108),
    t.quadraticCurveTo(150, 128, 94, 108),
    t.closePath(),
    (t.fillStyle = "#f2c24a"),
    t.fill(),
    (t.strokeStyle = "#8a5a10"),
    (t.lineWidth = 2),
    t.stroke(),
    AA(t, 150, 106, 13, 13, "#ffd75a"),
    AA(t, 155, 104, 10.5, 10.5, "#3a1c80"),
    Oe(t, 150, 58, 6, "#ffd75a"),
    Oe(t, 126, 84, 4, "#ffe9a0"),
    Oe(t, 178, 50, 3.4, "#ffe9a0"),
    AA(t, 150, 214, 5.5, 5.5, "#ffd75a"));
}
function Ho(t) {
  (AA(t, 150, 408, 104, 13, "rgba(0,0,0,.4)"),
    t.beginPath(),
    t.roundRect(80, 190, 140, 170, 34),
    (t.fillStyle = hA(t, 190, 360, [
      [0, "#d04a36"],
      [1, "#8a2a20"],
    ])),
    t.fill(),
    (t.strokeStyle = "#3a1410"),
    (t.lineWidth = 3.4),
    t.stroke(),
    t.beginPath(),
    t.moveTo(112, 206),
    t.lineTo(188, 206),
    t.lineTo(204, 358),
    t.lineTo(96, 358),
    t.closePath(),
    (t.fillStyle = hA(t, 206, 358, [
      [0, "#a06a3c"],
      [1, "#5c3820"],
    ])),
    t.fill(),
    (t.strokeStyle = "#2c1a0e"),
    (t.lineWidth = 3),
    t.stroke(),
    (t.strokeStyle = "#7a4a28"),
    (t.lineWidth = 6),
    (t.lineCap = "round"),
    t.beginPath(),
    t.moveTo(116, 206),
    t.lineTo(124, 188),
    t.moveTo(184, 206),
    t.lineTo(176, 188),
    t.stroke(),
    (t.fillStyle = "#6a4024"),
    t.beginPath(),
    t.roundRect(126, 286, 48, 38, 6),
    t.fill(),
    (t.strokeStyle = "#e0b070"),
    (t.lineWidth = 1.6),
    t.setLineDash([4, 3]),
    t.stroke(),
    t.setLineDash([]),
    Pe(t, [90, 218, 54, 270, 86, 318], 32, "#e2a276", "#8a4a2a"),
    Pe(t, [90, 218, 72, 246], 40, "#c43a2c", "#5a1a14"),
    AA(t, 88, 320, 17, 15, "#e2a276"),
    Pe(t, [210, 218, 248, 256, 242, 212], 32, "#e2a276", "#8a4a2a"),
    Pe(t, [210, 218, 228, 240], 40, "#c43a2c", "#5a1a14"),
    AA(t, 242, 206, 17, 16, "#e2a276"),
    (t.strokeStyle = "#7a4a28"),
    (t.lineWidth = 11),
    (t.lineCap = "round"),
    t.beginPath(),
    t.moveTo(244, 232),
    t.lineTo(244, 112),
    t.stroke(),
    (t.strokeStyle = "#b0764a"),
    (t.lineWidth = 5),
    t.beginPath(),
    t.moveTo(241, 226),
    t.lineTo(241, 118),
    t.stroke(),
    t.save(),
    t.translate(244, 104),
    t.rotate(-0.12),
    t.beginPath(),
    t.roundRect(-34, -17, 68, 34, 7),
    (t.fillStyle = hA(t, -17, 17, [
      [0, "#c8cede"],
      [0.5, "#8890a8"],
      [1, "#4a5068"],
    ])),
    t.fill(),
    (t.strokeStyle = "#20243a"),
    (t.lineWidth = 3),
    t.stroke(),
    (t.fillStyle = "rgba(255,255,255,.55)"),
    t.fillRect(-28, -12, 56, 4),
    t.restore(),
    (t.fillStyle = "#d08a5e"),
    t.fillRect(132, 180, 36, 36),
    AA(t, 104, 150, 8, 12, "#d8986a"),
    AA(t, 196, 150, 8, 12, "#d8986a"),
    AA(
      t,
      150,
      148,
      50,
      47,
      hA(t, 100, 196, [
        [0, "#f0b88a"],
        [1, "#d98e60"],
      ]),
    ),
    (t.strokeStyle = "#8a4a2a"),
    (t.lineWidth = 3),
    t.beginPath(),
    t.ellipse(150, 148, 50, 47, 0, 0, M),
    t.stroke(),
    t.beginPath(),
    t.moveTo(102, 150),
    t.bezierCurveTo(100, 196, 124, 232, 150, 232),
    t.bezierCurveTo(176, 232, 200, 196, 198, 150),
    t.bezierCurveTo(190, 168, 176, 172, 164, 168),
    t.quadraticCurveTo(150, 176, 136, 168),
    t.bezierCurveTo(124, 172, 110, 168, 102, 150),
    t.closePath(),
    (t.fillStyle = hA(t, 150, 232, [
      [0, "#b25a2a"],
      [1, "#6e3016"],
    ])),
    t.fill(),
    (t.strokeStyle = "#3e1a0a"),
    (t.lineWidth = 2.6),
    t.stroke(),
    (t.strokeStyle = "rgba(255,190,120,.45)"),
    (t.lineWidth = 2),
    t.beginPath(),
    t.moveTo(128, 190),
    t.quadraticCurveTo(136, 214, 150, 220),
    t.moveTo(172, 190),
    t.quadraticCurveTo(164, 214, 150, 220),
    t.stroke(),
    t.beginPath(),
    t.moveTo(132, 183),
    t.quadraticCurveTo(150, 200, 168, 183),
    t.quadraticCurveTo(150, 190, 132, 183),
    (t.fillStyle = "#2a0e06"),
    t.fill(),
    (t.fillStyle = "#fff6e8"),
    t.fillRect(141, 185, 18, 3),
    AA(t, 150, 162, 11, 9, "#e09a6c"),
    (t.strokeStyle = "#8a4a2a"),
    (t.lineWidth = 1.6),
    t.beginPath(),
    t.arc(150, 162, 11, 0.1 * Math.PI, 0.9 * Math.PI),
    t.stroke());
  for (const A of [-1, 1])
    (AA(t, 150 + A * 19, 146, 6.4, 6.4, "#fff"),
      AA(t, 150 + A * 19, 147, 4, 4, "#3a1c0a"),
      AA(t, 150 + A * 19 - 1, 145, 1.4, 1.4, "#fff"),
      (t.strokeStyle = "#5a2810"),
      (t.lineWidth = 6),
      (t.lineCap = "round"),
      t.beginPath(),
      t.moveTo(150 + A * 31, 130),
      t.lineTo(150 + A * 9, 135),
      t.stroke(),
      AA(t, 150 + A * 32, 160, 8, 4.4, "rgba(255,110,90,.35)"));
  (t.beginPath(),
    t.moveTo(98, 124),
    t.quadraticCurveTo(150, 112, 202, 124),
    t.lineTo(204, 140),
    t.quadraticCurveTo(150, 128, 96, 140),
    t.closePath(),
    (t.fillStyle = "#f2eadb"),
    t.fill(),
    (t.strokeStyle = "#a89c84"),
    (t.lineWidth = 2),
    t.stroke(),
    (t.fillStyle = "#e4d8c2"),
    t.beginPath(),
    t.moveTo(198, 130),
    t.lineTo(222, 134),
    t.lineTo(212, 152),
    t.lineTo(204, 140),
    t.closePath(),
    t.fill(),
    t.beginPath(),
    t.moveTo(198, 134),
    t.lineTo(214, 172),
    t.lineTo(224, 150),
    t.closePath(),
    t.fill(),
    (t.strokeStyle = "#5a2810"),
    (t.lineWidth = 5));
  for (const A of [-1, 1])
    (t.beginPath(),
      t.moveTo(150 + A * 36, 112),
      t.lineTo(150 + A * 44, 98),
      t.stroke());
  (t.beginPath(),
    t.moveTo(66, 352),
    t.lineTo(234, 352),
    t.lineTo(216, 370),
    t.lineTo(190, 374),
    t.lineTo(190, 388),
    t.lineTo(220, 402),
    t.lineTo(80, 402),
    t.lineTo(110, 388),
    t.lineTo(110, 374),
    t.lineTo(84, 370),
    t.closePath(),
    (t.fillStyle = hA(t, 352, 402, [
      [0, "#aab0c6"],
      [0.2, "#6a7088"],
      [1, "#2c3046"],
    ])),
    t.fill(),
    (t.strokeStyle = "#14172a"),
    (t.lineWidth = 3),
    t.stroke(),
    (t.fillStyle = "rgba(255,255,255,.45)"),
    t.fillRect(74, 354, 150, 3),
    t.save(),
    t.translate(150, 345),
    t.rotate(-0.07),
    (t.fillStyle = "rgba(255,150,40,.4)"),
    t.beginPath(),
    t.roundRect(-82, -9, 164, 18, 9),
    t.fill(),
    t.beginPath(),
    t.moveTo(-76, -5),
    t.lineTo(60, -5),
    t.lineTo(80, 0),
    t.lineTo(60, 5),
    t.lineTo(-76, 5),
    t.closePath(),
    (t.fillStyle = hA(t, -5, 5, [
      [0, "#fff0b0"],
      [0.5, "#ffa83a"],
      [1, "#e8501a"],
    ])),
    t.fill(),
    t.restore());
}
let Ue = null;
function xB() {
  if (Ue) return Ue;
  const t = (A) => {
    const { c: e, g: C } = G(eg * Je, je * Je);
    return (C.scale(Je, Je), A(C), e);
  };
  return ((Ue = { witch: t(zo), smith: t(Ho) }), Ue);
}
function Wo(t, A, e, C, g, s) {
  const i = xB()[A],
    B = g / je,
    E = 1 + Math.sin(s * 2.1) * 0.012;
  (t.save(),
    t.translate(e, C),
    t.scale(B, B * E),
    t.drawImage(i, -eg / 2, -je, eg, je),
    t.restore());
}
function SB(t, A, e, C, g = 1, s = 1) {
  (t.save(),
    t.translate(A, e + Math.sin(C * 3.2) * 6 * g),
    t.scale(g, g),
    (t.globalAlpha = s),
    (t.globalCompositeOperation = "lighter"),
    O(t, r.gold, 0, 0, 120, 0.55),
    O(t, r.white, 0, 0, 52, 0.7));
  const i = Math.sin(C * 16);
  for (const B of [-1, 1])
    for (const [E, I, Q] of [
      [58, -0.55, 17],
      [44, 0.35, 13],
    ])
      (t.save(),
        t.scale(B, 1),
        t.rotate(I + i * 0.22 * (E > 50 ? 1 : 0.7)),
        t.beginPath(),
        t.moveTo(4, -2),
        t.quadraticCurveTo(E * 0.6, -Q * 1.9, E, -Q * 0.4),
        t.quadraticCurveTo(E * 0.62, Q * 0.7, 4, 3),
        t.closePath(),
        (t.fillStyle = "rgba(190,240,255,.5)"),
        t.fill(),
        (t.strokeStyle = "rgba(255,255,255,.7)"),
        (t.lineWidth = 1.4),
        t.stroke(),
        t.restore());
  ((t.globalCompositeOperation = "source-over"),
    t.beginPath(),
    t.arc(0, 0, 17, 0, M),
    (t.fillStyle = hA(t, -17, 17, [
      [0, "#ffffff"],
      [0.55, "#fff2b8"],
      [1, "#ffd25a"],
    ])),
    t.fill(),
    (t.fillStyle = "#6a4a10"),
    t.beginPath(),
    t.arc(-6, -1, 2.3, 0, M),
    t.arc(6, -1, 2.3, 0, M),
    t.fill(),
    (t.strokeStyle = "#6a4a10"),
    (t.lineWidth = 1.8),
    (t.lineCap = "round"),
    t.beginPath(),
    t.arc(0, 4, 4.4, 0.15 * Math.PI, 0.85 * Math.PI),
    t.stroke(),
    t.restore());
}
function No(t, A, e) {
  for (const C of A.zones) {
    const g = C.kind === "fire",
      s = g ? r.fire : r.cyan,
      i =
        Math.min(1, C.life / 0.7) * Math.min(1, (C.max - C.life) / 0.25 + 0.25),
      B = 0.78 + 0.22 * Math.sin(e * (g ? 13 : 24) + C.x * 0.05);
    (t.save(),
      t.translate(C.x, C.y),
      t.scale(1, 0.75),
      (t.globalCompositeOperation = "lighter"),
      O(t, s, 0, 0, C.r * 1.2, 0.4 * i * B),
      O(t, g ? r.gold : r.white, 0, 0, C.r * 0.55, 0.22 * i * B),
      (t.globalCompositeOperation = "source-over"),
      (t.strokeStyle = `rgba(${s},${0.6 * i})`),
      (t.lineWidth = 2.5),
      g || t.setLineDash([10, 8]),
      t.beginPath(),
      t.arc(0, 0, C.r, 0, M),
      t.stroke(),
      t.setLineDash([]),
      t.restore());
  }
}
function Xo(t, A, e, C, g, s, i) {
  const B = (I, Q) => I > C && I < g && Q > s && Q < i;
  for (let I = 0; I < A.nodes.length; I++) {
    const Q = A.nodes[I];
    if (!B(Q.x, Q.y)) continue;
    const n = bA[Q.id],
      o = I === A.nearNode;
    ((t.globalCompositeOperation = "lighter"),
      O(
        t,
        n.rgb,
        Q.x,
        Q.y - 14,
        o ? 84 : 60,
        0.5 + 0.2 * Math.sin(Q.t * 3 + I) + (o ? 0.2 : 0),
      ),
      (t.globalCompositeOperation = "source-over"),
      (t.strokeStyle = `rgba(${n.rgb},${o ? 0.95 : 0.5})`),
      (t.lineWidth = o ? 3 : 2),
      t.beginPath(),
      t.ellipse(Q.x, Q.y + 12, 32, 11, 0, 0, M),
      t.stroke(),
      Ft(t, Q.id, Q.x, Q.y - 12, o ? 54 : 48, Math.sin(Q.t * 2.4 + I) * 3),
      Q.prog > 0 &&
        ((t.lineCap = "round"),
        (t.lineWidth = 7),
        (t.strokeStyle = "rgba(0,0,0,.55)"),
        t.beginPath(),
        t.arc(Q.x, Q.y - 14, 40, 0, M),
        t.stroke(),
        (t.strokeStyle = `rgb(${n.rgb})`),
        t.beginPath(),
        t.arc(
          Q.x,
          Q.y - 14,
          40,
          -Math.PI / 2,
          -Math.PI / 2 + M * Math.min(1, Q.prog),
        ),
        t.stroke(),
        (t.lineCap = "butt")));
  }
  for (const I of A.drops)
    B(I.x, I.y) &&
      ((I.t > 32 && Math.floor(I.t * 6) % 2) ||
        ((t.globalCompositeOperation = "lighter"),
        O(t, bA[I.id].rgb, I.x, I.y, 30, 0.6),
        (t.globalCompositeOperation = "source-over"),
        Ft(t, I.id, I.x, I.y, 26, Math.sin(I.t * 5) * 2.5)));
  const E = A.vendor;
  if (E && B(E.x, E.y)) {
    const I = A.target === "vendor",
      Q = E.kind === "witch" ? r.violet : r.fire;
    ((t.globalCompositeOperation = "lighter"),
      O(t, r.gold, E.x, E.y - 70, 190, 0.3 + 0.08 * Math.sin(e * 2.2)),
      O(t, Q, E.x, E.y - 30, 120, 0.2),
      (t.globalCompositeOperation = "source-over"),
      (t.fillStyle = "rgba(2,0,12,.4)"),
      t.beginPath(),
      t.ellipse(E.x, E.y + 8, 62, 14, 0, 0, M),
      t.fill(),
      Wo(t, E.kind, E.x, E.y + 2, 150, e),
      (t.fillStyle = "#2c1750"),
      t.beginPath(),
      t.roundRect(E.x - 58, E.y - 22, 116, 32, 7),
      t.fill(),
      (t.fillStyle = E.kind === "witch" ? "#7a4fd0" : "#c8602a"),
      t.beginPath(),
      t.roundRect(E.x - 58, E.y - 22, 116, 9, [7, 7, 0, 0]),
      t.fill(),
      (t.strokeStyle = `rgba(${r.gold},.65)`),
      (t.lineWidth = 1.5),
      t.beginPath(),
      t.roundRect(E.x - 58, E.y - 22, 116, 32, 7),
      t.stroke());
    for (let o = 0; o < 3; o++)
      ((t.globalCompositeOperation = "lighter"),
        O(
          t,
          o === 1 ? r.gold : Q,
          E.x - 32 + o * 32,
          E.y - 30,
          16,
          0.55 + 0.25 * Math.sin(e * 3 + o),
        ),
        (t.globalCompositeOperation = "source-over"));
    const n = Math.sin(e * 2.4) * 4;
    (z(t, `${oC[E.kind]}의 야시장`, E.x, E.y - 178 + n, 22, "#ffe27a"),
      E.t < 20 &&
        ((t.fillStyle = "rgba(0,0,0,.6)"),
        t.fillRect(E.x - 40, E.y - 160, 80, 6),
        (t.fillStyle = E.t < 8 ? "#ff8aa0" : "#ffd24a"),
        t.fillRect(E.x - 40, E.y - 160, 80 * Math.max(0, E.t / 20), 6)),
      I &&
        ((t.strokeStyle = `rgba(${r.gold},${0.5 + 0.3 * Math.sin(e * 6)})`),
        (t.lineWidth = 3),
        t.beginPath(),
        t.ellipse(E.x, E.y + 8, 78, 20, 0, 0, M),
        t.stroke()));
  }
  for (const I of A.bombs) {
    const Q = Rg(I),
      n = Math.min(1, I.t / I.dur);
    ((t.strokeStyle = `rgba(${r.violet},${0.3 + 0.5 * n})`),
      (t.lineWidth = 3),
      t.setLineDash([14, 10]),
      t.beginPath(),
      t.arc(I.x1, I.y1, 220, 0, M),
      t.stroke(),
      t.setLineDash([]),
      (t.fillStyle = `rgba(140,100,255,${0.06 + 0.1 * n})`),
      t.fill(),
      (t.fillStyle = "rgba(2,0,12,.4)"));
    const o = I.x0 + (I.x1 - I.x0) * n,
      l = I.y0 + (I.y1 - I.y0) * n;
    (t.beginPath(),
      t.ellipse(o, l + 6, 12, 5, 0, 0, M),
      t.fill(),
      (t.globalCompositeOperation = "lighter"),
      O(t, r.violet, Q.x, Q.y, 44, 0.85),
      O(t, r.white, Q.x, Q.y, 16, 1),
      (t.globalCompositeOperation = "source-over"));
  }
}
const qo = Object.freeze(
  Object.defineProperty(
    { __proto__: null, drawField: Xo, drawZones: No },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Go(t, A, e, C, g, s = 0, i = 1, B = 1, E = this.hero.tex) {
  const I = St * B,
    Q = St * this.hero.aspect * i;
  (t.save(),
    t.translate(A, e),
    s && t.rotate(s),
    t.scale(C, 1),
    (t.globalAlpha = g),
    t.drawImage(E, -Q / 2, -I, Q, I),
    t.restore());
}
function jo(t, A, e) {
  const C = A.hero;
  if ((A.state === "dead" && A.endT > 0.1) || A.car?.occ) return;
  const g = A.mp ? xA[A.meSlot % xA.length] : "";
  if (
    g &&
    ((t.globalCompositeOperation = "lighter"),
    O(t, g, C.x, C.y + 46, 80, A.down > 0 ? 0.15 : 0.3),
    (t.globalCompositeOperation = "source-over"),
    (t.strokeStyle = `rgba(${g},${A.down > 0 ? 0.4 : 0.85})`),
    (t.lineWidth = 3),
    t.beginPath(),
    t.ellipse(C.x, C.y + 50, 34, 11, 0, 0, M),
    t.stroke(),
    A.down > 0)
  ) {
    (this.drawHeroSprite(t, C.x, C.y + 62, C.face, 0.5, C.face * 1.25, 1, 0.9),
      z(
        t,
        A.duel ? "탈락" : `${Math.ceil(A.down)}초`,
        C.x,
        C.y - 4,
        24,
        `rgb(${g})`,
        "center",
      ));
    return;
  }
  const s = Math.hypot(C.vx, C.vy) > 30,
    i = Math.sin(C.anim) * (s ? 3 : 2.2),
    B = 1 + Math.sin(C.anim) * (s ? 0.018 : 0.012) + (C.dashT > 0 ? 0.04 : 0),
    E = 1 - (B - 1) * 0.8 + (C.dashT > 0 ? 0.08 : 0),
    I = C.inv > 0 && C.dashT <= 0 ? (Math.floor(e * 18) % 2 ? 0.35 : 0.9) : 1;
  if (
    (this.drawHeroSprite(
      t,
      C.x,
      C.y + 50 + i,
      C.face,
      I,
      (C.vx / 235) * 0.06,
      E,
      B,
    ),
    g && z(t, A.meName, C.x, C.y + 50 - St - 24, 18, `rgb(${g})`, "center"),
    A.duel)
  ) {
    const Q = C.y + 50 - St - 12,
      n = Math.max(0, Math.min(1, C.hp / Math.max(1, C.maxHp)));
    ((t.fillStyle = "rgba(0,0,0,.65)"),
      t.fillRect(C.x - 30, Q, 60, 7),
      (t.fillStyle = n < 0.3 ? "#ff5a6a" : "#7affc8"),
      t.fillRect(C.x - 29, Q + 1, 58 * n, 5),
      A.duel.stun > 0 && this.drawStun(t, C.x, C.y, e));
  }
  if (C.parryT > 0) {
    const Q = A.bag.maker,
      n = Math.min(1, C.parryT / A.parryDur),
      o = Q ? 130 : 70;
    ((t.globalCompositeOperation = "lighter"),
      O(t, Q ? r.gold : r.white, C.x, C.y + 10, Q ? 210 : 120, 0.5 * n + 0.2),
      (t.strokeStyle = `rgba(${Q ? r.gold : r.cyan},${0.5 + 0.5 * n})`),
      (t.lineWidth = 5),
      t.beginPath(),
      t.arc(C.x, C.y + 10, o + (1 - n) * 28, 0, M),
      t.stroke(),
      (t.strokeStyle = `rgba(255,255,255,${n})`),
      (t.lineWidth = 2),
      t.beginPath(),
      t.arc(C.x, C.y + 10, o - 10 + (1 - n) * 28, 0, M),
      t.stroke(),
      (t.globalCompositeOperation = "source-over"));
  }
  (C.dashT > 0 || A.hitstop > 0) &&
    ((t.globalCompositeOperation = "lighter"),
    O(t, r.cyan, C.x, C.y, 70, 0.25),
    (t.globalCompositeOperation = "source-over"));
}
function Zo(t, A, e) {
  for (const C of A.allies) {
    if (!C.seen) continue;
    const g = xA[C.ci % xA.length],
      s = Math.hypot(C.vx, C.vy) > 30,
      i = Math.sin(C.anim) * (s ? 3 : 2.2),
      B = C.down > 0;
    if (
      ((t.globalCompositeOperation = "lighter"),
      O(t, g, C.x, C.y + 46, 80, B ? 0.15 : 0.3),
      (t.globalCompositeOperation = "source-over"),
      (t.strokeStyle = `rgba(${g},${B ? 0.4 : 0.85})`),
      (t.lineWidth = 3),
      t.beginPath(),
      t.ellipse(C.x, C.y + 50, 34, 11, 0, 0, M),
      t.stroke(),
      B)
    )
      (this.drawHeroSprite(
        t,
        C.x,
        C.y + 62,
        C.face,
        0.5,
        C.face * 1.25,
        1,
        0.9,
      ),
        z(
          t,
          A.duel ? "탈락" : `${Math.ceil(C.down)}초`,
          C.x,
          C.y - 4,
          24,
          `rgb(${g})`,
          "center",
        ));
    else {
      const I = C.inv && !C.dash ? (Math.floor(e * 18) % 2 ? 0.4 : 0.9) : 1;
      this.drawHeroSprite(
        t,
        C.x,
        C.y + 50 + i,
        C.face,
        I,
        (C.vx / 235) * 0.06,
        1,
        1,
      );
    }
    if ((C.parry === 2 && this.drawStun(t, C.x, C.y, e), C.parry === 1)) {
      const I = C.maker ? 130 : 70;
      ((t.globalCompositeOperation = "lighter"),
        O(
          t,
          C.maker ? r.gold : r.white,
          C.x,
          C.y + 10,
          C.maker ? 210 : 120,
          0.55,
        ),
        (t.strokeStyle = `rgba(${C.maker ? r.gold : r.cyan},0.9)`),
        (t.lineWidth = 5),
        t.beginPath(),
        t.arc(C.x, C.y + 10, I, 0, M),
        t.stroke(),
        (t.globalCompositeOperation = "source-over"));
    }
    C.dash &&
      ((t.globalCompositeOperation = "lighter"),
      O(t, r.cyan, C.x, C.y, 70, 0.25),
      (t.globalCompositeOperation = "source-over"));
    const E = C.y + 50 - St - 12;
    if ((z(t, C.name, C.x, E - 12, 18, `rgb(${g})`, "center"), !B)) {
      const I = Math.max(0, Math.min(1, C.hp / Math.max(1, C.maxHp)));
      ((t.fillStyle = "rgba(0,0,0,.65)"),
        t.fillRect(C.x - 30, E, 60, 7),
        (t.fillStyle = I < 0.3 ? "#ff5a6a" : "#ff7aa8"),
        t.fillRect(C.x - 29, E + 1, 58 * I, 5));
    }
  }
}
function _o(t, A) {
  const e = A.fly;
  if (!e) {
    this.drawEnemyBody(t, A);
    return;
  }
  const C = _i(e),
    g = A.y - gA[A.type].size * 0.04;
  ((t.fillStyle = "rgba(0,0,0,.32)"),
    t.beginPath(),
    t.ellipse(
      A.x,
      A.y + 8,
      A.r * (1.1 - 0.4 * Math.min(1, C / 130)),
      A.r * 0.5,
      0,
      0,
      M,
    ),
    t.fill(),
    t.save(),
    t.translate(A.x, g - C),
    t.rotate(e.spin * e.t),
    t.translate(-A.x, -g),
    this.drawEnemyBody(t, A),
    t.restore());
}
function $o(t, A) {
  const e = gA[A.type],
    C = this.sprites[A.type],
    g = Math.floor(A.t * (A.type === "bat" ? 9 : 4)) % 2,
    s = A.face > 0 ? 0 : 1,
    i = Math.sin(A.t * 8 + A.phase) * 0.05,
    B = e.size,
    E =
      A.y +
      (A.type === "ghost"
        ? Math.sin(A.t * 3 + A.phase) * 5 - 6
        : A.type === "bat"
          ? -6
          : 0),
    I = B * (1 - i),
    Q = B * (1 + i),
    n = A.x - I / 2,
    o = E - B * 0.54 * (1 + i);
  if (
    (A.type === "ghost" && (t.globalAlpha = 0.78 + 0.15 * Math.sin(A.t * 4)),
    t.drawImage(C.frames[s][g], n, o, I, Q),
    A.flash > 0 &&
      ((t.globalAlpha = Math.min(1, A.flash / 0.07)),
      t.drawImage(C.flash[s][g], n, o, I, Q)),
    (t.globalAlpha = 1),
    A.frozen > 0)
  ) {
    const l = Math.min(1, A.frozen / 0.4);
    ((t.globalAlpha = 0.5 * l),
      (t.fillStyle = "rgb(170,232,255)"),
      t.beginPath(),
      t.roundRect(n - 3, o + Q * 0.06, I + 6, Q * 0.94, 9),
      t.fill(),
      (t.globalAlpha = 0.85 * l),
      (t.strokeStyle = "#ffffff"),
      (t.lineWidth = 2.5),
      t.stroke(),
      t.beginPath(),
      t.moveTo(n + I * 0.18, o + Q * 0.22),
      t.lineTo(n + I * 0.36, o + Q * 0.1),
      t.moveTo(n + I * 0.7, o + Q * 0.78),
      t.lineTo(n + I * 0.82, o + Q * 0.6),
      t.stroke(),
      (t.globalAlpha = 1));
  }
  if (A.boss || (A.big && A.hp < A.maxHp)) {
    const l = A.r * 1.6;
    ((t.fillStyle = "rgba(0,0,0,.6)"),
      t.fillRect(A.x - l / 2 - 1, A.y - A.r - 20, l + 2, 7),
      (t.fillStyle = `rgb(${e.rgb})`),
      t.fillRect(
        A.x - l / 2,
        A.y - A.r - 19,
        l * Math.max(0, A.hp / A.maxHp),
        5,
      ));
  }
}
function Ar(t, A, e) {
  for (const C of A.blades) {
    O(t, r.cyan, C.x, C.y, 44, 0.7);
    for (let g = 1; g <= 5; g++) {
      const s = C.a - g * 0.11,
        i = Math.hypot(C.x - A.hero.x, (C.y - A.hero.y) / 0.85);
      O(
        t,
        r.cyan,
        A.hero.x + Math.cos(s) * i,
        A.hero.y + Math.sin(s) * i * 0.85,
        22 - g * 3,
        0.5 - g * 0.07,
      );
    }
    (t.save(),
      t.translate(C.x, C.y),
      t.rotate(C.a + Math.PI / 2 + e * 4),
      (t.globalAlpha = 1),
      (t.fillStyle = "#e8fbff"),
      t.beginPath(),
      t.moveTo(0, -24),
      t.lineTo(8, 0),
      t.lineTo(0, 24),
      t.lineTo(-8, 0),
      t.closePath(),
      t.fill(),
      (t.fillStyle = `rgb(${r.cyan})`),
      t.beginPath(),
      t.moveTo(0, -24),
      t.lineTo(8, 0),
      t.lineTo(0, 0),
      t.closePath(),
      t.fill(),
      t.restore());
  }
}
const tr = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      drawAllies: Zo,
      drawBlades: Ar,
      drawEnemy: _o,
      drawEnemyBody: $o,
      drawHeroSprite: Go,
      drawPlayer: jo,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
class FB {
  bg = _B();
  circle = $B();
  fog = AE();
  vignette = tE();
  decor = eE();
  heart = gE();
  sprites = wo();
  gems = new Map();
  motes = Array.from({ length: 56 }, () => ({
    x: u(0, c),
    y: u(0, w),
    s: u(0.4, 1.6),
    p: u(0, M),
    c: Math.random() < 0.7 ? r.violet : r.cyan,
  }));
  hero;
  bloomA = G(8, 8);
  bloomB = G(8, 8);
  canFilter = !1;
  quality = 2;
  vis = [];
  others = [];
  beam = Fo();
  lit = !1;
  constructor(A) {
    this.hero = A;
    const e = this.bloomA.g;
    ((e.filter = "blur(1px)"), (this.canFilter = e.filter === "blur(1px)"));
  }
  gem(A) {
    let e = this.gems.get(A);
    return (e || this.gems.set(A, (e = CE(A))), e);
  }
  drawBackground(A, e, C, g = 1) {
    if (g > 0.999) {
      const E = -Math.floor(Qt(e - c / 2, 512)),
        I = -Math.floor(Qt(C - w / 2, 512));
      for (let Q = E; Q < c; Q += 512)
        for (let n = I; n < w; n += 512) A.drawImage(this.bg, Q, n);
      return;
    }
    const s = 512 * g,
      i = -Qt(e - c / (2 * g), 512) * g,
      B = -Qt(C - w / (2 * g), 512) * g;
    for (let E = 0; i + E * s < c; E++) {
      const I = Math.round(i + E * s),
        Q = Math.round(i + (E + 1) * s);
      for (let n = 0; B + n * s < w; n++) {
        const o = Math.round(B + n * s),
          l = Math.round(B + (n + 1) * s);
        A.drawImage(this.bg, I, o, Q - I + 1, l - o + 1);
      }
    }
  }
  draw(A, e, C, g) {
    const s = e.hero,
      i = this.quality,
      B = e.cam.x + C.x,
      E = e.cam.y + C.y,
      I = e.zoom;
    (this.drawBackground(A, B, E, I),
      A.save(),
      A.translate(c / 2, w / 2),
      A.scale(I, I),
      A.translate(-B, -E));
    const Q = c / 2 / I,
      n = w / 2 / I,
      o = B - Q - 160,
      l = B + Q + 160,
      a = E - n - 200,
      h = E + n + 200;
    e.duel && this.drawArena(A, e, g, B, E);
    const y = this.vis;
    y.length = 0;
    for (const p of e.enemies)
      !p.dead && p.x > o && p.x < l && p.y > a && p.y < h && y.push(p);
    y.sort((p, S) => p.y - S.y);
    const m = !!e.car?.occ;
    ((A.globalCompositeOperation = "lighter"),
      m || O(A, r.violet, s.x, s.y + 30, 320, 0.2));
    for (const p of e.decals)
      O(A, p.rgb, p.x, p.y, p.r * 1.1, (p.life / p.max) * 0.28);
    A.globalCompositeOperation = "source-over";
    for (const p of e.decals)
      ((A.fillStyle = `rgba(6,0,16,${0.45 * (p.life / p.max)})`),
        A.beginPath(),
        A.ellipse(p.x, p.y, p.r * 0.8, p.r * 0.55, 0, 0, M),
        A.fill());
    (this.drawZones(A, e, g), this.drawSkids(A, e, o, l, a, h));
    for (const p of e.strikes) {
      if (p.t < 0) continue;
      const S = Math.min(1, p.t / p.delay),
        D = p.rgb || (p.kind === "meteor" ? r.fire : r.green);
      if (
        ((A.globalAlpha = 0.18 + 0.12 * Math.sin(g * 20)),
        (A.fillStyle = `rgb(${D})`),
        A.beginPath(),
        A.arc(p.x, p.y, p.r, 0, M),
        A.fill(),
        (A.globalAlpha = 0.9),
        (A.strokeStyle = `rgb(${D})`),
        (A.lineWidth = 3),
        A.beginPath(),
        A.arc(p.x, p.y, p.r, 0, M),
        A.stroke(),
        (A.globalAlpha = 0.5),
        A.beginPath(),
        A.arc(p.x, p.y, p.r * S, 0, M),
        A.stroke(),
        (A.globalAlpha = 1),
        p.kind === "meteor" && p.t > 0.2)
      ) {
        const Y = (p.t - 0.2) / (p.delay - 0.2),
          N = p.x + 420 * (1 - Y),
          R = p.y - 760 * (1 - Y);
        ((A.globalCompositeOperation = "lighter"),
          O(A, r.fire, N, R, 70, 0.9),
          O(A, r.white, N, R, 26, 1),
          (A.globalCompositeOperation = "source-over"));
      }
    }
    if (i > 0) {
      A.globalCompositeOperation = "lighter";
      for (const p of e.gems)
        p.x < o ||
          p.x > l ||
          p.y < a ||
          p.y > h ||
          O(
            A,
            p.rgb,
            p.x,
            p.y,
            p.heart ? 34 : 24,
            0.55 + 0.2 * Math.sin(p.t * 5),
          );
      A.globalCompositeOperation = "source-over";
    }
    A.globalAlpha = 1;
    for (const p of e.gems) {
      if (p.x < o || p.x > l || p.y < a || p.y > h) continue;
      const S = Math.sin(p.t * 4) * 3;
      if (p.coin) {
        const Y = Math.max(2.5, Math.abs(Math.cos(p.t * 3.2)) * 8.5);
        ((A.fillStyle = "#c98a0a"),
          A.beginPath(),
          A.ellipse(p.x, p.y + S, Y + 1.5, 10, 0, 0, M),
          A.fill(),
          (A.fillStyle = "#ffd84a"),
          A.beginPath(),
          A.ellipse(p.x, p.y + S, Y, 8.5, 0, 0, M),
          A.fill(),
          (A.fillStyle = "rgba(255,255,255,.6)"),
          A.beginPath(),
          A.ellipse(p.x - Y * 0.25, p.y + S - 3, Y * 0.35, 2.5, 0, 0, M),
          A.fill());
        continue;
      }
      const D = p.heart || p.v >= 20 ? 26 : p.v >= 5 ? 22 : 17;
      A.drawImage(
        p.heart ? this.heart : this.gem(p.rgb),
        p.x - D / 2,
        p.y - D / 2 + S,
        D,
        D,
      );
    }
    for (const p of e.shrooms) {
      if (p.x < o || p.x > l || p.y < a || p.y > h) continue;
      const S = this.decor.mushroom,
        D = 1.3 + 0.05 * Math.sin(p.t * 3);
      ((A.globalCompositeOperation = "lighter"),
        O(
          A,
          "255,150,235",
          p.x,
          p.y - 20,
          80 + 8 * Math.sin(p.t * 3),
          0.5 + 0.2 * Math.sin(p.t * 3),
        ),
        (A.globalCompositeOperation = "source-over"),
        A.drawImage(
          S,
          p.x - (S.width * D) / 2,
          p.y - S.height * D + 10,
          S.width * D,
          S.height * D,
        ));
    }
    (this.drawField(A, e, g, o, l, a, h),
      (A.fillStyle = "rgba(2,0,12,.35)"),
      A.beginPath());
    for (const p of y) {
      const S = p.r * 0.95;
      (A.moveTo(p.x + S, p.y + p.r * 0.85),
        A.ellipse(p.x, p.y + p.r * 0.85, S, p.r * 0.34, 0, 0, M));
    }
    (m ||
      (A.moveTo(s.x + 24, s.y + 52), A.ellipse(s.x, s.y + 52, 24, 8, 0, 0, M)),
      A.fill(),
      this.drawCarShadow(A, e),
      (A.globalCompositeOperation = "lighter"));
    const b = i >= 2 ? y.length < 170 : i === 1 ? y.length < 90 : !1;
    for (const p of y) {
      if (
        (p.slow > 0 && i > 0 && O(A, r.ice, p.x, p.y, p.r * 1.6, 0.35),
        !(b || p.boss || (p.big && i > 0)))
      )
        continue;
      const S = gA[p.type];
      O(
        A,
        S.rgb,
        p.x,
        p.y,
        S.size * (p.boss ? 0.9 : 0.62),
        p.boss ? 0.4 : 0.26,
      );
    }
    const v = g * 0.5;
    m ||
      (A.save(),
      A.translate(s.x, s.y + 50),
      A.scale(1, 0.4),
      A.rotate(v),
      (A.globalAlpha = 0.85),
      A.drawImage(this.circle, -88, -88, 176, 176),
      A.rotate(-v * 2.2),
      (A.globalAlpha = 0.5),
      A.drawImage(this.circle, -58, -58, 116, 116),
      A.restore(),
      O(A, r.violet, s.x, s.y + 20, 100, 0.3));
    for (const p of e.ghosts)
      this.drawHeroSprite(A, p.x, p.y + 50, p.face, (p.life / 0.32) * 0.5);
    ((A.globalAlpha = 1), (A.globalCompositeOperation = "source-over"));
    const d = this.others;
    if (((d.length = 0), !e.duel))
      for (let p = Math.floor(o / It); p <= Math.floor(l / It); p++)
        for (let S = Math.floor(a / It); S <= Math.floor(h / It); S++) {
          const D = (J(p, S, 1) < 0.6 ? 1 : 0) + (J(p, S, 2) < 0.22 ? 1 : 0);
          for (let Y = 0; Y < D; Y++) {
            const N = p * It + J(p, S, 10 + Y) * It,
              R = S * It + J(p, S, 20 + Y) * It;
            Math.hypot(N, R) < 150 ||
              d.push({ y: R, kind: So[Math.floor(J(p, S, 30 + Y) * 4)], x: N });
          }
        }
    d.sort((p, S) => p.y - S.y);
    let k = 0;
    const x = (p) => {
      const S = this.decor[p.kind];
      A.drawImage(S, p.x - S.width / 2, p.y - S.height + 10);
    };
    let T = !!e.car;
    const P = e.car ? e.car.y + (e.car.airH > 1 ? 99999 : 0) : 0,
      K = (p) => {
        !T || P > p || ((T = !1), this.drawCar(A, e, o, l, a, h));
      };
    for (const p of y) {
      for (; k < d.length && d[k].y <= p.y + p.r * 0.6; )
        (K(d[k].y), x(d[k++]));
      (K(p.y + p.r * 0.6), this.drawEnemy(A, p));
    }
    for (; k < d.length; ) (K(d[k].y), x(d[k++]));
    (K(1 / 0),
      this.drawPlayer(A, e, g),
      e.allies.length && this.drawAllies(A, e, g),
      e.dstrikes.length && this.drawDuelStrikes(A, e),
      this.drawCarSmoke(A, e),
      this.lit || this.drawCarLight(A, e),
      this.drawCarTrail(A, e),
      !this.lit && e.car?.beam && MB(A, e.car.beam),
      (A.globalCompositeOperation = "lighter"),
      this.drawBlades(A, e, g));
    for (const p of e.shots)
      if (!(p.x < o || p.x > l || p.y < a || p.y > h))
        if (p.hostile) {
          const S = p.r * 3.4;
          ((A.globalAlpha = 0.95),
            A.drawImage(GB(p.rgb), p.x - S, p.y - S, S * 2, S * 2));
        } else {
          const S = Math.atan2(p.vy, p.vx);
          (A.save(),
            A.translate(p.x, p.y),
            A.rotate(S),
            (A.globalAlpha = 0.9),
            A.drawImage(dt(p.rgb), -p.r * 5, -p.r * 1.5, p.r * 6.5, p.r * 3),
            A.restore(),
            O(A, r.white, p.x, p.y, p.r * 1.1, 1));
        }
    for (const p of e.arcs) {
      const S = p.t / p.max,
        D = 1 - S,
        Y = p.a - p.half,
        N = Y + p.half * 2 * Math.min(1, S * 2.2 + 0.3),
        R = p.R * (0.7 + 0.3 * S);
      ((A.fillStyle = `rgba(${p.rgb},${0.2 * D})`),
        A.beginPath(),
        A.moveTo(s.x, s.y + 10),
        A.arc(s.x, s.y + 10, R, Y, N),
        A.closePath(),
        A.fill(),
        (A.lineCap = "round"),
        (A.strokeStyle = `rgba(${p.rgb},${0.85 * D})`),
        (A.lineWidth = 50 * D + 8),
        A.beginPath(),
        A.arc(s.x, s.y + 10, R, Y, N),
        A.stroke(),
        (A.strokeStyle = `rgba(255,255,255,${0.95 * D})`),
        (A.lineWidth = 12 * D + 3),
        A.beginPath(),
        A.arc(s.x, s.y + 10, R, Y, N),
        A.stroke(),
        (A.lineCap = "butt"));
    }
    for (const p of e.allyArcs) {
      if (p.t < 0) continue;
      const S = p.t / p.max,
        D = 1 - S,
        Y = p.a - p.half,
        N = Y + p.half * 2 * Math.min(1, S * 2.2 + 0.3),
        R = p.R * (0.7 + 0.3 * S),
        q = p.ally.x,
        eA = p.ally.y + 10;
      ((A.fillStyle = `rgba(${p.rgb},${0.14 * D})`),
        A.beginPath(),
        A.moveTo(q, eA),
        A.arc(q, eA, R, Y, N),
        A.closePath(),
        A.fill(),
        (A.lineCap = "round"),
        (A.strokeStyle = `rgba(${p.rgb},${0.6 * D})`),
        (A.lineWidth = 34 * D + 6),
        A.beginPath(),
        A.arc(q, eA, R, Y, N),
        A.stroke(),
        (A.lineCap = "butt"));
    }
    for (const p of e.waves) {
      const S = 1 - p.r / p.max;
      ((A.strokeStyle = `rgba(${r.ice},${0.2 * S})`),
        (A.lineWidth = 34 * S + 6),
        A.beginPath(),
        A.arc(p.x, p.y, p.r, 0, M),
        A.stroke(),
        (A.strokeStyle = `rgba(255,255,255,${0.9 * S})`),
        (A.lineWidth = 3),
        A.stroke());
    }
    if (
      (e.fx.drawAdd(A),
      (A.globalCompositeOperation = "source-over"),
      e.fx.drawText(A),
      A.restore(),
      i > 0)
    ) {
      ((A.globalCompositeOperation = "lighter"), (A.globalAlpha = 0.15));
      const p = -Math.floor(Qt(B * 0.8 + g * 12, 512)),
        S = -Math.floor(Qt(E * 0.8 + g * 5, 512));
      for (let D = p; D < c; D += 512)
        for (let Y = S; Y < w; Y += 512) A.drawImage(this.fog, D, Y);
      for (const D of this.motes) {
        const Y = Qt(D.x - B * 0.7 + Math.sin(g * 0.6 + D.p) * 20, c),
          N = Qt(D.y - E * 0.7 - g * 14 * D.s, w);
        O(A, D.c, Y, N, 5 + D.s * 5, 0.35 + 0.3 * Math.sin(g * 2 + D.p));
      }
    }
    ((A.globalAlpha = 1), (A.globalCompositeOperation = "source-over"));
  }
  puffImg = null;
  postProcess(A, e, C, g) {
    const s = e.width,
      i = e.height;
    if (this.quality >= 2 && this.canFilter) {
      const I = Math.max(2, s >> 2),
        Q = Math.max(2, i >> 2);
      this.bloomA.c.width !== I &&
        ((this.bloomA.c.width = I),
        (this.bloomA.c.height = Q),
        (this.bloomB.c.width = I),
        (this.bloomB.c.height = Q));
      const n = this.bloomA.g,
        o = this.bloomB.g;
      ((n.filter = "none"),
        (n.globalCompositeOperation = "copy"),
        n.drawImage(e, 0, 0, I, Q),
        (o.filter = "blur(5px) contrast(1.6) brightness(0.95)"),
        (o.globalCompositeOperation = "copy"),
        o.drawImage(this.bloomA.c, 0, 0),
        A.save(),
        A.setTransform(1, 0, 0, 1, 0, 0),
        (A.globalCompositeOperation = "lighter"),
        (A.globalAlpha = 0.6),
        A.drawImage(this.bloomB.c, 0, 0, s, i),
        A.restore());
    }
    ((A.globalAlpha = 1), A.drawImage(this.vignette, 0, 0, c, w));
    const B = C.hero,
      E = 1 - B.hp / B.maxHp;
    (E > 0.6 &&
      C.state === "play" &&
      ((A.globalAlpha = (E - 0.6) * 0.9 * (0.6 + 0.4 * Math.sin(g * 6))),
      A.drawImage(this.vignette, 0, 0, c, w),
      (A.fillStyle = "rgba(255,0,40,.18)"),
      A.fillRect(0, 0, c, w),
      (A.globalAlpha = 1)),
      C.fx.flashA > 0.01 &&
        ((A.fillStyle = `rgba(${C.fx.flashRgb},${Math.min(0.5, C.fx.flashA)})`),
        A.fillRect(0, 0, c, w)));
  }
}
ig(FB, Po, Yo, qo, tr);
const TB = "dalmuri-save-v1",
  Tt = "dalmuri-run-v1",
  RB = "dalmuri-mp-v1",
  ws = () => ({
    name: "",
    coop: 0,
    coopWins: 0,
    race: 0,
    raceWins: 0,
    duelWins: 0,
    duelPlayed: 0,
  }),
  OA = 128;
function DB(t) {
  const A = [0.36, 0.5, 0.62][Math.max(0, Math.min(2, t))];
  return {
    s: A,
    lw: Math.round((c + OA * 2) * A),
    lh: Math.round((w + OA * 2) * A),
  };
}
const er = `#version 300 es
in vec2 aC;
uniform vec4 uRect;
uniform vec2 uSize;
void main() {
  vec2 p = uRect.xy + aC * uRect.zw;
  gl_Position = vec4(p / uSize * 2.0 - 1.0, 0.0, 1.0);
}`,
  Ce = `#version 300 es
precision highp float;
precision highp int;
out vec4 o;
`,
  Cr =
    Ce +
    `
uniform sampler2D uOcc;
void main() {
  vec2 p = floor(gl_FragCoord.xy);
  bool inside = texelFetch(uOcc, ivec2(p), 0).r > 0.5;
  vec2 far = vec2(-9999.0);
  o = vec4(inside ? p : far, inside ? far : p);
}`,
  gr =
    Ce +
    `
uniform sampler2D uTex;
uniform float uStep;
uniform vec2 uSize;
void main() {
  vec2 p = floor(gl_FragCoord.xy);
  vec4 best = texelFetch(uTex, ivec2(p), 0);
  float d0 = best.x < -1000.0 ? 1e9 : distance(p, best.xy);
  float d1 = best.z < -1000.0 ? 1e9 : distance(p, best.zw);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      vec2 q = p + vec2(float(i), float(j)) * uStep;
      if (q.x < 0.0 || q.y < 0.0 || q.x >= uSize.x || q.y >= uSize.y) continue;
      vec4 s = texelFetch(uTex, ivec2(q), 0);
      if (s.x > -1000.0) { float d = distance(p, s.xy); if (d < d0) { d0 = d; best.xy = s.xy; } }
      if (s.z > -1000.0) { float d = distance(p, s.zw); if (d < d1) { d1 = d; best.zw = s.zw; } }
    }
  }
  o = best;
}`,
  sr =
    Ce +
    `
uniform sampler2D uTex;
void main() {
  vec2 p = floor(gl_FragCoord.xy);
  vec4 s = texelFetch(uTex, ivec2(p), 0);
  float din = s.x < -1000.0 ? 99.0 : distance(p, s.xy);
  float dout = s.z < -1000.0 ? 99.0 : distance(p, s.zw);
  float sd = din > 0.0 ? din - 0.5 : -(dout - 0.5);
  o = vec4(clamp(sd, -40.0, 60.0), 0.0, 0.0, 1.0);
}`,
  ir =
    Ce +
    `
uniform sampler2D uSdf;
uniform sampler2D uAlb;
uniform vec4 uMap;
uniform vec2 uSize;
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec2 e = 1.0 / uSize;
  float sd = texture(uSdf, uv).r;
  float sx = texture(uSdf, uv + vec2(e.x, 0.0)).r - texture(uSdf, uv - vec2(e.x, 0.0)).r;
  float sy = texture(uSdf, uv + vec2(0.0, e.y)).r - texture(uSdf, uv - vec2(0.0, e.y)).r;
  vec2 g = vec2(sx, sy) * 0.5;
  float gm = length(g);
  vec2 dir = gm > 0.001 ? g / gm : vec2(0.0);
  vec2 su = (uv - uMap.zw) / uMap.xy;
  vec2 h = vec2(1.1) / (uSize * uMap.xy);
  float bx = lum(texture(uAlb, su + vec2(h.x, 0.0)).rgb) - lum(texture(uAlb, su - vec2(h.x, 0.0)).rgb);
  float by = lum(texture(uAlb, su + vec2(0.0, h.y)).rgb) - lum(texture(uAlb, su - vec2(0.0, h.y)).rgb);
  vec3 ng = normalize(vec3(-bx * 1.8, -by * 1.8, 1.0));
  float depth = clamp(-sd / 9.0, 0.0, 1.0);
  float inside = smoothstep(0.5, -1.5, sd);
  vec3 nb = normalize(vec3(dir * (1.0 - depth * 0.9), 0.45 + depth * 1.1) + vec3(-bx, -by, 0.0) * 0.8);
  vec3 n = normalize(mix(ng, nb, inside));
  o = vec4(n * 0.5 + 0.5, inside);
}`,
  Br =
    Ce +
    `
uniform sampler2D uSdf;
uniform sampler2D uNorm;
uniform vec2 uSize;
uniform vec4 uL;
uniform vec4 uC;
uniform vec4 uO;
uniform vec4 uD;
uniform int uSteps;
void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 dv = uL.xy - p;
  float dist = length(dv);
  float R = uL.w;
  if (dist >= R) discard;
  float spot = 1.0;
  if (uD.z > -1.5) {
    vec2 fd = dist > 0.5 ? -dv / dist : uD.xy;
    spot = smoothstep(uD.z, uD.z + uD.w, dot(fd, uD.xy));
    if (spot <= 0.0) discard;
  }
  vec2 uv = p / uSize;
  float x = dist / R;
  float att = 1.0 - x * x;
  att *= att;
  vec4 nt = texture(uNorm, uv);
  vec3 N = normalize(nt.xyz * 2.0 - 1.0);
  vec3 Lv = vec3(dv, uL.z);
  vec3 Ld = Lv / length(Lv);
  float ndl = clamp(max(dot(N, Ld), 0.0) / max(Ld.z, 0.25), 0.0, 2.0);
  float vis = 1.0;
  if (uO.w > 0.5 && dist > uO.x) {
    vec2 dir = dv / dist;
    float tEnd = dist - uO.x;
    float t = 1.0;
    bool own = texture(uSdf, uv).r < 0.0;
    for (int i = 0; i < 48; i++) {
      if (i >= uSteps || t >= tEnd) break;
      float s = texture(uSdf, (p + dir * t) / uSize).r;
      if (own) {
        if (s < 0.0) { t += max(-s, 1.0); continue; }
        own = false;
      }
      vis = min(vis, smoothstep(-1.0, 1.0, s * dist / (t * uC.w + 0.001)));
      if (vis < 0.004) break;
      t += max(abs(s) * 0.85, 1.0);
    }
  }
  float lumi = (ndl + uO.y * att) * att * spot;
  float spec = 0.0;
  if (nt.a > 0.02) {
    vec3 hv = normalize(Ld + vec3(0.0, 0.0, 1.0));
    spec = pow(max(dot(N, hv), 0.0), 24.0) * att * vis * nt.a * spot;
  }
  o = vec4(uC.rgb * lumi * vis, spec * dot(uC.rgb, vec3(0.3333)));
}`,
  Er =
    Ce +
    `
uniform sampler2D uAlb;
uniform sampler2D uLight;
uniform sampler2D uSdf;
uniform sampler2D uNorm;
uniform vec2 uSize;
uniform vec4 uMap;
uniform vec3 uAmb;
uniform int uView;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 alb = texture(uAlb, uv).rgb;
  vec2 lu = uv * uMap.xy + uMap.zw;
  vec4 lt = texture(uLight, lu);
  vec4 nt = texture(uNorm, lu);
  vec3 amb = uAmb + nt.a * vec3(0.05, 0.06, 0.1);
  float sdv = texture(uSdf, lu).r;
  float ao = sdv > 0.0 ? mix(0.55, 1.0, smoothstep(0.5, 9.0, sdv)) : 1.0;
  vec3 gi = textureLod(uLight, lu, 3.2).rgb;
  vec3 c = alb * alb * (amb * ao + lt.rgb + gi * 0.2 * ao) + lt.a * vec3(1.0, 0.93, 0.8) * 0.8;
  vec3 outc = sqrt(1.0 - exp(-c * 1.1));
  if (uView == 1) {
    outc = sqrt(1.0 - exp(-(amb + lt.rgb) * 0.3));
  } else if (uView == 2) {
    float sd = texture(uSdf, lu).r;
    float ring = 0.5 + 0.5 * cos(sd * 0.9);
    outc = sd < 0.0 ? vec3(1.0, 0.35, 0.25) * (0.55 + 0.45 * ring) : vec3(0.15, 0.5, 1.0) * (0.25 + 0.75 * ring) * exp(-sd * 0.035);
  } else if (uView == 3) {
    outc = nt.rgb;
  }
  o = vec4(outc, 1.0);
}`,
  Ir = [
    "uRect",
    "uSize",
    "uOcc",
    "uTex",
    "uStep",
    "uSdf",
    "uAlb",
    "uMap",
    "uNorm",
    "uL",
    "uC",
    "uO",
    "uD",
    "uSteps",
    "uLight",
    "uAmb",
    "uView",
  ];
class Lg {
  canvas = document.createElement("canvas");
  lost = !1;
  lw = 0;
  lh = 0;
  s = 0.5;
  gl;
  progs = {};
  tex = {};
  fbo = {};
  cw = 0;
  ch = 0;
  static create() {
    try {
      const A = new Lg();
      return A.lost ? null : A;
    } catch (A) {
      return (console.warn("LIT init", A), null);
    }
  }
  constructor() {
    const A = this.canvas.getContext("webgl2", {
      alpha: !1,
      antialias: !1,
      depth: !1,
      stencil: !1,
      premultipliedAlpha: !1,
      powerPreference: "high-performance",
    });
    if (!A) {
      this.lost = !0;
      return;
    }
    if (
      ((this.gl = A),
      !A.getExtension("EXT_color_buffer_float") &&
        !A.getExtension("EXT_color_buffer_half_float"))
    ) {
      this.lost = !0;
      return;
    }
    this.canvas.addEventListener("webglcontextlost", (s) => {
      (s.preventDefault(), (this.lost = !0));
    });
    const e = A.createVertexArray();
    A.bindVertexArray(e);
    const C = A.createBuffer();
    (A.bindBuffer(A.ARRAY_BUFFER, C),
      A.bufferData(
        A.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        A.STATIC_DRAW,
      ),
      A.enableVertexAttribArray(0),
      A.vertexAttribPointer(0, 2, A.FLOAT, !1, 0, 0));
    const g = { init: Cr, step: gr, sdf: sr, norm: ir, light: Br, comp: Er };
    for (const s of Object.keys(g)) {
      const i = this.link(g[s]);
      if (!i) {
        this.lost = !0;
        return;
      }
      const B = {};
      for (const E of Ir) B[E] = A.getUniformLocation(i, E);
      this.progs[s] = { p: i, u: B };
    }
  }
  link(A) {
    const e = this.gl,
      C = (s, i) => {
        const B = e.createShader(s);
        return (
          e.shaderSource(B, i),
          e.compileShader(B),
          e.getShaderParameter(B, e.COMPILE_STATUS) ||
            console.error("LIT shader", e.getShaderInfoLog(B)),
          B
        );
      },
      g = e.createProgram();
    return (
      e.attachShader(g, C(e.VERTEX_SHADER, er)),
      e.attachShader(g, C(e.FRAGMENT_SHADER, A)),
      e.bindAttribLocation(g, 0, "aC"),
      e.linkProgram(g),
      e.getProgramParameter(g, e.LINK_STATUS)
        ? g
        : (console.error("LIT link", e.getProgramInfoLog(g)), null)
    );
  }
  target(A, e, C, g, s, i = !0, B = !1) {
    const E = this.gl;
    (this.tex[A] && E.deleteTexture(this.tex[A]),
      this.fbo[A] && E.deleteFramebuffer(this.fbo[A]));
    const I = E.createTexture();
    (E.bindTexture(E.TEXTURE_2D, I),
      g
        ? E.texImage2D(
            E.TEXTURE_2D,
            0,
            E.RGBA16F,
            e,
            C,
            0,
            E.RGBA,
            E.HALF_FLOAT,
            null,
          )
        : E.texImage2D(
            E.TEXTURE_2D,
            0,
            E.RGBA8,
            e,
            C,
            0,
            E.RGBA,
            E.UNSIGNED_BYTE,
            null,
          ));
    const Q = s ? E.LINEAR : E.NEAREST;
    if (
      (E.texParameteri(
        E.TEXTURE_2D,
        E.TEXTURE_MIN_FILTER,
        B ? E.LINEAR_MIPMAP_LINEAR : Q,
      ),
      E.texParameteri(E.TEXTURE_2D, E.TEXTURE_MAG_FILTER, Q),
      E.texParameteri(E.TEXTURE_2D, E.TEXTURE_WRAP_S, E.CLAMP_TO_EDGE),
      E.texParameteri(E.TEXTURE_2D, E.TEXTURE_WRAP_T, E.CLAMP_TO_EDGE),
      (this.tex[A] = I),
      !i)
    )
      return;
    const n = E.createFramebuffer();
    (E.bindFramebuffer(E.FRAMEBUFFER, n),
      E.framebufferTexture2D(
        E.FRAMEBUFFER,
        E.COLOR_ATTACHMENT0,
        E.TEXTURE_2D,
        I,
        0,
      ),
      E.checkFramebufferStatus(E.FRAMEBUFFER) !== E.FRAMEBUFFER_COMPLETE &&
        (this.lost = !0),
      (this.fbo[A] = n));
  }
  ensure(A, e, C, g, s) {
    ((A !== this.cw || e !== this.ch) &&
      ((this.cw = A),
      (this.ch = e),
      (this.canvas.width = A),
      (this.canvas.height = e),
      this.target("alb", A, e, !1, !0, !1)),
      (C !== this.lw || g !== this.lh) &&
        ((this.lw = C),
        (this.lh = g),
        (this.s = s),
        this.target("occ", C, g, !1, !1, !1),
        this.target("a", C, g, !0, !1),
        this.target("b", C, g, !0, !1),
        this.target("sdf", C, g, !0, !0),
        this.target("norm", C, g, !1, !0),
        this.target("light", C, g, !0, !0, !0, !0)));
  }
  upload(A, e) {
    const C = this.gl;
    (C.bindTexture(C.TEXTURE_2D, this.tex[A]),
      C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL, !0),
      C.texSubImage2D(C.TEXTURE_2D, 0, 0, 0, C.RGBA, C.UNSIGNED_BYTE, e));
  }
  bind(A, e, C) {
    const g = this.gl;
    (g.bindFramebuffer(g.FRAMEBUFFER, A ? this.fbo[A] : null),
      g.viewport(0, 0, e, C));
  }
  use(A, e, C, g = [], s) {
    const i = this.gl,
      B = this.progs[A];
    (i.useProgram(B.p),
      g.forEach(([I, Q], n) => {
        (i.activeTexture(i.TEXTURE0 + n),
          i.bindTexture(i.TEXTURE_2D, this.tex[Q]),
          i.uniform1i(B.u[I], n));
      }));
    const E = s ?? [e / 2, C / 2, e / 2, C / 2];
    return (
      i.uniform4f(B.u.uRect, E[0], E[1], E[2], E[3]),
      i.uniform2f(B.u.uSize, e, C),
      B
    );
  }
  render(A, e, C, g, s, i, B) {
    const E = this.gl,
      I = DB(B);
    if ((this.ensure(A.width, A.height, I.lw, I.lh, I.s), this.lost)) return;
    const { lw: Q, lh: n, s: o } = this;
    (E.disable(E.BLEND), this.upload("alb", A), this.upload("occ", e));
    const l = () => E.drawArrays(E.TRIANGLE_STRIP, 0, 4);
    (this.bind("a", Q, n), this.use("init", Q, n, [["uOcc", "occ"]]), l());
    let a = "a",
      h = "b";
    for (const T of [32, 16, 8, 4, 2, 1]) {
      this.bind(h, Q, n);
      const P = this.use("step", Q, n, [["uTex", a]]);
      (E.uniform1f(P.u.uStep, T), l(), ([a, h] = [h, a]));
    }
    (this.bind("sdf", Q, n), this.use("sdf", Q, n, [["uTex", a]]), l());
    const y = (c * o) / Q,
      m = (w * o) / n,
      b = (OA * o) / Q,
      v = (OA * o) / n;
    this.bind("norm", Q, n);
    const d = this.use("norm", Q, n, [
      ["uSdf", "sdf"],
      ["uAlb", "alb"],
    ]);
    (E.uniform4f(d.u.uMap, y, m, b, v),
      l(),
      this.bind("light", Q, n),
      E.clearColor(0, 0, 0, 0),
      E.clear(E.COLOR_BUFFER_BIT),
      E.enable(E.BLEND),
      E.blendFunc(E.ONE, E.ONE));
    const k = this.use("light", Q, n, [
      ["uSdf", "sdf"],
      ["uNorm", "norm"],
    ]);
    E.uniform1i(k.u.uSteps, i);
    for (const T of C) {
      const P = (T.x + OA) * o,
        K = n - (T.y + OA) * o,
        p = T.r * o;
      (E.uniform4f(k.u.uRect, P, K, p, p),
        E.uniform4f(k.u.uL, P, K, T.z * o, p),
        E.uniform4f(k.u.uC, T.c[0], T.c[1], T.c[2], Math.max(0.5, T.size * o)),
        E.uniform4f(k.u.uO, T.ign * o, T.haze, 0, T.shadow ? 1 : 0),
        T.cone
          ? E.uniform4f(k.u.uD, T.cone[0], -T.cone[1], T.cone[2], T.cone[3])
          : E.uniform4f(k.u.uD, 0, 0, -2, 0),
        l());
    }
    (E.disable(E.BLEND),
      E.bindTexture(E.TEXTURE_2D, this.tex.light),
      E.generateMipmap(E.TEXTURE_2D),
      this.bind(null, this.cw, this.ch));
    const x = this.use("comp", this.cw, this.ch, [
      ["uAlb", "alb"],
      ["uLight", "light"],
      ["uSdf", "sdf"],
      ["uNorm", "norm"],
    ]);
    (E.uniform4f(x.u.uMap, y, m, b, v),
      E.uniform3f(x.u.uAmb, g[0], g[1], g[2]),
      E.uniform1i(x.u.uView, s),
      l());
  }
}
const Ms = new Map();
function BA(t) {
  let A = Ms.get(t);
  if (!A) {
    const e = t.split(",").map((C) => Math.pow(Number(C) / 255, 2));
    Ms.set(t, (A = [e[0] || 0, e[1] || 0, e[2] || 0]));
  }
  return A;
}
const Qr = {
    skull: { rad: 220, k: 1.5, rgb: r.fire },
    mage: { rad: 210, k: 1.4, rgb: r.violet },
    ghost: { rad: 200, k: 1.2, rgb: r.cyan },
    golem: { rad: 300, k: 1.9, rgb: r.fire },
    king: { rad: 360, k: 1.6, rgb: r.green },
    queen: { rad: 350, k: 1.6, rgb: r.pink },
  },
  nr = [14, 26, 38],
  or = [20, 30, 40];
class rr {
  gl;
  view = 0;
  lights = 0;
  casters = 0;
  occ = G(8, 8);
  sil = new WeakMap();
  constructor() {
    this.gl = Lg.create();
  }
  get ok() {
    return !!this.gl && !this.gl.lost;
  }
  silhouette(A) {
    let e = this.sil.get(A);
    if (!e) {
      const C = G(A.width, A.height);
      (C.g.drawImage(A, 0, 0),
        (C.g.globalCompositeOperation = "source-in"),
        (C.g.fillStyle = "#fff"),
        C.g.fillRect(0, 0, A.width, A.height),
        this.sil.set(A, (e = C.c)));
    }
    return e;
  }
  drawOccluders(A, e, C, g, s, i, B) {
    const E = this.occ;
    (E.c.width !== i || E.c.height !== B) &&
      ((E.c.width = i), (E.c.height = B));
    const I = E.g;
    (I.setTransform(1, 0, 0, 1, 0, 0),
      (I.globalCompositeOperation = "source-over"),
      (I.globalAlpha = 1),
      (I.fillStyle = "#000"),
      I.fillRect(0, 0, i, B));
    const Q = e.zoom;
    (I.setTransform(
      s * Q,
      0,
      0,
      s * Q,
      (OA + c / 2) * s - C * s * Q,
      (OA + w / 2) * s - g * s * Q,
    ),
      (I.fillStyle = "#fff"));
    const n = (c / 2 + OA + 120) / Q,
      o = (w / 2 + OA + 160) / Q;
    let l = 0;
    for (const m of e.enemies) {
      if (
        m.dead ||
        m.fly ||
        m.type === "ghost" ||
        Math.abs(m.x - C) > n ||
        Math.abs(m.y - g) > o
      )
        continue;
      const b = gA[m.type].size,
        v = Math.sin(m.t * 8 + m.phase) * 0.05,
        d = m.y + (m.type === "bat" ? -6 : 0),
        k = b * (1 - v),
        x = b * (1 + v),
        T =
          A.sprites[m.type].frames[m.face > 0 ? 0 : 1][
            Math.floor(m.t * (m.type === "bat" ? 9 : 4)) % 2
          ];
      (I.drawImage(
        this.silhouette(T),
        m.x - k / 2,
        d - b * 0.54 * (1 + v),
        k,
        x,
      ),
        l++);
    }
    for (const m of A.others) {
      if (Math.abs(m.x - C) > n || Math.abs(m.y - g) > o) continue;
      const b = this.silhouette(A.decor[m.kind]);
      (I.drawImage(b, m.x - b.width / 2, m.y - b.height + 10), l++);
    }
    const a = e.hero,
      h = e.car;
    !(e.state === "dead" && e.endT > 0.1) &&
      !h?.occ &&
      (I.beginPath(),
      I.ellipse(a.x, a.y + 36, 20, 14, 0, 0, M),
      I.ellipse(a.x, a.y + 4, 15, 28, 0, 0, M),
      I.fill(),
      l++);
    const y = QB();
    if (
      h &&
      y &&
      h.born > 0.4 &&
      h.airH < 24 &&
      Math.abs(h.x - C) < n + 120 &&
      Math.abs(h.y - g) < o + 120
    ) {
      const m = EA * (1 + (1 - h.born) * 0.5);
      (I.save(),
        I.translate(h.x, h.y),
        I.rotate(h.ang - Math.PI / 2),
        I.drawImage(y.sil, (-tC * m) / 2, -72.5 * m, tC * m, bg * m),
        I.restore(),
        l++);
    }
    this.casters = l;
  }
  gather(A, e, C, g, s, i) {
    const B = e.zoom,
      E = [],
      I = [],
      Q = (d, k, x, T, P, K, p, S, D, Y, N = 0, R) => {
        const q = (k - C) * B + c / 2,
          eA = (x - g) * B + w / 2,
          tA = P * B;
        q < -OA - tA ||
          q > c + OA + tA ||
          eA < -OA - tA ||
          eA > w + OA + tA ||
          d.push({
            x: q,
            y: eA,
            z: T * B,
            r: tA,
            c: [K[0] * p, K[1] * p, K[2] * p],
            size: S * B,
            ign: D * B,
            shadow: Y,
            haze: N,
            cone: R,
          });
      },
      n = e.hero,
      o = e.car,
      l = !!o?.occ,
      a =
        1 +
        0.05 * Math.sin(s * 9) +
        0.04 * Math.sin(s * 23.7 + 1.3) +
        0.03 * Math.sin(s * 41),
      h = l && o ? o.airH : 0;
    (l
      ? Q(
          E,
          n.x,
          n.y - h * Mg,
          110 + h,
          360 * (0.97 + 0.03 * a),
          [1, 0.7, 0.4],
          0.46 * a,
          22,
          110 + h * rs,
          !0,
          0.35,
        )
      : Q(
          E,
          n.x,
          n.y + 4,
          90,
          700 * (0.97 + 0.03 * a),
          [1, 0.7, 0.4],
          1.15 * a,
          22,
          44,
          !0,
          0.5,
        ),
      o && o.born > 0.3 && this.carLights(Q, E, I, o, s),
      n.parryT > 0 &&
        Q(
          E,
          n.x,
          n.y + 4,
          70,
          460,
          BA(e.bag.maker ? r.gold : r.white),
          3 * Math.min(1, n.parryT / e.parryDur) + 0.6,
          16,
          44,
          !0,
        ),
      n.dashT > 0 && Q(E, n.x, n.y + 10, 40, 260, BA(r.cyan), 1.8, 10, 40, !0));
    for (const d of e.shots)
      Q(
        E,
        d.x,
        d.y,
        36,
        d.hostile ? 150 : 170 + d.r * 8,
        BA(d.rgb),
        d.hostile ? 1.8 : 2.3,
        5,
        14,
        !0,
      );
    for (const d of e.blades)
      Q(E, d.x, d.y, 40, 190, BA(r.cyan), 1.5, 6, 14, !0);
    for (const d of e.enemies) {
      const k = Qr[d.type];
      !k ||
        d.dead ||
        Q(
          E,
          d.x,
          d.y - 4,
          gA[d.type].size * 0.5,
          k.rad,
          BA(k.rgb),
          k.k * (1 + 0.1 * Math.sin(d.t * 11 + d.phase)),
          8,
          d.r + 8,
          !0,
        );
    }
    for (const d of e.strikes) {
      if (d.t < 0) continue;
      const k = d.rgb || (d.kind === "meteor" ? r.fire : r.green);
      if (
        (Q(
          E,
          d.x,
          d.y,
          30,
          d.r * 2,
          BA(k),
          0.9 + 0.4 * Math.sin(s * 20),
          14,
          10,
          !1,
        ),
        d.kind === "meteor" && d.t > 0.2)
      ) {
        const x = (d.t - 0.2) / (d.delay - 0.2);
        Q(
          E,
          d.x + 420 * (1 - x),
          d.y - 760 * (1 - x),
          120,
          520,
          BA(r.fire),
          3.4,
          12,
          20,
          !0,
        );
      }
    }
    for (const d of e.zones) {
      const k = d.kind === "fire",
        x =
          Math.min(1, d.life / 0.7) *
          Math.min(1, (d.max - d.life) / 0.25 + 0.25),
        T = 0.78 + 0.22 * Math.sin(s * (k ? 13 : 24) + d.x * 0.05);
      Q(
        E,
        d.x,
        d.y,
        28,
        d.r * 2.1,
        BA(k ? r.fire : r.cyan),
        2 * x * T,
        10,
        12,
        !0,
      );
    }
    for (const d of e.waves)
      Q(
        E,
        d.x,
        d.y,
        50,
        d.r * 1.15 + 80,
        BA(r.ice),
        3.2 * (1 - d.r / d.max) + 0.2,
        20,
        30,
        !0,
      );
    for (const d of e.arcs) {
      const k = d.t / d.max;
      Q(
        E,
        n.x + Math.cos(d.a) * d.R * 0.6,
        n.y + 10 + Math.sin(d.a) * d.R * 0.6,
        40,
        280,
        BA(d.rgb),
        3 * (1 - k),
        14,
        20,
        !0,
      );
    }
    for (const d of e.bombs) {
      const k = Rg(d);
      Q(E, k.x, k.y, 40, 230, BA(r.violet), 2.4, 8, 14, !0);
    }
    for (const d of e.shrooms)
      Q(
        I,
        d.x,
        d.y - 10,
        24,
        190,
        BA(r.pink),
        1.4 + 0.3 * Math.sin(d.t * 3),
        10,
        0,
        !1,
      );
    for (const d of e.nodes)
      Q(I, d.x, d.y - 12, 26, 130, BA(bA[d.id].rgb), 1.2, 8, 0, !1);
    for (const d of e.drops)
      Q(I, d.x, d.y, 18, 80, BA(bA[d.id].rgb), 1.1, 6, 0, !1);
    for (const d of e.gems)
      Q(
        I,
        d.x,
        d.y,
        18,
        d.heart ? 110 : d.coin ? 70 : 90,
        BA(d.heart ? r.red : d.coin ? r.gold : d.rgb),
        1.2,
        6,
        0,
        !1,
      );
    for (const d of A.others)
      d.kind === "crystal"
        ? Q(E, d.x, d.y - 38, 52, 250, BA("90,190,255"), 1.5, 14, 30, !0, 0.2)
        : d.kind === "mushroom" &&
          Q(I, d.x, d.y - 20, 26, 150, BA(r.pink), 1.1, 8, 0, !1);
    const y = (n.x - C) * B + c / 2,
      m = (n.y - g) * B + w / 2,
      b = (d) => Math.hypot(d.x - y, d.y - m);
    I.sort((d, k) => b(d) - b(k));
    const v = nr[i];
    return (
      E.sort(
        (d, k) =>
          k.r * (k.c[0] + k.c[1] + k.c[2]) - d.r * (d.c[0] + d.c[1] + d.c[2]),
      ),
      E.slice(0, v).concat(
        I.slice(0, Math.max(6, v - Math.min(E.length, v) + 8)),
      )
    );
  }
  carLights(A, e, C, g, s) {
    if (g.wreck) {
      const Q = Math.max(0.25, 1 - g.wreckT / 16),
        n = 0.8 + 0.2 * Math.sin(s * 17) + 0.12 * Math.sin(s * 31 + 1);
      A(e, g.x, g.y - 6, 34, 330, BA(r.fire), 1.8 * Q * n, 24, 90, !0, 0.3);
      return;
    }
    const i = Math.cos(g.ang),
      B = Math.sin(g.ang),
      E = 0.55 + 0.45 * g.born,
      I = g.airH;
    if (g.lamps)
      for (const [Q, n] of Ag) {
        const o = DA(g, Q, n);
        A(
          e,
          o.x,
          o.y,
          90 + I,
          780 * (1 + 0.5 * g.beamK),
          [1, 0.93, 0.74],
          2.1 * E * (1 + 1.2 * g.beamK),
          12,
          34 + I * rs,
          !0,
          0.32,
          [i, B, 0.8, 0.17],
        );
      }
    if (g.heat > 0.05 && g.art && g.art !== "beam") {
      const Q = DA(g, 0, 0);
      A(
        C,
        Q.x,
        Q.y,
        30 + I,
        240 + 160 * g.heat,
        BA(CA[Math.max(0, g.artLv - 1)]),
        1.7 * g.heat,
        18,
        0,
        !1,
      );
    }
    if (g.boostK > 0.05) {
      const Q = DA(g, -64 * EA, 0);
      A(
        C,
        Q.x,
        Q.y,
        24 + I,
        260 + 120 * g.boostK,
        BA(CA[Math.max(0, g.boostLv - 1)]),
        2.2 * g.boostK * E,
        14,
        0,
        !1,
      );
    }
    for (const [Q, n] of vt) {
      const o = DA(g, Q, n),
        l = (g.lamps ? 0.5 : 0.2) + 2.2 * g.brake;
      A(
        C,
        o.x,
        o.y,
        16 + I,
        150 + 120 * g.brake,
        BA("255,36,28"),
        l * E,
        6,
        0,
        !1,
        0,
        [-i, -B, 0.05, 0.55],
      );
    }
  }
  carGlow(A, e, C, g) {
    const s = e.car;
    if (!s || s.wreck || s.born < 0.3) return;
    const i = e.zoom,
      B = (I) => (I - C) * i + c / 2,
      E = (I) => (I - g) * i + w / 2;
    if ((A.save(), (A.globalCompositeOperation = "lighter"), s.lamps))
      for (const [I, Q] of Ag) {
        const n = DA(s, I, Q);
        O(A, "255,244,205", B(n.x), E(n.y), 28 * i, 0.7 * s.born);
      }
    for (const [I, Q] of vt) {
      const n = DA(s, I, Q);
      O(
        A,
        r.red,
        B(n.x),
        E(n.y),
        (20 + 30 * s.brake) * i,
        (0.3 + 0.55 * s.brake) * s.born,
      );
    }
    if (s.boostK > 0.05) {
      const I = DA(s, -62 * EA, 0);
      O(
        A,
        CA[Math.max(0, s.boostLv - 1)],
        B(I.x),
        E(I.y),
        (60 + 50 * s.boostK) * i,
        0.8 * s.boostK,
      );
    }
    if (s.beamK > 0.04) {
      const I = DA(s, 60 * EA, 0);
      O(
        A,
        "255,244,205",
        B(I.x),
        E(I.y),
        (50 + 90 * s.beamK) * i,
        0.7 * s.beamK,
      );
    }
    (A.restore(),
      s.beam &&
        (A.save(),
        A.translate(c / 2, w / 2),
        A.scale(i, i),
        A.translate(-C, -g),
        MB(A, s.beam),
        A.restore()));
  }
  apply(A, e, C, g, s, i, B) {
    const E = this.gl;
    if (!E || E.lost) return !1;
    const I = Math.max(0, Math.min(2, B)),
      Q = DB(I),
      n = g.cam.x + s.x,
      o = g.cam.y + s.y;
    this.drawOccluders(C, g, n, o, Q.s, Q.lw, Q.lh);
    const l = this.gather(C, g, n, o, i, I),
      a = [0.085, 0.085, 0.17];
    if (g.fx.flashA > 0.01) {
      const h = BA(g.fx.flashRgb),
        y = Math.min(0.5, g.fx.flashA) * 0.9;
      ((a[0] += h[0] * y), (a[1] += h[1] * y), (a[2] += h[2] * y));
    }
    return (
      E.render(e, this.occ.c, l, a, this.view, or[I], I),
      E.lost
        ? !1
        : ((this.lights = l.length),
          A.save(),
          A.setTransform(1, 0, 0, 1, 0, 0),
          (A.globalCompositeOperation = "copy"),
          (A.globalAlpha = 1),
          A.drawImage(E.canvas, 0, 0),
          A.restore(),
          this.carGlow(A, g, n, o),
          !0)
    );
  }
}
function ar() {
  this.lockT > 0 ||
    (this.world.reroll()
      ? (this.sel = 0)
      : (this.snd.play("click"), (this.rerollFail = 1.4)));
}
function lr() {
  const t = this.world.cine;
  t && t.t > 0.8 && (t.t = t.dur);
}
function cr() {
  ((this.scene = "play"),
    (this.menu = "main"),
    (this.armed = ""),
    (this.newBest = !1),
    (this.runActive = !0),
    (this.bench = ye()),
    (this.saveT = 0),
    (this.lockT = 0),
    (this.blessT = 0),
    (this.clear = null),
    (this.story = null),
    this.fx.clear(),
    this.snd.stopMusic(),
    (this.snd.intensity = 0),
    this.snd.startMusic());
}
function hr() {
  if (this.loading) return;
  this.snd.init();
  const t = this.world;
  (t.endMulti(),
    (t.sword = SA("wood")),
    (t.perks = {}),
    (t.makerShield = !1),
    t.reset(Number(this.q.get("t") || 0), 1),
    (t.hero.weapons = { bolt: 2, blades: 1 }),
    (t.vendorT = 1e9),
    XI(),
    qI(t),
    this.q.has("god") && (t.hero.maxHp = t.hero.hp = 99999),
    (this.litRun = !0),
    (this.litQ = this.settings.quality),
    (this.litSum = this.litN = this.litSlow = 0),
    this.begin(),
    (this.runActive = !1),
    (this.litStat = { lights: 0, shadows: 0 }),
    this.light || (this.light = new rr()),
    (this.litOn = this.light.ok),
    this.litOn ||
      ((this.light = null),
      t.say(
        "이 컴퓨터에서는 빛 효과를 켤 수 없어요. 보통 화면으로 해요",
        r.gold,
      )));
}
function fr() {
  if (this.loading) return;
  ((this.litRun = !1), this.snd.init());
  const t = this.world;
  t.endMulti();
  const A =
    __RK.sf(this) ||
    L(Math.round(Number(this.q.get("floor") || 1)) || 1, 1, NA);
  ((t.sword = SA(this.q.get("sword") || this.inv.sword)),
    (t.perks = { ...this.inv.perks }),
    (t.makerShield = !!this.inv.dev && !!this.inv.mshield),
    t.reset(Number(this.q.get("t") || 0), A),
    __RK.fresh(t),
    this.syncVendors(),
    this.inv.dev && this.fillMats(),
    this.q.get("w") === "all" &&
      (t.hero.weapons = {
        bolt: 3,
        blades: 3,
        lightning: 3,
        meteor: 3,
        nova: 3,
      }),
    this.q.has("god") && (t.hero.maxHp = t.hero.hp = 99999),
    this.dropRun(),
    this.begin());
}
function dr() {
  if (this.loading || !this.run) return;
  let t = null;
  try {
    const e = JSON.parse(localStorage.getItem(Tt) || "null");
    Tg(e) && (t = e);
  } catch {}
  if (!t) {
    (this.dropRun(), this.say("저장된 판을 불러오지 못했어요"));
    return;
  }
  this.snd.init();
  const A = this.world;
  (A.endMulti(), (A.perks = { ...this.inv.perks }));
  try {
    (A.restore(t), __RK.restored(A));
  } catch {
    (A.reset(), this.dropRun(), this.say("저장된 판을 불러오지 못했어요"));
    return;
  }
  (this.syncVendors(), this.inv.dev && this.fillMats(), this.begin());
}
function ur() {
  ((this.menu = "start"), (this.armed = ""));
}
function pr() {
  ((this.menu = "main"), (this.armed = ""));
}
function mr() {
  if (!(this.run && !this.confirm("new"))) {
    if (!this.seenIntro && !this.q.has("autostart")) {
      this.playStory("intro", "run");
      return;
    }
    this.startRun();
  }
}
function br() {
  this.confirm("restart") && (this.litRun ? this.startLit() : this.startRun());
}
function yr() {
  ((this.scene = "bless"),
    (this.blessT = 0),
    (this.blessBurst = !1),
    (this.sel = 0),
    this.ufx.clear(),
    this.world.choices.length || this.world.rollChoices());
}
function vr() {
  if (!(this.lockT > 0 || !this.clear)) {
    if (this.mp?.mode === "coop") {
      this.mp.pressNext();
      return;
    }
    (this.begin(), this.mp && (this.runActive = !1));
  }
}
function kr() {
  (this.mp &&
    (this.mp.leave(),
    (this.mp = null),
    this.world.endMulti(),
    (this.leaveAsk = !1),
    (this.mpResult = null)),
    this.saveRun(),
    (this.runActive = !1),
    (this.litRun = !1),
    (this.scene = "title"),
    (this.menu = "main"),
    (this.armed = ""),
    (this.clear = null),
    (this.story = null),
    (this.codeOpen = !1),
    this.snd.stopMusic(),
    this.fx.clear());
}
function wr() {
  this.mp ||
    this.scene !== "play" ||
    this.world.state !== "play" ||
    ((this.scene = "pause"),
    (this.armed = ""),
    (this.pauseSaved = this.saveRun()));
}
function Mr() {
  ((this.scene = "play"), (this.armed = ""));
}
function xr(t) {
  this.lockT > 0 ||
    (this.world.choose(t),
    this.world.pending <= 0 ? (this.scene = "play") : (this.lockT = 0.5),
    (this.sel = 0));
}
function Sr(t, A, e) {
  if (this.cheat) return;
  const C = this.best;
  (t > C.floor ||
    (t === C.floor && (A > C.time || (A === C.time && e > C.kills)))) &&
    ((this.newBest = t > 1 || A > 5),
    (this.best = { floor: t, time: A, kills: e }),
    this.save());
}
function Fr(t, A, e) {
  const C = this.cheat
      ? { cash: 0, time: 0, bonus: 0 }
      : { cash: t, time: A, bonus: e },
    g = (__RK.cap(this, C), C.cash + C.time + C.bonus);
  ((this.gain = { ...C, total: g }), (this.inv.bank += g), this.save());
}
function Tr() {
  const t = this.world,
    A = t.floor;
  (this.mp || __RK.end(this, "clear"),
    this.mp ? this.mpMark(A, !1) : this.record(A, fA, t.hero.kills),
    this.pay(Math.floor(t.floorCash), Math.floor(fA / 10), A * 20),
    (this.clear = {
      floor: A,
      kills: t.hero.kills,
      lvl: t.hero.lvl,
      sword: t.sword.id,
      ...this.gain,
      next: A + 1,
    }),
    t.nextFloor(),
    __RK.fresh(t),
    this.mp
      ? ((this.mpCash += this.gain.total),
        this.mp.mode === "coop" && this.mp.ready.clear())
      : ((this.runActive = !0), this.saveRun()),
    this.snd.stopMusic(),
    (this.lockT = 0.8),
    (this.scene = "clear"));
}
function Rr() {
  const t = this.world;
  if (this.litRun) {
    ((this.runActive = !1),
      this.snd.stopMusic(),
      (this.lockT = 0.8),
      (this.scene = t.state === "dead" ? "over" : "win"));
    return;
  }
  if (t.state === "cleared") {
    this.finishFloor();
    return;
  }
  if (this.mp) {
    this.mp.mode === "race" ? this.finishRaceRun() : this.finishMulti();
    return;
  }
  const A = t.state === "won",
    e = Math.min(t.time, fA);
  (__RK.end(this, A ? "won" : "dead"),
    this.record(t.floor, e, t.hero.kills),
    this.pay(
      Math.floor(t.floorCash),
      Math.floor(e / 10),
      A ? t.floor * 20 + 300 : 0,
    ),
    (this.runActive = !1),
    this.snd.stopMusic(),
    (this.lockT = 0.8),
    A ? this.playStory("ending", "win") : (this.scene = "over"));
}
const Dr = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        back: pr,
        begin: cr,
        beginBless: yr,
        continueRun: dr,
        finish: Rr,
        finishFloor: Tr,
        newRun: mr,
        nextFloorGo: vr,
        openStart: ur,
        pause: wr,
        pay: Fr,
        pickCard: xr,
        record: Sr,
        reroll: ar,
        restart: br,
        resume: Mr,
        skipCine: lr,
        startLit: hr,
        startRun: fr,
        toTitle: kr,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  pe = {
    intro: [
      {
        art: "moon",
        lines: [
          "달무리가 뜨는 밤,",
          "하늘 끝까지 닿는 탑이 모습을 드러냈어요.",
        ],
      },
      {
        art: "tower",
        lines: [
          "탑의 꼭대기에 오르면",
          "단 하나의 소원을 이룰 수 있다고 해요.",
        ],
      },
      {
        art: "hero",
        lines: [
          "은빛 엘프는 마음속 소원 하나를 품고",
          "첫 번째 계단에 발을 올려요.",
        ],
      },
      {
        art: "spirit",
        lines: [
          "한 층마다 밤은 길고 괴물은 더 강해지지만,",
          "빛의 정령이 곁에서 힘을 빌려줄 거예요.",
        ],
      },
    ],
    ending: [
      {
        art: "top",
        lines: [
          "마지막 계단 끝,",
          "달무리가 가장 환하게 빛나는 탑의 꼭대기에 닿았어요.",
        ],
      },
      {
        art: "top",
        lines: [
          "은빛 엘프는 가만히 눈을 감고",
          "오래 품어 온 소원을 속삭여요.",
        ],
      },
      { art: "wish", lines: ["그녀의 소원이 빛으로 번져요…"] },
    ],
  },
  nt = (t) => 1 - Math.pow(1 - L(t, 0, 1), 3),
  Lr = (t, A) => 0.35 + (pe[t][A].lines.length - 1) * 0.7 + 0.7;
function mt(t, A, e = "#06031a", C = "#2b1566") {
  const g = t.createLinearGradient(0, 0, 0, w);
  (g.addColorStop(0, e),
    g.addColorStop(1, C),
    (t.fillStyle = g),
    t.fillRect(0, 0, c, w));
  for (let s = 0; s < 90; s++) {
    const i = J(s, 1, 7) * c,
      B = J(s, 2, 7) * w * 0.82,
      E = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(A * (0.8 + J(s, 3, 7) * 2) + s));
    t.fillStyle = `rgba(255,255,255,${E * (0.4 + J(s, 4, 7) * 0.6)})`;
    const I = 1 + J(s, 5, 7) * 1.8;
    t.fillRect(i, B, I, I);
  }
}
function bt(t, A, e, C, g, s = 1) {
  ((t.globalCompositeOperation = "lighter"),
    O(t, r.violet, A, e, C * 4.2, 0.4 * s),
    O(t, r.cyan, A, e, C * 2.6, 0.18 * s),
    (t.globalCompositeOperation = "source-over"));
  for (const [B, E] of [
    [1.9, 0.5],
    [2.6, 0.3],
    [3.4, 0.16],
  ])
    ((t.strokeStyle = `rgba(216,206,255,${E * (0.8 + 0.2 * Math.sin(g * 1.4 + B))})`),
      (t.lineWidth = 3 - B * 0.5),
      t.beginPath(),
      t.arc(A, e, C * B, 0, Math.PI * 2),
      t.stroke());
  const i = t.createRadialGradient(A - C * 0.3, e - C * 0.3, C * 0.1, A, e, C);
  (i.addColorStop(0, "#ffffff"),
    i.addColorStop(1, "#d9d0ff"),
    (t.fillStyle = i),
    t.beginPath(),
    t.arc(A, e, C, 0, Math.PI * 2),
    t.fill(),
    (t.fillStyle = "rgba(150,130,210,.35)"));
  for (const [B, E, I] of [
    [-0.3, 0.2, 0.2],
    [0.25, -0.25, 0.14],
    [0.2, 0.35, 0.1],
  ])
    (t.beginPath(),
      t.arc(A + B * C, e + E * C, I * C, 0, Math.PI * 2),
      t.fill());
}
function Cg(t, A, e, C, g) {
  const B = t.createLinearGradient(A - 120, 0, A + 120, 0);
  (B.addColorStop(0, "#150a38"),
    B.addColorStop(0.5, "#33206e"),
    B.addColorStop(1, "#150a38"),
    (t.fillStyle = B),
    t.beginPath(),
    t.moveTo(A - 120, e),
    t.lineTo(A - 44, C + 40),
    t.lineTo(A - 44 * 0.7, C + 20),
    t.lineTo(A, C - 20),
    t.lineTo(A + 44 * 0.7, C + 20),
    t.lineTo(A + 44, C + 40),
    t.lineTo(A + 120, e),
    t.closePath(),
    t.fill(),
    (t.strokeStyle = "rgba(190,170,255,.35)"),
    (t.lineWidth = 2),
    t.stroke());
  for (let E = 0; E < 9; E++) {
    const I = (E + 0.5) / 9,
      Q = UA(e - 30, C + 70, I),
      n = UA(120, 44, I) * 0.5;
    for (const o of [-1, 0, 1]) {
      if (o !== 0 && I > 0.7) continue;
      const l = 0.5 + 0.5 * Math.sin(g * 1.2 + E * 1.7 + o);
      ((t.fillStyle = `rgba(255,214,120,${0.25 + l * 0.6})`),
        t.fillRect(A + o * n * 0.6 - 4, Q - 7, 8, 14));
    }
  }
  ((t.globalCompositeOperation = "lighter"),
    O(t, r.gold, A, C - 20, 90, 0.6 + 0.2 * Math.sin(g * 2)),
    (t.globalCompositeOperation = "source-over"));
}
function re(t) {
  const A = t.createLinearGradient(0, w - 130, 0, w);
  (A.addColorStop(0, "rgba(10,5,30,0)"),
    A.addColorStop(0.5, "rgba(10,5,30,.8)"),
    A.addColorStop(1, "#05020f"),
    (t.fillStyle = A),
    t.fillRect(0, w - 130, c, 130));
}
function Jr(t, A, e, C, g) {
  const s = t.ufx;
  switch (e) {
    case "moon":
      (mt(A, C), bt(A, c / 2, 250 - nt(g) * 20, 92, C), re(A));
      break;
    case "tower":
      (mt(A, C),
        bt(A, c * 0.7, 190, 64, C, 0.8),
        Cg(A, c * 0.36, w + 10, 40 + (1 - nt(g)) * 60, C),
        re(A));
      break;
    case "hero":
      (mt(A, C),
        bt(A, c * 0.76, 170, 58, C, 0.8),
        Cg(A, c * 0.7, w + 10, 70, C),
        re(A),
        tt(t, A, 330, 640, 520, C));
      break;
    case "spirit":
      (mt(A, C),
        bt(A, c * 0.78, 160, 54, C, 0.7),
        re(A),
        tt(t, A, 300, 650, 540, C),
        SB(
          A,
          520 + Math.sin(C * 1.3) * 18,
          250 + Math.cos(C * 1.1) * 12,
          C,
          1.25,
        ));
      break;
    case "top": {
      (mt(A, C, "#0a0524", "#3a2080"), bt(A, c / 2, 190, 110, C, 1.2));
      const i = A.createLinearGradient(0, w - 190, 0, w);
      (i.addColorStop(0, "#2a1a62"),
        i.addColorStop(1, "#0a0524"),
        (A.fillStyle = i),
        A.beginPath(),
        A.ellipse(c / 2, w - 50, 520, 120, 0, 0, Math.PI * 2),
        A.fill(),
        (A.strokeStyle = "rgba(200,180,255,.5)"),
        (A.lineWidth = 2),
        A.stroke(),
        tt(t, A, c / 2, w - 100, 400, C));
      break;
    }
    case "wish": {
      (mt(A, C, "#0a0524", "#3a2080"),
        bt(A, c / 2, 190, 110, C, 1.3),
        tt(t, A, c / 2, w - 100, 400, C));
      const i = nt(g);
      ((A.globalCompositeOperation = "lighter"),
        O(A, r.white, c / 2, w * 0.45, 200 + i * 1500, 0.35 + i * 0.65),
        O(A, r.gold, c / 2, w * 0.45, 100 + i * 900, 0.4 + i * 0.4),
        (A.globalCompositeOperation = "source-over"));
      break;
    }
  }
  s.drawAdd(A);
}
function Or(t, A, e) {
  const C = t.story,
    g = pe[C.kind][C.i],
    s = C.t;
  Jr(t, A, g.art, e, s / 3);
  const i = A.createLinearGradient(0, w - 290, 0, w);
  (i.addColorStop(0, "rgba(2,1,14,0)"),
    i.addColorStop(0.45, "rgba(2,1,14,.55)"),
    i.addColorStop(1, "rgba(2,1,14,.74)"),
    (A.fillStyle = i),
    A.fillRect(0, w - 290, c, 290),
    g.lines.forEach((E, I) => {
      const Q = L((s - 0.35 - I * 0.7) / 0.7, 0, 1);
      Q <= 0 ||
        (A.save(),
        (A.globalAlpha = Q),
        z(
          A,
          E,
          c / 2,
          w - 168 + I * 54 + (1 - Q) * 12,
          g.lines.length > 1 ? 30 : 38,
          "#fff",
        ),
        A.restore());
    }));
  const B = pe[C.kind].length;
  for (let E = 0; E < B; E++)
    ((A.fillStyle = E === C.i ? "#ffe27a" : "rgba(255,255,255,.3)"),
      A.beginPath(),
      A.arc(
        c / 2 + (E - (B - 1) / 2) * 24,
        w - 54,
        E === C.i ? 6 : 4.5,
        0,
        Math.PI * 2,
      ),
      A.fill());
  (f(
    A,
    "Enter · 클릭으로 넘기기   Esc 건너뛰기",
    c - 24,
    w - 24,
    15,
    "#c9c2ff",
    "right",
    600,
  ),
    C.kind === "intro" &&
      C.i === 0 &&
      z(A, "달무리 서바이버", c / 2, 70, 34, "#d8d2ff"));
}
const LB = 1.9;
function Pr(t, A, e) {
  const C = t.blessT,
    g = nt(C / 0.5) * 0.82;
  ((A.fillStyle = `rgba(4,2,20,${g})`),
    A.fillRect(0, 0, c, w),
    A.save(),
    (A.globalAlpha = nt((C - 0.15) / 0.5)),
    tt(t, A, 214, 596, 470, e),
    A.restore());
  const s = L((C - 0.25) / 1.15, 0, 1),
    i = nt(s),
    B = UA(980, 392, i) + Math.sin(s * 7) * 46 * (1 - i),
    E = UA(-60, 300, i);
  (C > 0.25 &&
    (t.ufx.emit(
      B + (Math.random() - 0.5) * 16,
      E + (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 40,
      30 + Math.random() * 50,
      0.8,
      3 + Math.random() * 3,
      Math.random() < 0.5 ? r.gold : r.white,
      1,
      0,
    ),
    SB(A, B, E, e, 1.15, nt((C - 0.25) / 0.3))),
    C >= 1.4 &&
      !t.blessBurst &&
      ((t.blessBurst = !0),
      t.ufx.ring(392, 300, 20, 360, 0.8, r.gold, 7),
      t.ufx.ring(392, 300, 10, 240, 0.6, r.white, 5),
      t.ufx.burst(392, 300, r.gold, 46, 460, 0.9, 5),
      t.ufx.burst(392, 300, r.white, 18, 360, 0.6, 3, !0),
      t.snd.play("level")),
    t.ufx.drawAdd(A));
  const I = L((C - 1.35) / 0.4, 0, 1);
  if (I > 0) {
    (A.save(),
      (A.globalAlpha = I * L((LB - C) / 0.25 + 0.4, 0, 1)),
      A.translate(830, 300));
    const Q = 1 + (1 - nt(I)) * 0.3;
    (A.scale(Q, Q),
      (A.globalCompositeOperation = "lighter"),
      O(A, r.gold, 0, 0, 340, 0.5),
      (A.globalCompositeOperation = "source-over"),
      z(A, "정령의 축복", 0, 0, 88, "#fff3c0"),
      f(
        A,
        "빛의 정령이 새로운 힘을 내려 줘요",
        0,
        70,
        24,
        "#ffe9a8",
        "center",
        700,
      ),
      A.restore());
  }
}
function Ur(t, A, e) {
  const C = t.clear,
    g = SA(C.sword);
  ((A.fillStyle = "rgba(10,6,34,.86)"),
    A.fillRect(0, 0, c, w),
    tt(t, A, 230, 700, 520, e));
  const s = 840;
  (z(A, `${C.floor}층 클리어!`, s, 84, 66, "#ffe27a"),
    f(
      A,
      "밤을 버텨냈어요. 체력이 가득 차서 다음 층으로 올라가요",
      s,
      138,
      18,
      "#c9c2ff",
      "center",
      700,
    ),
    _(A, s - 270, 168, 540, 332, r.violet, 0.8));
  const i = (E, I, Q, n = "#fff") => {
    (f(A, E, s - 230, Q, 20, "#b9b0ff", "left", 700),
      f(A, I, s + 230, Q, 24, n, "right", 900));
  };
  (i("처치한 몬스터", `${C.kills}마리`, 208),
    i("도달 레벨", `Lv.${C.lvl}`, 252),
    i("쓰고 있는 칼", g.name, 296, `rgb(${g.rgb})`),
    Ct(A, g, s - 36, 296, 40, e),
    (A.fillStyle = "rgba(255,255,255,.12)"),
    A.fillRect(s - 230, 326, 460, 1),
    f(A, "이번 층에서 번 캐시", s - 230, 354, 18, "#ffe27a", "left", 800),
    f(A, `+${C.total}`, s + 230, 354, 32, "#ffe27a", "right", 900),
    f(
      A,
      `모은 금화 ${C.cash}  ·  생존 ${C.time}  ·  ${C.floor}층 보너스 ${C.bonus}`,
      s - 230,
      398,
      16,
      "#d8d2ff",
      "left",
      600,
    ),
    f(
      A,
      "무기 상인에게 칼을, 마법 상인에게 패시브를 살 때 써요",
      s - 230,
      426,
      15,
      "#9a92d8",
      "left",
      600,
    ),
    f(
      A,
      `다음은 ${C.next}층  ·  몬스터가 더 강해져요 (체력 +25%)`,
      s,
      468,
      17,
      "#ffb0b8",
      "center",
      800,
    ));
  const B = t.mp;
  if (B && B.mode === "race") {
    const E = B.raceRank();
    (V(
      t,
      A,
      s - 270,
      530,
      330,
      66,
      `${C.next}층으로 (Enter)`,
      () => t.nextFloorGo(),
      !0,
      26,
    ),
      V(t, A, s + 76, 530, 194, 66, "나가기", () => t.mpLeave(), !1, 21),
      f(
        A,
        `지금 ${E.total}명 중 ${E.rank}위  ·  각자 올라가요, 서로 기다리지 않아요`,
        s,
        626,
        17,
        "#9fe8ff",
        "center",
        800,
      ));
    return;
  }
  if (B) {
    const E = B.readyInfo();
    (V(
      t,
      A,
      s - 270,
      530,
      330,
      66,
      E.me ? "기다리는 중…" : `${C.next}층 준비 (Enter)`,
      () => t.nextFloorGo(),
      !E.me,
      25,
      { disabled: E.me },
    ),
      V(t, A, s + 76, 530, 194, 66, "나가기", () => t.mpLeave(), !1, 21),
      f(
        A,
        `준비 ${E.n}/${E.total}  ·  모두 준비하면 같이 올라가요`,
        s,
        622,
        17,
        "#9fe8ff",
        "center",
        800,
      ),
      f(
        A,
        B.players
          .map((I) => `${B.ready.has(I.slot) ? "✓" : "·"} ${I.name}`)
          .join("   "),
        s,
        650,
        15,
        "#c9c2ff",
        "center",
        700,
      ));
    return;
  }
  (V(
    t,
    A,
    s - 270,
    530,
    330,
    66,
    `${C.next}층으로 (Enter)`,
    () => t.nextFloorGo(),
    !0,
    26,
  ),
    V(t, A, s + 76, 530, 194, 66, "타이틀로", () => t.toTitle(), !1, 21),
    f(
      A,
      "타이틀로 나가도 '이어서 하기'로 다음 층부터 이어 할 수 있어요",
      s,
      630,
      15,
      "#9a92d8",
      "center",
      600,
    ));
}
function Vr(t, A, e, C, g) {
  const s = L(e / 0.7, 0, 1) * L((C - e) / 0.45, 0, 1);
  if (s <= 0) return;
  (t.save(),
    (t.globalAlpha = s),
    (t.globalCompositeOperation = "lighter"),
    O(t, r.violet, c / 2, 132, 420, 0.45),
    (t.globalCompositeOperation = "source-over"));
  const i = 1 + (1 - L((C - e) / 0.5, 0, 1)) * 0.2;
  (t.translate(c / 2, 132),
    t.scale(i, i),
    z(t, `${A}층`, 0, 0, 104, "#fff"),
    f(t, Kr[A - 1] || "", 0, 70, 26, "#d8d2ff", "center", 800),
    g > 0 &&
      f(
        t,
        `몬스터 체력이 1층보다 ${g}% 높아요`,
        0,
        108,
        19,
        "#ffb0b8",
        "center",
        800,
      ),
    t.restore());
}
const Kr = [
  "첫 번째 계단",
  "밤이 조금 더 깊어져요",
  "바람이 차가워져요",
  "달빛이 흔들려요",
  "탑의 한가운데예요",
  "괴물들이 거세게 몰려와요",
  "별빛마저 숨죽였어요",
  "꼭대기가 멀지 않았어요",
  "마지막 어둠이 내려앉아요",
  "소원이 기다리는 마지막 층",
];
function Yr(t) {
  ((this.settingsFrom = t),
    (this.scene = "settings"),
    (this.manualOpen = !1),
    (this.armed = ""),
    t === "title" && this.fx.clear());
}
function zr() {
  ((this.scene = this.settingsFrom === "pause" ? "pause" : "title"),
    (this.armed = ""),
    (this.codeOpen = !1),
    (this.manualOpen = !1));
}
function Hr() {
  this.playStory("intro", "settings");
}
function Wr() {
  ((this.codeOpen = !0), (this.codeText = ""), (this.codeMsg.t = 0));
}
function Nr() {
  this.codeOpen = !1;
}
function Xr() {
  const t = this.codeText.trim();
  if (t)
    if (((this.codeText = ""), t === "7325")) {
      const A = !this.inv.dev;
      if ((QE(this.inv), A)) {
        ((this.inv.sword = wt.id), (this.inv.mshield = !0));
        const e = this.world;
        (this.runActive &&
          e.state === "play" &&
          ((e.sword = wt), (e.bag.maker = !0)),
          this.patchRun((C) => {
            ((C.sword = wt.id), (C.bag = { ..._s(C.bag), maker: !0 }));
          }));
      }
      (this.fillMats(),
        this.save(),
        this.syncVendors(),
        this.snd.play("level"),
        (this.codeOpen = !1),
        (this.codeMsg = {
          text: A
            ? `제작자의 검·방패와 칼·패시브 전부, 재료 ${$A}개씩, 캐시 ${VC.toLocaleString("ko-KR")}를 받았어요!`
            : `캐시와 재료(${$A}개씩)를 가득 채웠어요`,
          t: 5,
          ok: !0,
        }));
    } else
      (this.snd.play("click"),
        (this.codeMsg = {
          text: "알 수 없는 코드예요. 다시 확인해 주세요",
          t: 3,
          ok: !1,
        }));
}
function qr(t) {
  const A = t.code;
  A === "Escape"
    ? this.closeCode()
    : A === "Enter" || A === "NumpadEnter"
      ? t.repeat || this.submitCode()
      : A === "Backspace"
        ? (t.preventDefault(),
          (this.codeText = this.codeText.slice(0, -1)),
          (this.codeMsg.t = 0))
        : !t.repeat &&
          !t.ctrlKey &&
          !t.metaKey &&
          /^[0-9A-Za-z]$/.test(t.key) &&
          this.codeText.length < 12 &&
          ((this.codeText += t.key.toUpperCase()), (this.codeMsg.t = 0));
}
function Gr() {
  for (const t of dA) this.world.bag.mats[t] = $A;
}
function jr(t) {
  try {
    const A = JSON.parse(localStorage.getItem(Tt) || "null");
    if (!Tg(A)) return;
    (t(A), localStorage.setItem(Tt, JSON.stringify(A)));
  } catch {}
}
function Zr() {
  const t = this.world;
  ((t.canWitch = !0), (t.canSmith = !0));
}
function _r(t, A) {
  ((this.story = { kind: t, i: 0, t: 0, after: A }),
    (this.scene = "story"),
    (this.armed = ""),
    this.snd.init(),
    this.ufx.clear());
}
function $r() {
  const t = this.story;
  if (!t || t.t < 0.5) return;
  const A = Lr(t.kind, t.i);
  if (t.t < A) {
    t.t = A;
    return;
  }
  (t.i++,
    (t.t = 0),
    this.ufx.clear(),
    this.snd.play("click"),
    t.i >= pe[t.kind].length
      ? this.endStory()
      : pe[t.kind][t.i].art === "wish" && this.snd.play("win"));
}
function Aa() {
  const t = this.story;
  ((this.story = null),
    this.ufx.clear(),
    t &&
      (t.kind === "intro" &&
        !this.seenIntro &&
        ((this.seenIntro = !0), this.save()),
      t.after === "run"
        ? this.startRun()
        : t.after === "settings"
          ? (this.scene = "settings")
          : t.after === "mpend"
            ? ((this.scene = "mpend"), (this.lockT = 0.6))
            : ((this.scene = "win"), (this.lockT = 0.6))));
}
function ta(t) {
  return this.inv.buys.includes(t);
}
function ea(t) {
  return this.settings[t] && this.owns(t);
}
function Ca(t) {
  const A = qs(t);
  if (!(!A || this.owns(t))) {
    if (this.inv.bank < A.price) {
      (this.snd.play("click"),
        (this.gadgetMsg = {
          id: t,
          text: `캐시가 ${(A.price - this.inv.bank).toLocaleString("ko-KR")} 모자라요`,
          t: 2.8,
          ok: !1,
        }));
      return;
    }
    ((this.inv.bank -= A.price),
      this.inv.buys.push(t),
      (this.settings[t] = !0),
      this.save(),
      this.snd.play("card"),
      (this.gadgetMsg = {
        id: t,
        text: "샀어요! 바로 켜졌어요",
        t: 2.8,
        ok: !0,
      }));
  }
}
function ga(t) {
  this.owns(t) &&
    ((this.settings[t] = !this.settings[t]),
    (this.gadgetMsg.t = 0),
    this.save(),
    this.snd.play("click"));
}
const sa = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        buyGadget: Ca,
        closeCode: Nr,
        closeSettings: zr,
        codeKey: qr,
        endStory: Aa,
        fillMats: Gr,
        gadgetOn: ea,
        openCode: Wr,
        openSettings: Yr,
        owns: ta,
        patchRun: jr,
        playStory: _r,
        replayStory: Hr,
        storyNext: $r,
        submitCode: Xr,
        syncVendors: Zr,
        toggleGadget: ga,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  at = 1.2,
  yt = c / 2,
  ae = w + 56,
  ia = 192.5,
  JB = yt - ia * at,
  OB = ae - GA * at,
  Ie = JB + Me * at,
  zt = OB + xe * at,
  Ba = 2.5,
  IC = 90;
function PB(t, A) {
  return Array.from({ length: 12 }, (e, C) => {
    const g = Math.floor(C / 3),
      s = C % 3;
    let i = (g % 2 ? 174 : 112) + s * 124 + (J(C, 11, A) - 0.5) * 18;
    const B = 270 + g * 104 + (J(C, 12, A) - 0.5) * 12;
    return (t && (i = c - i), { r: g, x: i, y: B });
  });
}
const QC = [4, 3, 7, 1, 5, 6, 8, 0, 2, 10, 9, 11].map((t) => {
    const A = PB(!1, 1)[t];
    return [A.x, A.y];
  }),
  Ea = PB(!0, 2)
    .sort((t, A) => t.r - A.r || t.x - A.x)
    .slice(0, et.length)
    .map((t) => [t.x, t.y]);
function Ia(t) {
  const A = t.world.hero,
    e = [];
  let C = 0;
  for (const g of [...Object.keys(A.weapons), ...Object.keys(A.passives)]) {
    const s = ke.find((n) => n.id === g);
    if (!s || C >= QC.length) continue;
    const i = A.weapons[g] || A.passives[g] || 0,
      B = !!s.finale && i >= s.max,
      E = s.kind === "weapon" ? "마법" : "패시브",
      [I, Q] = QC[C++];
    e.push({
      key: `c:${g}`,
      group: 0,
      id: g,
      name: B ? s.finale.name : s.name,
      tag: E,
      sub: B ? `${E} · 종결` : `${E} · Lv.${i}`,
      rgb: B ? "255,236,150" : s.rgb,
      lv: i,
      max: s.max,
      fin: B,
      own: !0,
      r: s.kind === "weapon" ? 26 : 21,
      x: I,
      y: Q,
      card: s,
    });
  }
  return (
    et.forEach((g, s) => {
      const i = t.inv.perks[g.id] || 0,
        [B, E] = Ea[s];
      e.push({
        key: `p:${g.id}`,
        group: 1,
        id: g.id,
        name: g.name,
        tag: "산 패시브",
        sub: i
          ? i >= g.max
            ? "최대 레벨"
            : `Lv.${i} / ${g.max}`
          : "아직 없어요",
        rgb: g.rgb,
        lv: i,
        max: g.max,
        fin: !1,
        own: i > 0,
        r: 19,
        x: B,
        y: E,
        perk: g,
      });
    }),
    e
  );
}
function Qa(t) {
  const A = [];
  for (const e of [0, 1]) {
    const C = t.filter((i) => i.group === e);
    if (C.length < 2) continue;
    const g = [C[0]],
      s = C.slice(1);
    for (; s.length; ) {
      let i = 0,
        B = 0,
        E = 1e9;
      (s.forEach((I, Q) =>
        g.forEach((n, o) => {
          const l = Math.hypot(I.x - n.x, I.y - n.y);
          l < E && ((E = l), (i = Q), (B = o));
        }),
      ),
        A.push([g[B], s[i]]),
        g.push(s[i]),
        s.splice(i, 1));
    }
    for (let i = 0; i < C.length; i++)
      for (let B = i + 1; B < C.length; B++)
        Math.hypot(C[i].x - C[B].x, C[i].y - C[B].y) > 138 ||
          J(i + e * 20, B, 9) < 0.64 ||
          A.some(
            ([E, I]) =>
              (E === C[i] && I === C[B]) || (E === C[B] && I === C[i]),
          ) ||
          A.push([C[i], C[B]]);
  }
  return A;
}
const xs = new WeakMap();
function Jg(t) {
  let A = xs.get(t);
  return (
    A ||
      ((A = {
        seen: -9,
        last: 0,
        nx: 0,
        ny: 0,
        px: -1,
        py: -1,
        sel: "",
        keep: "",
        k: 0,
        pk: 0,
        hover: "",
        hv: {},
        beam: 0,
        beamKey: "",
        pulse: -9,
        dust: [],
        dustN: 0,
      }),
      xs.set(t, A)),
    A
  );
}
const Og = (t) => t.litRun && t.invTab === 2 && vo();
function UB(t) {
  if (!Og(t)) return !1;
  const A = Jg(t);
  return A.sel ? ((A.sel = ""), t.snd.play("click"), !0) : !1;
}
function na(t) {
  const A = Jg(t);
  t.clicked &&
    (A.sel
      ? ((t.clicked = !1), (A.sel = ""), t.snd.play("click"))
      : A.hover &&
        ((t.clicked = !1),
        (A.sel = A.keep = A.hover),
        (A.pulse = t.t),
        t.snd.play("click")));
}
const ZA = (t, A) =>
    t
      .split(",")
      .map((e) => Math.round(Number(e) + (255 - Number(e)) * A))
      .join(","),
  oa = (t, A, e) => {
    const C = Math.hypot(t, A, e);
    return [t / C, A / C, e / C];
  };
function aA(t, A, e, C, g, s, i = "center", B = 800, E = 1) {
  E <= 0.01 ||
    (t.save(),
    (t.globalAlpha *= E),
    (t.font = `${B} ${g}px ${KA}`),
    (t.textAlign = i),
    (t.textBaseline = "middle"),
    (t.lineJoin = "round"),
    (t.lineWidth = Math.max(3, g * 0.24)),
    (t.strokeStyle = "rgba(4,2,22,.82)"),
    t.strokeText(A, e, C),
    (t.fillStyle = s),
    t.fillText(A, e, C),
    t.restore());
}
function ra(t, A, e, C, g) {
  t.font = `${g} ${C}px ${KA}`;
  const s = [];
  let i = "";
  for (const B of A.split(" ")) {
    const E = i ? `${i} ${B}` : B;
    i && t.measureText(E).width > e ? (s.push(i), (i = B)) : (i = E);
  }
  return (i && s.push(i), s);
}
const Ss = new Map();
function VB(t) {
  let A = Ss.get(t);
  if (!A) {
    const e = G(96, 96),
      C = e.g.createRadialGradient(48, 48, 0, 48, 48, 48);
    (C.addColorStop(0, `rgba(${t},.62)`),
      C.addColorStop(0.28, `rgba(${t},.3)`),
      C.addColorStop(0.62, `rgba(${t},.08)`),
      C.addColorStop(1, `rgba(${t},0)`),
      (e.g.fillStyle = C),
      e.g.fillRect(0, 0, 96, 96),
      (A = e.c),
      Ss.set(t, A));
  }
  return A;
}
function te(t, A, e, C, g, s) {
  if (s <= 0.004) return;
  const i = t.globalAlpha;
  ((t.globalAlpha = i * s),
    t.drawImage(VB(A), e - g, C - g, g * 2, g * 2),
    (t.globalAlpha = i));
}
function KB(t, A, e, C, g, s, i = 0) {
  if (!(s <= 0.01)) {
    (t.save(),
      t.translate(A, e),
      t.rotate(i),
      (t.globalCompositeOperation = "lighter"));
    for (let B = 0; B < 2; B++) {
      const E = t.createLinearGradient(-C, 0, C, 0);
      (E.addColorStop(0, `rgba(${g},0)`),
        E.addColorStop(0.5, `rgba(255,255,255,${s})`),
        E.addColorStop(1, `rgba(${g},0)`),
        (t.fillStyle = E),
        t.fillRect(-C, -C * 0.05, C * 2, C * 0.1),
        t.rotate(Math.PI / 2));
    }
    t.restore();
  }
}
function aa(t, A, e, C, g, s, i, B, E) {
  const I = M / g,
    Q = g > 1 ? Math.min(0.2, I * 0.3) : 0,
    n = (o, l) => {
      t.beginPath();
      for (let a = o; a < l; a++) {
        const h = B - Math.PI / 2 + a * I + Q / 2;
        (t.moveTo(A + Math.cos(h) * C, e + Math.sin(h) * C),
          t.arc(A, e, C, h, h + I - Q));
      }
    };
  ((t.lineCap = "round"),
    s < g &&
      (n(s, g),
      (t.strokeStyle = "rgba(200,190,255,.2)"),
      (t.lineWidth = 1.6),
      t.stroke()),
    s > 0 &&
      (n(0, s),
      (t.strokeStyle = `rgba(${i},.95)`),
      (t.lineWidth = 2.8),
      t.stroke(),
      t.save(),
      (t.globalCompositeOperation = "lighter"),
      (t.globalAlpha *= 0.24 * E),
      (t.lineWidth = 7),
      t.stroke(),
      t.restore()));
}
let DC = null;
const nC = [
  "210,225,255",
  "255,236,205",
  "216,200,255",
  "190,225,255",
  "255,255,255",
];
function la() {
  if (DC) return DC;
  const t = c + IC * 2,
    A = w + IC * 2,
    { c: e, g: C } = G(t, A),
    g = C.createLinearGradient(0, 0, 0, A);
  (g.addColorStop(0, "#03020f"),
    g.addColorStop(0.5, "#07041f"),
    g.addColorStop(1, "#0b0732"),
    (C.fillStyle = g),
    C.fillRect(0, 0, t, A),
    (C.globalCompositeOperation = "lighter"));
  const s = (m, b, v, d, k) => {
      const x = C.createRadialGradient(m, b, 0, m, b, v);
      (x.addColorStop(0, `rgba(${d},${k})`),
        x.addColorStop(0.45, `rgba(${d},${k * 0.45})`),
        x.addColorStop(1, `rgba(${d},0)`),
        (C.fillStyle = x),
        C.fillRect(m - v, b - v, v * 2, v * 2));
    },
    i = [
      [0.16, 0.3, 430, "88,60,230", 0.2],
      [0.84, 0.22, 380, "40,150,230", 0.13],
      [0.5, 0.62, 540, "120,50,200", 0.15],
      [0.1, 0.82, 360, "230,70,170", 0.09],
      [0.9, 0.8, 430, "70,70,240", 0.19],
      [0.64, 0.08, 300, "150,90,255", 0.09],
    ];
  for (const [m, b, v, d, k] of i) s(m * t, b * A, v, d, k);
  const B = ["120,80,255", "60,150,240", "200,80,200", "90,110,255"];
  for (let m = 0; m < 46; m++)
    s(
      J(m, 1, 21) * t,
      J(m, 2, 21) * A,
      60 + J(m, 3, 21) * 120,
      B[m % 4],
      0.025 + J(m, 4, 21) * 0.035,
    );
  const E = -80,
    I = A * 0.8,
    Q = t + 80,
    n = A * 0.1,
    o = Math.hypot(Q - E, n - I),
    l = 630 / o,
    a = (Q - E) / o;
  for (let m = 0; m < 26; m++) {
    const b = (m + 0.5) / 26;
    s(
      UA(E, Q, b) + l * (J(m, 5, 22) - 0.5) * 60,
      UA(I, n, b) + a * (J(m, 5, 22) - 0.5) * 60,
      150 + J(m, 6, 22) * 70,
      "190,170,255",
      0.03,
    );
  }
  for (let m = 0; m < 2600; m++) {
    const b = J(m, 1, 23),
      v = (J(m, 2, 23) + J(m, 3, 23) + J(m, 4, 23) - 1.5) * 2,
      d = UA(E, Q, b) + l * v * 118,
      k = UA(I, n, b) + a * v * 118;
    ((C.fillStyle = `rgba(${nC[m % 5]},${(0.08 + J(m, 5, 23) * 0.45) * (1 - Math.min(1, Math.abs(v)) * 0.7)})`),
      C.fillRect(d, k, 1, 1));
  }
  for (let m = 0; m < 240; m++) {
    C.fillStyle = `rgba(${nC[m % 5]},${0.25 + J(m, 2, 24) * 0.6})`;
    const b = J(m, 3, 24) > 0.9 ? 2 : 1;
    C.fillRect(J(m, 1, 24) * t, J(m, 2, 24) * A, b, b);
  }
  const h = G(96, 96),
    y = h.g.createImageData(96, 96);
  for (let m = 0; m < 9216; m++) {
    const b = J(m, 7, 25);
    ((y.data[m * 4] = y.data[m * 4 + 1] = y.data[m * 4 + 2] = 255),
      (y.data[m * 4 + 3] = b * 14));
  }
  return (
    h.g.putImageData(y, 0, 0),
    (C.globalCompositeOperation = "source-over"),
    (C.globalAlpha = 0.5),
    (C.fillStyle = C.createPattern(h.c, "repeat")),
    C.fillRect(0, 0, t, A),
    (DC = e),
    e
  );
}
function Fs(t, A, e, C, g, s) {
  for (let i = 0; i < e; i++) {
    const B = -100 + J(i, 1, C) * (c + 200),
      E = -80 + J(i, 2, C) * (w + 160),
      I = 0.55 + 0.45 * Math.sin(A * (0.5 + J(i, 3, C) * 1.6) + J(i, 4, C) * M),
      Q = nC[i % 5];
    if (s) {
      const n = 3 + J(i, 5, C) * 5;
      ((t.globalAlpha = I * g * (0.5 + 0.5 * J(i, 6, C))),
        t.drawImage(VB(Q), B - n * 2, E - n * 2, n * 4, n * 4),
        (t.fillStyle = "#fff"),
        t.fillRect(B - 0.8, E - 0.8, 1.6, 1.6),
        J(i, 7, C) > 0.55 && KB(t, B, E, n * 3.2, Q, 0.7 * I, J(i, 8, C) * 0.5),
        (t.globalAlpha = 1));
    } else {
      const n = 0.7 + J(i, 5, C) * 1;
      ((t.fillStyle = `rgba(${Q},${(0.25 + 0.5 * J(i, 6, C)) * I * g})`),
        t.fillRect(B, E, n, n));
    }
  }
}
function ca(t, A, e) {
  const g = Math.floor(A / 6.4),
    s = (A % 6.4) / 6.4 / 0.15;
  if (s >= 1) return;
  const i = 160 + J(g, 1, 31) * 900 + s * 230,
    B = 50 + J(g, 2, 31) * 190 + s * 120,
    E = 150,
    I = 0.887,
    Q = 0.462,
    n = t.createLinearGradient(i, B, i - I * E, B - Q * E),
    o = Math.sin(s * Math.PI) * e;
  (n.addColorStop(0, `rgba(255,255,255,${0.9 * o})`),
    n.addColorStop(1, "rgba(160,170,255,0)"),
    (t.strokeStyle = n),
    (t.lineWidth = 1.6),
    (t.lineCap = "round"),
    t.beginPath(),
    t.moveTo(i, B),
    t.lineTo(i - I * E, B - Q * E),
    t.stroke());
}
function ha(t, A, e, C) {
  const g = Math.min(0.6, C * 0.24);
  if (!(g <= 0.012)) {
    (t.save(),
      (t.globalCompositeOperation = "lighter"),
      (t.lineCap = "round"),
      (t.lineWidth = 1.4));
    for (let s = 0; s < 64; s++) {
      const i = J(s, 1, 41) * M,
        B = 50 + Math.pow(J(s, 2, 41), 1.4) * 780,
        E = Math.min(190, C * (B * 0.1 + 14) * (0.5 + J(s, 3, 41))),
        I = Math.cos(i),
        Q = Math.sin(i);
      ((t.strokeStyle = `rgba(${nC[s % 5]},${g * (0.3 + 0.7 * J(s, 4, 41))})`),
        t.beginPath(),
        t.moveTo(A + I * B, e + Q * B),
        t.lineTo(A + I * (B + E), e + Q * (B + E)),
        t.stroke());
    }
    t.restore();
  }
}
const fa = [
  { rx: 250, ry: 70, tilt: -0.26, dash: [1.5, 9], flow: 14, v: 0.42 },
  { rx: 390, ry: 108, tilt: 0.16, dash: [2, 12], flow: -10, v: -0.3 },
  { rx: 540, ry: 154, tilt: -0.09, dash: [1, 16], flow: 8, v: 0.2 },
];
function Ts(t, A, e, C, g) {
  g <= 0.01 ||
    (t.save(),
    (t.globalCompositeOperation = "lighter"),
    t.translate(yt + 14, zt + 44),
    fa.forEach((s, i) => {
      const [B, E, I] = ct(C + 20 + i * 38, 0.7);
      (t.save(),
        t.rotate(s.tilt),
        t.beginPath(),
        e
          ? t.ellipse(0, 0, s.rx, s.ry, 0, Math.PI, M)
          : t.ellipse(0, 0, s.rx, s.ry, 0, 0, Math.PI),
        t.setLineDash(s.dash),
        (t.lineDashOffset = -A * s.flow),
        (t.strokeStyle = `rgba(${B},${E},${I},${(e ? 0.2 : 0.32) * g})`),
        (t.lineWidth = 1.4),
        t.stroke(),
        t.setLineDash([]));
      const Q = A * s.v + i * 2.1,
        n = Math.sin(Q);
      if (n < 0 === e) {
        const o = Math.cos(Q) * s.rx,
          l = n * s.ry;
        ((t.fillStyle = `rgba(${B},${E},${I},${0.25 * g})`),
          t.beginPath(),
          t.arc(o, l, 7, 0, M),
          t.fill(),
          (t.fillStyle = `rgba(255,255,255,${0.9 * g})`),
          t.beginPath(),
          t.arc(o, l, 2.2, 0, M),
          t.fill());
      }
      t.restore();
    }),
    t.restore());
}
function da(t, A, e, C, g, s, i, B, E, I, Q) {
  const n = E * B;
  if (n <= 0.01) return;
  const o = A.r * (1 + 0.1 * i) * (0.7 + 0.3 * B),
    l = 0.85 + 0.15 * Math.sin(g * 1.9 + s * 1.3),
    a = o + 9;
  if (
    (t.save(),
    (t.globalAlpha = n),
    (t.globalCompositeOperation = "lighter"),
    A.own
      ? (te(t, A.rgb, e, C, o * (3.1 + 0.5 * i), (0.5 + 0.35 * i) * l),
        A.fin && KB(t, e, C, o * 3.4, A.rgb, 0.7 * l, g * 0.25))
      : i > 0.01 && te(t, A.rgb, e, C, o * 2.4, 0.22 * i),
    (t.globalCompositeOperation = "source-over"),
    A.own)
  ) {
    const h = t.createRadialGradient(
      e - o * 0.32,
      C - o * 0.38,
      o * 0.06,
      e,
      C,
      o,
    );
    (h.addColorStop(0, "rgba(255,255,255,.62)"),
      h.addColorStop(0.3, `rgba(${ZA(A.rgb, 0.25)},.5)`),
      h.addColorStop(1, `rgba(${A.rgb},.14)`),
      (t.fillStyle = h),
      t.beginPath(),
      t.arc(e, C, o, 0, M),
      t.fill(),
      (t.strokeStyle = `rgba(${ZA(A.rgb, 0.3)},.62)`),
      (t.lineWidth = 1.2),
      t.stroke());
  } else
    ((t.strokeStyle = `rgba(190,180,255,${0.24 + 0.3 * i})`),
      (t.lineWidth = 1.2),
      t.setLineDash([3, 5]),
      t.beginPath(),
      t.arc(e, C, o, 0, M),
      t.stroke(),
      t.setLineDash([]));
  if (
    (t.save(),
    (t.globalAlpha = n * (A.own ? 1 : 0.4 + 0.3 * i)),
    ee(t, A.id, e, C, o * 1.3, A.own ? ZA(A.rgb, 0.55) : "175,165,225"),
    t.restore(),
    aa(t, e, C, a, A.max, A.lv, A.rgb, A.fin ? g * 0.3 : 0, n),
    Q && I > 0.01)
  ) {
    (t.save(),
      (t.globalCompositeOperation = "lighter"),
      (t.globalAlpha = n * I));
    for (let h = 0; h < 2; h++)
      (t.beginPath(),
        t.arc(e, C, a + 16 + h * 14, 0, M),
        t.setLineDash(h ? [2, 9] : [14, 10]),
        (t.lineDashOffset = (h ? 1 : -1) * g * 18),
        (t.strokeStyle = `rgba(${ZA(A.rgb, 0.3)},${h ? 0.5 : 0.36})`),
        (t.lineWidth = 1.4),
        t.stroke());
    t.setLineDash([]);
    for (let h = 0; h < 6; h++) {
      const y = g * 0.8 + (h / 6) * M,
        m = a + 30;
      ((t.fillStyle = `rgba(${ZA(A.rgb, 0.5)},.9)`),
        t.beginPath(),
        t.arc(e + Math.cos(y) * m, C + Math.sin(y) * m, 1.8, 0, M),
        t.fill());
    }
    t.restore();
  }
  t.restore();
}
function ua(t, A, e, C, g, s, i) {
  const B = i * s;
  if (B <= 0.01) return;
  const E = A.r * (1 + 0.1 * g),
    I = C + E + 9,
    Q = A.group === 0 ? 15 : 14;
  (t.save(),
    (t.globalAlpha = B),
    aA(
      t,
      A.name,
      e,
      I + 17,
      Q,
      A.own ? (A.fin ? "#ffe9a0" : "#fff") : "rgba(176,166,222,.6)",
      "center",
      800,
    ),
    aA(
      t,
      g > 0.4 && A.own ? "눌러서 자세히" : g > 0.4 ? "눌러서 보기" : A.sub,
      e,
      I + 36,
      12,
      A.own
        ? `rgba(${ZA(A.rgb, 0.2)},${0.62 + 0.3 * g})`
        : `rgba(150,140,200,${0.5 + 0.3 * g})`,
      "center",
      700,
    ),
    t.restore());
}
function pa(t) {
  const A = [];
  if (t.card) {
    const e = t.card;
    if (e.desc.length > 1)
      for (let C = 1; C <= e.max; C++) {
        const g = C === e.max && !!e.finale;
        A.push({
          tag: g ? "종결" : `Lv.${C}`,
          head: g ? e.finale.name : void 0,
          text: g ? e.finale.desc : e.desc[Math.min(C - 1, e.desc.length - 1)],
          st: C <= t.lv ? 1 : C === t.lv + 1 ? 2 : 0,
          now: C === t.lv,
          fin: g,
        });
      }
    else
      (A.push({ tag: "매 레벨", text: e.desc[0], st: t.lv > 0 ? 1 : 2 }),
        e.finale &&
          A.push({
            tag: `Lv.${e.max}`,
            head: e.finale.name,
            text: e.finale.desc,
            st: t.lv >= e.max ? 1 : 0,
            fin: !0,
          }));
  } else if (t.perk) {
    const e = t.perk;
    if (e.max === 1)
      A.push({ tag: "효과", text: Zt[e.id](1), st: t.lv >= 1 ? 1 : 2 });
    else
      for (let C = 1; C <= e.max; C++)
        A.push({
          tag: `Lv.${C}`,
          text: Zt[e.id](C),
          st: C <= t.lv ? 1 : C === t.lv + 1 ? 2 : 0,
          now: C === t.lv,
        });
  }
  return A;
}
const ut = 640,
  Rs = 164,
  Ds = 46;
function ma(t, A, e, C, g) {
  const s = JA((C - 0.4) / 0.6);
  if (s <= 0.01) return;
  const i = e === 0 ? 590 : 104,
    B = i + (1 - s) * 30 * (e === 0 ? 1 : -1),
    E = A.rgb,
    I = ZA(E, 0.45),
    Q = pa(A),
    n = Q.map((X) => ra(t, X.text, ut - 92, 17, 600)),
    o = A.perk ? 46 : 8,
    l = (X) =>
      176 -
      34 * X +
      Q.reduce(
        (rA, gt, lA) =>
          rA +
          14 -
          7 * X +
          (gt.head ? 25 - 3 * X : 0) +
          n[lA].length * (24 - 3 * X),
        0,
      ) +
      o,
    a = w - Ds - Rs,
    h = l(0),
    y = l(1),
    m = h <= a ? 0 : L((h - a) / (h - y), 0, 1),
    b = UA(h, y, m),
    v = b > a ? a / b : 1,
    d = 176 - 34 * m,
    k = d / 176,
    x = 14 - 7 * m,
    T = 24 - 3 * m,
    P = 25 - 3 * m,
    K = L(g - (b * v) / 2, Rs, w - Ds - b * v),
    p = (X) => s * JA((C - 0.5 - X * 0.03) / 0.3);
  t.save();
  const S = e === 0 ? i - 190 : i + ut + 190,
    D = e === 0 ? i - 20 : i + ut + 20,
    Y = t.createLinearGradient(S, 0, D, 0);
  (Y.addColorStop(0, "rgba(3,2,16,0)"),
    Y.addColorStop(1, `rgba(3,2,16,${0.7 * s})`),
    (t.fillStyle = Y),
    e === 0 ? t.fillRect(S, 0, c - S, w) : t.fillRect(0, 0, S, w),
    t.restore(),
    t.save(),
    t.translate(B, K),
    t.scale(v, v),
    t.translate(-B, -K),
    t.save(),
    (t.globalAlpha = s),
    aA(t, A.tag, B, K + 8, 16, `rgb(${I})`, "left", 800),
    (t.font = `800 16px ${KA}`));
  const N = t.measureText(A.tag).width,
    R = t.createLinearGradient(B + N + 14, 0, B + ut, 0);
  (R.addColorStop(0, `rgba(${I},.7)`),
    R.addColorStop(1, `rgba(${I},0)`),
    (t.fillStyle = R),
    t.fillRect(B + N + 14, K + 8, ut - N - 14, 1),
    t.save(),
    (t.shadowColor = `rgba(${E},.85)`),
    (t.shadowBlur = 22),
    aA(t, A.name, B, K + 58 * k, 46, "#fff", "left", 900),
    t.restore());
  const q = K + 108 * k,
    eA = `Lv.${A.lv}`;
  (aA(t, eA, B, q, 22, `rgb(${I})`, "left", 900), (t.font = `900 22px ${KA}`));
  const tA = t.measureText(eA).width;
  aA(
    t,
    `/ ${A.max}`,
    B + tA + 8,
    q + 1,
    16,
    "rgba(190,182,240,.78)",
    "left",
    700,
  );
  const oA = B + tA + 78,
    sA = Math.min(22, 220 / Math.max(1, A.max - 1));
  A.max > 1 &&
    ((t.fillStyle = "rgba(255,255,255,.16)"),
    t.fillRect(oA, q, sA * (A.max - 1), 1));
  for (let X = 0; X < A.max; X++) {
    const rA = oA + X * sA;
    X < A.lv
      ? (t.save(),
        (t.globalCompositeOperation = "lighter"),
        te(t, E, rA, q, 13, 0.9),
        t.restore(),
        (t.fillStyle = `rgb(${I})`),
        t.beginPath(),
        t.arc(rA, q, 4.2, 0, M),
        t.fill())
      : ((t.strokeStyle = "rgba(255,255,255,.34)"),
        (t.lineWidth = 1.2),
        t.beginPath(),
        t.arc(rA, q, 3.6, 0, M),
        t.stroke());
  }
  t.restore();
  let TA = K + d - 26;
  const IA = [];
  if (
    (Q.forEach((X, rA) => {
      const gt = p(rA),
        lA = TA,
        XA = X.head ? P : 0,
        vA = !!X.fin,
        QA =
          X.st === 1
            ? vA
              ? "#ffe9a0"
              : "#fff"
            : X.st === 2
              ? "rgba(228,222,255,.86)"
              : "rgba(182,174,228,.66)";
      (t.save(),
        (t.globalAlpha = gt),
        IA.push(lA + 12),
        X.st === 1
          ? (t.save(),
            (t.globalCompositeOperation = "lighter"),
            te(t, vA ? "255,225,120" : E, B + 5, lA + 12, 12, 0.85),
            t.restore(),
            (t.fillStyle = vA ? "#ffe27a" : `rgb(${I})`),
            t.beginPath(),
            t.arc(B + 5, lA + 12, 4, 0, M),
            t.fill())
          : ((t.strokeStyle =
              X.st === 2 ? `rgba(${I},.8)` : "rgba(255,255,255,.34)"),
            (t.lineWidth = 1.2),
            t.beginPath(),
            t.arc(B + 5, lA + 12, 3.6, 0, M),
            t.stroke()),
        aA(
          t,
          X.tag,
          B + 22,
          lA + 12,
          14,
          X.st === 1 ? (vA ? "#ffd24a" : `rgb(${I})`) : "rgba(182,174,228,.78)",
          "left",
          800,
        ),
        X.head &&
          aA(
            t,
            X.head,
            B + 88,
            lA + 12,
            17,
            X.st === 1 ? "#ffe9a0" : "rgba(236,216,162,.74)",
            "left",
            900,
          ),
        n[rA].forEach((F, H) =>
          aA(t, F, B + 88, lA + 12 + XA + H * T, 17, QA, "left", 600),
        ),
        X.now
          ? aA(t, "지금", B + ut, lA + 12, 13, `rgb(${I})`, "right", 800)
          : X.st === 2 &&
            aA(
              t,
              "다음",
              B + ut,
              lA + 12,
              13,
              "rgba(206,198,252,.72)",
              "right",
              700,
            ),
        t.restore(),
        (TA += x + XA + n[rA].length * T));
    }),
    IA.length > 1)
  ) {
    const X = Q.filter((rA) => rA.st === 1).length;
    (t.save(),
      (t.globalAlpha = s),
      (t.fillStyle = "rgba(255,255,255,.14)"),
      t.fillRect(B + 4.5, IA[0], 1, IA[IA.length - 1] - IA[0]),
      X > 1 &&
        ((t.fillStyle = `rgba(${I},.6)`),
        t.fillRect(B + 4.5, IA[0], 1, IA[X - 1] - IA[0])),
      t.restore());
  }
  (A.perk &&
    (aA(
      t,
      "빛의 한 판에서는 쓰이지 않아요",
      B,
      TA + 18,
      14,
      "rgba(255,214,150,.9)",
      "left",
      700,
      s,
    ),
    aA(
      t,
      "산 패시브는 마법 상인의 야시장에서 살 수 있어요",
      B,
      TA + 40,
      14,
      "rgba(190,182,236,.8)",
      "left",
      600,
      s,
    )),
    t.restore());
}
function ba(t, A, e) {
  const C = Jg(t),
    g = Ia(t);
  e - C.seen > 0.3 &&
    ((C.sel = C.keep = C.hover = ""),
    (C.k = C.pk = 0),
    (C.beam = 0),
    (C.dust = []),
    (C.px = -1));
  const s = L(e - C.last, 0, 0.05);
  ((C.last = e), (C.seen = e));
  const i = t.mx >= 0,
    B = i ? L((t.mx - c / 2) / (c / 2), -1, 1) : 0,
    E = i ? L((t.my - w / 2) / (w / 2), -1, 1) : 0,
    I = 1 - Math.exp(-s * 6);
  ((C.nx += (B - C.nx) * I), (C.ny += (E - C.ny) * I));
  const Q = C.nx + Math.sin(e * 0.35) * 0.16,
    n = C.ny + Math.cos(e * 0.27) * 0.12,
    o = C.sel ? g.find((F) => F.key === C.sel) : void 0;
  (C.sel && !o && (C.sel = ""),
    C.sel && (C.keep = C.sel),
    (C.k += ((C.sel ? 1 : 0) - C.k) * (1 - Math.exp(-s * (C.sel ? 5.5 : 6.5)))),
    !C.sel && C.k < 0.003 && ((C.k = 0), (C.keep = "")));
  const l = s > 0 ? Math.abs(C.k - C.pk) / s : 0;
  C.pk = C.k;
  const a = JA(C.k),
    h = C.keep ? g.find((F) => F.key === C.keep) : void 0,
    y = h && h.x < c / 2 ? 0 : 1,
    m = y === 0 ? c * 0.29 : c * 0.71,
    b = w * 0.49,
    v = 1 + (Ba - 1) * a,
    d = h ? UA(c / 2, h.x, a) : c / 2,
    k = h ? UA(w / 2, h.y, a) : w / 2,
    x = UA(c / 2, m, a) - Q * 34 * (1 - 0.7 * a),
    T = UA(w / 2, b, a) - n * 22 * (1 - 0.7 * a),
    P = (F) => (F - d) * v + x,
    K = (F) => (F - k) * v + T,
    p = h ? (h.x - c / 2) * a : 0,
    S = h ? (h.y - w / 2) * a : 0;
  let D;
  if (i && !C.sel) {
    let F = 1e9;
    for (const H of g) {
      const j = t.mx - P(H.x),
        W = t.my - K(H.y);
      if (Math.abs(j) > 58 * v || W < -(H.r + 16) * v || W > (H.r + 58) * v)
        continue;
      const Z = Math.hypot(j, W - H.r * 0.4 * v);
      Z < F && ((F = Z), (D = H));
    }
  }
  ((C.hover = D?.key ?? ""), D && (t.cursor = "pointer"));
  const Y = 1 - Math.exp(-s * 10);
  for (const F of g) {
    const H = C.hv[F.key] || 0;
    C.hv[F.key] = H + ((D?.key === F.key ? 1 : 0) - H) * Y;
  }
  const N = o ?? D,
    R = wB(t, e, N ? { id: N.key, name: N.name, rgb: N.rgb } : null);
  if (
    (N && (C.beamKey = N.key),
    (C.beam += ((N ? 1 : 0) - C.beam) * (1 - Math.exp(-s * 7))),
    i)
  ) {
    const F = C.px >= 0 ? Math.hypot(t.mx - C.px, t.my - C.py) : 0;
    if (F > 2 && s > 0) {
      const H = Math.min(3, Math.ceil(F / 14));
      for (let j = 0; j < H; j++) {
        C.dustN++;
        const W = (Z) => J(C.dustN, Z, 5);
        C.dust.push({
          x: t.mx + (W(1) - 0.5) * 8,
          y: t.my + (W(2) - 0.5) * 8,
          vx: (W(3) - 0.5) * 26,
          vy: (W(4) - 0.5) * 26 - 8,
          age: 0,
          life: 0.7 + W(5) * 0.7,
          sz: 1.2 + W(6) * 1.8,
          hue: W(7) * 80,
        });
      }
      C.dust.length > 70 && C.dust.splice(0, C.dust.length - 70);
    }
    ((C.px = t.mx), (C.py = t.my));
  }
  for (const F of C.dust)
    ((F.age += s),
      (F.x += F.vx * s),
      (F.y += F.vy * s),
      (F.vx *= 0.97),
      (F.vy *= 0.97));
  ((C.dust = C.dust.filter((F) => F.age < F.life)),
    A.save(),
    (A.fillStyle = "#050318"),
    A.fillRect(0, 0, c, w));
  const q = (F, H, j, W) => {
    (A.save(),
      A.translate(c / 2 - Q * F - p * j, w / 2 - n * F * 0.66 - S * j),
      A.scale(1 + H * a, 1 + H * a),
      A.translate(-c / 2, -w / 2),
      W(),
      A.restore());
  };
  (q(12, 0.12, 0.1, () => A.drawImage(la(), -IC, -IC)),
    q(6, 0.05, 0.04, () => Fs(A, e, 96, 3, 1, !1)),
    q(30, 0.42, 0.3, () => {
      (A.save(),
        (A.globalCompositeOperation = "lighter"),
        Fs(A, e, 34, 4, 1, !0),
        A.restore());
    }),
    A.save(),
    (A.globalCompositeOperation = "lighter"),
    ca(A, e, 1 - a),
    A.restore(),
    ha(A, h ? P(h.x) : c / 2, h ? K(h.y) : w / 2, l));
  const eA = R.show * (1 - 0.74 * a),
    tA = oa(-0.1 + 0.95 * C.nx, 0.35 - 0.7 * C.ny, 0.6),
    oA = h ? (y === 0 ? -170 : 170) * a : 0,
    sA = {
      dx: -Q * 14 + oA,
      dy: -n * 7,
      tilt: Q * 0.012,
      sc: 1 + 0.004 * Math.sin(e * 1.1) + 0.12 * a,
    };
  (A.save(),
    A.translate(sA.dx, sA.dy),
    A.translate(yt, ae),
    A.rotate(sA.tilt),
    A.scale(sA.sc, sA.sc),
    A.translate(-yt, -ae),
    Ts(A, e, !0, R.hue, (1 - a) * R.show),
    tg(
      A,
      R.hue + 40,
      yt,
      w * 0.52,
      500,
      450,
      0.2 * R.glow * R.show * (1 - 0.5 * a),
    ),
    uo(A, e, JB, OB, at, eA, {
      hue: R.hue,
      glow: R.glow,
      flash: R.flash,
      spin: e * 0.55,
      key: tA,
    }),
    tg(
      A,
      R.hue + 45,
      Ie,
      zt,
      200,
      220,
      (0.3 * R.glow + 0.4 * R.flash) * R.show * (1 - a),
    ));
  const TA = (R.age - 0.5) % 2.6;
  (R.age > 0.5 && FC(A, R.hue, Ie, zt, at, TA / 2.2, 0.55 * R.show * (1 - a)),
    R.age > 0.5 &&
      R.age < 1.6 &&
      FC(A, R.hue + 40, Ie, zt, at, (R.age - 0.5) / 1.1, 0.8),
    e - C.pulse < 1.2 &&
      FC(A, R.hue + 20, Ie, zt, at, (e - C.pulse) / 1.2, 0.9),
    Ts(A, e, !1, R.hue, (1 - a) * R.show),
    A.restore(),
    po(A, e, R.hue, 0, 130, c, w - 150, 26, R.show * R.glow * (1 - 0.7 * a)));
  const IA = (() => {
    const F = Ie - yt,
      H = zt - ae,
      j = Math.cos(sA.tilt),
      W = Math.sin(sA.tilt);
    return {
      x: yt + sA.dx + (F * j - H * W) * sA.sc,
      y: ae + sA.dy + (F * W + H * j) * sA.sc,
    };
  })();
  (A.save(), A.translate(x, T), A.scale(v, v), A.translate(-d, -k));
  const X = (1 - a) * R.show;
  aA(A, "이번 판에 고른 힘", 84, 196, 20, "#d6d0ff", "left", 800, X);
  const rA = g.filter((F) => F.card?.kind === "weapon").length,
    gt = g.filter((F) => F.card?.kind === "passive").length;
  (aA(
    A,
    `마법 ${rA}  ·  패시브 ${gt}`,
    84,
    220,
    13,
    "rgba(170,162,222,.8)",
    "left",
    700,
    X,
  ),
    aA(A, "산 패시브", 1196, 196, 20, "#bdeaff", "right", 800, X),
    aA(
      A,
      `${et.filter((F) => (t.inv.perks[F.id] || 0) > 0).length} / ${et.length}  ·  빛의 한 판에서는 쓰이지 않아요`,
      1196,
      220,
      13,
      "rgba(170,162,222,.8)",
      "right",
      700,
      X,
    ),
    A.save());
  for (const [F, H, j] of [
    [84, 230, "190,175,255"],
    [966, 230, "130,215,255"],
  ]) {
    const W = A.createLinearGradient(F, 0, F + H, 0);
    (W.addColorStop(F < c / 2 ? 0 : 1, `rgba(${j},.55)`),
      W.addColorStop(F < c / 2 ? 1 : 0, `rgba(${j},0)`),
      (A.fillStyle = W),
      (A.globalAlpha = X),
      A.fillRect(F + (F < c / 2 ? 0 : 230), 232, F < c / 2 ? H : -H, 1));
  }
  A.restore();
  const lA = g.filter((F) => F.group === 0).length;
  for (let F = lA; F < QC.length; F++) {
    const [H, j] = QC[F],
      W = 0.5 + 0.5 * Math.sin(e * 0.9 + F * 2.3);
    ((A.fillStyle = `rgba(190,180,255,${(0.1 + 0.16 * W) * X})`),
      A.beginPath(),
      A.arc(
        H + Math.cos(e * 0.4 + F) * 2,
        j + Math.sin(e * 0.5 + F) * 2,
        1.7,
        0,
        M,
      ),
      A.fill());
  }
  lA ||
    aA(
      A,
      "아직 고른 것이 없어요. 레벨업 때 골라요",
      250,
      400,
      15,
      "rgba(170,162,222,.85)",
      "center",
      700,
      X,
    );
  const XA = new Map();
  (g.forEach((F, H) => {
    const j = Math.cos(e * 0.6 + H * 2.3) * 2.4,
      W = Math.sin(e * 0.9 + H * 1.7) * 3.4;
    let Z = 0,
      iA = 0;
    if (i && a < 0.05) {
      const kA = t.mx - P(F.x),
        YA = t.my - K(F.y),
        qA = Math.max(0, 1 - Math.hypot(kA, YA) / 190);
      ((Z = kA * 0.05 * qA * qA), (iA = YA * 0.05 * qA * qA));
    }
    XA.set(F.key, [F.x + j + Z, F.y + W + iA]);
  }),
    A.save(),
    (A.globalCompositeOperation = "lighter"),
    (A.lineCap = "round"));
  for (const [F, H] of Qa(g)) {
    const [j, W] = XA.get(F.key),
      [Z, iA] = XA.get(H.key),
      kA = Math.hypot(Z - j, iA - W) || 1,
      YA = (Z - j) / kA,
      qA = (iA - W) / kA,
      Fe = F.r + 15,
      Pt = H.r + 15,
      Ut = Math.max(C.hv[F.key] || 0, C.hv[H.key] || 0),
      cA = F.own && H.own,
      Vt =
        (h && (F.key === h.key || H.key === h.key)
          ? 1 - 0.45 * a
          : 1 - 0.9 * a) *
        R.show *
        (cA ? 0.34 + 0.4 * Ut : 0.1 + 0.16 * Ut);
    if (Vt <= 0.01) continue;
    const dC = A.createLinearGradient(j, W, Z, iA);
    (dC.addColorStop(0, `rgba(${ZA(F.rgb, 0.3)},${Vt})`),
      dC.addColorStop(1, `rgba(${ZA(H.rgb, 0.3)},${Vt})`),
      (A.strokeStyle = dC),
      (A.lineWidth = cA ? 1.2 : 1),
      cA || A.setLineDash([2, 6]),
      A.beginPath(),
      A.moveTo(j + YA * Fe, W + qA * Fe),
      A.lineTo(Z - YA * Pt, iA - qA * Pt),
      A.stroke(),
      A.setLineDash([]));
  }
  A.restore();
  const vA = C.beamKey ? g.find((F) => F.key === C.beamKey) : void 0;
  if (vA && C.beam > 0.02) {
    const [F, H] = XA.get(vA.key),
      j = (IA.x - x) / v + d,
      W = (IA.y - T) / v + k,
      Z = (F + j) / 2,
      iA = (H + W) / 2 - Math.hypot(j - F, W - H) * 0.22,
      kA = C.beam * (1 - 0.6 * a),
      [YA, qA, Fe] = ct(R.hue + 30, 0.7);
    (A.save(), (A.globalCompositeOperation = "lighter"));
    const Pt = A.createLinearGradient(F, H, j, W);
    (Pt.addColorStop(0, `rgba(${ZA(vA.rgb, 0.3)},${0.9 * kA})`),
      Pt.addColorStop(1, `rgba(${YA},${qA},${Fe},${0.5 * kA})`),
      (A.strokeStyle = Pt),
      (A.lineWidth = 1.6),
      A.beginPath(),
      A.moveTo(F, H),
      A.quadraticCurveTo(Z, iA, j, W),
      A.stroke(),
      (A.globalAlpha = 0.16 * kA),
      (A.lineWidth = 7),
      A.stroke(),
      (A.globalAlpha = 1));
    for (let Ut = 0; Ut < 6; Ut++) {
      const cA = (e * 0.5 + Ut / 6) % 1,
        fC = (1 - cA) * (1 - cA) * F + 2 * (1 - cA) * cA * Z + cA * cA * j,
        Vt = (1 - cA) * (1 - cA) * H + 2 * (1 - cA) * cA * iA + cA * cA * W;
      (te(A, ZA(vA.rgb, 0.3), fC, Vt, 9, Math.sin(cA * Math.PI) * kA),
        (A.fillStyle = `rgba(255,255,255,${0.9 * Math.sin(cA * Math.PI) * kA})`),
        A.fillRect(fC - 1, Vt - 1, 2, 2));
    }
    A.restore();
  }
  if (
    (g.forEach((F, H) => {
      const [j, W] = XA.get(F.key),
        Z = !!h && F.key === h.key,
        iA = JA((R.age - 0.25 - H * 0.045) / 0.5),
        kA = Z ? 1 : 1 - 0.93 * a,
        YA = C.hv[F.key] || 0;
      (da(A, F, j, W + (1 - iA) * 14, e, H, YA, iA, kA, a, Z),
        ua(A, F, j, W + (1 - iA) * 14, YA, iA, (1 - a) * 1));
    }),
    A.restore(),
    i)
  ) {
    const [F, H, j] = ct(R.hue + 30, 0.7);
    (A.save(), (A.globalCompositeOperation = "lighter"));
    const W = A.createRadialGradient(t.mx, t.my, 0, t.mx, t.my, 90);
    (W.addColorStop(0, `rgba(${F},${H},${j},.13)`),
      W.addColorStop(1, `rgba(${F},${H},${j},0)`),
      (A.fillStyle = W),
      A.fillRect(t.mx - 90, t.my - 90, 180, 180));
    for (const Z of C.dust) {
      const iA = Z.age / Z.life,
        [kA, YA, qA] = ct(Math.round((R.hue + Z.hue) / 30) * 30, 0.72);
      (te(A, `${kA},${YA},${qA}`, Z.x, Z.y, Z.sz * 5, (1 - iA) * 0.8),
        (A.fillStyle = `rgba(255,255,255,${(1 - iA) * 0.8})`),
        A.fillRect(Z.x - Z.sz * 0.4, Z.y - Z.sz * 0.4, Z.sz * 0.8, Z.sz * 0.8));
    }
    A.restore();
  }
  h && ma(A, h, y, C.k, b);
  const QA = A.createRadialGradient(
    c / 2,
    w * 0.5,
    w * 0.38,
    c / 2,
    w * 0.5,
    w * 0.98,
  );
  (QA.addColorStop(0, "rgba(2,1,12,0)"),
    QA.addColorStop(1, "rgba(2,1,12,.6)"),
    (A.fillStyle = QA),
    A.fillRect(0, 0, c, w),
    A.restore(),
    aA(
      A,
      C.sel
        ? "빈 곳을 누르거나 Esc 를 누르면 돌아가요"
        : "별을 눌러 자세히 살펴봐요  ·  Esc 또는 B 로 돌아가요",
      c / 2,
      702,
      14,
      "rgba(190,182,240,.85)",
      "center",
      600,
      R.show,
    ));
}
const Rt = (t, A, e, C, g) =>
  t.mx >= A && t.mx <= A + C && t.my >= e && t.my <= e + g;
function Pg(t, A, e, C) {
  ((t.fillStyle = "#c98a0a"),
    t.beginPath(),
    t.arc(A, e, C, 0, M),
    t.fill(),
    (t.fillStyle = "#ffd84a"),
    t.beginPath(),
    t.arc(A, e, C * 0.8, 0, M),
    t.fill(),
    (t.fillStyle = "rgba(255,255,255,.55)"),
    t.beginPath(),
    t.ellipse(A - C * 0.25, e - C * 0.3, C * 0.3, C * 0.18, 0, 0, M),
    t.fill());
}
function Ug(t, A, e, C) {
  (_(t, A - 190, e - 24, 190, 48, r.gold, 0.8),
    Pg(t, A - 168, e, 11),
    f(
      t,
      C.toLocaleString("ko-KR"),
      A - 14,
      e + 1,
      24,
      "#ffe27a",
      "right",
      900,
    ));
}
function Vg(t, A, e, C, g = 500) {
  t.font = `${g} ${C}px ${KA}`;
  const s = [];
  let i = "";
  for (const B of A.split(" ")) {
    const E = i ? `${i} ${B}` : B;
    t.measureText(E).width > e && i ? (s.push(i), (i = B)) : (i = E);
  }
  return (i && s.push(i), s);
}
function Ve(t, A, e, C, g, s, i) {
  ((t.fillStyle = "#170c38"),
    t.fillRect(A, e - g, C, g),
    (t.fillStyle = "#24144f"),
    t.beginPath(),
    t.moveTo(A - 14, e - g + 2),
    t.lineTo(A + C / 2, e - g - C * 0.4),
    t.lineTo(A + C + 14, e - g + 2),
    t.closePath(),
    t.fill());
  const B = Math.max(1, Math.floor(C / 58));
  for (let E = 0; E < B; E++) {
    const I = A + ((E + 0.5) * C) / B,
      Q = e - g * 0.68,
      n = 0.55 + 0.45 * Math.sin(s * 0.9 + i * 3 + E * 2.3);
    ((t.fillStyle = `rgba(255,208,120,${0.4 + n * 0.45})`),
      t.fillRect(I - 10, Q, 20, 26),
      (t.fillStyle = "rgba(20,10,50,.7)"),
      t.fillRect(I - 1, Q, 2, 26),
      t.fillRect(I - 10, Q + 12, 20, 2),
      (t.globalCompositeOperation = "lighter"),
      O(t, r.gold, I, Q + 13, 44, 0.16 + n * 0.1),
      (t.globalCompositeOperation = "source-over"));
  }
}
function Ls(t, A, e, C, g, s) {
  ((t.strokeStyle = "#0d0626"),
    (t.lineWidth = 6),
    (t.lineCap = "round"),
    t.beginPath(),
    t.moveTo(A, C),
    t.lineTo(A, e),
    t.lineTo(A + 26, e),
    t.stroke());
  const i = 0.85 + 0.15 * Math.sin(g * 5 + s * 2);
  ((t.globalCompositeOperation = "lighter"),
    O(t, r.gold, A + 26, e + 28, 100 * i, 0.5),
    (t.globalCompositeOperation = "source-over"),
    (t.fillStyle = "#ffd66a"),
    t.beginPath(),
    t.roundRect(A + 19, e + 12, 14, 22, 4),
    t.fill(),
    (t.strokeStyle = "#7a5410"),
    (t.lineWidth = 2),
    t.stroke());
}
function ya(t) {
  const A = t.createLinearGradient(0, w - 190, 0, w);
  (A.addColorStop(0, "#2a1a62"),
    A.addColorStop(1, "#0a0524"),
    (t.fillStyle = A),
    t.beginPath(),
    t.ellipse(c / 2, w - 40, 640, 130, 0, 0, M),
    t.fill(),
    (t.strokeStyle = "rgba(200,180,255,.24)"),
    (t.lineWidth = 2),
    t.stroke(),
    (t.strokeStyle = "rgba(170,150,255,.13)"),
    (t.lineWidth = 1.5));
  for (let e = 1; e < 4; e++)
    (t.beginPath(),
      t.ellipse(c / 2, w - 40, 640 - e * 150, 130 - e * 30, 0, 0, M),
      t.stroke());
}
function va(t, A, e, C = 0) {
  (mt(A, e, "#07031c", "#2c1766"),
    bt(A, 1040, 138, 62, e, 0.9),
    A.save(),
    (A.globalAlpha = 0.55),
    Cg(A, c / 2, w - 120, 80, e),
    A.restore(),
    Ve(A, 30, w - 110, 200, 170, e, 1),
    Ve(A, 252, w - 110, 116, 112, e, 2),
    Ve(A, 912, w - 110, 126, 124, e, 3),
    Ve(A, 1056, w - 110, 200, 178, e, 4),
    re(A),
    ya(A),
    Ls(A, 452, 300, w - 70, e, 0),
    Ls(A, 790, 300, w - 70, e, 1),
    Math.random() < 0.3 &&
      t.ufx.emit(
        u(40, c - 40),
        u(380, 660),
        u(-10, 10),
        u(-26, -8),
        u(2.2, 3.4),
        u(2, 3.4),
        Math.random() < 0.7 ? r.gold : r.cyan,
        0,
        0,
      ),
    t.ufx.drawAdd(A),
    (A.globalCompositeOperation = "source-over"),
    C > 0 && ((A.fillStyle = `rgba(4,2,20,${C})`), A.fillRect(0, 0, c, w)));
}
function ka(t, A, e, C, g) {
  const s = xB()[A],
    i = g / 52;
  (t.save(),
    t.beginPath(),
    t.arc(e, C, g, 0, M),
    t.clip(),
    (t.fillStyle = A === "witch" ? "#2c1768" : "#4a2a1c"),
    t.fillRect(e - g, C - g, g * 2, g * 2),
    t.drawImage(s, e - 150 * i, C - 146 * i, 300 * i, 420 * i),
    t.restore(),
    (t.strokeStyle = A === "witch" ? "#c9b8ff" : "#ffcf9a"),
    (t.lineWidth = 3),
    t.beginPath(),
    t.arc(e, C, g, 0, M),
    t.stroke());
}
function YB(t, A, e, C, g, s, i, B, E, I = 18) {
  if (B) {
    V(t, A, e, C, g, s, i, E, !0, I);
    return;
  }
  const Q = Rt(t, e, C, g, s);
  (A.beginPath(),
    A.roundRect(e, C, g, s, s / 2.4),
    (A.fillStyle = "rgba(30,20,70,.72)"),
    A.fill(),
    (A.strokeStyle = Q ? "rgba(190,170,255,.55)" : "rgba(150,130,220,.3)"),
    (A.lineWidth = 1.5),
    A.stroke(),
    f(A, i, e + g / 2, C + s / 2 + 1, I, "#8a82b8", "center", 800),
    Q &&
      ((t.cursor = "not-allowed"),
      t.clicked && ((t.clicked = !1), t.snd.play("click"), E())));
}
function wa(t, A, e, C, g, s, i, B = !1) {
  const I = (C - 3 * (g - 1)) / g;
  for (let Q = 0; Q < g; Q++)
    ((t.fillStyle =
      Q < s ? (B ? "#ff9a7a" : `rgb(${i})`) : "rgba(255,255,255,.16)"),
      t.beginPath(),
      t.roundRect(A + Q * (I + 3), e, I, 12, 3),
      t.fill());
}
const me = 380,
  be = 252,
  Js = 22;
function Ma(t, A) {
  const e = Math.floor(t / 3),
    C = Math.ceil(A / 3),
    g = Math.min(3, A - e * 3),
    s = (c - (g * me + (g - 1) * Js)) / 2 + (t % 3) * (me + Js),
    i = 158 + (C === 1 ? (be + 14) / 2 : 0) + e * (be + 14);
  return [s, i];
}
const xa = (t) => 0.5 + t * 0.17,
  Sa = {
    witch:
      "달빛이 스민 힘이에요. 사 두면 매 판 함께하고, 같은 걸 또 사면 더 강해져요.",
    smith: "튼튼한 칼을 가져왔어요. 사 두면 가방(B)에서 골라 들 수 있어요.",
  },
  Fa = {
    0.1: "200,190,240",
    0.2: r.cyan,
    0.3: r.green,
    0.4: r.gold,
    0.5: r.pink,
  };
function Ta(t, A, e, C, g, s, i) {
  (t.beginPath(), t.roundRect(A, e, C, g, 18));
  const B = t.createLinearGradient(0, e, 0, e + g);
  (B.addColorStop(0, "#3a2498"),
    B.addColorStop(1, "#150b4a"),
    (t.fillStyle = B),
    t.fill(),
    (t.strokeStyle = `rgba(${r.violet},.9)`),
    (t.lineWidth = 2.5),
    t.stroke(),
    t.beginPath(),
    t.roundRect(A + 10, e + 10, C - 20, g - 20, 12),
    (t.strokeStyle = `rgba(${r.gold},.4)`),
    (t.lineWidth = 1.5),
    t.stroke());
  const E = A + C / 2,
    I = e + g / 2;
  ((t.globalCompositeOperation = "lighter"),
    O(t, r.violet, E, I, 110, 0.55),
    (t.globalCompositeOperation = "source-over"));
  for (const [Q, n] of [
    [1, 0.75],
    [1.45, 0.42],
    [1.95, 0.22],
  ])
    ((t.strokeStyle = `rgba(216,206,255,${n})`),
      (t.lineWidth = 2),
      t.beginPath(),
      t.arc(E, I, 32 * Q, 0, M),
      t.stroke());
  ((t.fillStyle = "#f2edff"),
    t.beginPath(),
    t.arc(E, I, 30, 0, M),
    t.fill(),
    (t.fillStyle = "#2a1a74"),
    t.beginPath(),
    t.arc(E + 12, I - 7, 26, 0, M),
    t.fill());
  for (let Q = 0; Q < 9; Q++) {
    const n = 0.3 + 0.6 * (0.5 + 0.5 * Math.sin(s * 2 + Q * 1.7 + i));
    t.fillStyle = `rgba(255,255,255,${n})`;
    const o = A + 26 + J(Q, i, 3) * (C - 52),
      l = e + 26 + J(Q, i, 4) * (g - 52);
    Math.hypot(o - E, l - I) < 78 || t.fillRect(o, l, 2.4, 2.4);
  }
}
function Ra(t, A, e, C, g, s) {
  if (g <= 0) return;
  const i = Math.round(A.disc * 100),
    B = Fa[A.disc] || r.gold,
    E = L(g / 0.34, 0, 1),
    I = 1 + Math.pow(1 - E, 3) * 1.1;
  (t.save(),
    t.translate(e, C),
    t.rotate(0.09),
    t.scale(I, I),
    (t.globalAlpha = L(g / 0.1, 0, 1) * (A.bought ? 0.55 : 1)),
    A.disc >= 0.4 &&
      ((t.globalCompositeOperation = "lighter"),
      O(t, B, 0, 0, 70, 0.55 + 0.2 * Math.sin(s * 6)),
      (t.globalCompositeOperation = "source-over")),
    t.beginPath(),
    t.roundRect(-52, -17, 104, 34, 11));
  const Q = t.createLinearGradient(0, -17, 0, 17);
  (Q.addColorStop(0, `rgb(${B})`),
    Q.addColorStop(1, `rgba(${B},.78)`),
    (t.fillStyle = Q),
    t.fill(),
    (t.strokeStyle = "rgba(255,255,255,.85)"),
    (t.lineWidth = 2),
    t.stroke(),
    f(
      t,
      A.disc >= 0.5 ? `${i}% 특가!` : `${i}% 할인`,
      0,
      1,
      17,
      "#2a1604",
      "center",
      900,
    ),
    t.restore());
}
function Os(t, A, e, C, g, s, i, B) {
  const E = me,
    I = be,
    Q = e.kind === "sword" ? SA(e.id) : null,
    n = e.kind === "perk" ? Gs(e.id) : void 0,
    o = e.kind === "supply" ? Eg(e.id) : void 0,
    l = Q ? Q.rgb : n ? n.rgb : o ? o.rgb : r.violet,
    a = e.bought,
    h = t.inv.bank >= e.price;
  !a && Rt(t, g, s, E, I) && (t.sel = C);
  const y = t.sel === C && !a;
  (A.save(),
    (A.globalCompositeOperation = "lighter"),
    O(A, a ? r.green : l, g + E / 2, s + I / 2, 250, a ? 0.2 : y ? 0.5 : 0.2),
    (A.globalCompositeOperation = "source-over"),
    A.beginPath(),
    A.roundRect(g, s, E, I, 18));
  const m = A.createLinearGradient(0, s, 0, s + I);
  (m.addColorStop(0, y ? "rgba(60,44,140,.97)" : "rgba(30,20,80,.95)"),
    m.addColorStop(1, "rgba(12,8,40,.97)"),
    (A.fillStyle = m),
    A.fill(),
    (A.strokeStyle = a ? `rgba(${r.green},.8)` : `rgba(${l},${y ? 1 : 0.62})`),
    (A.lineWidth = y ? 3 : 1.6),
    A.stroke(),
    (A.globalAlpha = a ? 0.62 : 1),
    (A.globalCompositeOperation = "lighter"),
    O(A, l, g + 72, s + 92, 74, 0.5),
    (A.globalCompositeOperation = "source-over"),
    Q
      ? Ct(A, Q, g + 72, s + 92, 104, i + C)
      : n
        ? ee(A, n.id, g + 72, s + 92, 62, "255,255,255")
        : o &&
          (o.icon === "potion" || o.icon === "bomb" || o.icon === "repair"
            ? rC(A, o.icon, g + 72, s + 92, 70)
            : o.icon === "sword"
              ? Ct(A, SA("iron"), g + 72, s + 92, 84, i + C)
              : Ft(A, o.icon, g + 72, s + 92, 70, Math.sin(i * 2 + C) * 2)),
    f(
      A,
      String(C + 1),
      g + 18,
      s + 26,
      18,
      "rgba(255,255,255,.5)",
      "left",
      900,
    ));
  const b = Q ? Q.name : n ? n.name : o ? o.name : "";
  f(A, b, g + 138, s + 40, 25, "#fff", "left", 900);
  const v = e.lv ?? 0;
  f(
    A,
    Q
      ? `피해 ${Q.dmg} · 간격 ${Q.cd.toFixed(2)}초 · 내구 ${Q.dur ?? "∞"}`
      : o
        ? "이번 판에 바로 써요"
        : `Lv.${v} → Lv.${v + 1}`,
    g + 138,
    s + 68,
    15,
    `rgb(${l})`,
    "left",
    800,
  );
  const d = Vg(A, Q ? Q.desc : n ? n.desc : o ? o.desc : "", E - 156, 14);
  if (
    (d
      .slice(0, 3)
      .forEach((k, x) =>
        f(A, k, g + 138, s + 94 + x * 20, 14, "#d8d2ff", "left", 500),
      ),
    n &&
      n.max > 1 &&
      d.length < 3 &&
      f(
        A,
        `합계 ${Zt[n.id](v + 1)}`,
        g + 138,
        s + 94 + d.length * 20,
        14,
        "#9fe8ff",
        "left",
        700,
      ),
    (A.globalAlpha = 1),
    (A.fillStyle = "rgba(255,255,255,.12)"),
    A.fillRect(g + 18, s + 170, E - 36, 1),
    a)
  )
    (f(A, "구매 완료", g + 24, s + 212, 26, "#9fffc4", "left", 900),
      Q
        ? t.world.sword.id === Q.id
          ? (A.beginPath(),
            A.roundRect(g + E - 156, s + 190, 138, 46, 19),
            (A.fillStyle = "rgba(255,210,74,.16)"),
            A.fill(),
            (A.strokeStyle = "rgba(255,210,74,.7)"),
            (A.lineWidth = 1.5),
            A.stroke(),
            f(
              A,
              "들고 있어요",
              g + E - 87,
              s + 214,
              18,
              "#ffe27a",
              "center",
              800,
            ))
          : V(
              t,
              A,
              g + E - 156,
              s + 190,
              138,
              46,
              "바로 들기",
              () => t.equip(Q.id),
              !1,
              19,
            )
        : f(
            A,
            o ? "가방에 넣었어요" : `Lv.${v + 1} 적용`,
            g + E - 24,
            s + 212,
            20,
            "#9fe8ff",
            "right",
            800,
          ));
  else {
    const k = `정가 ${e.base.toLocaleString("ko-KR")}`;
    (f(A, k, g + 24, s + 192, 15, "#8f87c8", "left", 700),
      (A.font = `700 15px ${KA}`));
    const x = A.measureText(k).width;
    ((A.fillStyle = "#8f87c8"),
      A.fillRect(g + 22, s + 192, x + 4, 1.5),
      Pg(A, g + 36, s + 222, 12),
      f(
        A,
        e.price.toLocaleString("ko-KR"),
        g + 56,
        s + 223,
        32,
        h ? "#ffe27a" : "#ff8aa0",
        "left",
        900,
      ),
      YB(
        t,
        A,
        g + E - 156,
        s + 190,
        138,
        46,
        h ? "사기" : "캐시 부족",
        h,
        () => t.buyOffer(C),
        20,
      ));
  }
  (Ra(A, e, g + E - 66, s + 8, B, i), A.restore());
}
function Da(t, A, e, C, g, s) {
  const [i, B] = Ma(C, g),
    E = xa(C),
    I = L((t.marketT - E) / 0.5, 0, 1),
    Q = t.marketT - (E + 0.5);
  if (I >= 1) {
    Os(t, A, e, C, i, B, s, Q);
    return;
  }
  const n = i + me / 2,
    o = B + be / 2;
  if (
    (A.save(),
    A.translate(n, o),
    A.scale(
      Math.max(0.03, Math.abs(Math.cos(I * Math.PI))),
      1 + Math.sin(I * Math.PI) * 0.05,
    ),
    A.translate(-n, -o),
    I < 0.5)
  )
    Ta(A, i, B, me, be, s, C);
  else {
    const l = t.mx,
      a = t.my;
    ((t.mx = t.my = -999), Os(t, A, e, C, i, B, s, 0), (t.mx = l), (t.my = a));
  }
  A.restore();
}
function La(t, A, e) {
  const C = t.world.vendor;
  if ((bo(t), va(t, A, e, 0.62), !C)) {
    t.closeMarket();
    return;
  }
  (ka(A, C.kind, 96, 66, 44),
    z(A, `${oC[C.kind]}의 야시장`, 164, 50, 40, "#fff", "left"),
    f(
      A,
      C.offers[0]?.kind === "supply"
        ? "팔 힘은 다 갖추셨네요. 이번 판에 쓸 보급품을 가져왔어요."
        : Sa[C.kind],
      164,
      94,
      16,
      "#c9c2ff",
      "left",
      600,
    ),
    Ug(A, c - 200, 62, t.inv.bank),
    V(t, A, c - 180, 36, 120, 52, "나가기", () => t.closeMarket(), !1, 20));
  const g = C.offers.length;
  (t.shopMsg.t > 0
    ? f(
        A,
        t.shopMsg.text,
        60,
        134,
        18,
        t.shopMsg.ok ? "#9fffc4" : "#ffb0b8",
        "left",
        800,
      )
    : f(
        A,
        "카드마다 할인율이 달라요. 한 번에 한 장씩, 한 번만 살 수 있어요",
        60,
        134,
        17,
        "#c9c2ff",
        "left",
        700,
      ),
    g ||
      f(A, "오늘은 팔 물건이 없어요", c / 2, w / 2, 28, "#fff", "center", 900));
  for (let i = 0; i < g; i++) Da(t, A, C.offers[i], i, g, e);
  const s = g > 0 && C.offers.every((i) => i.bought);
  (f(
    A,
    s
      ? "다 샀어요! 상인이 곧 다음 가게로 떠나요  ·  Esc 로 나가요"
      : "캐시는 층을 클리어하거나 쓰러질 때 쌓여요  ·  1~6 키로도 사요  ·  Esc 로 나가요",
    c / 2,
    703,
    14,
    "#b9b0ff",
    "center",
    600,
  ),
    yo(t, A, e));
}
const Ja = ["가방과 작업대", "칼", "마법·패시브"],
  PA = [1134, 278];
function le(t, A, e, C, g = 500) {
  if (((t.font = `${g} ${C}px ${KA}`), t.measureText(A).width <= e)) return A;
  let s = A;
  for (; s.length > 1 && t.measureText(`${s}…`).width > e; ) s = s.slice(0, -1);
  return `${s}…`;
}
function LC(t, A, e, C, g) {
  A.kind === "shield"
    ? Ci(t, A.shield, e, C, g)
    : A.kind === "sword"
      ? Ct(t, SA("iron"), e, C, g * 0.92, 0)
      : rC(t, A.kind, e, C, g);
}
function Oa(t, A, e, C) {
  const g = t.world.bag.mats[e],
    s = bA[e],
    i = 76 + C * 118,
    B = 206,
    E = 110,
    I = 100,
    Q = Rt(t, i, B, E, I);
  (A.beginPath(),
    A.roundRect(i, B, E, I, 12),
    (A.fillStyle = Q && g > 0 ? "rgba(70,52,150,.85)" : "rgba(30,20,70,.7)"),
    A.fill(),
    (A.strokeStyle =
      g > 0 ? `rgba(${s.rgb},${Q ? 1 : 0.6})` : "rgba(150,130,220,.2)"),
    (A.lineWidth = Q && g > 0 ? 2.4 : 1.5),
    A.stroke(),
    A.save(),
    (A.globalAlpha = g > 0 ? 1 : 0.4),
    (A.globalCompositeOperation = "lighter"),
    O(A, s.rgb, i + 55, B + 34, 36, g > 0 ? 0.4 : 0.12),
    (A.globalCompositeOperation = "source-over"),
    Ft(A, e, i + 55, B + 34, 44),
    A.restore(),
    f(
      A,
      String(C + 1),
      i + 12,
      B + 14,
      12,
      "rgba(255,255,255,.45)",
      "left",
      900,
    ),
    f(A, s.name, i + 55, B + 66, 15, g > 0 ? "#fff" : "#8a82b8", "center", 800),
    f(
      A,
      String(g),
      i + 55,
      B + 86,
      20,
      g >= $A ? "#ffe27a" : g > 0 ? "#fff" : "#6a62a0",
      "center",
      900,
    ),
    Q &&
      ((t.cursor = g > 0 ? "pointer" : "not-allowed"),
      t.clicked && ((t.clicked = !1), t.benchAdd(e, t.clickShift))));
}
function Pa(t, A, e, C, g) {
  const s = bA[e],
    i = t.bench[e],
    B = 622 + C * 104,
    E = 224,
    I = 96,
    Q = 108,
    n = i > 0 && Rt(t, B, E, I, Q),
    o = Math.max(0, t.benchPop[e]) / 0.3;
  (A.save(),
    A.translate(B + I / 2, E + Q / 2),
    A.scale(1 + 0.1 * o, 1 + 0.1 * o),
    A.translate(-(B + I / 2), -278),
    A.beginPath(),
    A.roundRect(B, E, I, Q, 12),
    (A.fillStyle =
      i > 0
        ? n
          ? "rgba(78,56,164,.95)"
          : "rgba(58,40,120,.9)"
        : "rgba(14,8,40,.7)"),
    A.fill(),
    (A.strokeStyle =
      i > 0 ? `rgba(${s.rgb},${n ? 1 : 0.75})` : "rgba(150,130,220,.28)"),
    (A.lineWidth = i > 0 ? 2.2 : 1.4),
    i || A.setLineDash([5, 5]),
    A.stroke(),
    A.setLineDash([]),
    A.save(),
    (A.globalAlpha = i > 0 ? 1 : 0.2),
    i > 0 &&
      ((A.globalCompositeOperation = "lighter"),
      O(A, s.rgb, B + I / 2, E + 44, 40, 0.4),
      (A.globalCompositeOperation = "source-over")),
    Ft(A, e, B + I / 2, E + 44, 50, i > 0 ? Math.sin(g * 2.4 + C) * 1.5 : 0),
    A.restore(),
    f(
      A,
      s.name,
      B + I / 2,
      E + 86,
      14,
      i > 0 ? "#fff" : "#6a62a0",
      "center",
      800,
    ),
    i > 0 &&
      (A.beginPath(),
      A.arc(B + I - 14, E + 16, 14, 0, M),
      (A.fillStyle = "#ffd24a"),
      A.fill(),
      f(A, String(i), B + I - 14, E + 17, 15, "#2a1604", "center", 900)),
    A.restore(),
    n &&
      ((t.cursor = "pointer"),
      t.clicked && ((t.clicked = !1), t.benchTake(e, t.clickShift))));
}
function Ps(t, A, e, C, g, s, i = !1) {
  (t.beginPath(),
    t.roundRect(A, e, C, g, 12),
    (t.fillStyle = i ? "rgba(90,20,40,.45)" : "rgba(30,20,70,.7)"),
    t.fill(),
    (t.strokeStyle = i ? "rgba(255,110,130,.7)" : `rgba(${s},.6)`),
    (t.lineWidth = 1.5),
    t.stroke());
}
function Ua(t, A, e) {
  const C = t.world,
    g = C.bag,
    s = ei(g.maker ? "maker" : g.shield),
    i = Bg(g),
    B = C.sword,
    E = ti(g, t.bench, t.inv.sword);
  (_(A, 60, 156, 500, 534, r.violet, 0.82),
    f(A, "가방", 86, 190, 20, "#b9b0ff", "left", 800),
    f(
      A,
      "재료를 눌러 작업대에 올려요 (Shift: 5개)",
      538,
      190,
      13,
      "#8f87c8",
      "right",
      600,
    ),
    dA.forEach((b, v) => Oa(t, A, b, v)),
    f(A, "장비", 86, 330, 16, "#b9b0ff", "left", 800),
    Ps(A, 76, 344, 468, 90, g.maker ? r.gold : s.rgb, i),
    (A.globalCompositeOperation = "lighter"),
    O(A, s.rgb, 126, 389, 54, i ? 0.12 : 0.4),
    (A.globalCompositeOperation = "source-over"),
    Ci(A, s.id, 126, 389, 68, i),
    f(A, s.name, 176, 364, 21, "#fff", "left", 900),
    g.maker
      ? (A.beginPath(),
        A.roundRect(176, 380, 220, 12, 4),
        (A.fillStyle = `rgb(${r.gold})`),
        A.fill(),
        f(A, "닳지 않아요", 536, 389, 15, "#ffe27a", "right", 900))
      : (wa(A, 176, 380, 220, s.max, g.dur, s.rgb, g.dur <= 2),
        f(
          A,
          i ? "부서졌어요!" : `내구도 ${g.dur} / ${s.max}`,
          536,
          389,
          15,
          i ? "#ff8aa0" : g.dur <= 2 ? "#ffd27a" : "#9fe8ff",
          "right",
          900,
        )),
    f(
      A,
      g.maker
        ? "패링이 아주 길고 주변을 크게 날려요"
        : i
          ? "작업대에서 새로 만들거나 고쳐요"
          : "패링에 성공할 때마다 1씩 닳아요",
      176,
      412,
      13,
      i ? "#ffb0b8" : "#c9c2ff",
      "left",
      600,
    ),
    t.inv.dev &&
      V(
        t,
        A,
        392,
        350,
        144,
        28,
        g.maker ? "일반 방패 들기" : "제작자 방패 들기",
        () => t.toggleMakerShield(),
        !g.maker,
        14,
      ));
  const I = B.dur ? ht(g, B) : 0;
  (Ps(A, 76, 442, 468, 76, B.maker ? r.gold : B.rgb),
    Ct(A, B, 120, 482, 56, e),
    f(A, B.name, 176, 462, 20, "#fff", "left", 900),
    B.dur
      ? (gg(A, 176, 478, 220, 10, I / B.dur, B.rgb, I <= B.dur * 0.1),
        f(
          A,
          `내구도 ${I} / ${B.dur}`,
          536,
          483,
          15,
          I <= B.dur * 0.1 ? "#ffd27a" : "#9fe8ff",
          "right",
          900,
        ),
        f(A, "적을 벨 때마다 1씩 닳아요", 176, 503, 13, "#c9c2ff", "left", 600))
      : (f(A, "부러지지 않아요", 536, 464, 15, "#ffe27a", "right", 900),
        f(A, le(A, B.desc, 290, 13), 176, 490, 13, "#c9c2ff", "left", 600)),
    f(A, "소모품", 86, 540, 16, "#b9b0ff", "left", 800),
    [
      {
        kind: "potion",
        name: "회복약",
        n: g.potion,
        line: "체력 35% 회복",
        key: "1",
        rgb: r.red,
      },
      {
        kind: "bomb",
        name: "달빛 폭탄",
        n: g.bomb,
        line: "마우스 쪽으로 던져요",
        key: "2",
        rgb: r.violet,
      },
    ].forEach((b, v) => {
      const d = 76 + v * 238,
        k = 554,
        x = 230,
        T = 124;
      (A.beginPath(),
        A.roundRect(d, k, x, T, 12),
        (A.fillStyle = "rgba(30,20,70,.7)"),
        A.fill(),
        (A.strokeStyle =
          b.n > 0 ? `rgba(${b.rgb},.6)` : "rgba(150,130,220,.2)"),
        (A.lineWidth = 1.5),
        A.stroke(),
        A.save(),
        (A.globalAlpha = b.n > 0 ? 1 : 0.4),
        rC(A, b.kind, d + 44, k + 52, 54),
        A.restore(),
        f(
          A,
          b.name,
          d + 86,
          k + 30,
          19,
          b.n > 0 ? "#fff" : "#8a82b8",
          "left",
          900,
        ),
        f(
          A,
          `${b.n} / ${wA}`,
          d + x - 14,
          k + 30,
          18,
          b.n > 0 ? "#ffe27a" : "#6a62a0",
          "right",
          900,
        ),
        f(A, b.line, d + 86, k + 56, 14, "#c9c2ff", "left", 600),
        A.beginPath(),
        A.roundRect(d + 86, k + 72, 62, 28, 8),
        (A.fillStyle = "rgba(255,255,255,.14)"),
        A.fill(),
        f(A, `${b.key} 키`, d + 117, k + 87, 16, "#fff", "center", 800),
        f(
          A,
          b.n > 0 ? "전투 중에 바로 써요" : "작업대에서 만들어요",
          d + 14,
          k + 112,
          13,
          "#9a92d8",
          "left",
          600,
        ));
    }),
    _(A, 590, 156, 630, 534, r.gold, 0.82),
    f(A, "작업대", 616, 190, 20, "#ffe27a", "left", 800),
    f(A, "재료를 직접 올려서 만들어요", 1200, 190, 14, "#8f87c8", "right", 600),
    A.beginPath(),
    A.roundRect(606, 208, 598, 140, 16));
  const n = A.createLinearGradient(0, 208, 0, 348);
  (n.addColorStop(0, "rgba(54,36,104,.9)"),
    n.addColorStop(1, "rgba(24,14,58,.9)"),
    (A.fillStyle = n),
    A.fill(),
    (A.strokeStyle = `rgba(${r.gold},.5)`),
    (A.lineWidth = 1.6),
    A.stroke(),
    dA.forEach((b, v) => Pa(t, A, b, v, e)),
    (A.fillStyle = E.r ? "#ffe27a" : "rgba(200,190,255,.35)"),
    A.beginPath(),
    A.moveTo(1038, 264),
    A.lineTo(1062, 278),
    A.lineTo(1038, 292),
    A.closePath(),
    A.fill());
  const o = 1076,
    l = 224,
    a = 116,
    h = 108,
    y = !!E.r && !E.why,
    m = t.craftFlash > 0 && !ot(t.bench) ? t.craftLast : null;
  if (
    (A.beginPath(),
    A.roundRect(o, l, a, h, 12),
    (A.fillStyle = y || m ? "rgba(84,62,18,.9)" : "rgba(14,8,40,.7)"),
    A.fill(),
    (A.strokeStyle =
      y || m
        ? `rgba(${r.gold},${0.75 + 0.25 * Math.sin(e * 6)})`
        : "rgba(150,130,220,.28)"),
    (A.lineWidth = y || m ? 2.6 : 1.4),
    !E.r && !m && A.setLineDash([5, 5]),
    A.stroke(),
    A.setLineDash([]),
    m)
  ) {
    const b = 1 + (0.3 * Math.max(0, t.craftFlash - 0.5)) / 0.4;
    (A.save(),
      A.translate(PA[0], 262),
      A.scale(b, b),
      (A.globalCompositeOperation = "lighter"),
      O(A, m.r.rgb, 0, 0, 62, 0.7),
      (A.globalCompositeOperation = "source-over"),
      m.r.kind === "sword"
        ? Ct(A, SA(m.sword || "iron"), 0, 0, 62, e)
        : LC(A, m.r, 0, 0, 62),
      A.restore(),
      f(A, "완성!", PA[0], 318, 15, "#ffe27a", "center", 900));
  } else if (E.r) {
    if (
      (A.save(),
      (A.globalAlpha = E.why ? 0.45 : 1),
      (A.globalCompositeOperation = "lighter"),
      O(A, E.r.rgb, PA[0], 262, 54, 0.45),
      (A.globalCompositeOperation = "source-over"),
      E.r.kind === "sword")
    ) {
      const b = ve(g, t.inv.sword);
      Ct(A, b || SA("iron"), PA[0], 262, 62, e);
    } else LC(A, E.r, PA[0], 262, 62);
    (A.restore(),
      f(
        A,
        le(A, E.title, 104, 14, 800),
        PA[0],
        318,
        14,
        y ? "#ffe27a" : "#a8a0d4",
        "center",
        800,
      ));
  } else
    f(
      A,
      "?",
      PA[0],
      276,
      50,
      t.bench && ot(t.bench) ? "#7a72a8" : "#4a4378",
      "center",
      900,
    );
  (E.r && !E.why
    ? (f(A, E.title, 606, 372, 20, "#ffe27a", "left", 900),
      f(A, E.line, 1204, 372, 14, "#d8d2ff", "right", 600))
    : E.r
      ? (f(A, E.title, 606, 372, 20, "#a8a0d4", "left", 900),
        f(A, E.why, 1204, 372, 14, "#ffb0b8", "right", 700))
      : ot(t.bench)
        ? (f(A, "맞는 조합법이 없어요", 606, 372, 18, "#ffb08a", "left", 800),
          f(
            A,
            "아래 조합법을 보고 개수를 맞춰 봐요",
            1204,
            372,
            14,
            "#c9c2ff",
            "right",
            600,
          ))
        : (f(
            A,
            "왼쪽 가방의 재료를 눌러 올려 봐요",
            606,
            372,
            17,
            "#9a92d8",
            "left",
            700,
          ),
          f(A, "다 올렸으면 조합하기", 1204, 372, 14, "#8f87c8", "right", 600)),
    YB(
      t,
      A,
      606,
      392,
      224,
      46,
      "조합하기 (Enter)",
      y,
      () => t.benchCraft(),
      20,
    ),
    V(
      t,
      A,
      842,
      392,
      176,
      46,
      "모두 내리기 (C)",
      () => t.benchClear(),
      !1,
      17,
      { disabled: !ot(t.bench) },
    ),
    f(A, "1~4 키: 올리기", 1204, 408, 12, "#8f87c8", "right", 600),
    f(A, "Shift + 1~4: 내리기", 1204, 426, 12, "#8f87c8", "right", 600),
    f(A, "조합법", 616, 468, 16, "#ffe27a", "left", 800),
    f(
      A,
      "개수가 딱 맞아야 해요 · 회복약·폭탄은 같은 비율로 여러 개",
      1204,
      468,
      12,
      "#8f87c8",
      "right",
      600,
    ),
    js.forEach((b, v) => {
      const k = 482 + v * 29,
        x = 598,
        T = 27,
        P = E.r === b,
        K = !P && lE(t.bench, b);
      (A.beginPath(),
        A.roundRect(606, k, x, T, 8),
        (A.fillStyle = P
          ? "rgba(255,210,74,.18)"
          : K
            ? "rgba(120,100,230,.26)"
            : "rgba(30,20,70,.55)"),
        A.fill(),
        (A.strokeStyle = P
          ? `rgba(${r.gold},.9)`
          : K
            ? "rgba(190,170,255,.6)"
            : "rgba(150,130,220,.18)"),
        (A.lineWidth = P ? 1.8 : 1.2),
        A.stroke(),
        LC(A, b, 626, k + 14, 22),
        f(A, b.name, 646, k + 14, 15, P ? "#ffe27a" : "#fff", "left", 800),
        dA
          .filter((p) => b.cost[p])
          .forEach((p, S) => {
            const D = 746 + S * 56;
            (Ft(A, p, D, k + 14, 18),
              f(
                A,
                `×${b.cost[p]}`,
                D + 13,
                k + 15,
                14,
                "#d8d2ff",
                "left",
                800,
              ));
          }),
        f(
          A,
          le(A, b.desc, 262, 12.5, 500),
          924,
          k + 14,
          12.5,
          "#b9b0ff",
          "left",
          500,
        ));
    }),
    t.ufx.drawAdd(A),
    (A.globalCompositeOperation = "source-over"));
}
function gg(t, A, e, C, g, s, i, B = !1) {
  (t.beginPath(),
    t.roundRect(A, e, C, g, 4),
    (t.fillStyle = "rgba(255,255,255,.16)"),
    t.fill(),
    !(s <= 0) &&
      (t.beginPath(),
      t.roundRect(A, e, Math.max(g, C * Math.min(1, s)), g, 4),
      (t.fillStyle = B ? "#ff9a7a" : `rgb(${i})`),
      t.fill()));
}
function Va(t, A, e) {
  const C = t.world.sword,
    g = t.world.bag,
    s = C.dur ? ht(g, C) : 0;
  (_(A, 60, 156, 500, 534, r.gold, 0.82),
    f(A, "지금 든 칼", 86, 190, 20, "#ffe27a", "left", 800),
    (A.globalCompositeOperation = "lighter"),
    O(A, C.rgb, 190, 300, 130, 0.35),
    (A.globalCompositeOperation = "source-over"),
    Ct(A, C, 190, 300, 168, e),
    f(A, C.name, 300, 252, 30, "#fff", "left", 900),
    f(
      A,
      `피해 ${C.dmg} · 간격 ${C.cd.toFixed(2)}초`,
      300,
      290,
      17,
      `rgb(${C.rgb})`,
      "left",
      800,
    ),
    Vg(A, C.desc, 230, 15)
      .slice(0, 4)
      .forEach((E, I) =>
        f(A, E, 300, 322 + I * 22, 15, "#d8d2ff", "left", 500),
      ),
    C.dur
      ? (f(
          A,
          `내구도 ${s} / ${C.dur}`,
          86,
          424,
          16,
          s <= C.dur * 0.1 ? "#ffd27a" : "#9fe8ff",
          "left",
          900,
        ),
        gg(A, 86, 440, 448, 12, s / C.dur, C.rgb, s <= C.dur * 0.1))
      : f(A, "내구도 — 부러지지 않아요", 86, 424, 16, "#ffe27a", "left", 900),
    (A.fillStyle = "rgba(255,255,255,.12)"),
    A.fillRect(86, 468, 448, 1),
    [
      "오른쪽에서 가진 칼을 눌러 바꿔 들어요",
      "칼은 적을 벨 때마다 닳고, 부러지면 나무검으로 바뀌어요",
      "작업대에서 쇠조각 3개로 칼을 고쳐요",
      "무기 상인의 야시장에서 새 칼을 살 수 있어요",
    ].forEach((E, I) =>
      f(
        A,
        le(A, E, 448, 15, I === 0 ? 800 : 600),
        86,
        498 + I * 32,
        15,
        I === 0 ? "#ffe27a" : "#c9c2ff",
        "left",
        I === 0 ? 800 : 600,
      ),
    ));
  const B = t.inv.dev ? [...Et, wt] : Et;
  (_(A, 590, 156, 630, 534, r.cyan, 0.82),
    f(A, "가진 칼", 616, 190, 20, "#9fe8ff", "left", 800),
    f(
      A,
      `${t.inv.swords.length} / ${B.length}`,
      1200,
      190,
      18,
      "#9fe8ff",
      "right",
      800,
    ),
    B.forEach((E, I) => {
      const Q = 606 + (I % 3) * 202,
        n = 208 + Math.floor(I / 3) * 118,
        o = 190,
        l = 110,
        a = t.inv.swords.includes(E.id),
        h = C.id === E.id,
        y = a && Zs(g, E),
        m = a && !h && Rt(t, Q, n, o, l);
      (A.beginPath(),
        A.roundRect(Q, n, o, l, 12),
        (A.fillStyle = h
          ? "rgba(255,210,74,.14)"
          : m
            ? "rgba(120,100,230,.38)"
            : "rgba(30,20,70,.7)"),
        A.fill(),
        (A.strokeStyle = h
          ? "rgba(255,210,74,.85)"
          : y
            ? "rgba(255,110,130,.6)"
            : a
              ? `rgba(${E.rgb},.55)`
              : "rgba(150,130,220,.2)"),
        (A.lineWidth = h ? 2.4 : 1.5),
        A.stroke());
      const b = a || h;
      if (
        (A.save(),
        (A.globalAlpha = b ? (y ? 0.5 : 1) : 0.28),
        Ct(A, E, Q + 36, n + 40, 54, e + I),
        A.restore(),
        f(
          A,
          b ? le(A, E.name, 110, 16, 900) : "???",
          Q + 68,
          n + 28,
          16,
          b ? "#fff" : "#6a62a0",
          "left",
          900,
        ),
        f(
          A,
          h ? "들고 있어요" : y ? "부러졌어요" : a ? "눌러서 들기" : "미보유",
          Q + 68,
          n + 52,
          13,
          h ? "#ffe27a" : y ? "#ff8aa0" : a ? "#9fe8ff" : "#6a62a0",
          "left",
          800,
        ),
        a && E.dur)
      ) {
        const v = ht(g, E);
        (gg(A, Q + 14, n + 80, o - 28, 8, v / E.dur, E.rgb, v <= E.dur * 0.1),
          f(
            A,
            `${v} / ${E.dur}`,
            Q + o - 14,
            n + 98,
            12,
            y ? "#ff8aa0" : "#c9c2ff",
            "right",
            700,
          ));
      } else
        a &&
          f(
            A,
            "부러지지 않아요",
            Q + o / 2,
            n + 90,
            12,
            "#ffe27a",
            "center",
            700,
          );
      m &&
        ((t.cursor = "pointer"),
        t.clicked && ((t.clicked = !1), t.equip(E.id)));
    }));
}
function Ka(t, A, e) {
  const C = t.world.hero;
  let g = null;
  (_(A, 60, 156, 316, 534, r.violet, 0.82),
    _(A, 388, 156, 372, 534, r.violet, 0.82),
    f(A, "이번 판에 고른 힘", 412, 190, 20, "#b9b0ff", "left", 800));
  const s = [...Object.keys(C.weapons), ...Object.keys(C.passives)];
  (s.length ||
    f(
      A,
      "아직 고른 것이 없어요. 레벨업 때 골라요",
      412,
      240,
      16,
      "#9a92d8",
      "left",
      600,
    ),
    s.slice(0, 12).forEach((B, E) => {
      const I = ke.find((y) => y.id === B),
        Q = C.weapons[B] || C.passives[B],
        n = Q >= I.max && !!I.finale,
        o = 404,
        l = 210 + E * 39,
        a = 340,
        h = Rt(t, o, l, a, 35);
      (h &&
        (g = {
          id: B,
          name: n ? I.finale.name : I.name,
          rgb: n ? "255,236,150" : I.rgb,
        }),
        A.beginPath(),
        A.roundRect(o, l, a, 35, 9),
        (A.fillStyle = n
          ? "rgba(255,200,80,.12)"
          : h
            ? "rgba(70,50,140,.8)"
            : "rgba(30,20,70,.7)"),
        A.fill(),
        (A.strokeStyle = n
          ? "rgba(255,210,90,.8)"
          : `rgba(${I.rgb},${h ? 0.9 : 0.45})`),
        (A.lineWidth = n ? 2 : 1.3),
        A.stroke(),
        ee(A, B, o + 22, l + 18, 24, n ? "255,236,150" : I.rgb),
        f(
          A,
          n ? I.finale.name : I.name,
          o + 46,
          l + 18,
          16,
          n ? "#ffe9a0" : "#fff",
          "left",
          900,
        ));
      for (let y = 0; y < I.max; y++)
        ((A.fillStyle =
          y < Q ? (n ? "#ffd24a" : `rgb(${I.rgb})`) : "rgba(255,255,255,.2)"),
          A.beginPath(),
          A.arc(o + 176 + y * 11, l + 18, 3.4, 0, M),
          A.fill());
      n
        ? (A.beginPath(),
          A.roundRect(o + a - 56, l + 6, 46, 23, 11),
          (A.fillStyle = "#ffd24a"),
          A.fill(),
          f(A, "종결", o + a - 33, l + 18, 14, "#2a1604", "center", 900))
        : f(
            A,
            `Lv.${Q}`,
            o + a - 12,
            l + 18,
            16,
            `rgb(${I.rgb})`,
            "right",
            900,
          );
    }),
    _(A, 772, 156, 448, 534, r.cyan, 0.82),
    f(A, "산 패시브", 798, 190, 20, "#9fe8ff", "left", 800));
  const i = et.filter((B) => (t.inv.perks[B.id] || 0) > 0).length;
  (f(A, `${i} / ${et.length}`, 1196, 190, 18, "#9fe8ff", "right", 800),
    et.forEach((B, E) => {
      const I = 232 + E * 40,
        Q = t.inv.perks[B.id] || 0;
      (Rt(t, 784, I - 19, 424, 38) &&
        ((g = { id: B.id, name: B.name, rgb: B.rgb }),
        (A.fillStyle = "rgba(120,100,220,.16)"),
        A.beginPath(),
        A.roundRect(784, I - 19, 424, 38, 9),
        A.fill()),
        A.save(),
        (A.globalAlpha = Q > 0 ? 1 : 0.4),
        (A.fillStyle = `rgb(${B.rgb})`),
        A.beginPath(),
        A.arc(808, I, 6, 0, M),
        A.fill(),
        f(A, B.name, 826, I + 1, 17, "#fff", "left", 800));
      for (let n = 0; n < B.max; n++)
        ((A.fillStyle = n < Q ? `rgb(${B.rgb})` : "rgba(255,255,255,.22)"),
          A.beginPath(),
          A.arc(946 + n * 13, I, 4.2, 0, M),
          A.fill());
      (A.restore(),
        f(
          A,
          Q > 0 ? Zt[B.id](Q) : "아직 없어요",
          1198,
          I + 1,
          14,
          Q > 0 ? "#d8d2ff" : "#6a62a0",
          "right",
          600,
        ));
    }),
    f(
      A,
      "패시브는 마법 상인의 야시장에서 살 수 있어요",
      798,
      672,
      14,
      "#9a92d8",
      "left",
      600,
    ),
    ko(t, A, e, 60, 156, 316, 534, g));
}
function Us(t, A, e) {
  const C = Og(t);
  if (
    (C
      ? ba(t, A, e)
      : ((A.fillStyle = "rgba(4,2,20,.92)"), A.fillRect(0, 0, c, w)),
    z(A, "가방", 60, 56, 46, "#fff", "left"),
    f(
      A,
      "시간이 멈춰 있어요  ·  천천히 살펴봐요",
      176,
      64,
      17,
      "#c9c2ff",
      "left",
      700,
    ),
    Ug(A, c - 200, 58, t.inv.bank),
    V(t, A, c - 180, 32, 120, 52, "닫기", () => t.closeInv(), !1, 20),
    Ja.forEach((g, s) =>
      V(
        t,
        A,
        60 + s * 176,
        102,
        166,
        44,
        g,
        () => {
          t.invTab = s;
        },
        t.invTab === s,
        18,
      ),
    ),
    f(A, "← → 로 탭을 바꿔요", 1220, 124, 14, "#8f87c8", "right", 600),
    C)
  ) {
    na(t);
    return;
  }
  (t.invTab === 0 ? Ua(t, A, e) : t.invTab === 1 ? Va(t, A, e) : Ka(t, A, e),
    t.shopMsg.t > 0
      ? f(
          A,
          t.shopMsg.text,
          c / 2,
          706,
          17,
          t.shopMsg.ok ? "#9fffc4" : "#ffb0b8",
          "center",
          800,
        )
      : f(
          A,
          "Esc 또는 B 로 돌아가요",
          c / 2,
          706,
          14,
          "#9a92d8",
          "center",
          600,
        ));
}
function Ya() {
  const t = this.world.vendor;
  t &&
    (t.offers.length ||
      (t.offers = bE(t.kind, this.inv.swords, this.inv.perks)),
    (this.scene = "market"),
    (this.marketT = 0),
    (this.sel = 0),
    (this.lockT = 0.35),
    (this.shopMsg.t = 0),
    this.ufx.clear(),
    this.snd.play("bell"));
}
function za() {
  const t = this.world.vendor;
  (t &&
    (!t.offers.length || t.offers.every((A) => A.bought)) &&
    (t.t = Math.min(t.t, 2.5)),
    cC(this),
    (this.scene = "play"));
}
function Ha(t) {
  (t === "play" && (this.world.state !== "play" || this.world.cine)) ||
    ((this.invFrom = t), (this.scene = "inv"), (this.shopMsg.t = 0));
}
function Wa() {
  (this.benchReturn(),
    (this.craftFlash = 0),
    (this.scene = this.invFrom === "pause" ? "pause" : "play"));
}
function Na(t) {
  ((this.invTab = (this.invTab + t + 3) % 3), this.snd.play("click"));
}
function Xa(t, A = !0) {
  this.shopMsg = { text: t, t: 2.8, ok: A };
}
function qa(t) {
  if (this.lockT > 0) return;
  const A = this.world,
    e = A.vendor?.offers[t];
  if (!e || e.bought) return;
  if (this.inv.bank < e.price) {
    (this.snd.play("click"),
      this.shopSay(
        "캐시가 모자라요. 층을 클리어하거나 쓰러지면 캐시가 쌓여요",
        !1,
      ));
    return;
  }
  let C;
  if (e.kind === "supply") {
    const g = Eg(e.id);
    if (!g) {
      e.bought = !0;
      return;
    }
    const s = pE(A.bag, g, this.inv.sword);
    if (s) {
      (this.snd.play("click"), this.shopSay(s, !1));
      return;
    }
    const i = mE(A.bag, g, this.inv.sword);
    (i.sword &&
      this.inv.sword === i.sword &&
      A.sword.id !== i.sword &&
      (A.sword = SA(i.sword)),
      (C = i.msg));
  } else if (e.kind === "sword") {
    const g = SA(e.id);
    (this.inv.swords.includes(g.id) || this.inv.swords.push(g.id),
      (C = `「${g.name}」 구매 완료! 바로 들거나 가방(B)에서 고를 수 있어요`));
  } else {
    const g = Gs(e.id),
      s = (g && this.inv.perks[g.id]) || 0;
    if (!g || s >= g.max) {
      e.bought = !0;
      return;
    }
    ((this.inv.perks[g.id] = s + 1),
      A.syncPerks(this.inv.perks),
      (C = `「${g.name}」 Lv.${s + 1}  ·  ${Zt[g.id](s + 1)}`),
      mo(this, g, s + 1));
  }
  ((this.inv.bank -= e.price),
    (e.bought = !0),
    this.save(),
    this.syncVendors(),
    e.kind !== "perk" && this.snd.play("card"),
    this.shopSay(C));
}
function Ga(t, A = !1) {
  const e = this.world.bag,
    C = Math.min(e.mats[t], A ? 5 : 1);
  if (C <= 0) {
    this.snd.play("click");
    return;
  }
  ((e.mats[t] -= C),
    (this.bench[t] += C),
    (this.benchPop[t] = 0.3),
    (this.shopMsg.t = 0),
    this.snd.play("click"));
}
function ja(t, A = !1) {
  const e = Math.min(this.bench[t], A ? 5 : 1);
  e <= 0 ||
    ((this.bench[t] -= e),
    (this.world.bag.mats[t] += e),
    (this.benchPop[t] = 0.3),
    (this.shopMsg.t = 0));
}
function Za() {
  const t = this.world.bag;
  for (const A of dA) ((t.mats[A] += this.bench[A]), (this.bench[A] = 0));
}
function _a() {
  if (ot(this.bench)) {
    for (const t of dA) this.bench[t] && (this.benchPop[t] = 0.3);
    (this.benchReturn(), (this.shopMsg.t = 0), this.snd.play("click"));
  }
}
function $a() {
  if (!ot(this.bench)) {
    (this.snd.play("click"),
      this.shopSay("작업대가 비었어요. 가방의 재료를 눌러 올려요", !1));
    return;
  }
  const t = this.world,
    A = t.bag,
    e = ti(A, this.bench, this.inv.sword);
  if (!e.r) {
    (this.snd.play("click"),
      this.shopSay(
        "맞는 조합법이 없어요. 오른쪽 조합법을 보고 다시 올려 봐요",
        !1,
      ));
    return;
  }
  if (e.why) {
    (this.snd.play("click"), this.shopSay(e.why, !1));
    return;
  }
  const C = hE(A, e.r, this.inv.sword, e.k);
  ((this.bench = ye()),
    C.sword &&
      this.inv.sword === C.sword &&
      t.sword.id !== C.sword &&
      (t.sword = SA(C.sword)),
    (this.craftFlash = 0.9),
    (this.craftLast = { r: e.r, sword: C.sword }),
    this.ufx.ring(PA[0], PA[1], 8, 120, 0.5, e.r.rgb, 5),
    this.ufx.burst(PA[0], PA[1], e.r.rgb, 30, 360, 0.8, 4),
    this.ufx.burst(PA[0], PA[1], r.white, 10, 260, 0.5, 3, !0),
    this.shopSay(C.msg),
    this.snd.play("level"));
}
function A0() {
  if (!this.inv.dev) return;
  const t = this.world;
  ((t.bag.maker = !t.bag.maker),
    (this.inv.mshield = t.bag.maker),
    this.save(),
    this.snd.play("card"),
    this.shopSay(
      t.bag.maker
        ? "제작자의 방패를 들었어요. 닳지 않고 패링이 아주 길어요"
        : `${VA(t.bag.shield).name}로 바꿔 들었어요`,
    ));
}
function t0(t) {
  const A = this.world;
  if (
    !this.inv.swords.includes(t) ||
    (A.sword.id === t && this.inv.sword === t)
  )
    return;
  if (this.litRun) {
    (this.snd.play("click"),
      this.shopSay("빛의 한 판은 나무검으로만 해요", !1));
    return;
  }
  const e = SA(t);
  if (Zs(A.bag, e)) {
    (this.snd.play("click"),
      this.shopSay(
        `${e.name}은 부러졌어요. 작업대에서 쇠조각 3개로 고쳐요`,
        !1,
      ));
    return;
  }
  ((this.inv.sword = t),
    (A.sword = e),
    (A.hero.slashCd = 0),
    this.save(),
    this.snd.play("card"),
    this.shopSay(`「${e.name}」을 들었어요. 다음 판도 이 칼로 시작해요`));
}
const e0 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      benchAdd: Ga,
      benchClear: _a,
      benchCraft: $a,
      benchReturn: Za,
      benchTake: ja,
      buyOffer: qa,
      closeInv: Wa,
      closeMarket: za,
      equip: t0,
      openInv: Ha,
      openMarket: Ya,
      setInvTab: Na,
      shopSay: Xa,
      toggleMakerShield: A0,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function C0() {
  try {
    localStorage.setItem(
      TB,
      JSON.stringify({
        settings: this.settings,
        best: this.best,
        inv: this.inv,
        seenIntro: this.seenIntro,
      }),
    );
  } catch {}
}
function g0() {
  try {
    const t = localStorage.getItem(Tt);
    if (!t) return null;
    const A = JSON.parse(t);
    return Tg(A)
      ? { time: A.time, lvl: A.hero.lvl, sword: A.sword, floor: A.floor ?? 1 }
      : (localStorage.removeItem(Tt), null);
  } catch {
    return null;
  }
}
function s0() {
  const t = this.world;
  if (!this.runActive || t.state !== "play") return !1;
  this.benchReturn();
  try {
    const A = t.serialize();
    return (
      localStorage.setItem(
        Tt,
        JSON.stringify(A, (e, C) =>
          typeof C == "number" ? Math.round(C * 100) / 100 : C,
        ),
      ),
      (this.run = {
        time: A.time,
        lvl: A.hero.lvl,
        sword: A.sword,
        floor: A.floor ?? 1,
      }),
      !0
    );
  } catch {
    return !1;
  }
}
function i0() {
  try {
    localStorage.removeItem(Tt);
  } catch {}
  this.run = null;
}
function B0(t, A) {
  const e = Math.round(L(this.settings[t] + A, 0, 1) * 10) / 10;
  ((this.settings[t] = e),
    t === "music" ? (this.snd.musVol = e) : (this.snd.sfxVol = e),
    this.snd.apply(),
    this.save());
}
function E0(t) {
  ((this.settings.quality = L(this.settings.quality + t, 0, 2)),
    (this.litQ = this.settings.quality),
    this.renderer && (this.renderer.quality = this.settings.quality),
    (this.fx.density = this.ufx.density =
      [0.4, 0.75, 1][this.settings.quality]),
    this.fit(),
    this.save());
}
function I0(t, A) {
  if (!this.settings.rumble) return;
  navigator
    .getGamepads?.()[0]
    ?.vibrationActuator?.playEffect?.("dual-rumble", {
      startDelay: 0,
      duration: A,
      weakMagnitude: Math.min(1, t * 0.8),
      strongMagnitude: Math.min(1, t),
    })
    ?.catch?.(() => {});
}
function Q0() {
  ((this.settings.rumble = !this.settings.rumble),
    this.save(),
    this.settings.rumble && this.rumble(0.6, 200));
}
function n0() {
  ((this.snd.muted = !this.snd.muted), this.snd.apply());
}
function o0() {
  !this.litRun ||
    !this.light?.ok ||
    ((this.litOn = !this.litOn), (this.litSum = this.litN = this.litSlow = 0));
}
function r0() {
  !this.litRun ||
    !this.light ||
    !this.litOn ||
    (this.light.view = (this.light.view + 1) % 4);
}
function a0() {
  const t = !Qg();
  ME(t, this.canvas.parentElement || this.canvas).then((A) => {
    if (A || !t) return;
    const e = "이 화면에서는 전체화면을 켤 수 없어요";
    ((this.fullMsg = { text: e, t: 3 }),
      this.scene === "play" && this.world.say(e, r.pink));
  });
}
const l0 = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        cycleLitView: r0,
        dropRun: i0,
        peekRun: g0,
        rumble: I0,
        save: C0,
        saveRun: s0,
        setQuality: E0,
        setVol: B0,
        toggleFull: a0,
        toggleLit: o0,
        toggleMute: n0,
        toggleRumble: Q0,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  Vs = (t) =>
    (t.st === 2 ? NA + 1 : t.floor) * 1e3 + Math.min(999, Math.floor(t.time)),
  c0 = (t) =>
    [...t].sort(
      (A, e) =>
        (A.st === 3 ? 1 : 0) - (e.st === 3 ? 1 : 0) ||
        Vs(e) - Vs(A) ||
        e.kills - A.kills ||
        A.slot - e.slot,
    ),
  Ks = [
    {
      id: "coop",
      name: "협동 탑 오르기",
      short: "함께 10층까지",
      lines: [
        "같은 탑, 같은 몬스터와 보스를 함께 상대해요",
        "몬스터를 잡으면 근처 모두가 보상을 받아요",
        "쓰러지면 20초 뒤 동료 곁에서 일어나요",
        "모두 한꺼번에 쓰러지면 끝이에요",
      ],
    },
    {
      id: "race",
      name: "각자 올라 경쟁",
      short: "누가 더 높이 가나",
      lines: [
        "모두 나무검으로 1층부터 각자 따로 올라요",
        "구석에 모두의 층·생존 순위가 실시간으로 떠요",
        "더 높은 층까지 간 사람이 이기고",
        "같은 층이면 더 오래 버틴 사람이 이겨요",
      ],
    },
    {
      id: "duel",
      name: "서로 대전",
      short: "마지막 한 명이 이겨요",
      lines: [
        "몬스터 없는 경기장에서 칼·패링·대시로 싸워요",
        "마지막 한 명이 남으면 한 판 승리",
        "먼저 2판을 이기면 우승이에요",
        "오래 끌면 경기장이 좁아져요",
      ],
    },
  ],
  sg = { coop: !0, race: !0, duel: !0 },
  JC = 0.05,
  Ys = 15e3;
class zB {
  net = new CI();
  role = "host";
  slot = 0;
  code = "";
  mode = "coop";
  players = [];
  names = new Map();
  live = !1;
  gone = !1;
  ready = new Set();
  race = new Map();
  raceDone = !1;
  myEnd = 0;
  raceT = 0;
  raceDirty = !1;
  dWins = {};
  dRd = 1;
  dWait = 0;
  dMatchOver = !1;
  dOver = !1;
  G;
  acc = 0;
  ping = 0;
  known = new Map();
  joinWait = null;
  constructor(A) {
    this.G = A;
  }
  async create(A) {
    ((this.role = "host"),
      (this.slot = 0),
      (this.net.onMsg = (e, C, g) => this.hostMsg(e, C, g)),
      (this.net.onGone = (e) => this.hostGone(e)),
      (this.code = await this.net.host()),
      this.setPlayers([{ slot: 0, name: A }]));
  }
  async join(A, e) {
    ((this.role = "guest"),
      (this.net.onMsg = (C, g) => this.guestMsg(g)),
      (this.net.onGone = () => this.lost("방장과의 연결이 끊겼어요")),
      await this.net.join(A),
      (this.code = A),
      await new Promise((C, g) => {
        const s = setTimeout(() => g(new it("timeout")), 1e4);
        ((this.joinWait = {
          ok: () => {
            (clearTimeout(s), C());
          },
          no: (i) => {
            (clearTimeout(s), g(i));
          },
        }),
          this.net.send(0, { t: "hi", name: e, ver: Bs }));
      }));
  }
  leave() {
    this.gone ||
      ((this.gone = !0),
      (this.live = !1),
      this.role === "guest" && this.net.send(0, { t: "bye" }),
      this.net.close());
  }
  lost(A) {
    this.gone ||
      ((this.gone = !0), (this.live = !1), this.net.close(), this.G.mpLost(A));
  }
  get me() {
    return this.players.find((A) => A.slot === this.slot);
  }
  setPlayers(A) {
    for (const e of A) this.names.set(e.slot, e.name);
    this.players = A;
  }
  nameOf(A) {
    return (
      this.players.find((e) => e.slot === A)?.name ??
      this.names.get(A) ??
      "누군가"
    );
  }
  setMode(A) {
    this.role !== "host" ||
      this.live ||
      !sg[A] ||
      ((this.mode = A), this.syncLobby());
  }
  syncLobby() {
    this.net.sendAll({ t: "lobby", pl: this.players, mode: this.mode });
  }
  start() {
    if (!(this.role !== "host" || this.live)) {
      if (this.mode === "duel" && this.players.length < 2) {
        this.G.mpNote("대전은 2명 이상 모여야 시작할 수 있어요", !1);
        return;
      }
      ((this.live = !0),
        this.ready.clear(),
        this.known.clear(),
        this.resetMode(),
        this.net.sendAll({ t: "go", mode: this.mode, pl: this.players }),
        this.G.startMulti(this));
    }
  }
  resetMode() {
    if (
      (this.race.clear(),
      (this.raceDone = !1),
      (this.myEnd = 0),
      (this.raceT = 0),
      (this.raceDirty = !1),
      (this.dWins = {}),
      (this.dRd = 1),
      (this.dWait = 0),
      (this.dMatchOver = !1),
      (this.dOver = !1),
      (this.acc = 0),
      this.mode === "race")
    )
      for (const A of this.players)
        this.race.set(A.slot, {
          slot: A.slot,
          floor: 1,
          time: 0,
          st: 0,
          lvl: 1,
          kills: 0,
        });
  }
  finished() {
    ((this.live = !1), this.ready.clear(), (this.acc = 0));
  }
  hostMsg(A, e, C) {
    const g = this.G;
    if (A < 0) {
      if (e.t !== "hi") return;
      const i = this.live
        ? "started"
        : e.ver !== Bs
          ? "ver"
          : this.players.length >= AI
            ? "full"
            : "";
      if (i) {
        try {
          C.send(JSON.stringify({ t: "no", why: i }));
        } catch {}
        this.net.closeLater(C);
        return;
      }
      let B = 1;
      for (; this.players.some((Q) => Q.slot === B); ) B++;
      const E =
        String(e.name || "손님")
          .trim()
          .slice(0, 8) || "손님";
      let I = E;
      for (let Q = 2; Q < 10 && this.players.some((n) => n.name === I); Q++)
        I = E.slice(0, 7) + Q;
      (this.net.assign(B, C),
        this.players.push({ slot: B, name: I }),
        this.names.set(B, I),
        this.net.send(B, { t: "ok", slot: B, name: I }),
        this.syncLobby(),
        g.mpNote(`${I}님이 들어왔어요`, !0));
      return;
    }
    const s = g.world;
    switch (e.t) {
      case "p":
        if (!this.live) break;
        if ((s.setAlly(A, e.m), this.mode === "duel")) {
          if ((e.v && e.v.length && s.addViz(A, e.v, !0), Array.isArray(e.dv)))
            for (const i of e.dv) this.routeDv(A, i);
        } else if (this.mode === "coop" && s.state === "play") {
          s.applyHits(e.h || [], e.st || []);
          for (const i of e.rq || []) s.spawnPack(i[0], i[1]);
          e.v && e.v.length && s.addViz(A, e.v, !0);
        }
        break;
      case "rs":
        this.live && this.mode === "race" && this.raceIn(A, e.r);
        break;
      case "rdy":
        (this.ready.add(A), this.checkNext());
        break;
      case "bye":
        this.dropGuest(A);
        break;
    }
  }
  hostGone(A) {
    this.dropGuest(A);
  }
  dropGuest(A) {
    const e = this.players.find((g) => g.slot === A);
    if ((this.net.kick(A), !e)) return;
    ((this.players = this.players.filter((g) => g.slot !== A)),
      this.ready.delete(A),
      this.known.delete(A));
    const C = this.G.world;
    if (this.live) {
      if (this.mode === "race") {
        const g = this.race.get(A);
        g && g.st === 0 && ((g.st = 3), (this.raceDirty = !0));
      } else
        ((C.allies = C.allies.filter((g) => g.slot !== A)),
          this.mode === "coop" && (C.coop = Math.max(1, this.players.length)),
          C.mp === "host" &&
            C.state === "play" &&
            C.shout(`${e.name}님이 나갔어요`, r.pink));
      (this.syncLobby(), this.checkNext());
    } else (this.syncLobby(), this.G.mpNote(`${e.name}님이 나갔어요`, !1));
  }
  guestMsg(A) {
    const e = this.G,
      C = e.world;
    switch (A.t) {
      case "ok":
        ((this.slot = A.slot), this.joinWait?.ok(), (this.joinWait = null));
        break;
      case "no":
        (this.joinWait?.no(new it(A.why in hg ? A.why : "closed")),
          (this.joinWait = null));
        break;
      case "lobby":
        (this.setPlayers(A.pl),
          (this.mode = A.mode),
          this.live &&
            C.mp === "guest" &&
            ((C.allies = C.allies.filter((g) =>
              this.players.some((s) => s.slot === g.slot),
            )),
            (C.coop = Math.max(1, this.players.length))));
        break;
      case "go":
        if (this.live) break;
        (this.setPlayers(A.pl),
          (this.mode = A.mode),
          (this.live = !0),
          this.ready.clear(),
          this.resetMode(),
          e.startMulti(this));
        break;
      case "s":
        this.live && C.mp === "guest" && C.applySnap(A);
        break;
      case "ev":
        if (this.live && C.mp === "guest") for (const g of A.l) C.applyEv(g);
        break;
      case "rd":
        this.ready = new Set(A.s);
        break;
      case "next":
        (this.ready.clear(), e.mpNext());
        break;
      case "dv":
        this.live &&
          C.duel &&
          typeof A.f == "number" &&
          Array.isArray(A.e) &&
          C.duelEvent(A.f, A.e);
        break;
      case "dres":
        this.live &&
          this.mode === "duel" &&
          ((this.dOver = !0), e.finishDuel(A.wins || {}));
        break;
      case "rk":
        this.live && this.mode === "race" && this.raceSet(A.rows);
        break;
      case "rend":
        this.live &&
          this.mode === "race" &&
          !this.raceDone &&
          (this.raceSet(A.rows), (this.raceDone = !0), e.finishRace());
        break;
    }
  }
  pressNext() {
    this.ready.has(this.slot) ||
      (this.ready.add(this.slot),
      this.role === "host" ? this.checkNext() : this.net.send(0, { t: "rdy" }));
  }
  checkNext() {
    this.role !== "host" ||
      !this.live ||
      this.mode !== "coop" ||
      (this.net.sendAll({ t: "rd", s: [...this.ready] }),
      this.G.scene === "clear" &&
        this.players.every((A) => this.ready.has(A.slot)) &&
        (this.ready.clear(), this.net.sendAll({ t: "next" }), this.G.mpNext()));
  }
  readyInfo() {
    return {
      me: this.ready.has(this.slot),
      n: this.players.filter((A) => this.ready.has(A.slot)).length,
      total: this.players.length,
    };
  }
  tick(A) {
    if (this.gone) return;
    const e = this.G,
      C = e.world,
      g = this.net,
      s = performance.now();
    if (
      ((this.ping -= A),
      this.ping <= 0 && ((this.ping = 2), g.sendAll({ t: "ping" })),
      this.role === "guest")
    ) {
      const B = g.seen.get(0);
      if (B !== void 0 && s - B > Ys) {
        this.lost("방장의 소식이 끊겨서 방이 닫혔어요");
        return;
      }
    } else for (const [B, E] of [...g.seen]) s - E > Ys && this.dropGuest(B);
    if (!this.live) return;
    if (this.mode === "race") {
      this.raceTick(A);
      return;
    }
    if (this.mode === "duel") {
      this.duelTick(A);
      return;
    }
    this.role === "host" &&
      C.evs.length &&
      (g.sendAll({ t: "ev", l: C.evs }), (C.evs = []));
    const i = e.scene;
    if (
      !(
        i !== "play" &&
        i !== "bless" &&
        i !== "levelup" &&
        i !== "market" &&
        i !== "inv"
      ) &&
      ((this.acc += A),
      !(this.acc < JC) && ((this.acc = 0), C.state === "play"))
    )
      if (this.role === "host")
        for (const B of g.slots()) {
          if (g.backlog(B) > 12e4) continue;
          let E = this.known.get(B);
          (E || this.known.set(B, (E = new Set())), g.send(B, C.snapFor(B, E)));
        }
      else
        (g.send(0, {
          t: "p",
          m: C.me(),
          h: C.hits,
          st: C.stat,
          rq: C.reqs,
          v: C.viz,
        }),
          (C.hits = []),
          (C.stat = []),
          (C.reqs = []),
          (C.viz = []));
  }
  myRow() {
    const A = this.G.world;
    return {
      slot: this.slot,
      floor: A.floor,
      time: Math.min(A.time, fA),
      st: 0,
      lvl: A.hero.lvl,
      kills: A.hero.kills,
    };
  }
  raceEnd(A) {
    this.myEnd ||
      ((this.myEnd = A),
      this.race.set(this.slot, {
        ...this.myRow(),
        st: A,
        floor: A === 2 ? NA : this.G.world.floor,
        time: A === 2 ? fA : Math.min(this.G.world.time, fA),
      }),
      (this.raceDirty = !0),
      (this.raceT = 0));
  }
  raceView() {
    return c0([...this.race.values()]);
  }
  raceRank() {
    const A = this.raceView().filter((e) => e.st !== 3);
    return {
      rank: Math.max(1, A.findIndex((e) => e.slot === this.slot) + 1),
      total: Math.max(1, A.length),
    };
  }
  raceRows() {
    return [...this.race.values()].map((A) => [
      A.slot,
      A.floor,
      Math.round(A.time * 10) / 10,
      A.st,
      A.lvl,
      A.kills,
    ]);
  }
  raceSet(A) {
    if (!Array.isArray(A)) return;
    const e = this.race.get(this.slot),
      C = new Map();
    for (const g of A)
      !Array.isArray(g) ||
        g.length < 6 ||
        !g.every((s) => Number.isFinite(s)) ||
        C.set(g[0], {
          slot: g[0],
          floor: g[1],
          time: g[2],
          st: g[3],
          lvl: g[4],
          kills: g[5],
        });
    (e && C.set(this.slot, e), (this.race = C));
  }
  raceIn(A, e) {
    const C = this.race.get(A);
    if (
      !C ||
      C.st !== 0 ||
      !Array.isArray(e) ||
      e.length < 5 ||
      !e.every((I) => Number.isFinite(I))
    )
      return;
    const [g, s, i, B, E] = e;
    (this.race.set(A, {
      slot: A,
      floor: L(Math.round(g), 1, NA),
      time: L(s, 0, fA),
      st: L(Math.round(i), 0, 2),
      lvl: Math.max(1, Math.round(B)),
      kills: Math.max(0, Math.round(E)),
    }),
      i !== 0 && (this.raceDirty = !0));
  }
  raceTick(A) {
    if (
      (this.myEnd || this.race.set(this.slot, this.myRow()),
      (this.raceT -= A),
      this.raceT <= 0 || this.raceDirty)
    ) {
      ((this.raceT = 0.5), (this.raceDirty = !1));
      const e = this.race.get(this.slot);
      this.role === "host"
        ? this.net.sendAll({ t: "rk", rows: this.raceRows() })
        : e &&
          this.net.send(0, {
            t: "rs",
            r: [e.floor, Math.round(e.time * 10) / 10, e.st, e.lvl, e.kills],
          });
    }
    this.role === "host" &&
      !this.raceDone &&
      this.race.size > 0 &&
      [...this.race.values()].every((e) => e.st !== 0) &&
      ((this.raceDone = !0),
      this.net.sendAll({ t: "rend", rows: this.raceRows() }),
      this.G.finishRace());
  }
  routeDv(A, e) {
    if (!Array.isArray(e) || typeof e[1] != "number") return;
    const C = e[1];
    C === this.slot
      ? this.G.world.duelEvent(A, e)
      : this.net.send(C, { t: "dv", f: A, e });
  }
  orderNow() {
    return [this.slot, ...this.G.world.allies.map((A) => A.slot)].sort(
      (A, e) => A - e,
    );
  }
  duelRoundEnd(A) {
    const e = this.G.world;
    (A >= 0 && (this.dWins[A] = (this.dWins[A] || 0) + 1),
      (this.dMatchOver =
        this.players.length < 2 || (A >= 0 && this.dWins[A] >= CC)),
      e.evs.push({
        k: "de",
        win: A,
        wins: { ...this.dWins },
        over: this.dMatchOver ? 1 : 0,
      }),
      e.duelEnd(A, this.dWins, this.dMatchOver),
      (this.dWait = this.dMatchOver ? 4.4 : 3.6));
  }
  duelHost(A) {
    const e = this.G.world,
      C = e.duel;
    if (!(!C || this.dOver)) {
      if (C.ph === "fight") {
        const g = e.duelAlive();
        C.ft > 0.4 && g.length <= 1 && this.duelRoundEnd(g.length ? g[0] : -1);
      } else if (C.ph === "end" && (this.dWait -= A) <= 0) {
        if (this.dMatchOver) {
          ((this.dOver = !0),
            this.net.sendAll({ t: "dres", wins: { ...this.dWins } }),
            this.G.finishDuel(this.dWins));
          return;
        }
        this.dRd++;
        const g = this.orderNow();
        (e.evs.push({
          k: "dr",
          rd: this.dRd,
          wins: { ...this.dWins },
          order: g,
        }),
          e.duelRound(this.dRd, this.dWins, g));
      }
    }
  }
  duelTick(A) {
    const e = this.G.world,
      C = this.net;
    if (e.duel)
      if (this.role === "host") {
        if (
          (e.viz.length &&
            (e.evs.push({ k: "v", s: 0, l: e.viz }), (e.viz = [])),
          e.dev.length)
        ) {
          for (const g of e.dev) this.routeDv(0, g);
          e.dev = [];
        }
        if (
          (this.duelHost(A),
          !this.live ||
            (e.evs.length && (C.sendAll({ t: "ev", l: e.evs }), (e.evs = [])),
            (this.acc += A),
            this.acc < JC))
        )
          return;
        this.acc = 0;
        for (const g of C.slots()) {
          if (C.backlog(g) > 12e4) continue;
          let s = this.known.get(g);
          (s || this.known.set(g, (s = new Set())), C.send(g, e.snapFor(g, s)));
        }
      } else {
        if (((this.acc += A), this.acc < JC && !e.viz.length && !e.dev.length))
          return;
        ((this.acc = 0),
          C.send(0, { t: "p", m: e.me(), v: e.viz, dv: e.dev }),
          (e.viz = []),
          (e.dev = []));
      }
  }
}
function h0() {
  try {
    localStorage.setItem(RB, JSON.stringify(this.mpSave));
  } catch {}
}
function f0(t, A) {
  this.mpMsg = { text: t, t: 4, ok: A };
}
function d0() {
  ((this.scene = "mpmenu"),
    (this.mpJoin = !1),
    (this.mpBusy = !1),
    (this.mpMsg.t = 0),
    (this.armed = ""),
    (this.nameField.value = this.mpSave.name),
    setTimeout(() => {
      this.scene === "mpmenu" && !this.mpJoin && this.nameField.focus();
    }, 120));
}
function u0() {
  ((this.scene = "title"), (this.menu = "main"), (this.mpJoin = !1));
}
function p0() {
  ((this.mpJoin = !0),
    (this.mpMsg.t = 0),
    setTimeout(() => this.codeField.focus(), 120));
}
function m0() {
  const t =
    this.nameField.value.replace(/\s+/g, " ").trim().slice(0, 8) || "모험가";
  return ((this.nameField.value = t), (this.mpSave.name = t), this.saveMp(), t);
}
function b0(t) {
  ((this.mp = t),
    (this.mpResult = null),
    (this.mpJoin = !1),
    (this.scene = "lobby"),
    (this.mpMsg = { text: "", t: 0, ok: !0 }),
    this.snd.init(),
    this.snd.play("bell"));
}
async function y0() {
  if (this.mpBusy || this.scene !== "mpmenu") return;
  const t = this.myName();
  ((this.mpBusy = !0), (this.mpMsg.t = 0));
  const A = new zB(this);
  try {
    if ((await A.create(t), this.scene !== "mpmenu")) {
      A.leave();
      return;
    }
    this.enterLobby(A);
  } catch (e) {
    (A.leave(),
      (this.mpMsg = {
        text: hg[e instanceof it ? e.why : "service"],
        t: 9,
        ok: !1,
      }));
  } finally {
    this.mpBusy = !1;
  }
}
async function v0() {
  if (this.mpBusy || this.scene !== "mpmenu") return;
  const t = eI(this.codeField.value);
  if (t.length < de) {
    this.mpMsg = {
      text: `방 코드는 ${de}글자예요. 친구에게 다시 물어봐 주세요`,
      t: 5,
      ok: !1,
    };
    return;
  }
  const A = this.myName();
  ((this.mpBusy = !0), (this.mpMsg.t = 0));
  const e = new zB(this);
  try {
    if ((await e.join(t, A), this.scene !== "mpmenu")) {
      e.leave();
      return;
    }
    this.enterLobby(e);
  } catch (C) {
    (e.leave(),
      (this.mpMsg = {
        text: hg[C instanceof it ? C.why : "service"],
        t: 9,
        ok: !1,
      }));
  } finally {
    this.mpBusy = !1;
  }
}
function k0() {
  const t = this.mp?.code;
  if (!t) return;
  const A = () => this.mpNote("방 코드를 복사했어요. 친구에게 보내 주세요", !0),
    e = () => this.mpNote(`방 코드는 ${t} 예요. 친구에게 알려 주세요`, !0);
  try {
    navigator.clipboard.writeText(t).then(A, e);
  } catch {
    e();
  }
}
function w0() {
  ((this.mp = null),
    this.world.endMulti(),
    (this.leaveAsk = !1),
    (this.mpResult = null),
    (this.runActive = !1),
    (this.clear = null),
    (this.story = null),
    this.snd.stopMusic(),
    this.fx.clear(),
    (this.scene = "mpmenu"),
    (this.mpJoin = !1),
    (this.mpBusy = !1),
    (this.nameField.value = this.mpSave.name));
}
function M0() {
  (this.mp?.leave(), this.leaveMulti(), (this.mpMsg.t = 0));
}
function x0(t) {
  (this.leaveMulti(), (this.mpMsg = { text: t, t: 12, ok: !1 }));
}
function S0() {
  if (this.lockT > 0) return;
  const t = this.mp;
  if (!t) {
    this.scene = "mpmenu";
    return;
  }
  this.mpResult?.wait ||
    (t.finished(),
    (this.world.duel = null),
    this.world.clearNet(),
    (this.mpResult = null),
    this.fx.clear(),
    (this.scene = "lobby"));
}
function F0(t) {
  if (this.loading) return;
  this.snd.init();
  const A = this.world;
  ((this.mp = t),
    (this.leaveAsk = !1),
    (this.mpResult = null),
    (this.mpCash = 0),
    (this.mpNew = !1));
  const e = L(Math.round(Number(this.q.get("floor") || 1)) || 1, 1, NA),
    C = t.mode !== "coop";
  ((A.sword = SA(C ? "wood" : this.inv.sword)),
    (A.perks = C ? {} : { ...this.inv.perks }),
    (A.makerShield = !C && !!this.inv.dev && !!this.inv.mshield),
    A.reset(Number(this.q.get("t") || 0), e),
    t.mode === "duel"
      ? A.setupDuel(t.role, t.slot, t.players)
      : t.mode === "coop" && A.setupMulti(t.role, t.slot, t.players),
    this.syncVendors(),
    t.mode === "race" && (A.canWitch = A.canSmith = !1),
    this.inv.dev && !C && this.fillMats(),
    this.q.has("god") &&
      t.mode !== "duel" &&
      (A.hero.maxHp = A.hero.hp = 99999),
    (this.codeOpen = !1),
    this.begin(),
    (this.runActive = !1),
    t.mode === "duel" && A.duelRound(1, {}, A.duel.order));
}
function T0() {
  this.scene !== "clear" || !this.mp || (this.begin(), (this.runActive = !1));
}
const R0 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      enterLobby: b0,
      leaveMulti: w0,
      mpBack: u0,
      mpCopy: k0,
      mpCreate: y0,
      mpJoinNow: v0,
      mpLeave: M0,
      mpLost: x0,
      mpNext: T0,
      mpNote: f0,
      mpOpenJoin: p0,
      mpToLobby: S0,
      myName: m0,
      openMulti: d0,
      saveMp: h0,
      startMulti: F0,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function D0(t, A) {
  if (this.cheat) return;
  const e = this.mpSave;
  (this.mp?.mode === "race"
    ? t > e.race && ((e.race = t), (this.mpNew = t > 1))
    : (t > e.coop && ((e.coop = t), (this.mpNew = t > 1)), A && e.coopWins++),
    this.saveMp());
}
function L0(t, A) {
  const e = this.world,
    g = [
      {
        slot: this.mp.slot,
        name: e.meName,
        lvl: e.hero.lvl,
        kills: e.hero.kills,
        me: !0,
      },
    ];
  for (const s of e.allies)
    g.push({ slot: s.slot, name: s.name, lvl: s.lvl, kills: s.kills, me: !1 });
  return (
    g.sort((s, i) => i.kills - s.kills),
    {
      won: t,
      title: t ? "탑을 정복했어요!" : "모두 쓰러졌어요…",
      sub: t
        ? `모두 함께 ${NA}층을 깼어요`
        : `${e.floor}층에서 ${WA(A)} 동안 함께 버텼어요`,
      cols: ["레벨", "처치"],
      rows: g.map((s, i) => ({
        slot: s.slot,
        name: s.name,
        me: s.me,
        rank: i === 0 && s.kills > 0 ? "MVP" : "",
        vals: [`Lv.${s.lvl}`, `${s.kills}마리`],
      })),
      cash: this.mpCash,
      note: `내 협동 최고 기록  ${this.mpSave.coop}층${this.mpNew ? "  ·  새 기록!" : ""}${this.mpSave.coopWins ? `  ·  탑 정복 ${this.mpSave.coopWins}번` : ""}`,
    }
  );
}
function J0() {
  const t = this.world,
    A = this.mp;
  if (!A) return;
  const e = t.state === "won",
    C = Math.min(t.time, fA);
  (this.mpMark(t.floor, e),
    this.pay(
      Math.floor(t.floorCash),
      Math.floor(C / 10),
      e ? t.floor * 20 + 300 : 0,
    ),
    (this.mpCash += this.gain.total),
    A.finished(),
    this.snd.stopMusic(),
    (this.mpResult = this.coopResult(e, C)),
    (this.lockT = 0.8),
    e ? this.playStory("ending", "mpend") : (this.scene = "mpend"));
}
function O0() {
  const t = this.world,
    A = this.mp;
  if (!A) return;
  const e = t.state === "won",
    C = Math.min(t.time, fA);
  (this.mpMark(t.floor, e),
    this.pay(
      Math.floor(t.floorCash),
      Math.floor(C / 10),
      e ? t.floor * 20 + 300 : 0,
    ),
    (this.mpCash += this.gain.total),
    this.snd.stopMusic(),
    A.raceEnd(e ? 2 : 1),
    (this.mpResult = this.raceResult(!1)),
    (this.lockT = 0.8),
    (this.scene = "mpend"));
}
function P0() {
  const t = this.mp;
  if (!t) return;
  t.finished();
  const A = t.raceView(),
    e = A[0];
  (!this.cheat &&
    e &&
    e.slot === t.slot &&
    e.st !== 3 &&
    A.length > 1 &&
    (this.mpSave.raceWins++, this.saveMp()),
    (this.mpResult = this.raceResult(!0)),
    this.scene !== "mpend" &&
      (this.snd.stopMusic(), (this.lockT = 0.8), (this.scene = "mpend")));
}
function U0(t) {
  const A = this.mp,
    e = A.raceView(),
    C = e.find((Q) => Q.slot === A.slot),
    g =
      Math.max(
        0,
        e.filter((Q) => Q.st !== 3).findIndex((Q) => Q.slot === A.slot),
      ) + 1,
    s = (Q) => (Q.st === 2 ? "정복" : `${Q.floor}층`),
    i = (Q) => (Q.st === 2 ? "탑 꼭대기까지" : `${Q.floor}층까지`),
    B = C?.st === 1;
  let E = "",
    I = "";
  return (
    t
      ? e.length < 2
        ? ((E = C?.st === 2 ? "탑을 정복했어요!" : "쓰러졌어요…"),
          (I = C ? `${i(C)} 올랐어요` : ""))
        : ((E = g === 1 ? "경쟁에서 이겼어요!" : `${g}위예요`),
          (I =
            g === 1
              ? `${C ? i(C) : ""} 가장 높이 올랐어요`
              : `${A.nameOf(e[0].slot)}님이 ${i(e[0])} 가장 높이 올랐어요`))
      : ((E = C?.st === 2 ? "탑을 정복했어요!" : "쓰러졌어요…"),
        (I = "다른 사람들이 끝날 때까지 기다려요  ·  순위는 계속 바뀌어요")),
    {
      won: t ? g === 1 && e.length > 1 : C?.st === 2,
      title: E,
      sub: I,
      cols: ["도달", "버틴 시간", "처치"],
      rows: e.map((Q, n) => ({
        slot: Q.slot,
        name: A.nameOf(Q.slot),
        me: Q.slot === A.slot,
        rank: Q.st === 3 ? "나감" : Q.st === 0 ? `${n + 1}위…` : `${n + 1}위`,
        tag:
          Q.st === 0 ? "아직 오르는 중" : Q.st === 3 ? "방을 나갔어요" : void 0,
        vals: [s(Q), Q.st === 3 ? "-" : WA(Q.time), `${Q.kills}마리`],
      })),
      cash: this.mpCash,
      note:
        (B || C?.st === 2 || t) && this.mpSave.race > 0
          ? `내 경쟁 최고 기록  ${this.mpSave.race}층${this.mpNew ? "  ·  새 기록!" : ""}${this.mpSave.raceWins ? `  ·  경쟁 우승 ${this.mpSave.raceWins}번` : ""}`
          : "",
      wait: !t,
    }
  );
}
function V0(t) {
  const A = this.world,
    e = this.mp;
  if (!e) return;
  (e.finished(), this.snd.stopMusic());
  const C = [
      { slot: e.slot, name: A.meName, hits: A.hero.kills },
      ...A.allies.map((i) => ({ slot: i.slot, name: i.name, hits: i.kills })),
    ]
      .map((i) => ({ ...i, w: t[i.slot] || 0 }))
      .sort((i, B) => B.w - i.w || B.hits - i.hits || i.slot - B.slot),
    g = C[0] && C[0].w > 0 ? C[0] : null,
    s = !!g && g.slot === e.slot;
  (this.cheat ||
    (this.mpSave.duelPlayed++, s && this.mpSave.duelWins++, this.saveMp()),
    (this.mpResult = {
      won: s,
      title: s
        ? "대전에서 우승했어요!"
        : g
          ? `${g.name}님이 우승했어요`
          : "승부가 나지 않았어요",
      sub:
        C.length < 2
          ? "다른 사람들이 모두 나갔어요"
          : `먼저 ${CC}판을 이기면 우승이에요`,
      cols: ["승리", "적중"],
      rows: C.map((i, B) => ({
        slot: i.slot,
        name: i.name,
        me: i.slot === e.slot,
        rank: `${B + 1}위`,
        vals: [`${i.w}판`, `${i.hits}번`],
      })),
      cash: 0,
      note: `내 대전 기록  ${this.mpSave.duelWins}승 / ${this.mpSave.duelPlayed}번`,
    }),
    (this.lockT = 0.8),
    (this.scene = "mpend"));
}
const K0 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      coopResult: L0,
      finishDuel: V0,
      finishMulti: J0,
      finishRace: P0,
      finishRaceRun: O0,
      mpMark: D0,
      raceResult: U0,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
function Y0(t) {
  const A = this.canvas.getBoundingClientRect();
  ((this.mx = ((t.clientX - A.left) / A.width) * c),
    (this.my = ((t.clientY - A.top) / A.height) * w));
}
function z0(t) {
  const A = t.target;
  if (A && A.tagName === "INPUT") {
    t.code === "Escape" && (A.blur(), this.scene === "mpmenu" && this.mpBack());
    return;
  }
  if (
    (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
      t.code,
    ) && t.preventDefault(),
    this.keys.add(t.code),
    this.codeOpen && this.scene === "settings")
  ) {
    this.codeKey(t);
    return;
  }
  if (t.repeat) return;
  this.snd.init();
  const e = t.code,
    C = e === "Enter" || e === "Space";
  switch (this.scene) {
    case "title":
      this.menu === "main"
        ? C && this.openStart()
        : e === "Escape"
          ? this.back()
          : C
            ? this.run
              ? this.continueRun()
              : this.newRun()
            : e === "KeyN" && this.newRun();
      break;
    case "settings":
      e === "Escape" &&
        (this.manualOpen ? (this.manualOpen = !1) : this.closeSettings());
      break;
    case "mpmenu":
      e === "Escape" && this.mpBack();
      break;
    case "lobby":
      e === "Escape"
        ? this.mpLeave()
        : (e === "Enter" || e === "NumpadEnter") && this.mp?.start();
      break;
    case "mpend":
      if (this.lockT > 0) break;
      e === "Enter"
        ? this.mpToLobby()
        : e === "Escape" && !this.mpResult?.wait && this.mpLeave();
      break;
    case "market": {
      const g = this.world.vendor?.offers.length ?? 0;
      if (e === "Escape") this.closeMarket();
      else if (/^(Digit|Numpad)[1-6]$/.test(e))
        this.buyOffer(Number(e.slice(-1)) - 1);
      else {
        if ((C || e === "NumpadEnter") && Dg(this)) break;
        e === "Enter" || e === "NumpadEnter"
          ? this.buyOffer(this.sel)
          : e === "ArrowLeft" || e === "KeyA"
            ? (this.sel = Math.max(0, this.sel - 1))
            : e === "ArrowRight" || e === "KeyD"
              ? (this.sel = Math.min(g - 1, this.sel + 1))
              : (e === "ArrowUp" || e === "KeyW") && this.sel >= 3
                ? (this.sel -= 3)
                : (e === "ArrowDown" || e === "KeyS") &&
                  this.sel + 3 < g &&
                  (this.sel += 3);
      }
      break;
    }
    case "inv": {
      const g = /^(Digit|Numpad)[1-4]$/.test(e)
        ? dA[Number(e.slice(-1)) - 1]
        : null;
      if (e === "Escape" && UB(this)) break;
      if (e === "Escape" || e === "KeyB") this.closeInv();
      else if (e === "ArrowLeft" || e === "KeyA") this.setInvTab(-1);
      else if (e === "ArrowRight" || e === "KeyD") this.setInvTab(1);
      else {
        if (this.invTab !== 0) break;
        g
          ? t.shiftKey
            ? this.benchTake(g)
            : this.benchAdd(g)
          : e === "KeyC"
            ? this.benchClear()
            : (e === "Enter" || e === "NumpadEnter") && this.benchCraft();
      }
      break;
    }
    case "story":
      e === "Escape" ? this.endStory() : C && this.storyNext();
      break;
    case "play":
      if (this.world.cine) {
        (C || e === "Escape") && this.skipCine();
        break;
      }
      if (e === "Escape" || e === "KeyP")
        this.mp
          ? e === "Escape" && (this.leaveAsk = !this.leaveAsk)
          : this.pause();
      else {
        if (this.leaveAsk) break;
        e === "KeyF"
          ? (this.world.input.gather = !0)
          : e === "Digit1" || e === "Numpad1"
            ? (this.world.input.potion = !0)
            : e === "Digit2" || e === "Numpad2"
              ? (this.world.input.bomb = !0)
              : e === "KeyB" && !this.world.duel && this.openInv("play");
      }
      break;
    case "pause":
      e === "Escape" || e === "KeyP"
        ? this.resume()
        : e === "KeyB" && this.openInv("pause");
      break;
    case "levelup": {
      if (this.lockT > 0) break;
      const g = {
        Digit1: 0,
        Digit2: 1,
        Digit3: 2,
        Numpad1: 0,
        Numpad2: 1,
        Numpad3: 2,
      }[e];
      g !== void 0
        ? this.pickCard(g)
        : e === "ArrowLeft" || e === "KeyA"
          ? (this.sel = (this.sel + 2) % 3)
          : e === "ArrowRight" || e === "KeyD"
            ? (this.sel = (this.sel + 1) % 3)
            : e === "KeyR"
              ? this.reroll()
              : (e === "Enter" || e === "NumpadEnter") &&
                this.pickCard(this.sel);
      break;
    }
    case "clear":
      if (this.lockT > 0) break;
      e === "Enter"
        ? this.nextFloorGo()
        : e === "Escape" && !this.mp && this.toTitle();
      break;
    case "over":
    case "win":
      if (this.lockT > 0) break;
      e === "Enter" || e === "KeyR"
        ? this.litRun
          ? this.startLit()
          : this.startRun()
        : e === "Escape" && this.toTitle();
      break;
  }
}
function H0() {
  const t = navigator.getGamepads?.()[0];
  if (!t && window.__TC) return window.__TC.pad(this);
  if (!t)
    return {
      x: 0,
      y: 0,
      dash: !1,
      slash: !1,
      gather: !1,
      rocket: !1,
      spin: !1,
      jump: !1,
      beam: !1,
      aim: !1,
      ax: 0,
      ay: 0,
    };
  const A = (E) => (Math.abs(E) < 0.2 ? 0 : E),
    e = this.padPrev,
    C = t.buttons.map((E) => E.pressed),
    g = (E) => C[E] && !e[E];
  ((this.padPrev = C),
    (g(9) || g(8)) &&
      (this.scene === "play"
        ? this.pause()
        : this.scene === "pause" && this.resume()),
    this.scene === "play" &&
      (this.world.cine
        ? (g(0) || g(1)) && this.skipCine()
        : (g(1) && (this.world.input.parry = !0),
          g(3) && (this.world.input.gather = !0),
          g(4) && (this.world.input.potion = !0),
          g(6) && (this.world.input.bomb = !0),
          g(7) && this.tapN++)),
    this.scene === "levelup" && g(3) && this.reroll(),
    g(0) &&
      (this.scene === "title"
        ? this.menu === "main"
          ? this.openStart()
          : this.run
            ? this.continueRun()
            : this.newRun()
        : this.scene === "story"
          ? this.storyNext()
          : this.scene === "lobby"
            ? this.mp?.start()
            : this.lockT > 0 ||
              (this.scene === "mpend"
                ? this.mpToLobby()
                : this.scene === "over" || this.scene === "win"
                  ? this.startRun()
                  : this.scene === "clear"
                    ? this.nextFloorGo()
                    : this.scene === "levelup"
                      ? this.pickCard(this.sel)
                      : this.scene === "market" &&
                        (Dg(this) || this.buyOffer(this.sel)))),
    g(1) &&
      (this.scene === "title" && this.menu === "start"
        ? this.back()
        : this.scene === "settings"
          ? this.codeOpen
            ? this.closeCode()
            : this.manualOpen
              ? (this.manualOpen = !1)
              : this.closeSettings()
          : this.scene === "market"
            ? this.closeMarket()
            : this.scene === "inv"
              ? UB(this) || this.closeInv()
              : this.scene === "story" && this.endStory()),
    this.scene === "levelup" &&
      (g(14) || g(15)) &&
      (this.sel = (this.sel + (g(14) ? 2 : 1)) % 3),
    this.scene === "market" &&
      (g(14) || g(15)) &&
      (this.sel = L(
        this.sel + (g(14) ? -1 : 1),
        0,
        Math.max(0, (this.world.vendor?.offers.length ?? 1) - 1),
      )),
    this.scene === "inv" && (g(4) || g(5)) && this.setInvTab(g(4) ? -1 : 1));
  const s = A(t.axes[2] || 0),
    i = A(t.axes[3] || 0),
    B = this.world.hero;
  return {
    slash: !!C[2],
    gather: !!C[3],
    rocket: !!C[2],
    spin: !!C[1],
    jump: !!C[11],
    beam: !!C[10],
    aim: Math.hypot(s, i) > 0.4,
    ax: B.x + s * 200,
    ay: B.y + i * 200,
    x: A(t.axes[0] || 0) + (C[15] ? 1 : 0) - (C[14] ? 1 : 0),
    y: A(t.axes[1] || 0) + (C[13] ? 1 : 0) - (C[12] ? 1 : 0),
    dash: !!(C[0] || C[5]),
  };
}
const W0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, onKey: z0, pad: H0, pointer: Y0 },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  N0 = {
    rocket: `제자리에서 타이어를 태우다가 시속 ${tB.join("·")}km 로 발사해요.`,
    spin: "제자리에서 돌며 다가오는 작은 몬스터를 날리고, 끝에 충격파를 터뜨려요.",
    back: `거의 멈춰 있을 때 모으면 뒤로 시속 ${eB.join("·")}km 로 발사해요.`,
    jump: "달리다 뛰어올라요. 떠 있는 동안은 무적이고, 내려앉으면 충격파가 나가요.",
    beam: "전조등을 모아 앞쪽 부채꼴을 쓸어요. 보스는 조금만 다쳐요.",
  },
  zs = 160,
  Hs = 18;
function X0(t, A, e, C, g = !1) {
  t.font = `900 14px ${KA}`;
  const s = Math.max(28, t.measureText(C).width + 18);
  return (
    t.beginPath(),
    t.roundRect(A, e, s, 28, 8),
    (t.fillStyle = g ? "rgba(120,86,10,.9)" : "rgba(52,40,120,.92)"),
    t.fill(),
    (t.strokeStyle = g ? "rgba(255,226,122,.9)" : "rgba(190,170,255,.75)"),
    (t.lineWidth = 1.5),
    t.stroke(),
    f(t, C, A + s / 2, e + 15, 14, g ? "#ffe9a8" : "#fff", "center", 900),
    s
  );
}
function Qe(t, A, e, C, g, s, i, B = !1) {
  let E = A;
  for (const n of g) {
    if (n === "+") {
      (f(t, "+", E + 7, e + 15, 15, "#9fc8e0", "center", 900), (E += 15));
      continue;
    }
    E += X0(t, E, e, n, B) + 4;
  }
  const I = A + zs;
  f(t, s, I, e + 14, 18, B ? "#ffe27a" : "#fff", "left", 900);
  const Q = Vg(t, i, C - zs - 6, 14, 600);
  return (
    Q.forEach((n, o) =>
      f(t, n, I, e + 38 + o * Hs, 14, "#cfc8ff", "left", 600),
    ),
    e + 30 + Q.length * Hs + 14
  );
}
function q0(t, A) {
  ((A.fillStyle = "#070418"),
    A.fillRect(0, 0, c, w),
    z(A, "자동차 설명서", 60, 62, 46, "#fff", "left"),
    f(A, "빛의 한 판에서만 나와요", 372, 68, 17, "#9fe8ff", "left", 700),
    V(
      t,
      A,
      c - 220,
      36,
      160,
      52,
      "닫기 (Esc)",
      () => {
        t.manualOpen = !1;
      },
      !1,
      20,
    ));
  const e = 60,
    C = 576,
    g = 656,
    s = 564,
    i = 112,
    B = 478;
  (_(A, e, i, C, B, r.cyan, 0.8),
    f(A, "운전", e + 30, 148, 22, "#9fe8ff", "left", 800));
  let E = 178;
  const I = C - 60;
  ((E = Qe(
    A,
    e + 30,
    E,
    I,
    ["F"],
    "타고 내리기",
    `차 가까이에서 F 를 눌러 타요. 시속 ${Math.round(yg / AB / 5) * 5}km 아래로 속도를 줄인 뒤 F 를 누르면 내려요.`,
  )),
    (E = Qe(
      A,
      e + 30,
      E,
      I,
      ["W", "S", "A", "D"],
      "달리기",
      "W 가속, S 브레이크(멈추면 후진), A D 핸들이에요.",
    )),
    (E = Qe(
      A,
      e + 30,
      E,
      I,
      ["Shift"],
      "핸드브레이크",
      "달리면서 A D 와 함께 누르면 옆으로 미끄러져요 (드리프트). 미끄러지는 동안 게이지가 차고, 끝나는 순간 부스트가 터져요.",
    )),
    (E = Qe(
      A,
      e + 30,
      E,
      I,
      ["마우스 왼쪽 연타"],
      "연타 가속",
      `누를 때마다 앞으로 확 밀리고, 많이 누르면 최고 속도가 최대 ${Math.round(kg * 100)}% 올라요. 멈추면 천천히 식어요. 기술을 쓰는 중에도 늘 켜져 있어요.`,
      !0,
    )),
    _(A, g, i, s, B, r.violet, 0.8),
    f(A, "충전 기술", g + 30, 148, 22, "#b9b0ff", "left", 800),
    f(
      A,
      "꾹 눌러 모으고, 떼면 발동해요 (1단계 전에 떼면 취소)",
      g + s - 26,
      150,
      14,
      "#9a92d8",
      "right",
      700,
    ),
    (E = 178));
  for (const n of CB) {
    const o = n.keys.split(" + ").flatMap((l, a) => (a ? ["+", l] : [l]));
    E = Qe(A, g + 30, E, s - 30, o, n.name, N0[n.id]);
  }
  (_(A, e, 606, 1160, 94, r.gold, 0.8),
    [
      `타 있는 동안은 베기·패링을 못 쓰고, 몬스터가 때리면 차가 대신 맞아요 (차 체력 ${_C}). 체력이 0이 되면 폭발하고 ${$i}초 뒤 가까이에 새 차가 와요.`,
      "빠르게 부딪히면 로드킬이에요. 작은 몬스터는 멀리 날아가며 다른 몬스터를 볼링처럼 쳐요.",
      "게임패드: X 로켓 · B 스핀 · R3 점프 · L3 하이빔 · RT 연타 가속 · A 핸드브레이크 · Y 타고 내리기",
    ].forEach((n, o) =>
      f(
        A,
        n,
        e + 30,
        630 + o * 26,
        15,
        o === 2 ? "#9fe8ff" : "#d8d2ff",
        "left",
        600,
      ),
    ));
}
function hC(t, A, e, C = 0.35) {
  const g = t.world;
  ((g.cam.x = e * 40),
    (g.cam.y = Math.sin(e * 0.2) * 60),
    t.renderer.drawBackground(A, g.cam.x, g.cam.y),
    (A.fillStyle = `rgba(6,3,24,${C})`),
    A.fillRect(0, 0, c, w),
    (A.globalAlpha = 0.6),
    A.drawImage(t.renderer.vignette, 0, 0, c, w),
    (A.globalAlpha = 1));
}
function G0(t, A, e) {
  hC(t, A, e);
  const C = t.world;
  ((A.globalCompositeOperation = "lighter"),
    O(A, r.violet, 330, 400, 520, 0.45),
    O(A, r.cyan, 980, 220, 420, 0.12),
    (A.globalCompositeOperation = "source-over"),
    tt(t, A, 330, 625, 590, e),
    C.fx.drawAdd(A),
    (A.globalCompositeOperation = "source-over"),
    Math.random() < 0.5 &&
      C.fx.emit(
        120 + Math.random() * 420,
        640,
        (Math.random() - 0.5) * 20,
        -50 - Math.random() * 60,
        2.4,
        3,
        Math.random() < 0.6 ? r.violet : r.cyan,
        0,
        0,
      ));
  const g = 700;
  if (
    (f(A, "은빛 엘프의 밤", g, 130, 24, "#b9b0ff", "left", 700),
    A.drawImage(go(), g - 4 - oe, 90),
    f(
      A,
      "소원이 기다리는 탑 꼭대기까지, 한 층마다 10분 밤을 버텨요",
      g,
      396,
      19,
      "#d8d2ff",
      "left",
      500,
    ),
    Ug(A, c - 40, 56, t.inv.bank),
    t.menu === "main")
  )
    (V(t, A, g, 416, 420, 66, "스토리 모드", () => t.openStart(), !0, 28, {
      sub: "혼자서 탑 10층에 도전해요",
    }),
      V(t, A, g, 490, 420, 54, "멀티플레이", () => t.openMulti(), !1, 23, {
        sub: "협동 · 경쟁 · 대전  ·  방 코드로 최대 4명",
      }),
      V(t, A, g, 552, 420, 54, "빛의 한 판", () => t.startLit(), !1, 23, {
        sub: "10분 · 빛과 그림자를 계산해 그리는 2D 라이트 체험",
      }),
      V(t, A, g, 614, 420, 42, "설정", () => t.openSettings("title"), !1, 19),
      t.best.floor > 0 &&
        f(
          A,
          `스토리 최고 기록  ${t.best.floor}층 · ${WA(t.best.time)} 생존 · ${t.best.kills}마리 처치`,
          g,
          679,
          16,
          "#ffe27a",
          "left",
          700,
        ),
      f(
        A,
        "Enter 또는 Space 로 스토리 모드를 시작해요",
        g,
        703,
        14,
        "#9a92d8",
        "left",
        600,
      ));
  else {
    const s = t.run,
      i = s
        ? `${s.floor}층 · ${WA(s.time)} 지점 · Lv.${s.lvl} · ${SA(s.sword).name}`
        : "저장된 판이 없어요";
    V(t, A, g, 410, 420, 74, "이어서 하기", () => t.continueRun(), !!s, 28, {
      disabled: !s,
      sub: i,
    });
    const B = t.isArmed("new");
    (V(
      t,
      A,
      g,
      490,
      420,
      58,
      B ? "한 번 더 누르면 새로 시작해요" : s ? "다시 하기" : "새로 시작",
      () => t.newRun(),
      !s,
      B ? 20 : 24,
      {
        danger: B,
        sub: B
          ? "저장된 판은 사라져요"
          : s
            ? "1층부터 새로 시작해요"
            : "1층부터 탑을 올라요",
      },
    ),
      V(t, A, g, 554, 420, 56, "층 선택", () => __RK.pickFloor(t), !1, 22, {
        sub: __RK.prog().c.length
          ? "클리어한 층을 다시 도전해요"
          : "아직 클리어한 층이 없어요",
      }),
      V(t, A, g, 616, 420, 46, "뒤로", () => t.back(), !1, 20),
      f(
        A,
        s
          ? "Enter 이어서 하기  ·  N 다시 하기  ·  Esc 뒤로"
          : "Enter 새로 시작  ·  Esc 뒤로",
        g,
        692,
        15,
        "#9a92d8",
        "left",
        600,
      ));
  }
  (t.notice.t > 0 && f(A, t.notice.text, g, 660, 17, "#ffb0b8", "left", 800),
    f(
      A,
      `v${qi} · 웹 v${(window.DALMURI_CONFIG || {}).version || ""}`,
      c - 24,
      w - 18,
      14,
      "#8f88c8",
      "right",
      700,
    ),
    t.loading && f(A, "불러오는 중…", c / 2, w / 2, 30, "#fff", "center"));
}
function OC(t, A, e, C, g, s, i, B, E) {
  (f(A, g, e, C, 20, "#e8e2ff", "left", 800),
    V(t, A, e + 130, C - 20, 40, 40, "−", B, !1, 24),
    (A.fillStyle = "rgba(0,0,0,.5)"),
    A.beginPath(),
    A.roundRect(e + 184, C - 7, 150, 14, 7),
    A.fill(),
    s > 0 &&
      ((A.fillStyle = "#8f78ff"),
      A.beginPath(),
      A.roundRect(e + 184, C - 7, Math.max(14, 150 * s), 14, 7),
      A.fill()),
    V(t, A, e + 348, C - 20, 40, 40, "+", E, !1, 24),
    f(A, i, e + 440, C + 1, 18, "#fff", "left", 800));
}
function PC(t, A, e, C, g, s, i, B, E, I = !1) {
  (f(A, g, e, C, 20, "#e8e2ff", "left", 800),
    V(t, A, e + 130, C - 20, 130, 40, i, E, s, 18),
    f(A, B, e + 280, C + 1, 15, I ? "#ffb0b8" : "#9a92d8", "left", 600));
}
function Ws(t, A, e, C) {
  const g = Xs.find((Q) => Q.id === C),
    s = t.owns(C),
    i = t.gadgetOn(C);
  if ((f(A, g.name, e, 652, 20, "#fff", "left", 900), s)) {
    const Q = A.measureText(g.name).width;
    f(A, "산 기능", e + Q + 10, 653, 14, "#9fffc4", "left", 800);
  }
  const B = t.gadgetMsg;
  B.id === C && B.t > 0
    ? f(A, B.text, e, 684, 15, B.ok ? "#9fffc4" : "#ffb0b8", "left", 800)
    : f(A, g.desc, e, 684, 14, "#9a92d8", "left", 600);
  const E = e + 268,
    I = 646;
  s
    ? V(
        t,
        A,
        E,
        I,
        132,
        44,
        i ? "켜짐" : "꺼짐",
        () => t.toggleGadget(C),
        i,
        19,
      )
    : V(
        t,
        A,
        E,
        I,
        132,
        44,
        `구매 ${g.price.toLocaleString("ko-KR")}`,
        () => t.buyGadget(C),
        t.inv.bank >= g.price,
        18,
      );
}
function j0(t, A) {
  (_(A, 60, 626, 1160, 84, r.gold, 0.8),
    f(A, "캐시로 사는 기능", 88, 652, 19, "#ffe27a", "left", 900),
    f(A, "보유 캐시", 88, 684, 15, "#b9b0ff", "left", 700));
  const e = A.measureText("보유 캐시").width;
  (Pg(A, 88 + e + 16, 684, 9),
    f(
      A,
      t.inv.bank.toLocaleString("ko-KR"),
      88 + e + 32,
      685,
      20,
      "#ffe27a",
      "left",
      900,
    ),
    (A.fillStyle = "rgba(255,255,255,.12)"),
    A.fillRect(318, 644, 1, 48),
    A.fillRect(764, 644, 1, 48),
    Ws(t, A, 344, "fast"),
    Ws(t, A, 788, "calm"));
}
function Z0(t, A) {
  ((A.fillStyle = "rgba(4,2,20,.8)"),
    A.fillRect(0, 0, c, w),
    _(A, c / 2 - 250, 210, 500, 276, r.violet, 0.96),
    f(A, "코드 입력", c / 2, 252, 30, "#fff", "center", 900),
    f(
      A,
      "키보드로 입력하고 Enter 를 눌러요",
      c / 2,
      284,
      15,
      "#b9b0ff",
      "center",
      600,
    ),
    A.beginPath(),
    A.roundRect(c / 2 - 190, 304, 380, 62, 14),
    (A.fillStyle = "rgba(0,0,0,.55)"),
    A.fill(),
    (A.strokeStyle = "rgba(190,170,255,.7)"),
    (A.lineWidth = 2),
    A.stroke());
  const e = Math.floor(t.t * 2) % 2 ? "|" : " ";
  (f(A, t.codeText + e, c / 2, 336, 34, "#ffe27a", "center", 900),
    t.codeMsg.t > 0 &&
      !t.codeMsg.ok &&
      f(A, t.codeMsg.text, c / 2, 392, 17, "#ff9aac", "center", 800),
    V(t, A, c / 2 - 190, 416, 184, 54, "확인", () => t.submitCode(), !0, 22),
    V(t, A, c / 2 + 6, 416, 184, 54, "취소", () => t.closeCode(), !1, 22));
}
function Ns(t, A, e) {
  const C = t.settingsFrom === "title";
  C
    ? hC(t, A, e, 0.62)
    : ((A.fillStyle = "rgba(4,2,20,.9)"), A.fillRect(0, 0, c, w));
  const g = t.mx,
    s = t.my;
  ((t.codeOpen || t.manualOpen) && ((t.mx = -999), (t.my = -999)),
    z(A, "설정", 60, 62, 46, "#fff", "left"),
    V(
      t,
      A,
      c - 220,
      36,
      160,
      52,
      "닫기 (Esc)",
      () => t.closeSettings(),
      !1,
      20,
    ));
  const i = t.settings,
    B = t.litRun && !C,
    E = 8 + (C ? 1 : 0) + (B ? 1 : 0),
    I = Math.floor(352 / (E - 1)),
    Q = 586,
    n = 500;
  (_(A, 60, 112, 640, n, r.violet, 0.8),
    f(A, "소리와 화면", 90, 148, 22, "#b9b0ff", "left", 800));
  let o = 198;
  const l = () => (o += I) - I;
  (OC(
    t,
    A,
    90,
    l(),
    "음악",
    i.music,
    `${Math.round(i.music * 100)}%`,
    () => t.setVol("music", -0.1),
    () => t.setVol("music", 0.1),
  ),
    OC(
      t,
      A,
      90,
      l(),
      "효과음",
      i.sfx,
      `${Math.round(i.sfx * 100)}%`,
      () => t.setVol("sfx", -0.1),
      () => t.setVol("sfx", 0.1),
    ),
    PC(
      t,
      A,
      90,
      l(),
      "소리",
      !t.snd.muted,
      t.snd.muted ? "꺼짐" : "켜짐",
      "음악과 효과음을 한꺼번에 껐다 켜요",
      () => t.toggleMute(),
    ),
    OC(
      t,
      A,
      90,
      l(),
      "화질",
      (i.quality + 1) / 3,
      ["낮음", "보통", "높음"][i.quality],
      () => t.setQuality(-1),
      () => t.setQuality(1),
    ),
    PC(
      t,
      A,
      90,
      l(),
      "패드 진동",
      i.rumble,
      i.rumble ? "켜짐" : "꺼짐",
      "게임패드가 맞을 때 떨려요",
      () => t.toggleRumble(),
    ));
  const a = Qg(),
    h = t.fullMsg.t > 0;
  PC(
    t,
    A,
    90,
    l(),
    "전체화면",
    a,
    a ? "켜짐" : "꺼짐",
    h ? t.fullMsg.text : "화면을 꽉 채워요",
    () => t.toggleFull(),
    h,
  );
  const y = l();
  if (
    (f(A, "코드 입력", 90, y, 20, "#e8e2ff", "left", 800),
    V(t, A, 220, y - 20, 130, 40, "입력하기", () => t.openCode(), !1, 18),
    f(A, "알고 있는 코드를 넣어요", 370, y + 1, 15, "#9a92d8", "left", 600),
    C)
  ) {
    const v = l();
    (f(A, "이야기", 90, v, 20, "#e8e2ff", "left", 800),
      V(t, A, 220, v - 20, 130, 40, "다시 보기", () => t.replayStory(), !1, 18),
      f(
        A,
        "처음에 나온 오프닝을 다시 봐요",
        370,
        v + 1,
        15,
        "#9a92d8",
        "left",
        600,
      ));
  }
  const m = l();
  if (
    (f(A, "자동차", 90, m, 20, "#e8e2ff", "left", 800),
    V(
      t,
      A,
      220,
      m - 20,
      130,
      40,
      "설명서 보기",
      () => {
        t.manualOpen = !0;
      },
      !1,
      18,
    ),
    f(
      A,
      "빛의 한 판에서 타는 자동차 조작과 기술",
      370,
      m + 1,
      15,
      "#9a92d8",
      "left",
      600,
    ),
    B)
  ) {
    const v = l(),
      d = !!t.light?.ok;
    (f(A, "빛 효과", 90, v, 20, "#e8e2ff", "left", 800),
      V(
        t,
        A,
        220,
        v - 20,
        130,
        40,
        d ? (t.litOn ? "켜짐" : "꺼짐") : "못 써요",
        () => t.toggleLit(),
        d && t.litOn,
        18,
        { disabled: !d },
      ));
    const k = ["완성 화면", "빛만 보기", "그림자 지도", "표면 방향"][
      t.light?.view ?? 0
    ];
    (V(t, A, 364, v - 20, 150, 40, k, () => t.cycleLitView(), !1, 17, {
      disabled: !d || !t.litOn,
    }),
      f(
        A,
        d ? "누르면 보기가 바뀌어요" : "이 컴퓨터에서는 쓸 수 없어요",
        530,
        v + 1,
        15,
        "#9a92d8",
        "left",
        600,
      ));
  }
  (t.codeMsg.t > 0 && t.codeMsg.ok
    ? f(A, t.codeMsg.text, 90, Q, 16, "#9fffc4", "left", 800)
    : f(
        A,
        "화면이 버벅이면 화질을 낮춰 보세요",
        90,
        Q,
        15,
        "#9a92d8",
        "left",
        600,
      ),
    _(A, 730, 112, 490, n, r.cyan, 0.8),
    f(A, "조작법", 760, 148, 22, "#9fe8ff", "left", 800),
    [
      ["이동", "W A S D · 방향키"],
      ["베기", "마우스 왼쪽"],
      ["패링", "마우스 오른쪽"],
      ["대시", "Shift"],
      ["채집 · 상인 · 자동차", "F (재료는 꾹 누르기)"],
      ["회복약 · 달빛 폭탄", "1 · 2"],
      ["가방 · 작업대", "B"],
      ["일시정지", "Esc"],
      ["패드", "X 베기 · B 패링 · Y 채집"],
    ].forEach(([v, d], k) => {
      (f(A, v, 760, 190 + k * 31, 17, "#b9b0ff", "left", 700),
        f(A, d, 1190, 190 + k * 31, 17, "#fff", "right", 800));
    }),
    (A.fillStyle = "rgba(255,255,255,.12)"),
    A.fillRect(760, 468, 430, 1),
    f(
      A,
      `전체화면 · 소리 · 진동 · ${ce}배속은 설정에서만 바꿔요`,
      760,
      496,
      16,
      "#9fe8ff",
      "left",
      700,
    ),
    f(
      A,
      "자동차 조작은 왼쪽의 '설명서 보기'에서 봐요",
      760,
      524,
      16,
      "#9fe8ff",
      "left",
      700,
    ),
    f(
      A,
      "패링하면 방패가, 적을 베면 칼이 닳아요",
      760,
      552,
      16,
      "#ffe27a",
      "left",
      700,
    ),
    f(
      A,
      "부서지면 작업대에서 만들거나 고쳐요",
      760,
      578,
      16,
      "#d8d2ff",
      "left",
      600,
    ),
    j0(t, A),
    f(
      A,
      t.settingsFrom === "pause"
        ? "닫으면 일시정지 화면으로 돌아가요"
        : "닫으면 타이틀로 돌아가요",
      c - 240,
      62,
      15,
      "#9a92d8",
      "right",
      600,
    ),
    (t.mx = g),
    (t.my = s),
    t.codeOpen ? Z0(t, A) : t.manualOpen && q0(t, A));
}
function Se(t, A, e, C, g, s = 1) {
  ((t.fillStyle = `rgba(${g},${s})`),
    t.beginPath(),
    t.arc(A, e, C, 0, Math.PI * 2),
    t.fill(),
    (t.strokeStyle = "rgba(255,255,255,.7)"),
    (t.lineWidth = 2),
    t.stroke());
}
function _0(t, A, e) {
  (hC(t, A, e, 0.5),
    z(A, "멀티플레이", c / 2, 88, 54, "#fff"),
    f(
      A,
      "방 코드로 친구와 함께 해요  ·  최대 4명",
      c / 2,
      134,
      18,
      "#c9c2ff",
      "center",
      700,
    ),
    _(A, c / 2 - 340, 160, 680, 420, r.violet, 0.84),
    f(A, "내 이름", c / 2 - 300, 196, 18, "#b9b0ff", "left", 800),
    t.nameField.place(t.canvas, c / 2 - 300, 212, 600, 54),
    V(
      t,
      A,
      c / 2 - 300,
      292,
      600,
      74,
      "방 만들기",
      () => t.mpCreate(),
      !0,
      28,
      { disabled: t.mpBusy },
    ),
    t.mpJoin
      ? (f(
          A,
          "친구가 알려 준 방 코드 5글자",
          c / 2 - 300,
          408,
          18,
          "#b9b0ff",
          "left",
          800,
        ),
        t.codeField.place(t.canvas, c / 2 - 300, 428, 390, 60),
        V(
          t,
          A,
          c / 2 + 110,
          428,
          190,
          60,
          "들어가기",
          () => t.mpJoinNow(),
          !0,
          24,
          { disabled: t.mpBusy },
        ))
      : (V(
          t,
          A,
          c / 2 - 300,
          382,
          600,
          60,
          "방 코드로 들어가기",
          () => t.mpOpenJoin(),
          !1,
          23,
          { disabled: t.mpBusy },
        ),
        t.codeField.hide()));
  const C = t.mpMsg;
  (t.mpBusy
    ? f(A, "연결하는 중이에요…", c / 2, 532, 20, "#9fe8ff", "center", 800)
    : C.t > 0 &&
      C.text &&
      f(A, C.text, c / 2, 532, 19, C.ok ? "#9fe8ff" : "#ff9aaa", "center", 800),
    f(
      A,
      "모두 같은 버전의 게임 파일이어야 해요",
      c / 2,
      612,
      16,
      "#9a92d8",
      "center",
      600,
    ),
    V(t, A, 56, w - 84, 170, 54, "뒤로", () => t.mpBack(), !1, 21));
}
function $0(t, A, e) {
  const C = t.mp;
  if (!C) return;
  const g = C.role === "host";
  (hC(t, A, e, 0.5),
    z(A, "대기실", c / 2, 70, 48, "#fff"),
    _(A, c / 2 - 330, 106, 660, 96, r.gold, 0.84),
    f(A, "방 코드", c / 2 - 296, 136, 16, "#b9b0ff", "left", 700),
    f(
      A,
      C.code.split("").join(" "),
      c / 2 - 296,
      178,
      46,
      "#ffe27a",
      "left",
      900,
    ),
    V(t, A, c / 2 + 150, 128, 150, 52, "복사", () => t.mpCopy(), !1, 20),
    _(A, 70, 224, 560, 396, r.violet, 0.84),
    f(
      A,
      `모인 사람  ${C.players.length}/4`,
      98,
      254,
      20,
      "#d8d2ff",
      "left",
      900,
    ));
  for (let E = 0; E < 4; E++) {
    const I = C.players.find((n) => n.slot === E),
      Q = 280 + E * 82;
    if (
      ((A.fillStyle = "rgba(255,255,255,.05)"),
      A.beginPath(),
      A.roundRect(94, Q, 512, 70, 12),
      A.fill(),
      !I)
    ) {
      f(
        A,
        "빈 자리 · 친구를 기다려요",
        130,
        Q + 36,
        19,
        "#6e66a0",
        "left",
        700,
      );
      continue;
    }
    (Se(A, 128, Q + 35, 14, xA[I.slot]),
      f(A, I.name, 156, Q + 36, 26, "#fff", "left", 900),
      I.slot === 0 && f(A, "방장", 590, Q + 36, 17, "#ffe27a", "right", 900),
      I.slot === C.slot &&
        f(
          A,
          "나",
          I.slot === 0 ? 540 : 590,
          Q + 36,
          17,
          "#9fe8ff",
          "right",
          900,
        ));
  }
  (_(A, 654, 224, 556, 396, r.violet, 0.84),
    f(
      A,
      g ? "방식 고르기" : "방장이 고른 방식",
      682,
      254,
      20,
      "#d8d2ff",
      "left",
      900,
    ),
    g &&
      Ks.forEach((E, I) => {
        const Q = C.mode === E.id;
        V(
          t,
          A,
          682,
          278 + I * 64,
          500,
          54,
          E.name,
          () => C.setMode(E.id),
          Q,
          22,
          {
            disabled: !sg[E.id],
            sub: sg[E.id] ? void 0 : "다음 업데이트에서 열려요",
          },
        );
      }));
  const s = Ks.find((E) => E.id === C.mode),
    i = g ? 482 : 290;
  (f(A, s.name, 682, i, 22, "#ffe27a", "left", 900),
    s.lines.forEach((E, I) =>
      f(A, `· ${E}`, 682, i + 34 + I * 28, 16, "#d8d2ff", "left", 600),
    ));
  const B = t.mpMsg;
  (B.t > 0 &&
    B.text &&
    f(A, B.text, c / 2, 646, 18, B.ok ? "#9fe8ff" : "#ff9aaa", "center", 800),
    V(
      t,
      A,
      70,
      w - 84,
      190,
      54,
      g ? "방 닫기" : "나가기",
      () => t.mpLeave(),
      !1,
      21,
    ),
    g
      ? V(t, A, c - 70 - 330, w - 90, 330, 66, "시작", () => C.start(), !0, 28)
      : f(
          A,
          "방장이 시작하기를 기다려요",
          c - 70,
          w - 56,
          20,
          "#c9c2ff",
          "right",
          800,
        ));
}
function Al(t, A) {
  const e = t.world;
  let C = 62;
  for (const g of e.allies) {
    const s = xA[g.ci % xA.length];
    if (
      (_(A, c - 236, C, 222, 50, s, 0.78),
      Se(A, c - 216, C + 16, 7, s),
      f(A, g.name, c - 202, C + 16, 16, "#fff", "left", 900),
      f(A, `Lv.${g.lvl}`, c - 24, C + 16, 15, "#ffe27a", "right", 800),
      (A.fillStyle = "rgba(0,0,0,.6)"),
      A.fillRect(c - 224, C + 31, 198, 10),
      g.down > 0)
    )
      f(
        A,
        `쓰러짐 · ${Math.ceil(g.down)}초 뒤 일어나요`,
        c - 125,
        C + 36,
        12,
        "#ff9aaa",
        "center",
        800,
      );
    else {
      const i = Math.max(0, Math.min(1, g.hp / Math.max(1, g.maxHp)));
      ((A.fillStyle = i < 0.3 ? "#ff5a6a" : "#ff7aa8"),
        A.fillRect(c - 224, C + 31, 198 * i, 10));
    }
    C += 56;
  }
}
function tl(t, A) {
  const e = t.mp;
  if (!e) return;
  const C = e.raceView(),
    g = c - 262,
    s = 196;
  (_(A, g, s, 250, 38 + C.length * 38, r.gold, 0.74),
    f(A, "지금 순위", g + 14, s + 20, 15, "#ffe27a", "left", 900),
    C.forEach((i, B) => {
      const E = s + 38 + B * 38,
        I = i.st === 1 || i.st === 3;
      (i.slot === e.slot &&
        ((A.fillStyle = "rgba(255,226,122,.14)"),
        A.fillRect(g + 6, E - 2, 238, 36)),
        f(
          A,
          i.st === 3 ? "-" : `${B + 1}`,
          g + 20,
          E + 16,
          17,
          "#ffe27a",
          "center",
          900,
        ),
        Se(A, g + 42, E + 9, 6, xA[i.slot % xA.length]),
        f(
          A,
          e.nameOf(i.slot),
          g + 54,
          E + 9,
          15,
          I ? "#8a82b0" : "#fff",
          "left",
          900,
        ),
        f(
          A,
          `${i.st === 2 ? NA : i.floor}층`,
          g + 236,
          E + 9,
          15,
          I ? "#8a82b0" : "#9fe8ff",
          "right",
          900,
        ));
      const Q =
        i.st === 1
          ? "쓰러졌어요"
          : i.st === 2
            ? "탑을 정복했어요"
            : i.st === 3
              ? "나갔어요"
              : `${WA(i.time)} 버티는 중`;
      f(A, Q, g + 54, E + 26, 12, I ? "#7a7298" : "#c9c2ff", "left", 700);
    }));
}
function HB(t, A) {
  !t.leaveAsk ||
    t.scene !== "play" ||
    ((A.fillStyle = "rgba(4,2,20,.7)"),
    A.fillRect(0, 0, c, w),
    _(A, c / 2 - 300, 210, 600, 270, r.violet, 0.94),
    z(A, "게임에서 나갈까요?", c / 2, 262, 36, "#fff"),
    f(
      A,
      t.mp?.role === "host"
        ? "방장이 나가면 방이 닫히고 모두의 판이 끝나요"
        : "나가도 다른 사람들은 계속 해요",
      c / 2,
      312,
      18,
      "#ffb0b8",
      "center",
      800,
    ),
    f(
      A,
      t.mp?.mode === "duel"
        ? "대전 기록은 남지 않아요"
        : "이번 층에서 모은 금화는 받지 못해요",
      c / 2,
      340,
      16,
      "#c9c2ff",
      "center",
      700,
    ),
    V(
      t,
      A,
      c / 2 - 270,
      384,
      260,
      62,
      "계속하기",
      () => {
        t.leaveAsk = !1;
      },
      !0,
      24,
    ),
    V(t, A, c / 2 + 10, 384, 260, 62, "나가기", () => t.mpLeave(), !1, 22, {
      danger: !0,
    }));
}
function el(t, A) {
  const e = t.world;
  (t.mp?.mode === "race"
    ? tl(t, A)
    : (Al(t, A),
      e.down > 0 &&
        e.state === "play" &&
        (z(
          A,
          `쓰러졌어요  ·  ${Math.ceil(e.down)}초 뒤 일어나요`,
          c / 2,
          200,
          30,
          "#ff9aaa",
        ),
        f(
          A,
          "동료가 싸우는 동안 잠깐 쉬어요",
          c / 2,
          234,
          17,
          "#e8d8ff",
          "center",
          700,
        ))),
    HB(t, A));
}
function Cl(t, A, e) {
  const C = t.world,
    g = C.duel;
  if (!g) return;
  const s = C.hero,
    i = [
      { slot: C.meSlot, name: C.meName, hp: s.hp, out: C.down > 0, me: !0 },
      ...C.allies.map((Q) => ({
        slot: Q.slot,
        name: Q.name,
        hp: Q.hp,
        out: Q.down > 0 || Q.hp <= 0,
        me: !1,
      })),
    ].sort((Q, n) => Q.slot - n.slot),
    B = 262,
    E = 12;
  let I = (c - (i.length * B + (i.length - 1) * E)) / 2;
  for (const Q of i) {
    const n = xA[Q.slot % xA.length];
    (_(A, I, 14, B, 70, n, Q.out ? 0.4 : 0.82),
      Se(A, I + 22, 34, 7, n),
      f(
        A,
        Q.name + (Q.me ? "  (나)" : ""),
        I + 38,
        34,
        17,
        Q.out ? "#8a82b0" : "#fff",
        "left",
        900,
      ));
    for (let l = 0; l < CC; l++)
      ((A.fillStyle =
        l < (g.wins[Q.slot] || 0) ? "#ffe27a" : "rgba(255,255,255,.2)"),
        A.beginPath(),
        A.arc(I + B - 22 - l * 20, 34, 7, 0, M),
        A.fill());
    ((A.fillStyle = "rgba(0,0,0,.6)"), A.fillRect(I + 14, 52, B - 28, 16));
    const o = L(Q.hp / Ht, 0, 1);
    ((A.fillStyle = Q.out ? "#4a4468" : o < 0.35 ? "#ff5a6a" : "#7affc8"),
      A.fillRect(I + 14, 52, (B - 28) * o, 16),
      f(
        A,
        Q.out ? "탈락" : `${Math.ceil(Q.hp)}`,
        I + B / 2,
        61,
        12,
        "#fff",
        "center",
        900,
      ),
      (I += B + E));
  }
  if (
    (f(
      A,
      `라운드 ${g.rd}  ·  먼저 ${CC}판을 이기면 우승`,
      c / 2,
      104,
      15,
      "#c9c2ff",
      "center",
      800,
    ),
    g.ph === "count")
  ) {
    const Q = Math.ceil(g.cnt - 0.2),
      n = (g.cnt - 0.2) % 1;
    (A.save(), A.translate(c / 2, 330));
    const o = 1 + (Q >= 1 ? (1 - n) * 0.25 : 0);
    (A.scale(o, o),
      z(A, Q >= 1 ? String(Q) : "시작!", 0, 0, Q >= 1 ? 150 : 110, "#fff"),
      A.restore(),
      z(A, `라운드 ${g.rd}`, c / 2, 218, 34, "#ffe27a"),
      g.rd === 1 &&
        (f(
          A,
          "좌클릭 베기  ·  우클릭 패링  ·  Shift 대시",
          c / 2,
          w - 112,
          20,
          "#e8d8ff",
          "center",
          800,
        ),
        f(
          A,
          "칼이 닿기 직전에 우클릭하면 막고, 상대가 잠깐 굳어요",
          c / 2,
          w - 82,
          16,
          "#b9b0ff",
          "center",
          700,
        )));
  } else if (g.ph === "fight") {
    g.ft < 0.8 &&
      ((A.globalAlpha = 1 - g.ft / 0.8),
      z(A, "시작!", c / 2, 330, 110, "#ffe27a"),
      (A.globalAlpha = 1));
    const Q = Fg(g.ft);
    (g.ft > Sg - 6 && Q >= 0.999
      ? ((A.globalAlpha = 0.6 + 0.4 * Math.sin(e * 8)),
        z(A, "곧 경기장이 좁아져요!", c / 2, 140, 26, "#ff9aaa"),
        (A.globalAlpha = 1))
      : Q < 0.999 &&
        Q > 0.31 &&
        f(
          A,
          "경기장이 좁아지고 있어요",
          c / 2,
          132,
          17,
          "#ff9aaa",
          "center",
          800,
        ),
      C.down <= 0 &&
        Q < 0.999 &&
        !rB(s.x, s.y, Q) &&
        ((A.globalAlpha = 0.65 + 0.35 * Math.sin(e * 10)),
        z(A, "구역 밖이에요! 체력이 닳아요", c / 2, 176, 28, "#ff5a6a"),
        (A.globalAlpha = 1)),
      C.down > 0 &&
        (z(A, "탈락했어요", c / 2, 200, 34, "#ff9aaa"),
        f(
          A,
          "남은 사람들의 싸움을 지켜봐요",
          c / 2,
          236,
          17,
          "#e8d8ff",
          "center",
          700,
        )));
  } else {
    const Q =
        g.win === C.meSlot
          ? C.meName
          : (C.allies.find((o) => o.slot === g.win)?.name ?? ""),
      n = g.win === C.meSlot;
    ((A.fillStyle = "rgba(4,2,20,.45)"),
      A.fillRect(0, 214, c, 150),
      z(
        A,
        g.win === -1
          ? "무승부!"
          : g.over
            ? n
              ? "우승했어요!"
              : `${Q}님이 우승했어요!`
            : n
              ? "라운드 승리!"
              : `${Q}님이 이겼어요`,
        c / 2,
        270,
        56,
        n ? "#ffe27a" : g.win === -1 ? "#c9c2ff" : "#ff9aaa",
      ),
      f(
        A,
        g.over
          ? "곧 결과가 나와요"
          : g.win === -1
            ? "아무도 이기지 못해서 다시 해요"
            : "다음 판을 준비해요",
        c / 2,
        322,
        19,
        "#e8d8ff",
        "center",
        800,
      ));
  }
  if (g.ph !== "end") {
    const Q = (n, o, l) => {
      ((A.fillStyle = "rgba(0,0,0,.55)"),
        A.fillRect(o - 70, w - 46, 140, 10),
        (A.fillStyle = l >= 1 ? "#7ae8ff" : "#4a7ab0"),
        A.fillRect(o - 70, w - 46, 140 * L(l, 0, 1), 10),
        f(A, n, o, w - 58, 13, l >= 1 ? "#d8f4ff" : "#8a9ac8", "center", 800));
    };
    (Q("대시  Shift", c / 2 - 90, 1 - Math.max(0, s.dashCd) / 1.4),
      Q("패링  우클릭", c / 2 + 90, 1 - Math.max(0, s.parryCd) / cB));
  }
  (C.banner.t > 0 &&
    ((A.globalAlpha = Math.min(1, C.banner.t * 2)),
    z(A, C.banner.text, c / 2, 400, 26, `rgb(${C.banner.rgb})`),
    (A.globalAlpha = 1)),
    HB(t, A));
}
function gl(t, A) {
  const e = t.mpResult;
  if (!e) return;
  ((A.fillStyle = e.won ? "rgba(20,14,50,.9)" : "rgba(18,2,14,.9)"),
    A.fillRect(0, 0, c, w),
    (A.globalAlpha = 0.5),
    A.drawImage(t.renderer.vignette, 0, 0, c, w),
    (A.globalAlpha = 1),
    z(A, e.title, c / 2, 84, 56, e.won ? "#ffe27a" : "#ff8aa0"),
    f(A, e.sub, c / 2, 134, 20, "#d8d2ff", "center", 800));
  const g = 84 + e.rows.length * 66;
  (_(A, c / 2 - 380, 168, 760, g, r.violet, 0.84),
    f(A, "이름", c / 2 - 330, 198, 16, "#b9b0ff", "left", 800),
    e.cols.forEach((B, E) =>
      f(
        A,
        B,
        c / 2 + 380 - 40 - (e.cols.length - 1 - E) * 130,
        198,
        16,
        "#b9b0ff",
        "right",
        800,
      ),
    ),
    e.rows.forEach((B, E) => {
      const I = 214 + E * 66;
      ((A.fillStyle = B.me ? "rgba(255,226,122,.12)" : "rgba(255,255,255,.05)"),
        A.beginPath(),
        A.roundRect(c / 2 - 360, I, 720, 56, 12),
        A.fill(),
        f(A, B.rank ?? "", c / 2 - 340, I + 29, 18, "#ffe27a", "center", 900),
        Se(A, c / 2 - 296, I + 28, 12, xA[B.slot % xA.length]),
        f(
          A,
          B.name + (B.me ? "  (나)" : ""),
          c / 2 - 270,
          B.tag ? I + 22 : I + 29,
          22,
          "#fff",
          "left",
          900,
        ),
        B.tag && f(A, B.tag, c / 2 - 270, I + 43, 13, "#9fe8ff", "left", 700),
        B.vals.forEach((Q, n) =>
          f(
            A,
            Q,
            c / 2 + 380 - 40 - (B.vals.length - 1 - n) * 130,
            I + 29,
            22,
            "#fff",
            "right",
            900,
          ),
        ));
    }));
  const s = 168 + g + 22;
  (e.cash > 0 &&
    f(
      A,
      `이번에 번 캐시  +${e.cash.toLocaleString("ko-KR")}`,
      c / 2,
      s + 8,
      20,
      "#ffe27a",
      "center",
      900,
    ),
    e.note && f(A, e.note, c / 2, s + 40, 17, "#c9c2ff", "center", 700));
  const i = Math.min(w - 86, s + 66);
  if (e.wait) {
    (V(t, A, c / 2 - 120, i, 240, 60, "나가기", () => t.mpLeave(), !1, 22),
      t.mp?.role === "host" &&
        f(
          A,
          "방장이 나가면 방이 닫히고 모두의 판이 끝나요",
          c / 2,
          i + 82,
          15,
          "#9a92d8",
          "center",
          600,
        ));
    return;
  }
  (V(t, A, c / 2 - 250, i, 240, 60, "대기실로", () => t.mpToLobby(), !0, 24),
    V(t, A, c / 2 + 10, i, 240, 60, "나가기", () => t.mpLeave(), !1, 22));
}
function sl(t, A, e) {
  const C = L(A / 0.7, 0, 1) * L((e - A) / 0.45, 0, 1);
  if (C <= 0) return;
  (t.save(),
    (t.globalAlpha = C),
    (t.globalCompositeOperation = "lighter"),
    O(t, r.gold, c / 2, 132, 420, 0.4),
    (t.globalCompositeOperation = "source-over"));
  const g = 1 + (1 - L((e - A) / 0.5, 0, 1)) * 0.2;
  (t.translate(c / 2, 132),
    t.scale(g, g),
    z(t, "빛의 한 판", 0, 0, 96, "#fff"),
    f(
      t,
      "빛이 닿는 곳만 보이고, 몬스터 뒤에는 그림자가 생겨요",
      0,
      68,
      24,
      "#ffe9a8",
      "center",
      800,
    ),
    f(
      t,
      "10분을 버텨 보세요  ·  F 로 자동차를 타고 몬스터를 치어 보세요",
      0,
      104,
      19,
      "#c9c2ff",
      "center",
      700,
    ),
    t.restore());
}
function il(t, A) {
  Bl(t, A);
  const e = t.litStat,
    C = ["", "빛만 보기", "그림자 지도", "표면 방향"][t.light?.view ?? 0],
    g = t.litOn ? `빛 ${e.lights}개 · 그림자 ${e.shadows}개` : "빛 효과 꺼짐";
  ((A.textAlign = "right"),
    (A.textBaseline = "middle"),
    (A.lineJoin = "round"),
    (A.lineWidth = 5),
    (A.strokeStyle = "rgba(8,4,28,.9)"));
  const s = (i, B, E, I) => {
    ((A.font = I),
      A.strokeText(i, c - 18, B),
      (A.fillStyle = E),
      A.fillText(i, c - 18, B));
  };
  (s(g, 80, t.litOn ? "#ffe27a" : "#9a92d8", "800 15px Pretendard, sans-serif"),
    C && s(`보기: ${C}`, 102, "#8fe9ff", "800 14px Pretendard, sans-serif"));
}
function Bl(t, A) {
  const e = t.world,
    C = e.car;
  if (!C || C.wreck || !C.occ || e.cine) return;
  const g = Math.hypot(C.vx, C.vy),
    s = L((C.sp - 0.42) / 0.58 + C.boostK * 0.7, 0, 1.6),
    i = Math.max(0, C.boostLv - 1);
  if (C.boostK > 0.02) {
    (A.save(), (A.globalCompositeOperation = "lighter"));
    const o = A.createRadialGradient(
      c / 2,
      w / 2,
      w * 0.36,
      c / 2,
      w / 2,
      w * 0.98,
    );
    (o.addColorStop(0, "rgba(0,0,0,0)"),
      o.addColorStop(1, `rgba(${CA[i]},${0.42 * C.boostK})`),
      (A.fillStyle = o),
      A.fillRect(0, 0, c, w),
      A.restore());
  }
  if (s > 0 && g > 1) {
    const o = C.vx / g,
      l = C.vy / g;
    (A.save(), (A.lineCap = "round"), (A.globalCompositeOperation = "lighter"));
    const a = 28 + Math.round(20 * C.boostK);
    for (let h = 0; h < a; h++) {
      const y = (J(h, 4) - 0.5) * 1500;
      if (Math.abs(y) < 190) continue;
      const m = (t.t * (0.8 + J(h, 7) * 0.9) + J(h, 9)) % 1,
        b = (0.5 - m) * 1700,
        v = (80 + J(h, 5) * 200) * (0.5 + s),
        d = c / 2 + o * b - l * y,
        k = w / 2 + l * b + o * y;
      ((A.globalAlpha = Math.min(0.6, 0.2 * s) * Math.sin(Math.PI * m)),
        (A.strokeStyle = C.boostK > 0.3 ? `rgb(${CA[i]})` : "#cfe6ff"),
        (A.lineWidth = 1.5 + J(h, 6) * 2),
        A.beginPath(),
        A.moveTo(d, k),
        A.lineTo(d - o * v, k - l * v),
        A.stroke());
    }
    A.restore();
  }
  const B = c / 2,
    E = w - 196;
  if (
    (_(A, B - 210, E, 420, 58, "140,220,255", 0.78),
    z(
      A,
      `${Math.round(C.sp * 220)}`,
      B - 142,
      E + 31,
      34,
      C.boostK > 0.3 ? _A[i] : "#fff",
      "right",
    ),
    C.ign > 0.24 && z(A, "시동 거는 중…", B, E - 40, 24, "#ffe27a"),
    C.art)
  )
    El(t, A, C, B, E - 24);
  else if (C.drifting || C.charge > 0.05) {
    const o = C.charge >= 3.4 ? 3 : C.charge >= 2.2 ? 2 : C.charge >= 1 ? 1 : 0,
      l = 300,
      a = B - l / 2,
      h = E - 20;
    ((A.fillStyle = "rgba(0,0,0,.55)"),
      A.fillRect(a - 2, h - 2, l + 4, 14),
      (A.fillStyle = o ? `rgb(${CA[o - 1]})` : "#e8e4ff"),
      A.fillRect(a, h, l * L(C.charge / 3.9, 0, 1), 10),
      (A.fillStyle = "rgba(255,255,255,.7)"));
    for (const y of [1, 2.2, 3.4])
      A.fillRect(a + (l * y) / 3.9 - 1, h - 2, 2, 14);
    f(
      A,
      ["드리프트!", "부스트 충전", "슈퍼 부스트 충전", "울트라 부스트 충전"][o],
      B,
      h - 14,
      17,
      o ? _A[o - 1] : "#e8e4ff",
      "center",
      900,
    );
  }
  f(A, "km/h", B - 134, E + 38, 15, "#bfeaff", "left", 800);
  const I = B - 62,
    Q = 150,
    n = L(C.hp / C.maxHp, 0, 1);
  if (
    (f(A, "차 상태", I, E + 14, 13, "#bfeaff", "left", 800),
    (A.fillStyle = "rgba(0,0,0,.55)"),
    A.fillRect(I, E + 26, Q, 12),
    (A.fillStyle =
      n > 0.5
        ? "#7ae8ff"
        : n > 0.25
          ? "#ffcc55"
          : `rgb(255,${Math.round(90 + 50 * Math.sin(t.t * 12))},80)`),
    A.fillRect(I, E + 26, Q * n, 12),
    f(A, `로드킬 ${C.kills}`, B + 160, E + 31, 18, "#ffe27a", "center", 900),
    C.rush > 0.01)
  ) {
    const o = C.rush >= 0.75 ? 2 : C.rush >= 0.4 ? 1 : 0,
      l = 210,
      a = B - l / 2,
      h = E + 82;
    ((A.fillStyle = "rgba(0,0,0,.55)"),
      A.fillRect(a - 2, h - 2, l + 4, 12),
      (A.fillStyle = `rgb(${CA[o]})`),
      A.fillRect(a, h, l * C.rush, 8),
      (A.fillStyle = `rgba(255,255,255,${0.5 * C.tapK})`),
      A.fillRect(a, h, l * C.rush, 8),
      z(
        A,
        C.rush >= 1
          ? "연타 가속 MAX"
          : `연타 가속 +${Math.round(kg * C.rush * 100)}%`,
        B,
        h - 12,
        15,
        _A[o],
      ));
  } else
    !C.art &&
      C.air <= 0 &&
      C.ign <= 0.24 &&
      Math.hypot(C.vx, C.vy) <= yg &&
      z(A, "F  내리기", B, E + 82, 19, "#bfeaff");
}
function El(t, A, e, C, g) {
  const s = $t(e.art),
    i = 340,
    B = C - i / 2,
    E = s.lv[2] * 1.06,
    I = L(e.artT / E, 0, 1),
    Q = e.artLv,
    n = Q ? CA[Q - 1] : "232,228,255",
    o = Q ? _A[Q - 1] : "#e8e4ff",
    l = Q === 3 ? 0.65 + 0.35 * Math.sin(t.t * 26) : 1;
  ((A.fillStyle = "rgba(0,0,0,.62)"),
    A.fillRect(B - 3, g - 3, i + 6, 18),
    A.save(),
    (A.globalAlpha = l),
    (A.fillStyle = `rgb(${n})`),
    A.fillRect(B, g, i * I, 12),
    A.restore(),
    (A.fillStyle = "rgba(255,255,255,.75)"));
  for (const h of [s.lv[0], s.lv[1], s.lv[2]])
    A.fillRect(B + (i * h) / E - 1, g - 3, 2, 18);
  const a = ["모으는 중…", "1단계", "2단계", "MAX! 지금 손을 떼요"][Q];
  f(A, `${s.name}  ${a}`, C, g - 16, Q === 3 ? 20 : 18, o, "center", 900);
}
function Kt(t, A, e, C, g, s, i = "#fff") {
  (_(t, A, e, C, 92, r.violet, 0.8),
    f(t, g, A + C / 2, e + 28, 17, "#b9b0ff", "center", 700),
    f(t, s, A + C / 2, e + 62, 32, i, "center", 900));
}
function Il(t, A, e, C) {
  const g = t.world;
  if (
    ((A.fillStyle = C ? "rgba(20,14,50,.88)" : "rgba(18,2,14,.9)"),
    A.fillRect(0, 0, c, w),
    C)
  ) {
    tt(t, A, 230, 700, 520, e);
    const n = 840;
    (z(A, "10분을 버텼어요!", n, 100, 58, "#ffe27a"),
      f(
        A,
        "빛과 그림자가 살아 움직인 한 판이었어요",
        n,
        156,
        19,
        "#c9c2ff",
        "center",
        700,
      ),
      Kt(
        A,
        n - 270,
        210,
        170,
        "버틴 시간",
        WA(Math.min(g.time, fA) / __DV(g, "ts")),
        "#ffe27a",
      ),
      Kt(A, n - 85, 210, 170, "처치한 몬스터", `${g.hero.kills}마리`),
      Kt(A, n + 100, 210, 170, "도달 레벨", `Lv.${g.hero.lvl}`),
      f(
        A,
        "이 판은 기록과 캐시에 반영되지 않아요",
        n,
        346,
        16,
        "#9a92d8",
        "center",
        700,
      ),
      V(t, A, n - 260, 400, 250, 62, "한 판 더", () => t.startLit(), !0, 24),
      V(t, A, n + 10, 400, 250, 62, "타이틀로", () => t.toTitle(), !1, 22));
    return;
  }
  const s = t.renderer.hero.down,
    i = 3,
    B = s.width * i,
    E = s.height * i,
    I = (c - B) / 2,
    Q = 280;
  ((A.globalCompositeOperation = "lighter"),
    O(A, "255,90,140", c / 2, Q + E * 0.65, 560, 0.28),
    (A.globalCompositeOperation = "source-over"),
    (A.fillStyle = "rgba(0,0,0,.45)"),
    A.beginPath(),
    A.ellipse(c / 2, Q + E - 6, B * 0.46, 22, 0, 0, M),
    A.fill(),
    (A.imageSmoothingEnabled = !1),
    A.drawImage(s, I, Q, B, E),
    (A.imageSmoothingEnabled = !0),
    z(A, "쓰러졌어요…", c / 2, 58, 56, "#ff8aa0"),
    Kt(
      A,
      c / 2 - 270,
      100,
      170,
      "버틴 시간",
      WA(Math.min(g.time, fA) / __DV(g, "ts")),
      "#ffe27a",
    ),
    Kt(A, c / 2 - 85, 100, 170, "처치한 몬스터", `${g.hero.kills}마리`),
    Kt(A, c / 2 + 100, 100, 170, "도달 레벨", `Lv.${g.hero.lvl}`),
    f(
      A,
      "이 판은 기록과 캐시에 반영되지 않아요",
      c / 2,
      224,
      16,
      "#9a92d8",
      "center",
      700,
    ),
    V(t, A, c / 2 - 250, 640, 240, 60, "한 판 더", () => t.startLit(), !0, 24),
    V(t, A, c / 2 + 10, 640, 240, 60, "타이틀로", () => t.toTitle(), !1, 22));
}
function Ql(t) {
  if (t > 250 || ((this.perfSum += t), ++this.perfN < 150)) return;
  const A = this.perfSum / this.perfN;
  ((this.perfSum = 0),
    (this.perfN = 0),
    (this.perfSlow = A > 30 ? this.perfSlow + 1 : 0),
    this.perfSlow >= 2 &&
      this.settings.quality > 0 &&
      ((this.perfSlow = 0),
      this.setQuality(-1),
      this.world.say(
        `화면이 버거워 보여 화질을 '${["낮음", "보통", "높음"][this.settings.quality]}'으로 낮췄어요`,
        r.cyan,
      )));
}
function nl(t) {
  if (((this.litSum += Math.min(t, 1500)), this.litN++, this.litSum < 2500))
    return;
  const A = this.litSum / this.litN;
  ((this.litSum = this.litN = 0),
    (this.litSlow = A > 50 ? this.litSlow + 1 : 0),
    !(this.litSlow < 2) &&
      ((this.litSlow = 0),
      this.litQ > 0
        ? (this.litQ--,
          this.world.say(
            `빛 계산이 버거워 빛 화질을 '${["낮음", "보통", "높음"][this.litQ]}'으로 낮췄어요`,
            r.cyan,
          ))
        : this.q.has("debug") ||
          ((this.litOn = !1),
          this.world.say(
            "이 컴퓨터에서는 빛 효과가 너무 느려서 껐어요. 설정에서 다시 켤 수 있어요",
            r.gold,
          ))));
}
function ol(t) {
  const A = this.world,
    e = A.input;
  ((e.x = e.y = 0),
    (e.dash =
      e.slash =
      e.parry =
      e.potion =
      e.bomb =
      e.gather =
      e.gatherHold =
        !1),
    (e.fwd = e.back = e.left = e.right = e.art1 = e.art2 = !1),
    (A.hold = !0),
    A.update(t),
    A.state !== "play" &&
      (this.scene === "market"
        ? (this.scene = "play")
        : this.scene === "inv" && this.closeInv()));
}
function rl(t) {
  this.raf = requestAnimationFrame((Q) => this.frame(Q));
  const A = t - (this.last || t),
    e = Math.min(0.05, A / 1e3);
  ((this.last = t), (this.t += e));
  const C = this.g,
    g = this.world;
  if (
    ((this.cursor = "default"),
    C.setTransform(this.S, 0, 0, this.S, 0, 0),
    (C.globalAlpha = 1),
    (C.globalCompositeOperation = "source-over"),
    this.loading)
  ) {
    ((C.fillStyle = "#07041a"),
      C.fillRect(0, 0, c, w),
      (C.fillStyle = "#c9c2ff"),
      (C.font = "700 28px sans-serif"),
      (C.textAlign = "center"),
      C.fillText("불러오는 중…", c / 2, w / 2),
      (this.canvas.style.cursor = "default"));
    return;
  }
  const s = this.pad();
  (this.ufx.update(e), this.craftFlash > 0 && (this.craftFlash -= e));
  for (const Q of dA) this.benchPop[Q] > 0 && (this.benchPop[Q] -= e);
  (this.lockT > 0 && ((this.lockT -= e), (this.clicked = !1)),
    this.shopMsg.t > 0 && (this.shopMsg.t -= e),
    this.gadgetMsg.t > 0 && (this.gadgetMsg.t -= e),
    this.codeMsg.t > 0 && (this.codeMsg.t -= e),
    this.fullMsg.t > 0 && (this.fullMsg.t -= e));
  const i = this.scene;
  if (
    (this.mp &&
      this.mp.live &&
      g.mp &&
      (i === "market" || i === "inv" || i === "bless" || i === "levelup") &&
      this.holdStep(e),
    i === "play")
  ) {
    (this.litRun && this.litOn ? this.watchLit(A) : this.watchPerf(A),
      (g.hold = !1));
    const Q = this.keys;
    ((g.input.x =
      (Q.has("KeyD") || Q.has("ArrowRight") ? 1 : 0) -
      (Q.has("KeyA") || Q.has("ArrowLeft") ? 1 : 0) +
      s.x),
      (g.input.y =
        (Q.has("KeyS") || Q.has("ArrowDown") ? 1 : 0) -
        (Q.has("KeyW") || Q.has("ArrowUp") ? 1 : 0) +
        s.y),
      (g.input.dash = Q.has("ShiftLeft") || Q.has("ShiftRight") || s.dash),
      (g.input.slash = this.mouseL || s.slash));
    const n = Q.has("KeyW") || Q.has("ArrowUp"),
      o = Q.has("KeyS") || Q.has("ArrowDown"),
      l = Q.has("KeyA") || Q.has("ArrowLeft"),
      a = Q.has("KeyD") || Q.has("ArrowRight");
    ((g.input.fwd = n || s.y < -0.45 || s.rocket),
      (g.input.back = o || s.y > 0.45 || s.rocket),
      (g.input.left = l || s.x < -0.45 || s.spin),
      (g.input.right = a || s.x > 0.45 || s.spin),
      (g.input.art1 = Q.has("Space") || s.jump),
      (g.input.art2 = this.mouseR || s.beam),
      (g.input.gatherHold = Q.has("KeyF") || s.gather),
      (g.input.taps = this.leaveAsk ? 0 : this.tapN),
      (this.tapN = 0),
      s.aim
        ? ((g.input.aim = !0), (g.input.ax = s.ax), (g.input.ay = s.ay))
        : this.mx >= 0
          ? ((g.input.aim = !0),
            (g.input.ax = g.cam.x + (this.mx - c / 2) / g.zoom),
            (g.input.ay = g.cam.y + (this.my - w / 2) / g.zoom))
          : (g.input.aim = !1),
      this.leaveAsk &&
        (g.input.slash = g.input.parry = g.input.art1 = g.input.art2 = !1),
      g.update(
        e * (g.slowT > 0 ? 0.45 : 1),
        !this.mp && this.gadgetOn("fast") ? ce : 1,
      ),
      (this.snd.intensity = g.duel
        ? g.duel.ph === "fight"
          ? 2
          : 1
        : g.time < 60
          ? 0
          : g.time < 240
            ? 1
            : 2),
      g.state === "play" && g.pending > 0
        ? ((g.wantMarket = !1), this.beginBless())
        : g.wantMarket &&
          ((g.wantMarket = !1),
          g.state === "play" && !g.cine && this.openMarket()),
      g.state !== "play"
        ? (g.state !== "cleared" &&
            this.runActive &&
            ((this.runActive = !1), this.dropRun()),
          g.endT > 1.8 && this.finish())
        : !g.cine &&
          !this.mp &&
          (this.saveT += e) >= 10 &&
          ((this.saveT = 0), this.saveRun()));
  } else if (i === "market") this.marketT += e;
  else if (i === "bless")
    ((this.blessT += e),
      this.blessT >= LB &&
        ((this.scene = "levelup"),
        (this.sel = 0),
        (this.lockT = 0.6),
        (this.clicked = !1)));
  else if (i === "story") {
    const Q = this.story;
    Q && ((Q.t += e), this.clicked && ((this.clicked = !1), this.storyNext()));
  } else
    (i === "over" ||
      i === "win" ||
      i === "mpend" ||
      i === "title" ||
      (i === "settings" && this.settingsFrom === "title")) &&
      this.fx.update(e);
  const E = g.car;
  ((g.calm = this.gadgetOn("calm")),
    i === "play" && E?.occ && !E.wreck && !g.cine
      ? this.snd.engine({
          sp: E.sp,
          gas: E.gas,
          slide: E.slide,
          brake: E.brake,
          dt: e,
          boost: E.boostK,
          charge: E.lock > 0.5 ? E.heat : 0,
        })
      : this.snd.engine(null),
    this.snd.setDrive(i === "play" && !!E?.occ && !E.wreck && !g.cine),
    this.mpMsg.t > 0 && (this.mpMsg.t -= e),
    this.mp?.tick(e),
    this.armedT > 0 && (this.armedT -= e) <= 0 && (this.armed = ""),
    this.notice.t > 0 && (this.notice.t -= e));
  const I = this.scene;
  if (I === "title" || (I === "settings" && this.settingsFrom === "title"))
    I === "title" ? G0(this, C, this.t) : Ns(this, C, this.t);
  else if (I === "mpmenu") _0(this, C, this.t);
  else if (I === "lobby") $0(this, C, this.t);
  else if (I === "market") La(this, C, this.t);
  else if (I === "story") Or(this, C, this.t);
  else if (I === "inv" && Og(this)) Us(this, C, this.t);
  else {
    const n =
      I === "pause" ||
      I === "levelup" ||
      I === "bless" ||
      I === "settings" ||
      I === "inv" ||
      I === "clear" ||
      I === "mpend" ||
      this.gadgetOn("calm")
        ? { x: 0, y: 0 }
        : this.fx.shakeOffset();
    ((this.renderer.lit = this.litRun && this.litOn && !!this.light),
      this.renderer.draw(C, g, n, this.t),
      this.litRun &&
        this.litOn &&
        this.light &&
        (this.light.apply(
          C,
          this.canvas,
          this.renderer,
          g,
          n,
          this.t,
          this.litQ,
        )
          ? (this.litStat = {
              lights: this.light.lights,
              shadows: this.light.casters,
            })
          : ((this.litOn = !1),
            g.say("빛 효과를 끌게요. 이 화면에서는 쓸 수 없어요", r.gold))),
      this.renderer.postProcess(C, this.canvas, g, this.t),
      I === "play" && g.duel
        ? Cl(this, C, this.t)
        : I === "play"
          ? (Be(this, C, !!g.cine),
            this.litRun && il(this, C),
            this.mp && el(this, C),
            g.cine
              ? Eo(C, g.cine)
              : g.floorIntro > 0 &&
                (this.litRun
                  ? sl(C, g.floorIntro, gC)
                  : Vr(
                      C,
                      g.floor,
                      g.floorIntro,
                      gC,
                      Math.round((hB(g.floor) - 1) * 100),
                    )))
          : I === "bless"
            ? (Be(this, C, !0), Pr(this, C, this.t))
            : I === "levelup"
              ? (this.rerollFail > 0 && (this.rerollFail -= e),
                Be(this, C, !0),
                no(this, C, this.t))
              : I === "pause"
                ? (Be(this, C, !0), oo(this, C))
                : I === "inv"
                  ? Us(this, C, this.t)
                  : I === "settings"
                    ? (Be(this, C, !0), Ns(this, C, this.t))
                    : I === "clear"
                      ? Ur(this, C, this.t)
                      : this.litRun && (I === "win" || I === "over")
                        ? Il(this, C, this.t, I === "win")
                        : I === "mpend"
                          ? (this.mpResult?.wait &&
                              this.mp?.mode === "race" &&
                              (this.mpResult = this.raceResult(!1)),
                            gl(this, C))
                          : ro(this, C, this.t, I === "win"));
  }
  (this.scene !== "mpmenu" && (this.nameField.hide(), this.codeField.hide()),
    (this.canvas.style.cursor = this.cursor),
    (this.clicked = !1));
}
const al = Object.freeze(
  Object.defineProperty(
    { __proto__: null, frame: rl, holdStep: ol, watchLit: nl, watchPerf: Ql },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
class WB {
  canvas;
  g;
  fx = new Gg();
  ufx = new Gg();
  snd = new EE();
  world = new dB(this.fx, this.snd);
  renderer;
  scene = "title";
  loading = !0;
  help = !1;
  sel = 0;
  newBest = !1;
  mx = -1;
  my = -1;
  clicked = !1;
  cursor = "default";
  keys = new Set();
  settings = {
    music: 0.5,
    sfx: 0.7,
    quality: 2,
    rumble: !0,
    fast: !1,
    calm: !1,
  };
  mouseL = !1;
  mouseR = !1;
  tapN = 0;
  manualOpen = !1;
  rerollFail = 0;
  best = { floor: 0, time: 0, kills: 0 };
  seenIntro = !1;
  inv = { bank: 0, swords: ["wood"], sword: "wood", perks: {}, buys: [] };
  menu = "main";
  settingsFrom = "title";
  run = null;
  runActive = !1;
  pauseSaved = !1;
  notice = { text: "", t: 0 };
  fullMsg = { text: "", t: 0 };
  invFrom = "play";
  invTab = 0;
  bench = ye();
  benchPop = { herb: 0, scrap: 0, cloth: 0, dust: 0 };
  craftFlash = 0;
  craftLast = null;
  clickShift = !1;
  marketT = 0;
  shopMsg = { text: "", t: 0, ok: !0 };
  gadgetMsg = { id: "", text: "", t: 0, ok: !0 };
  codeOpen = !1;
  codeText = "";
  codeMsg = { text: "", t: 0, ok: !1 };
  story = null;
  blessT = 0;
  blessBurst = !1;
  lockT = 0;
  clear = null;
  mp = null;
  mpBusy = !1;
  mpJoin = !1;
  mpMsg = { text: "", t: 0, ok: !0 };
  mpResult = null;
  mpSave = ws();
  mpCash = 0;
  mpNew = !1;
  leaveAsk = !1;
  nameField;
  codeField;
  gain = { cash: 0, time: 0, bonus: 0, total: 0 };
  armed = "";
  litRun = !1;
  litOn = !0;
  light = null;
  litStat = { lights: 0, shadows: 0 };
  litQ = 1;
  litSum = 0;
  litN = 0;
  litSlow = 0;
  S = 1;
  t = 0;
  last = 0;
  perfSum = 0;
  perfN = 0;
  perfSlow = 0;
  saveT = 0;
  armedT = 0;
  raf = 0;
  padPrev = [];
  off = [];
  q = new URLSearchParams(location.search);
  constructor(A) {
    ((this.canvas = A), (this.g = A.getContext("2d", { alpha: !1 })));
    const e = A.parentElement ?? document.body;
    ((this.nameField = new Xg(e, { maxLen: 8, label: "내 이름" }, () => {
      this.mpCreate();
    })),
      (this.codeField = new Xg(
        e,
        { maxLen: de, upper: !0, label: "방 코드", align: "center" },
        () => {
          this.mpJoinNow();
        },
      )));
    try {
      const s = JSON.parse(localStorage.getItem(TB) || "{}");
      (Object.assign(this.settings, s.settings),
        Object.assign(this.best, s.best),
        s.inv && Object.assign(this.inv, s.inv),
        this.best.time > 0 && !this.best.floor && (this.best.floor = 1),
        (this.seenIntro = !!s.seenIntro),
        this.inv.swords.includes("wood") || this.inv.swords.unshift("wood"),
        this.inv.swords.includes(this.inv.sword) || (this.inv.sword = "wood"),
        (this.inv.buys = Array.isArray(this.inv.buys)
          ? this.inv.buys.filter((i) => !!qs(i))
          : []));
    } catch {}
    this.run = this.peekRun();
    try {
      this.mpSave = {
        ...ws(),
        ...JSON.parse(localStorage.getItem(RB) || "{}"),
      };
    } catch {}
    ((this.snd.musVol = this.settings.music),
      (this.snd.sfxVol = this.settings.sfx),
      (this.fx.density = this.ufx.density =
        [0.4, 0.75, 1][this.settings.quality]));
    const C = (s, i, B) => {
      (s.addEventListener(i, B),
        this.off.push(() => s.removeEventListener(i, B)));
    };
    (C(window, "keydown", (s) => this.onKey(s)),
      C(window, "keyup", (s) => this.keys.delete(s.code)),
      C(window, "blur", () => {
        (this.keys.clear(),
          (this.mouseL = !1),
          (this.mouseR = !1),
          this.scene === "play" && this.pause());
      }),
      C(window, "resize", () => this.fit()),
      C(window, "pagehide", () => this.saveRun()),
      C(document, "visibilitychange", () => {
        document.hidden && this.saveRun();
      }),
      C(A, "pointermove", (s) => this.pointer(s)),
      C(A, "pointerdown", (s) => {
        (this.pointer(s),
          s.button === 0 &&
            ((this.clicked = !0), (this.clickShift = s.shiftKey)),
          this.snd.init(),
          this.scene === "play" &&
            (this.world.cine
              ? this.skipCine()
              : s.button === 0
                ? ((this.mouseL = !0), this.tapN++)
                : s.button === 2 &&
                  ((this.world.input.parry = !0), (this.mouseR = !0))));
      }),
      C(window, "pointerup", () => {
        ((this.mouseL = !1), (this.mouseR = !1));
      }),
      C(A, "contextmenu", (s) => s.preventDefault()),
      (this.world.rumble = (s, i) => this.rumble(s, i)));
    const g = new ResizeObserver(() => this.fit());
    (A.parentElement && g.observe(A.parentElement),
      this.off.push(() => g.disconnect()),
      kE(this, () => this.fit()),
      this.fit(),
      this.q.has("debug") && (window.__game = this),
      Promise.all([ZB(), lo()]).then(([s]) => {
        ((this.renderer = new FB(s)),
          (this.renderer.quality = this.settings.quality),
          (this.loading = !1),
          this.q.has("lit")
            ? this.startLit()
            : this.q.has("autostart") && this.startRun());
      }),
      (this.raf = requestAnimationFrame((s) => this.frame(s))));
  }
  dispose() {
    (cancelAnimationFrame(this.raf),
      this.mp?.leave(),
      this.nameField.remove(),
      this.codeField.remove(),
      this.off.forEach((A) => A()),
      wE(this),
      this.snd.stopMusic());
  }
  fit() {
    const A = this.canvas.parentElement;
    if (!A) return;
    const e = A.querySelector("[data-foot]");
    e && (e.style.display = Qg() ? "none" : "");
    const C = e && e.offsetParent ? e.offsetHeight : 0,
      g = Math.max(
        320,
        Math.min(A.clientWidth, ((A.clientHeight - C) * 16) / 9),
      ),
      s = (g * 9) / 16;
    ((this.canvas.style.width = `${g}px`),
      (this.canvas.style.height = `${s}px`));
    const i = Math.min(
      window.devicePixelRatio || 1,
      2,
      [1280, 1600, 2560][this.settings.quality] / g,
    );
    ((this.canvas.width = Math.round(g * i)),
      (this.canvas.height = Math.round(s * i)),
      (this.S = this.canvas.width / c));
  }
  get cheat() {
    const A = this.q;
    return (
      this.litRun ||
      A.has("god") ||
      A.has("sword") ||
      A.has("floor") ||
      Number(A.get("t") || 0) > 0 ||
      A.get("w") === "all"
    );
  }
  isArmed(A) {
    return this.armed === A && this.armedT > 0;
  }
  confirm(A) {
    return this.isArmed(A)
      ? ((this.armed = ""), (this.armedT = 0), !0)
      : ((this.armed = A), (this.armedT = 4), !1);
  }
  say(A) {
    this.notice = { text: A, t: 3 };
  }
}
ig(WB, Dr, sa, e0, l0, R0, K0, W0, al);
window.__dalmuriGame = new WB(document.getElementById("game"));
