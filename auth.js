// 달무리 서바이버 · 로그인 / 저장 동기화 / 서버 통신   (v2.0.0)
// index.html(로그인·기기 선택)과 pc.html·mobile.html(게임)에서 함께 써요. 페이지 종류는 <html data-page="…"> 로 구분해요.
(function () {
  "use strict";
  var CFG = window.DALMURI_CONFIG || {};
  var PAGE = document.documentElement.getAttribute("data-page") || "login";
  var KEYS = ["dalmuri-save-v1", "dalmuri-run-v1", "dalmuri-mp-v1", "dalmuri-stash-v1", "dalmuri-playtime-v1", "dalmuri-prog-v1"];
  var K_AUTH = "dalmuri-auth-v2", K_URL = "dalmuri-sheet-url", K_URLADM = "dalmuri-sheet-url-admin", K_OWNER = "dalmuri-owner",
      K_REV = "dalmuri-rev", K_PEND = "dalmuri-pending", K_LAST = "dalmuri-last-id", K_BACKUP = "dalmuri-backup-v1",
      K_PT = "dalmuri-playtime-v1", K_PROG = "dalmuri-prog-v1", K_DEV = "dalmuri-device",
      K_SENT = "dalmuri-sent-rev", K_RANK_PENDING = "dalmuri-rank-pending:";
  var SAVE_EVERY = 180000;                       // 플레이 중 자동 저장 간격 (3분)
  var ID_RE = /^[0-9가-힣]{2,10}$/, PIN_RE = /^[0-9]{4}$/;
  var $ = function (i) { return document.getElementById(i); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var del = function (k) { try { localStorage.removeItem(k); } catch (e) {} };
  var parse = function (s) { try { return JSON.parse(s); } catch (e) { return null; } };
  var nfc = function (s) { return String(s || "").normalize("NFC"); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* 서버 주소: 기본은 config.js 의 고정 주소. 관리자가 직접 바꿔 저장한 경우에만 그 주소를 써요. */
  function url() { return (get(K_URLADM) === "1" && get(K_URL)) || CFG.sheetUrl || ""; }

  var S = parse(get(K_AUTH));                    // {id, token, role, cleared, scores}
  if (S && (!S.id || !S.token)) S = null;
  function isDev() { return !!(S && S.role); }

  function api(body, o) {
    o = o || {};
    var u = o.url || url();
    if (!u) return Promise.resolve({ ok: false, err: "nourl", msg: "서버 주소가 아직 없어요. 관리자에게 알려 주세요" });
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, o.timeout || 20000);
    return fetch(u, { method: "POST", body: JSON.stringify(body), signal: ctl.signal, keepalive: !!o.keepalive })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(t); return j; },
            function () { clearTimeout(t); return { ok: false, err: "network", msg: "서버에 연결하지 못했어요. 인터넷을 확인해 주세요" }; });
  }
  function authed(a, extra) { var b = { a: a, id: S.id, token: S.token }; for (var k in extra) b[k] = extra[k]; return api(b); }

  /* ---------- 저장 내용 ---------- */
  function snapshot() { var o = {}; KEYS.forEach(function (k) { var v = get(k); if (v !== null) o[k] = v; }); return o; }
  function hasLocal() { return KEYS.some(function (k) { return k !== K_PT && get(k) !== null; }); }
  function prog() { var p = parse(get(K_PROG)); return p && typeof p === "object" ? p : { c: [], s: [] }; }
  function summary(g) {
    var sv = parse(get("dalmuri-save-v1")) || {};
    var inv = (g && g.inv) || sv.inv || {}, best = (g && g.best) || sv.best || {};
    var mats = (g && g.runActive && g.world && g.world.bag && g.world.bag.mats) || (parse(get("dalmuri-stash-v1")) || {}).mats || {};
    var bt = Math.floor(best.time || 0), p = prog(), sc = [];
    for (var i = 0; i < 10; i++) sc.push(Math.floor(Number(p.s && p.s[i]) || 0));
    return {
      play: Math.floor(Number(get(K_PT)) || 0),
      best: best.floor > 0 ? best.floor + "층 · " + pad(Math.floor(bt / 60)) + ":" + pad(bt % 60) + " · " + (best.kills || 0) + "마리" : "기록 없음",
      coins: inv.bank || 0,
      mats: { herb: mats.herb | 0, scrap: mats.scrap | 0, cloth: mats.cloth | 0, dust: mats.dust | 0 },
      scores: sc,
      cleared: (p.c || []).slice(),
    };
  }
  function backup() {
    if (!hasLocal()) return;
    try { set(K_BACKUP, JSON.stringify({ at: new Date().toISOString(), owner: get(K_OWNER) || "", data: snapshot() })); } catch (e) {}
  }
  function wipeLocal() { KEYS.forEach(del); del(K_PEND); del(K_REV); del(K_SENT); del(K_OWNER); }

  /* ====================================================================
     로그인 페이지
     ==================================================================== */
  var mode = "in", busy = false;
  function msg(t, ok) { var m = $("da-msg"); if (!m) return; m.textContent = t || ""; m.className = ok ? "ok" : ""; }
  function setBusy(b) { busy = b; $("da-go").disabled = b; $("da-go").textContent = b ? "확인 중…" : (mode === "in" ? "로그인" : "계정 만들기"); }
  function setMode(m) {
    mode = m;
    $("da-t-in").setAttribute("aria-selected", m === "in");
    $("da-t-up").setAttribute("aria-selected", m === "up");
    $("da-pw2row").hidden = m === "in";
    $("da-adopt-row").classList.toggle("show", m === "up" && hasLocal() && !get(K_OWNER));
    $("da-hint").textContent = m === "up" ? "처음이라면 사용할 아이디(숫자·한글)와 숫자 4자리 비밀번호를 정해 주세요." : "아이디는 숫자와 한글, 비밀번호는 숫자 4자리예요.";
    setBusy(false); msg("");
  }
  function isAdminId(v) { return !!CFG.adminId && nfc(v).trim() === nfc(CFG.adminId); }
  function showLogin() {
    $("dchoice").classList.remove("show");
    $("dauth").classList.add("show");
    $("da-id").value = get(K_LAST) || "";
    $("da-url").value = url();
    $("da-dev").hidden = !isAdminId($("da-id").value);   // 관리자 아이디를 입력했을 때만 서버 주소 칸이 나와요
    setMode("in");
    if (!url()) msg("서버 주소가 설정되지 않았어요. 관리자에게 알려 주세요.");
    ($("da-id").value ? $("da-pw") : $("da-id")).focus();
  }
  function merge(res) {
    var p = prog(), c = {}, i;
    (p.c || []).concat(res.cleared || []).forEach(function (x) { x = x | 0; if (x >= 1 && x <= 10) c[x] = 1; });
    p.c = Object.keys(c).map(Number).sort(function (a, b) { return a - b; });
    p.s = p.s || [];
    for (i = 0; i < 10; i++) p.s[i] = Math.max(Number(p.s[i]) || 0, Number(res.scores && res.scores[i]) || 0);
    set(K_PROG, JSON.stringify(p));
  }
  // 미전송 최고 점수는 계정별로 남겨 다른 사람이 이 기기를 써도 섞이지 않게 해요.
  function rememberRanks(id) {
    if (!id || get(K_OWNER) !== id) return;
    var key = K_RANK_PENDING + id, old = parse(get(key)) || {}, p = prog();
    var scores = [];
    for (var i = 0; i < 10; i++) scores.push(Math.max(Number(p.s && p.s[i]) || 0, Number(old.scores && old.scores[i]) || 0));
    var cleared = Array.from(new Set((p.c || []).concat(old.cleared || [])));
    if (scores.some(function (score) { return score > 0; }) || cleared.length) {
      set(key, JSON.stringify({ scores: scores, cleared: cleared }));
    }
  }
  function hasNewRanks(pending, saved) {
    return pending && ((pending.scores || []).some(function (score, i) {
      return score > (Number(saved.scores && saved.scores[i]) || 0);
    }) || (pending.cleared || []).some(function (floor) {
      return (saved.cleared || []).indexOf(floor) < 0;
    }));
  }
  function acknowledgeRanks(id, saved) {
    // 예전 서버는 일반 저장 성공만 응답하고 랭킹 점수를 저장하지 않을 수 있어요.
    if (!Array.isArray(saved.scores) || !Array.isArray(saved.cleared)) return;
    var key = K_RANK_PENDING + id, pending = parse(get(key));
    if (!hasNewRanks(pending, saved)) del(key);
  }
  function adopt(res, id) {
    var owner = get(K_OWNER), pend = get(K_PEND) === "1";
    if (owner) rememberRanks(owner);
    var rev = String(res.rev || 0);
    // 응답을 받지 못했더라도 서버 버전이 마지막으로 보낸 버전과 같으면 로컬 진행을 살릴 수 있어요.
    var sameRevision = rev === String(get(K_REV) || "0") || rev === get(K_SENT);
    var useLocal = !res.isNew && owner === id && pend && sameRevision && hasLocal();
    if (!useLocal) {
      if (hasLocal() && (owner !== id || pend)) backup();
      KEYS.forEach(del);
      if (res.data) Object.keys(res.data).forEach(function (k) { if (KEYS.indexOf(k) >= 0) set(k, String(res.data[k])); });
    }
    merge(res);
    var pending = parse(get(K_RANK_PENDING + id));
    if (hasNewRanks(pending, res)) {
      merge(pending);
      set(K_PEND, "1");
    } else {
      del(K_RANK_PENDING + id);
      set(K_PEND, useLocal ? "1" : "0");
    }
    set(K_OWNER, id); set(K_REV, rev); del(K_SENT); set(K_LAST, id);
    login(res, id);
  }
  function login(res, id) {
    if (res.role !== "admin") { del(K_URL); del(K_URLADM); }   // 서버 주소는 관리자만 바꿀 수 있어요
    S = { id: id, token: res.token, role: res.role || "", cleared: res.cleared || [], scores: res.scores || [] };
    set(K_AUTH, JSON.stringify(S));
    showChoice();
  }
  function submit(e) {
    e.preventDefault();
    if (busy) return;
    var id = nfc($("da-id").value.trim()), pw = $("da-pw").value;
    if (!ID_RE.test(id)) { msg("아이디는 숫자와 한글로 2~10자만 쓸 수 있어요 (영문·기호·자음/모음만은 안 돼요)"); $("da-id").focus(); return; }
    if (!PIN_RE.test(pw)) { msg("비밀번호는 숫자 4자리예요"); $("da-pw").focus(); return; }
    if (mode === "up" && pw !== $("da-pw2").value) { msg("비밀번호 확인이 서로 달라요"); $("da-pw2").focus(); return; }
    var body = { a: mode === "in" ? "login" : "signup", id: id, pw: pw }, keptLocal = false;
    if (mode === "up" && $("da-adopt-row").classList.contains("show") && $("da-adopt").checked) {
      body.data = snapshot(); body.sum = summary(null); keptLocal = true;
    }
    setBusy(true); msg("");
    api(body).then(function (res) {
      setBusy(false);
      if (!res.ok) { msg(res.msg || "문제가 생겼어요"); if (res.err === "exists") $("da-t-in").focus(); return; }
      $("da-pw").value = ""; $("da-pw2").value = "";
      if (res.isNew && keptLocal) {
        set(K_OWNER, id); set(K_REV, String(res.rev || 0)); del(K_SENT); set(K_LAST, id); set(K_PEND, "0");
        merge(res); login(res, id);
      } else adopt(res, id);
    });
  }
  function validUrl(u) { return /^https?:\/\/\S+$/.test(u); }
  function unknownRankRequest(res) {
    return res && !res.ok && (res.err === "unknown_action" || /^알 수 없는 요청/.test(res.msg || ""));
  }
  function testUrl(u) {
    return api({ a: "ping" }, { url: u, timeout: 15000 }).then(function (res) {
      if (!res.ok || res.rankSupported === true) return res;
      // 구버전의 ping은 성공해도 랭킹을 지원하지 않을 수 있어요. 로그인 정보 없이 확인해요.
      return api({ a: "rank", tab: 0 }, { url: u, timeout: 15000 }).then(function (probe) {
        if (unknownRankRequest(probe)) res.rankSupported = false;
        else if (probe.ok || probe.err === "session") res.rankSupported = true;
        return res;
      });
    });
  }
  function connectionMessage(res) {
    if (res.rankSupported === false) return "연결됐지만 랭킹을 지원하지 않는 서버예요. Apps Script를 최신 버전으로 배포해 주세요.";
    var info = "연결됐어요";
    if (res.users != null) info += " · 등록된 계정 " + res.users + "개";
    if (res.version) info += " · 서버 v" + res.version;
    return info;
  }

  /* ---------- PC / 모바일 선택 ---------- */
  function touchy() { try { return (navigator.maxTouchPoints || 0) > 0 && matchMedia("(pointer:coarse)").matches; } catch (e) { return false; } }
  function showChoice() {
    $("dauth").classList.remove("show");
    $("dchoice").classList.add("show");
    var last = get(K_DEV), rec = touchy() ? "mobile" : "pc", pick = last === "pc" || last === "mobile" ? last : rec;
    $("dc-who").textContent = S.id + (S.role === "admin" ? " · 관리자" : S.role === "sub" ? " · 서브 개발자" : "") + " 님";
    ["pc", "mobile"].forEach(function (k) {
      var b = $("dc-" + k);
      b.classList.toggle("rec", k === pick);
      b.querySelector(".tag").textContent = k === pick ? (last === k ? "지난번에 선택했어요" : "이 기기에 추천해요") : "";
    });
    $("dc-" + pick).focus();
  }
  function go(kind) { set(K_DEV, kind); location.href = kind === "mobile" ? "mobile.html" : "pc.html"; }

  function bindLogin() {
    $("da-t-in").onclick = function () { setMode("in"); };
    $("da-t-up").onclick = function () { setMode("up"); };
    $("da-form").onsubmit = submit;
    $("da-id").addEventListener("input", function (e) {
      if (!e.isComposing) {
        var v = nfc(this.value).replace(/[^0-9가-힣ㄱ-ㅎㅏ-ㅣ]/g, "");
        if (v !== this.value) this.value = v;
      }
      $("da-dev").hidden = !isAdminId(this.value);
    });
    ["da-pw", "da-pw2"].forEach(function (i) {
      $(i).addEventListener("input", function () { var v = this.value.replace(/\D/g, ""); if (v !== this.value) this.value = v; });
    });
    $("da-test").onclick = function () {
      var u = $("da-url").value.trim();
      if (!validUrl(u)) { msg("서버 주소(https://…/exec)를 입력해 주세요"); return; }
      msg("연결을 확인하고 있어요…", true);
      testUrl(u).then(function (r) { r.ok ? msg(connectionMessage(r), r.rankSupported !== false) : msg(r.msg || "연결하지 못했어요"); });
    };
    $("da-saveurl").onclick = function () {
      var u = $("da-url").value.trim();
      if (!validUrl(u)) { msg("서버 주소(https://…/exec)를 입력해 주세요"); return; }
      msg("연결을 확인하고 있어요…", true);
      testUrl(u).then(function (r) {
        if (!r.ok) { msg((r.msg || "연결하지 못했어요") + " · 주소를 저장하지 않았어요"); return; }
        set(K_URL, u); set(K_URLADM, "1"); msg(r.rankSupported === false ? connectionMessage(r) : "이 브라우저의 서버 주소를 바꿨어요", r.rankSupported !== false);
      });
    };
    $("da-defurl").onclick = function () { del(K_URL); del(K_URLADM); $("da-url").value = url(); msg("기본 주소로 되돌렸어요", true); };
    $("dc-pc").onclick = function () { go("pc"); };
    $("dc-mobile").onclick = function () { go("mobile"); };
    $("dc-out").onclick = function () { logout(); };
  }

  /* ====================================================================
     게임 페이지: 자동 저장 · 플레이 시간 · 로그아웃
     ==================================================================== */
  var G = null, lastSnap = "", lastPush = 0, inflight = null, queuedPush = null, retryT = 0, stat = { t: "", bad: false }, kicked = false, loggingOut = false;
  function modal(text, btn, cb) {
    $("dm-text").textContent = text;
    var b = $("dm-ok"); b.hidden = !btn; if (btn) { b.textContent = btn; b.onclick = cb; }
    $("dmodal").classList.add("show");
  }
  function unmodal() { $("dmodal").classList.remove("show"); }
  function setStat(t, bad) {
    stat = { t: t, bad: !!bad };
    var el = $("acct-st"); if (el) { el.textContent = t; el.className = bad ? "bad" : ""; }
    var el2 = $("mm-st"); if (el2) el2.textContent = t;
  }
  function nowStr() { var d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); }
  function sansPlay(sn) { var c = {}; for (var k in sn) if (k !== K_PT) c[k] = sn[k]; return JSON.stringify(c); }
  function ownsSession() {
    var current = parse(get(K_AUTH));
    return S && current && current.token === S.token && get(K_OWNER) === S.id;
  }
  function markPending() {
    if (!ownsSession() || kicked) return;
    set(K_PEND, "1");
    rememberRanks(S.id);
  }
  function payload(a) {
    var rev = Math.max(Date.now(), (Number(get(K_REV)) || 0) + 1, (Number(get(K_SENT)) || 0) + 1);
    set(K_SENT, String(rev));
    return { a: a, id: S.id, token: S.token, writeRev: rev, data: snapshot(), sum: summary(G) };
  }
  function checkpoint() {
    var saved = false;
    try { saved = G && G.saveRun && G.saveRun(); } catch (_) {}
    if (!saved && window.__RK) window.__RK.flush(false);
    markPending();
  }
  function toLogin() { location.replace("index.html"); }
  function kick() {
    if (kicked) return;
    if (ownsSession()) {
      if (G && G.scene === "play" && G.pause) G.pause();
      checkpoint();
    }
    kicked = true;
    if (ownsSession()) del(K_AUTH);
    modal("다른 곳에서 로그인해서 이 화면은 로그아웃됐어요. 이 기기의 미전송 점수는 다시 로그인할 때 복구해요.", "로그인 화면으로", toLogin);
  }
  function acknowledge(body, res) {
    set(K_REV, String(Math.max(Number(get(K_REV)) || 0, Number(res.rev) || 0)));
    acknowledgeRanks(body.id, res);
    lastSnap = sansPlay(body.data);
    lastPush = Date.now();
    if (get(K_SENT) === String(body.writeRev) && lastSnap === sansPlay(snapshot())) {
      set(K_PEND, "0");
      setStat("☁ 저장됨 " + nowStr());
    } else setStat("☁ 저장 대기 중");
    if (res.rejectedFloors && res.rejectedFloors.length) {
      setStat("☁ 저장됨 · " + res.rejectedFloors.join(", ") + "층 점수 제한 초과", true);
    }
    if (res.rankChanged && window.__RK) window.__RK.saved();
  }
  function push(reason) {
    if (!S || !url() || kicked || loggingOut) return Promise.resolve();
    if (!ownsSession()) { kick(); return Promise.resolve(); }
    if (inflight) {
      if (!queuedPush) queuedPush = inflight.then(function () {
        queuedPush = null;
        return push(reason);
      });
      return queuedPush;
    }
    clearTimeout(retryT);
    clearTimeout(debT); debT = 0; dirtyAt = 0;
    checkpoint();
    var body = payload("save");
    setStat("☁ 저장 중…");
    inflight = api(body).then(function (res) {
      inflight = null;
      if (!ownsSession() || kicked) return;
      if (res.ok && !res.stale) {
        acknowledge(body, res);
      } else if (res.err === "session") {
        kick();
      } else {
        if (res.rev != null) set(K_REV, String(Math.max(Number(get(K_REV)) || 0, Number(res.rev) || 0)));
        setStat("☁ 저장 실패 · 다시 시도해요", true);
        if (!loggingOut) retryT = setTimeout(function () { push("retry"); }, 10000 + Math.random() * 5000);
      }
    });
    return inflight;
  }
  var debT = 0, dirtyAt = 0;
  function dirty(ms) {
    if (kicked || loggingOut) return;
    markPending();
    setStat("☁ 저장 대기 중");
    var when = Date.now() + (ms == null ? 3000 : ms);
    if (debT && dirtyAt <= when) return;
    clearTimeout(debT); dirtyAt = when;
    debT = setTimeout(function () { debT = 0; dirtyAt = 0; push("dirty"); }, Math.max(0, when - Date.now()));
  }
  function beacon() {
    if (!S || !url() || kicked || loggingOut || !ownsSession()) return;
    var wasPending = get(K_PEND) === "1";
    checkpoint();
    var sn = sansPlay(snapshot());
    // visibilitychange와 pagehide가 연달아 발생할 때 같은 내용을 두 번 보내지 않아요.
    if (sn === lastBeacon) return;
    if (sn === lastSnap && !wasPending) { set(K_PEND, "0"); return; }
    lastBeacon = sn;
    var body = JSON.stringify(payload("save"));
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon(url(), new Blob([body], { type: "text/plain;charset=UTF-8" })))) throw 0;
    } catch (e) { try { fetch(url(), { method: "POST", body: body, keepalive: body.length < 60000 }).catch(function () {}); } catch (e2) {} }
  }
  var lastBeacon = "";
  function logout() {
    if (!S) { toLogin(); return; }
    if (loggingOut) return;
    if (!confirm("로그아웃할까요? 지금까지의 진행은 스프레드시트에 저장돼요.")) return;
    loggingOut = true;
    if (G && G.scene === "play" && G.pause) G.pause();
    clearTimeout(debT); debT = 0; dirtyAt = 0;
    clearTimeout(retryT);
    modal("저장하고 있어요…");
    var logoutSnapshot;
    // 진행 중인 저장이 끝난 뒤 마지막 스냅샷을 보내요.
    Promise.resolve(inflight).then(function () {
      if (kicked || !ownsSession()) return { ok: false, err: "session" };
      checkpoint();
      var body = payload("logout");
      logoutSnapshot = sansPlay(body.data);
      return api(body, { timeout: 25000 }).then(function (res) {
        if (!ownsSession()) return { ok: false, err: "session" };
        if (res.ok) acknowledgeRanks(body.id, res);
        if (res.rev != null) set(K_REV, String(Math.max(Number(get(K_REV)) || 0, Number(res.rev) || 0)));
        return res;
      });
    }).then(function (res) {
      if (res.ok && ownsSession()) {
        if (logoutSnapshot === sansPlay(snapshot())) wipeLocal();
        else markPending();
        del(K_AUTH); location.replace("index.html");
      } else if (res.err === "session" || !ownsSession()) {
        // 최신 세션이 다른 기기에 있으면 현재 기기의 진행은 보존해요.
        if (ownsSession()) { backup(); del(K_AUTH); }
        location.replace("index.html");
      } else if (confirm("서버에 저장하지 못했어요 (" + (res.msg || "") + ")\n그래도 로그아웃할까요? 미전송 기록은 이 브라우저에 남겨 두어요.")) {
        set(K_PEND, "1"); del(K_AUTH); location.replace("index.html");
      } else {
        loggingOut = false;
        unmodal();
        dirty(1000);
      }
    });
  }

  function startGame() {
    // 로그인한 상태가 아니면 첫 화면으로
    if (!S || !url()) { toLogin(); return; }
    var s = document.createElement("script");
    s.type = "module"; s.src = document.documentElement.getAttribute("data-game") || "game.js";
    document.body.appendChild(s);
    waitGame(0);
  }
  function waitGame(n) {
    var g = window.__dalmuriGame;
    if (g) { attach(g); return; }
    if (n < 900) setTimeout(function () { waitGame(n + 1); }, 100);
  }
  function attach(g) {
    G = g;
    var foot = document.querySelector("[data-foot]");
    if (foot && PAGE === "pc") {
      var a = document.createElement("span");
      a.id = "acct";
      a.innerHTML = "<b></b> <span id=\"acct-st\"></span> <button type=\"button\" id=\"acct-out\">로그아웃</button>";
      a.querySelector("b").textContent = S.id;
      foot.appendChild(a);
      $("acct-out").onclick = logout;
    }
    setStat("☁ 연결 중…");
    var play = Number(get(K_PT)) || 0, last = performance.now();
    setInterval(function () {
      var now = performance.now(), dt = Math.min(5, (now - last) / 1000); last = now;
      if (ownsSession() && g.scene === "play") { play += dt; set(K_PT, String(Math.round(play * 10) / 10)); }
    }, 1000);
    var origSave = g.save;                          // 층 클리어·구매 등으로 게임이 저장할 때 곧바로 시트에도
    g.save = function () {
      if (!ownsSession()) return;
      var r = origSave.apply(this, arguments);
      dirty();
      return r;
    };
    var origSaveRun = g.saveRun;
    g.saveRun = function () {
      if (!ownsSession()) return false;
      var saved = origSaveRun.apply(this, arguments);
      if (saved && window.__RK) window.__RK.flush(true);
      if (saved) markPending();
      return saved;
    };
    var origDropRun = g.dropRun;
    g.dropRun = function () {
      if (!ownsSession()) return;
      var result = origDropRun.apply(this, arguments);
      markPending();
      return result;
    };
    lastSnap = sansPlay(snapshot());
    lastPush = Date.now();
    if (get(K_PEND) === "1" || get(K_RANK_PENDING + S.id)) push("boot"); else setStat("☁ 연결됨");
    setInterval(function () {                       // 20초마다 확인: 플레이 중에는 3분마다, 그 밖에 바뀐 게 있으면 바로
      if (kicked || inflight || loggingOut) return;
      if (!ownsSession()) { kick(); return; }
      var since = Date.now() - lastPush;
      var changed = sansPlay(snapshot()) !== lastSnap;
      if ((g.scene === "play" && since > SAVE_EVERY) || ((changed || get(K_PEND) === "1") && g.scene !== "play" && since > 15000)) push("tick");
    }, 20000);
    window.addEventListener("pagehide", beacon);
    window.addEventListener("storage", function (e) {
      if ((e.key === K_AUTH || e.key === K_OWNER) && !ownsSession()) location.replace("index.html");
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) beacon(); else lastBeacon = ""; });
    if (window.__RK && window.__RK.start) window.__RK.start(g);
  }

  window.__dalmuriAuth = {
    page: PAGE,
    version: CFG.version || "",
    boot: function () {
      if (PAGE === "login") { bindLogin(); if (S && url()) showChoice(); else showLogin(); }
      else startGame();
    },
    session: function () { return S; },
    role: function () { return S ? S.role : ""; },
    isAdmin: function () { return !!(S && S.role === "admin"); },
    canDev: function () { return isDev(); },
    url: url,
    test: testUrl,
    connectionMessage: connectionMessage,
    setUrl: function (u) { set(K_URL, u); set(K_URLADM, "1"); },
    syncNow: function () { return S ? push("manual") : Promise.resolve(); },
    syncSoon: function (ms) { dirty(ms == null ? 1500 : ms); },
    markPending: markPending,
    ownsSession: ownsSession,
    logout: logout,
    status: function () { return stat; },
    rank: function (tab) {
      if (kicked || !ownsSession()) return Promise.resolve({ ok: false, err: "session" });
      return authed("rank", { tab: tab }).then(function (res) {
        if (res.err === "session") kick();
        if (unknownRankRequest(res)) {
          return { ok: false, err: "rank_unavailable", msg: "서버가 랭킹을 지원하지 않아요. 관리자에게 Apps Script 업데이트를 요청해 주세요." };
        }
        return res;
      });
    },
    devlist: function () { return authed("devlist", {}); },
    devgrant: function (target, on) { return authed("devgrant", { target: target, on: !!on }); },
    modal: modal, unmodal: unmodal,
  };
})();
