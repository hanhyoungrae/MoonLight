// 달무리 서바이버 · 모바일 터치 조작 (가로 전용)   v2.0.0
// 게임의 게임패드 입력 자리(pad())에 터치 입력을 끼워 넣어요. 공격 방향은 자동 조준이에요.
(function () {
  "use strict";
  var css = document.createElement("style");
  css.textContent = [
    "html,body{touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}",
    "[data-foot]{display:none !important}",
    "#tc{position:fixed;inset:0;z-index:15;pointer-events:none;font:700 13px/1.2 'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif;color:#fff}",
    "#tc .zone{position:absolute;left:0;bottom:0;width:40%;height:78%;pointer-events:auto;touch-action:none}",
    "#tc .stick{position:absolute;width:124px;height:124px;margin:-62px 0 0 -62px;border-radius:50%;background:rgba(150,130,255,.16);border:2px solid rgba(190,175,255,.5);display:none}",
    "#tc .knob{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,226,122,.85);box-shadow:0 0 14px rgba(255,210,74,.6)}",
    "#tc .hint{position:absolute;left:5%;bottom:70px;width:110px;height:110px;border-radius:50%;border:2px dashed rgba(190,175,255,.3);display:flex;align-items:center;justify-content:center;color:rgba(190,175,255,.5);font-size:12px}",
    "#tc .b{position:absolute;pointer-events:auto;touch-action:none;border-radius:50%;border:2px solid rgba(190,175,255,.7);background:rgba(46,30,110,.62);display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.4)}",
    "#tc .b.on{background:rgba(255,210,74,.75);color:#2b1d00}",
    "#tc .b.atk{width:84px;height:84px;font-size:17px;border-color:#ffd24a;background:rgba(120,60,30,.7)}",
    "#tc .b.m{width:52px;height:52px;font-size:12px}",
    "#tc .b.s{width:42px;height:42px;font-size:11px}",
    "#tc .b.menu{left:auto;right:10px;top:8px;width:40px;height:40px;font-size:18px;pointer-events:auto}",
    "#tc .sc{position:absolute;left:84px;top:74px;padding:3px 12px;border-radius:999px;background:rgba(20,12,56,.7);border:1px solid #5b4aa8;font-variant-numeric:tabular-nums;display:none}",
    "#tc .sc b{color:#ffe27a}",
    "#tcrot{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;background:#0b0720;color:#e8e2ff;text-align:center;font:800 20px/1.5 'Malgun Gothic','Noto Sans KR',sans-serif}",
    "#tcrot .ph{font-size:64px;transform:rotate(90deg);animation:tcr 1.6s ease-in-out infinite}",
    "@keyframes tcr{0%,30%{transform:rotate(0)}70%,100%{transform:rotate(90deg)}}",
    "#mmenu{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;background:rgba(8,5,24,.82);font:15px/1.4 'Malgun Gothic','Noto Sans KR',sans-serif;color:#fff}",
    "#mmenu.show{display:flex}",
    "#mmenu .c{width:min(320px,90vw);max-height:92vh;overflow:auto;background:#160e3a;border:1px solid #5b4aa8;border-radius:16px;padding:16px;display:grid;gap:8px;text-align:center}",
    "#mmenu .c p{margin:0 0 4px;color:#a79fe0;font-size:13px}",
    "#mmenu button{font:inherit;font-weight:800;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:10px;padding:11px}",
    "#mmenu button.go{color:#2b1d00;background:linear-gradient(#ffd24a,#f0a020);border:0}",
  ].join("\n");
  document.head.appendChild(css);

  var $ = function (i) { return document.getElementById(i); };
  var G = null;
  var mv = { x: 0, y: 0, lx: 1, ly: 0 };            // 이동 벡터와 마지막 이동 방향
  var held = { atk: false, dash: false, art1: false, art2: false, gather: false };
  var AIM_RANGE = 460, SECTORS = 16;

  function el(tag, cls, html, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; par && par.appendChild(e); return e; }

  var tc = el("div"); tc.id = "tc";
  var zone = el("div", "zone", "", tc);
  var stick = el("div", "stick", '<div class="knob"></div>', zone), knob = stick.firstChild;
  el("div", "hint", "이동", tc);
  var scoreEl = el("div", "sc", "", tc);
  var btns = {};
  function mk(id, cls, label, right, bottom) {
    var b = el("div", "b " + cls, label, tc); b.id = "tcb-" + id;
    b.style.right = right; b.style.bottom = bottom; btns[id] = b; return b;
  }
  // 게임 화면 아래쪽의 회복약·폭탄 칸(HUD)을 가리지 않도록 버튼을 조금 위에 둬요
  var bAtk = mk("atk", "atk", "공격", "16px", "62px");
  var bDash = mk("dash", "m", "대시", "112px", "68px");
  var bPar = mk("parry", "m", "방어", "100px", "128px");
  var bArt1 = mk("art1", "m", "기술1", "26px", "158px");
  var bArt2 = mk("art2", "m", "기술2", "166px", "112px");
  var bGat = mk("gather", "s", "채집", "176px", "170px");
  var bPot = mk("potion", "s", "물약", "104px", "196px");
  var bBomb = mk("bomb", "s", "폭탄", "50px", "218px");
  var bBag = mk("bag", "s", "가방", "226px", "62px");
  var bMenu = el("div", "b menu", "☰", tc); bMenu.setAttribute("role", "button"); bMenu.setAttribute("aria-label", "메뉴");
  var play = [zone, bAtk, bDash, bPar, bArt1, bArt2, bGat, bPot, bBomb, bBag, scoreEl, tc.querySelector(".hint")];

  /* ----- 가상 조이스틱 (왼쪽 영역 어디를 눌러도 그 자리에 생겨요) ----- */
  var jid = null, ox = 0, oy = 0, R = 56;
  zone.addEventListener("pointerdown", function (e) {
    if (jid !== null) return;
    jid = e.pointerId; zone.setPointerCapture(jid);
    var r = zone.getBoundingClientRect();
    ox = e.clientX; oy = e.clientY;
    stick.style.display = "block"; stick.style.left = (ox - r.left) + "px"; stick.style.top = (oy - r.top) + "px";
    move(e);
  });
  function move(e) {
    var dx = e.clientX - ox, dy = e.clientY - oy, d = Math.hypot(dx, dy);
    if (d > R) { dx = dx / d * R; dy = dy / d * R; d = R; }
    knob.style.transform = "translate(" + dx + "px," + dy + "px)";
    var k = d / R;
    if (k < 0.18) { mv.x = mv.y = 0; return; }       // 가운데 조금은 멈춤
    mv.x = dx / d * Math.min(1, k * 1.15); mv.y = dy / d * Math.min(1, k * 1.15);
    mv.lx = dx / d; mv.ly = dy / d;
  }
  zone.addEventListener("pointermove", function (e) { if (e.pointerId === jid) move(e); });
  function endStick(e) { if (e.pointerId !== jid) return; jid = null; mv.x = mv.y = 0; stick.style.display = "none"; knob.style.transform = ""; }
  zone.addEventListener("pointerup", endStick); zone.addEventListener("pointercancel", endStick);

  /* ----- 버튼 ----- */
  function holdBtn(b, key) {
    var ids = {};
    b.addEventListener("pointerdown", function (e) { e.preventDefault(); b.setPointerCapture(e.pointerId); ids[e.pointerId] = 1; held[key] = true; b.classList.add("on"); if (key === "gather" && G && G.world) G.world.input.gather = true; });
    var up = function (e) { delete ids[e.pointerId]; if (!Object.keys(ids).length) { held[key] = false; b.classList.remove("on"); } };
    b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up);
  }
  function tapBtn(b, fn) {
    b.addEventListener("pointerdown", function (e) { e.preventDefault(); b.classList.add("on"); fn(); });
    var off = function () { b.classList.remove("on"); };
    b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off);
  }
  holdBtn(bAtk, "atk"); holdBtn(bDash, "dash"); holdBtn(bArt1, "art1"); holdBtn(bArt2, "art2"); holdBtn(bGat, "gather");
  tapBtn(bPar, function () { if (G && G.world) G.world.input.parry = true; });
  tapBtn(bPot, function () { if (G && G.world) G.world.input.potion = true; });
  tapBtn(bBomb, function () { if (G && G.world) G.world.input.bomb = true; });
  tapBtn(bBag, function () {
    ["keydown", "keyup"].forEach(function (t) { window.dispatchEvent(new KeyboardEvent(t, { code: "KeyB", key: "b", bubbles: true })); });
  });

  /* ----- 자동 조준: 일정 거리 안에서 적이 가장 많은 방향 ----- */
  function autoAim(g) {
    var w = g.world, h = w && w.hero; if (!h) return null;
    var cnt = new Array(SECTORS).fill(0), near = new Array(SECTORS).fill(null), nd = new Array(SECTORS).fill(1e9);
    var list = w.enemies || [], i, e, d, a, s, wt;
    for (i = 0; i < list.length; i++) {
      e = list[i]; if (e.dead) continue;
      d = Math.hypot(e.x - h.x, e.y - h.y); if (d > AIM_RANGE) continue;
      a = Math.atan2(e.y - h.y, e.x - h.x); s = ((Math.round(a / (Math.PI * 2 / SECTORS)) % SECTORS) + SECTORS) % SECTORS;
      wt = e.boss ? 5 : e.big ? 2 : 1;                 // 보스는 더 무겁게 셈
      cnt[s] += wt + (1 - d / AIM_RANGE) * 0.3;        // 거의 같으면 가까운 쪽
      if (d < nd[s]) { nd[s] = d; near[s] = e; }
    }
    var best = -1, bw = 0;
    for (i = 0; i < SECTORS; i++) {                    // 옆 칸도 반쯤 합쳐서 보면 무리 쪽으로 더 안정적이에요
      var v = cnt[i] + 0.5 * (cnt[(i + 1) % SECTORS] + cnt[(i + SECTORS - 1) % SECTORS]);
      if (v > bw) { bw = v; best = i; }
    }
    if (best < 0 || !near[best]) return null;
    return { x: near[best].x, y: near[best].y };
  }

  var api = window.__TC = {
    pad: function (g) {
      G = g;
      var o = { x: 0, y: 0, dash: false, slash: false, gather: false, rocket: false, spin: false, jump: false, beam: false, aim: false, ax: 0, ay: 0 };
      if (g.scene !== "play") return o;
      o.x = mv.x; o.y = mv.y; o.dash = held.dash; o.slash = held.atk;
      o.gather = held.gather; o.jump = held.art1; o.beam = held.art2;
      var w = g.world, t = w && autoAim(g);
      if (t) { o.aim = true; o.ax = t.x; o.ay = t.y; }
      else if (w && w.hero) { o.aim = true; o.ax = w.hero.x + mv.lx * 220; o.ay = w.hero.y + mv.ly * 220; }
      return o;
    },
  };

  /* ----- 메뉴 ----- */
  var mm = el("div"); mm.id = "mmenu";
  mm.innerHTML = '<div class="c"><p id="mm-who"></p><p id="mm-st"></p>' +
    '<button type="button" class="go" id="mm-go">계속하기</button>' +
    '<button type="button" id="mm-fs">전체화면 · 가로 고정</button>' +
    '<button type="button" id="mm-dev" hidden>개발자 모드</button>' +
    '<button type="button" id="mm-out">로그아웃</button></div>';
  function openMenu() {
    var g = G; if (g && g.scene === "play" && !g.mp && g.pause) g.pause();
    var A = window.__dalmuriAuth, s = A && A.session();
    $("mm-who").textContent = s ? s.id + (s.role === "admin" ? " · 관리자" : s.role === "sub" ? " · 서브 개발자" : "") : "";
    $("mm-dev").hidden = !(A && A.canDev());
    mm.classList.add("show");
  }
  function closeMenu() { mm.classList.remove("show"); }
  bMenu.addEventListener("pointerdown", function (e) { e.preventDefault(); openMenu(); });

  /* ----- 가로 전용 안내 ----- */
  var rot = el("div"); rot.id = "tcrot";
  rot.innerHTML = '<div class="ph">📱</div><div>기기를 가로로 돌려 주세요</div><div style="font-size:14px;color:#a79fe0;font-weight:600">달무리 서바이버 모바일은 가로 화면에서만 해요</div>';
  function orient() {
    var portrait = window.innerHeight > window.innerWidth;
    rot.style.display = portrait ? "flex" : "none";
    if (portrait && G && G.scene === "play" && G.pause && !G.mp) G.pause();
  }

  function tick() {
    var g = G || window.__dalmuriGame; if (!g) return;
    G = g;
    var inPlay = g.scene === "play" && !(g.world && g.world.cine);
    play.forEach(function (n) { n.style.display = inPlay ? "" : "none"; });
    if (inPlay) {
      var v = window.__RK && g.world ? window.__RK.scoreOf(g.world) : -1;
      if (v >= 0) { scoreEl.style.display = "block"; scoreEl.innerHTML = "점수 <b>" + v.toLocaleString("ko-KR") + "</b>"; } else scoreEl.style.display = "none";
      var bomb = g.world && g.world.bag;
      if (bomb) { bPot.style.opacity = bomb.potion > 0 ? 1 : .45; bBomb.style.opacity = bomb.bomb > 0 ? 1 : .45; }
      stickReset();
    } else { mv.x = mv.y = 0; Object.keys(held).forEach(function (k) { held[k] = false; }); }
  }
  function stickReset() {}

  function init() {
    document.body.appendChild(tc); document.body.appendChild(mm); document.body.appendChild(rot);
    // 화면 끌기·확대·길게 누르기 같은 기본 동작 막기
    ["touchmove", "gesturestart", "gesturechange", "contextmenu", "dblclick"].forEach(function (t) {
      document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false });
    });
    // 플레이 중에는 캔버스를 눌러도 공격이 나가지 않게 (조작은 화면 위 버튼으로만)
    var cv = document.getElementById("game");
    cv.style.touchAction = "none";
    cv.addEventListener("pointerdown", function (e) {
      var g = G || window.__dalmuriGame;
      if (g && g.scene === "play" && !(g.world && g.world.cine)) e.stopImmediatePropagation();
    }, true);
    $("mm-go").onclick = function () { closeMenu(); var g = G; if (g && g.scene === "pause" && g.resume) g.resume(); };
    $("mm-fs").onclick = function () {
      var d = document.documentElement;
      (d.requestFullscreen ? d.requestFullscreen() : Promise.reject()).then(function () {
        try { return screen.orientation.lock("landscape"); } catch (e) {}
      }).catch(function () {}).then(closeMenu);
    };
    $("mm-dev").onclick = function () { closeMenu(); window.dispatchEvent(new KeyboardEvent("keydown", { code: "F2", key: "F2", bubbles: true })); };
    $("mm-out").onclick = function () { closeMenu(); window.__dalmuriAuth.logout(); };
    window.addEventListener("resize", orient); window.addEventListener("orientationchange", orient);
    orient(); setInterval(tick, 150);
  }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
