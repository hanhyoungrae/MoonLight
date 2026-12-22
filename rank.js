// 달무리 서바이버 · 점수 / 클리어한 층 / 재도전 보상 제한 / 랭킹 화면 / 층 선택   (v2.0.0)
// 게임 코드의 몇 군데(kill·재료 획득·코인·층 끝)에서 window.__RK.xxx() 를 불러 줘요. (build_web.py 의 PATCHES 참고)
(function () {
  "use strict";
  var K_PROG = "dalmuri-prog-v1";
  var PAGE = document.documentElement.getAttribute("data-page") || "pc";
  var FLOORS = 10, CLEAR_BONUS = 500, REPLAY_CASH_MAX = 100, REPLAY_CASH_RATE = 0.2;
  var RANK_REFRESH = 15000, RANK_UNAVAILABLE_RETRY = 60000;
  // 점수표 (기획서 4장). 바꾸면 이 표만 고치면 돼요.
  var KILL = { slime: 10, bat: 8, ghost: 15, skull: 25, mage: 25, golem: 100, king: 1000, queen: 1200 };
  var MAT = { herb: 2, scrap: 3, cloth: 3, dust: 5 };
  var COIN = 1;

  var $ = function (i) { return document.getElementById(i); };
  var G = null, A = null;
  function game() { return G || window.__dalmuriGame || null; }
  function dev() { return window.__dalmuriDev; }
  function devOn() { var d = dev(); return !!(d && d.cfg && d.cfg.on && A && A.canDev && A.canDev()); }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return null; } }

  /* ---------- 진행 기록 (클리어한 층 · 층별 최고 점수) ---------- */
  var P = null;
  function load() {
    var p = null;
    try { p = parse(localStorage.getItem(K_PROG)); } catch (e) {}
    if (!p || typeof p !== "object") p = {};
    p.c = Array.isArray(p.c) ? p.c : []; p.s = Array.isArray(p.s) ? p.s : []; p.cur = p.cur || null;
    var ss = A && A.session && A.session();
    if (ss) {                                         // 서버가 알고 있는 값과 합쳐요 (줄어들지 않게)
      (ss.cleared || []).forEach(function (f) { if (p.c.indexOf(f) < 0) p.c.push(f); });
      for (var i = 0; i < FLOORS; i++) p.s[i] = Math.max(Number(p.s[i]) || 0, Number(ss.scores && ss.scores[i]) || 0);
    }
    p.c = p.c.filter(function (f) { return f >= 1 && f <= FLOORS; }).sort(function (a, b) { return a - b; });
    return p;
  }
  function save() {
    if (A && A.ownsSession && !A.ownsSession()) return;
    try {
      localStorage.setItem(K_PROG, JSON.stringify(P));
      if (A && A.markPending) A.markPending();
    } catch (e) {}
  }
  function prog() { if (!P) P = load(); return P; }
  function isCleared(f) { return prog().c.indexOf(f) >= 0; }

  /* ---------- 점수를 올릴 수 있는 판인가 ---------- */
  function scoring(w) {
    var g = game();
    if (!g || g.mp || g.litRun || g.cheat) return false;
    if (w && w.mp) return false;
    if (devOn()) return false;     // 개발자 모드로 한 판은 점수·클리어 기록에 넣지 않아요
    return true;
  }
  function st(w) { if (w.__scf !== w.floor) { w.__scf = w.floor; w.__sc = 0; } return w; }
  // 진행 중 점수는 메모리에 두고 게임의 체크포인트와 함께 로컬에 저장해요.
  function add(w, n) {
    if (!scoring(w)) return;
    st(w); w.__sc += n;
    showScore(w);
  }

  var RK = window.__RK = {
    // ----- 게임 코드에서 부르는 훅 -----
    kill: function (w, e) { add(w, KILL[e && e.type] || 0); },
    mat: function (w, id, n) { add(w, (MAT[id] || 0) * (n | 0)); },
    cash: function (w, v) { add(w, COIN * Math.max(0, Math.round(v || 0))); },
    fresh: function (w) { w.__scf = w.floor; w.__sc = 0; P = prog(); P.cur = null; save(); showScore(w); },
    restored: function (w) {                      // 이어서 하기: 저장해 둔 이 층의 점수를 되살려요
      var p = prog();
      w.__scf = w.floor; w.__sc = p.cur && p.cur.f === w.floor ? (p.cur.sc | 0) : 0;
      showScore(w);
    },
    sf: function (g) { var f = g.__sf | 0; g.__sf = 0; return f; },          // 층 선택으로 시작할 층
    pay: function (w, e) {                          // 이미 클리어한 층: 캐시 드랍이 20% 확률로만 들어와요
      var m = RK.cm(w); return m < 1 ? (Math.random() < m ? e : 0) : e;
    },
    cm: function (w) {                              // 캐시 드랍 비율: 이미 클리어한 층은 20%
      var g = game();
      if (!g || g.mp || w.mp || g.litRun) return 1;
      if (devOn()) return 1;
      return isCleared(w.floor) ? REPLAY_CASH_RATE : 1;
    },
    cap: function (g, C) {                          // 이미 클리어한 층의 정산은 캐시 최대 100
      if (!g.__rep || g.mp) return;
      g.__rep = false;
      var left = REPLAY_CASH_MAX;
      C.cash = Math.min(C.cash, left); left -= C.cash;
      C.time = Math.min(C.time, left); left -= C.time;
      C.bonus = Math.min(C.bonus, left);
      if (g.say) g.say("이미 클리어한 층이라 캐시는 최대 " + REPLAY_CASH_MAX + "까지 받아요");
    },
    end: function (g, kind) {                       // 층이 끝났을 때(clear / won / dead) 한 번
      var w = g.world;
      g.__rep = false;
      if (!scoring(w)) return;
      st(w);
      var f = w.floor, win = kind !== "dead";
      var score = w.__sc + (win ? CLEAR_BONUS : 0);
      var p = prog();
      g.__rep = isCleared(f) && !(g.litRun);
      if (score > (Number(p.s[f - 1]) || 0)) p.s[f - 1] = score;
      if (win && p.c.indexOf(f) < 0) { p.c.push(f); p.c.sort(function (a, b) { return a - b; }); }
      p.cur = null; w.__sc = 0;
      save();
      if (A && A.syncSoon) A.syncSoon(300); // 정산 및 게임 저장이 끝난 뒤 전송해요
      showScore(w);
    },
    scoreOf: function (w) { return scoring(w) ? (st(w).__sc | 0) : -1; },
    flush: function (savedRun) {                    // 게임 체크포인트, 서버 저장 및 종료 직전에 불러요
      var g = game(), w = g && g.world;
      if (!w || !scoring(w) || w.__scf !== w.floor) return;
      var p = prog(), i = w.floor - 1;
      if (i < 0 || i >= FLOORS) return;
      if (w.__sc > (Number(p.s[i]) || 0)) p.s[i] = w.__sc;
      if (savedRun) p.cur = { f: w.floor, sc: w.__sc | 0 };
      save();
    },
    saved: function () {                            // 서버가 최고 점수를 저장했다고 응답한 뒤 갱신해요
      for (var k in cache) cache[k].t = 0;
      nextFetch = 0;
      if (shown && !document.hidden) fetchTab(true);
    },
    prog: prog,
    isCleared: isCleared,
    pickFloor: function (g) { pickFloor(g); },
    start: start,
  };

  /* ---------- 화면 만들기 ---------- */
  var css = document.createElement("style");
  css.textContent = [
    "#rkroot{position:fixed;left:0;top:0;width:1280px;height:720px;transform-origin:0 0;z-index:20;pointer-events:none;display:none;font:15px/1.4 'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif;color:#e8e2ff}",
    "#rkroot.show{display:block}",
    "#rkpanel{position:absolute;left:14px;top:14px;width:236px;bottom:14px;display:flex;flex-direction:column;gap:8px;pointer-events:auto}",
    "#rkpanel .box{background:rgba(18,11,52,.88);border:1px solid #5b4aa8;border-radius:12px;padding:10px 10px 8px;box-shadow:0 8px 28px rgba(0,0,0,.4)}",
    "#rkpanel h2{margin:0 0 6px;font-size:16px;color:#ffe27a;display:flex;justify-content:space-between;align-items:center}",
    "#rkpanel h2 small{font-size:11px;color:#8f87c8;font-weight:600}",
    "#rknav{display:grid;grid-template-columns:34px 1fr 34px;gap:6px;margin-bottom:6px}",
    "#rknav button{font:inherit;font-weight:800;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:8px;height:32px;cursor:pointer}",
    "#rknav button:hover{background:#4a3a9a}",
    "#rklabel{display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;color:#fff;background:#120b33;border-radius:8px}",
    "#rktab{width:100%;border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums}",
    "#rktab td{padding:0 4px;height:26px;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-bottom:1px solid rgba(91,74,168,.25)}",
    "#rktab td:nth-child(1){width:34px;text-align:center;color:#9fe8ff;font-weight:800}",
    "#rktab td:nth-child(3){width:70px;text-align:right;color:#ffe27a;font-weight:800}",
    "#rktab tr.me td{background:rgba(255,210,74,.2);color:#fff;font-weight:900}",
    "#rktab tr.gap td{text-align:center;color:#8f87c8;height:18px;border:0;letter-spacing:.3em}",
    "#rktab tr.top1 td:nth-child(1){color:#ffd24a}",
    "#rkme{margin-top:auto;text-align:center;border-color:#ffd24a !important;background:linear-gradient(rgba(60,38,120,.95),rgba(26,16,66,.95)) !important}",
    "#rkme .t{font-size:13px;color:#b9b0ff;font-weight:700}",
    "#rkme .big{font-size:44px;line-height:1.1;font-weight:900;color:#ffd24a;text-shadow:0 0 18px rgba(255,210,74,.4)}",
    "#rkme .big small{font-size:20px;margin-left:2px}",
    "#rkme .sc{font-size:20px;font-weight:900;color:#fff}",
    "#rkme .gp{font-size:13px;color:#9fffc4;font-weight:700;margin-top:2px}",
    "#rkmsg{font-size:13px;color:#ffb0b8;text-align:center;padding:10px 4px}",
    "#rkmsg button{font:inherit;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:8px;padding:4px 10px;cursor:pointer;margin-top:6px}",
    "#rkscore{position:absolute;left:84px;top:152px;pointer-events:none;display:none;font-weight:900;font-size:18px;color:#fff;background:rgba(20,12,56,.7);border:1px solid #5b4aa8;border-radius:999px;padding:4px 14px;font-variant-numeric:tabular-nums}",
    "#rkscore b{color:#ffe27a}",
    "#rkopen{position:fixed;left:10px;top:10px;z-index:21;display:none;font:800 14px 'Malgun Gothic','Noto Sans KR',sans-serif;color:#ffe27a;background:rgba(20,12,56,.88);border:1px solid #ffd24a;border-radius:999px;padding:8px 14px}",
    "#rkopen.show{display:block}",
    "html[data-page=mobile] #rkroot{width:auto;height:auto;inset:0;left:0;top:0;background:rgba(8,5,24,.78);transform:none !important;pointer-events:auto}",
    "html[data-page=mobile] #rkpanel{left:50%;transform:translateX(-50%);top:8px;bottom:8px;width:min(320px,92vw);overflow-y:auto}",
    "html[data-page=mobile] #rktab td{height:22px;font-size:13px}",
    "html[data-page=mobile] #rkme .big{font-size:34px}",
    "html[data-page=mobile] #rkclose{display:block}",
    "#rkclose{display:none;font:inherit;font-weight:800;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:8px;padding:6px;cursor:pointer}",
    /* 층 선택 */
    "#fpick{position:fixed;inset:0;z-index:1050;display:none;align-items:center;justify-content:center;background:rgba(8,5,24,.84);padding:12px;font:15px/1.45 'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif;color:#e8e2ff;overflow:auto}",
    "#fpick.show{display:flex}",
    "#fpick .card{width:min(560px,100%);max-height:100%;overflow:auto;background:#160e3a;border:1px solid #5b4aa8;border-radius:16px;padding:18px;box-shadow:0 24px 70px rgba(0,0,0,.55)}",
    "#fpick h2{margin:0 0 4px;font-size:22px;color:#fff}",
    "#fpick p{margin:0 0 12px;color:#a79fe0;font-size:13px}",
    "#fpick .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}",
    "#fpick .f{font:inherit;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:10px;padding:8px 0;cursor:pointer;text-align:center}",
    "#fpick .f b{display:block;font-size:20px}",
    "#fpick .f small{display:block;font-size:11px;color:#ffe27a;font-variant-numeric:tabular-nums}",
    "#fpick .f:disabled{opacity:.35;cursor:not-allowed}",
    "#fpick .f:not(:disabled):hover,#fpick .f:focus-visible{background:#4a3a9a;outline:2px solid #ffd24a}",
    "#fpick .row{display:flex;gap:8px;margin-top:14px}",
    "#fpick .row button{flex:1;font:inherit;font-weight:800;color:#fff;background:#3a2d7c;border:1px solid #6a58c8;border-radius:10px;padding:10px;cursor:pointer}",
    "#fpick .row button.go{color:#2b1d00;background:linear-gradient(#ffd24a,#f0a020);border:0}",
    "#fpick .warn{color:#ffb0b8;font-weight:700;font-size:14px;margin-top:10px}",
  ].join("\n");
  document.head.appendChild(css);

  var root = document.createElement("div");
  root.id = "rkroot";
  root.innerHTML =
    '<div id="rkpanel">' +
    '<div class="box"><h2><span>🏆 랭킹</span><small id="rkat"></small></h2>' +
    '<div id="rknav"><button type="button" id="rkprev" aria-label="이전 랭킹">◀</button><div id="rklabel">종합</div><button type="button" id="rknext" aria-label="다음 랭킹">▶</button></div>' +
    '<table id="rktab"><tbody id="rkbody"></tbody></table><div id="rkmsg" hidden></div></div>' +
    '<div class="box" id="rkme"></div><button type="button" id="rkclose">닫기</button></div>' +
    '<div id="rkscore"></div>';
  var opener = document.createElement("button");
  opener.id = "rkopen"; opener.type = "button"; opener.textContent = "🏆 랭킹";

  var tab = 0, cache = {}, fetching = false, shown = false, nextFetch = 0, refreshQueued = false;
  var unavailableUntil = 0, unavailableMessage = "";
  function fmt(n) { return (Number(n) || 0).toLocaleString("ko-KR"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function label() { return tab === 0 ? "종합" : tab + "층"; }

  function render() {
    $("rklabel").textContent = label();
    var d = cache[tab], body = $("rkbody"), me = $("rkme"), msgEl = $("rkmsg");
    msgEl.hidden = true;
    if (!d) {
      body.innerHTML = "";
      $("rkat").textContent = "";
      me.innerHTML = '<div class="t">나의 랭킹</div><div class="big">…</div>';
      return;
    }
    if (d.err) {
      body.innerHTML = "";
      $("rkat").textContent = "";
      msgEl.hidden = false; msgEl.innerHTML = esc(d.err) + '<br><button type="button" id="rkretry">다시 불러오기</button>';
      $("rkretry").onclick = function () { delete cache[tab]; fetchTab(true, true); };
      me.innerHTML = '<div class="t">나의 랭킹</div><div class="big">-</div>';
      return;
    }
    if (d.warning) {
      msgEl.hidden = false;
      msgEl.innerHTML = esc(d.warning) + '<br><button type="button" id="rkretry">다시 불러오기</button>';
      $("rkretry").onclick = function () { fetchTab(true, true); };
    }
    var id = A.session().id, html = "", inTop = false, i;
    for (i = 0; i < d.top.length; i++) {
      var r = d.top[i], mine = r.id === id;
      inTop = inTop || mine;
      html += '<tr class="' + (mine ? "me " : "") + (r.r === 1 ? "top1" : "") + '"><td>' + r.r + "</td><td>" + esc(r.id) + "</td><td>" + fmt(r.score) + "</td></tr>";
    }
    if (!d.top.length) html = '<tr><td colspan="3" style="text-align:center;color:#8f87c8;height:60px">아직 점수가 없어요</td></tr>';
    var m = d.me || {};
    if (!inTop && m.rank > 10) {                       // 10위 밖이면 10위 아래에 내 순위를 붙여요
      html += '<tr class="gap"><td colspan="3">···</td></tr><tr class="me"><td>' + m.rank + "</td><td>" + esc(id) + "</td><td>" + fmt(m.score) + "</td></tr>";
    }
    body.innerHTML = html;
    var t = (tab === 0 ? "종합" : tab + "층") + " 나의 랭킹";
    if (m.excluded) me.innerHTML = '<div class="t">' + t + '</div><div class="sc" style="font-size:15px;padding:8px 0">개발자 계정은<br>랭킹에서 제외돼요</div>';
    else if (!m.rank) me.innerHTML = '<div class="t">' + t + '</div><div class="big" style="font-size:30px">기록 없음</div><div class="gp">' + (tab === 0 ? "층을 클리어해 점수를 얻어 보세요" : "이 층에서 점수를 얻어 보세요") + "</div>";
    else {
      var gp = m.rank === 1 ? "1위예요! 🎉" : m.above != null ? "한 단계 위까지 " + fmt(Math.max(0, m.above - m.score) + 1) + "점" : "";
      me.innerHTML = '<div class="t">' + t + '</div><div class="big">' + m.rank + "<small>위</small></div><div class=\"sc\">" + fmt(m.score) + '점</div><div class="gp">' + gp + "</div>";
    }
    $("rkat").textContent = d.at ? d.at.slice(11, 19) + " 기준" : "";
  }
  function rankUnavailable(tabIndex) {
    var previous = cache[tabIndex];
    if (previous && !previous.err) {
      previous.warning = unavailableMessage + " · 이전 순위를 표시해요";
    } else {
      cache[tabIndex] = { err: unavailableMessage, t: Date.now() };
    }
  }
  function fetchTab(force, manual) {
    if (!A || !A.rank || !shown || document.hidden) return;
    if (!manual && Date.now() < unavailableUntil) {
      rankUnavailable(tab);
      nextFetch = unavailableUntil;
      render();
      return;
    }
    var c = cache[tab];
    if (c && !force && Date.now() - c.t < RANK_REFRESH) { render(); return; }
    render();
    if (fetching) {
      refreshQueued = refreshQueued || force;
      return;
    }
    fetching = true;
    var want = tab;
    A.rank(want).then(function (r) {
      fetching = false;
      nextFetch = Date.now() + RANK_REFRESH + Math.random() * 3000;
      if (r && r.ok) {
        var recovered = !!unavailableMessage;
        unavailableUntil = 0;
        unavailableMessage = "";
        if (recovered) {
          cache = {};
          // 서버가 업데이트됐으면 구버전 서버에서 확인하지 못한 점수를 다시 보내요.
          if (A.syncSoon) A.syncSoon(0);
        }
        cache[want] = { top: r.top || [], me: r.me || {}, at: r.at, t: Date.now() };
      } else if (r && r.err === "rank_unavailable") {
        unavailableMessage = r.msg;
        unavailableUntil = Date.now() + RANK_UNAVAILABLE_RETRY + Math.random() * 3000;
        nextFetch = unavailableUntil;
        rankUnavailable(want);
      } else if (r && r.err === "session") cache[want] = { err: "다른 곳에서 로그인했어요", t: Date.now() };
      else if (cache[want] && !cache[want].err) {
        cache[want].warning = "갱신 실패 · 이전 순위를 표시해요";
        cache[want].t = Date.now();
      } else cache[want] = { err: (r && r.msg) || "랭킹을 불러오지 못했어요", t: Date.now() };
      if (want === tab) render();
      var queued = refreshQueued;
      refreshQueued = false;
      if (shown && !document.hidden && (want !== tab || queued)) fetchTab(queued);
    });
  }
  function go(dn) { tab = (tab + dn + FLOORS + 1) % (FLOORS + 1); fetchTab(); }

  /* 캔버스(1280×720 논리 좌표) 위치에 맞춰 DOM 을 올려요 */
  function place() {
    var g = game(); if (!g || !g.canvas) return;
    var r = g.canvas.getBoundingClientRect();
    if (PAGE === "mobile") return;
    var k = r.width / 1280;
    root.style.transform = "translate(" + r.left + "px," + r.top + "px) scale(" + k + ")";
  }
  var scoreEl = null, scoreTxt = "";
  function showScore(w) {
    if (!scoreEl) return;
    var g = game();
    if (PAGE === "mobile") return;
    if (!g || !w || !scoring(w) || g.scene !== "play") { scoreEl.style.display = "none"; return; }
    st(w);
    var t = "점수 <b>" + fmt(w.__sc) + "</b>";
    if (t !== scoreTxt) { scoreTxt = t; scoreEl.innerHTML = t; }
    scoreEl.style.display = "block";
  }
  function tick() {
    var g = game(); if (!g) return;
    var onTitle = g.scene === "title" && (g.menu === "main" || g.menu === "start") && !g.loading;
    var play = g.scene === "play" && PAGE !== "mobile";
    if (PAGE === "mobile") {
      opener.classList.toggle("show", onTitle);
      if (!onTitle && shown) hide();
    } else {
      root.classList.toggle("show", onTitle || play);
      $("rkpanel").style.display = onTitle ? "flex" : "none";
      if (onTitle && !shown) { shown = true; fetchTab(true); }
      if (!onTitle && shown) shown = false;
      place();
    }
    if (shown && !document.hidden && !fetching && Date.now() >= nextFetch) fetchTab(true);
    if (PAGE !== "mobile") { if (g.scene === "play" && g.world) showScore(g.world); else if (scoreEl) scoreEl.style.display = "none"; }
  }
  function hide() { root.classList.remove("show"); shown = false; }

  /* ---------- 층 선택 ---------- */
  var fp = null, fpSel = 0;
  function pickFloor(g) {
    var p = prog();
    if (!fp) {
      fp = document.createElement("div"); fp.id = "fpick";
      fp.setAttribute("role", "dialog"); fp.setAttribute("aria-modal", "true");
      document.body.appendChild(fp);
      fp.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.code === "Escape") closeFp(); });
      fp.addEventListener("click", function (e) { if (e.target === fp) closeFp(); });
    }
    fpSel = 0;
    drawFp(g, p, false);
    fp.classList.add("show");
    var f = fp.querySelector(".f:not(:disabled)") || fp.querySelector(".row button"); f && f.focus();
  }
  function closeFp() { fp && fp.classList.remove("show"); var g = game(); g && g.canvas && g.canvas.focus && g.canvas.focus(); }
  function drawFp(g, p, confirm) {
    var h = '<div class="card"><h2>층 선택</h2><p>클리어한 층을 다시 도전해요. 새 캐릭터로 그 층부터 시작해요.<br>이미 클리어한 층은 <b>캐시를 최대 ' + REPLAY_CASH_MAX + '까지만</b> 받고, 캐시 획득량이 ' + Math.round(REPLAY_CASH_RATE * 100) + '%예요. 재료와 점수는 그대로 얻어요.</p>';
    if (!p.c.length) {
      h += '<div class="warn" style="color:#a79fe0">아직 클리어한 층이 없어요. 1층부터 도전해 보세요!</div><div class="row"><button type="button" id="fpx">닫기</button></div></div>';
      fp.innerHTML = h; $("fpx").onclick = closeFp; return;
    }
    h += '<div class="grid">';
    for (var f = 1; f <= FLOORS; f++) {
      var ok = p.c.indexOf(f) >= 0;
      h += '<button type="button" class="f" data-f="' + f + '"' + (ok ? "" : " disabled") + (fpSel === f ? ' style="outline:2px solid #ffd24a"' : "") + "><b>" + f + "층</b><small>" + (ok ? fmt(p.s[f - 1] || 0) + "점" : "잠김") + "</small></button>";
    }
    h += "</div>";
    if (confirm) h += '<div class="warn">진행 중인 판이 사라져요. 그래도 ' + fpSel + '층부터 시작할까요?</div>';
    h += '<div class="row"><button type="button" id="fpx">닫기</button>' + (fpSel ? '<button type="button" class="go" id="fpgo">' + (confirm ? "사라져도 시작" : fpSel + "층 시작") + "</button>" : "") + "</div></div>";
    fp.innerHTML = h;
    $("fpx").onclick = closeFp;
    fp.querySelectorAll(".f").forEach(function (b) {
      b.onclick = function () { fpSel = +b.dataset.f; drawFp(g, p, false); var n = fp.querySelector('.f[data-f="' + fpSel + '"]'); n && n.focus(); };
    });
    var go_ = $("fpgo");
    if (go_) go_.onclick = function () {
      if (g.run && !confirm) { drawFp(g, p, true); return; }   // 저장된 판이 있으면 한 번 더 물어봐요
      var f = fpSel; closeFp();
      g.__sf = f; g.dropRun(); g.startRun();
    };
  }

  function start(g) {
    G = g; A = window.__dalmuriAuth; P = null; prog();
    document.body.appendChild(root);
    if (PAGE === "mobile") document.body.appendChild(opener);
    scoreEl = $("rkscore");
    $("rkprev").onclick = function () { go(-1); };
    $("rknext").onclick = function () { go(1); };
    $("rkclose").onclick = hide;
    opener.onclick = function () { root.classList.add("show"); shown = true; fetchTab(true); };
    root.addEventListener("keydown", function (e) { e.stopPropagation(); });
    setInterval(tick, 200);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && shown) fetchTab(true); });
    window.addEventListener("resize", place);
    tick();
  }
})();
