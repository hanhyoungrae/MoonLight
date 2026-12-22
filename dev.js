// [웹 버전] 개발자 모드 설정 + 자원 이어가기
// 게임 코드 곳곳에서 __DV(world, 키) 로 값을 읽어요. 개발자 모드가 꺼져 있거나 멀티플레이 중이면 원래 값(기본값)을 돌려줘요.
(function () {
  var KEY = "dalmuri-dev-v1";
  var STASH = "dalmuri-stash-v1";
  var DEF = {
    on: false,      // 개발자 모드 켜기
    floorMin: 10,   // 한 층 플레이 시간(분). 원래 10분
    spawn: 1,       // 적 등장 속도 배수
    cap: 1,         // 화면에 동시에 있을 수 있는 적 수 배수
    enemyHp: 1,     // 적 체력 배수
    enemyDmg: 1,    // 적 공격력 배수
    heroDmg: 1,     // 주인공이 받는 피해 배수
    god: false,     // 무적
    regen: 1,       // 체력 회복(특성·패시브) 배수
    regenAdd: 0,    // 추가 초당 체력 회복
    nodeRegen: 1,   // 재료 노드가 다시 생기는 속도 배수
    nodeMax: 4,     // 맵에 동시에 있는 재료 노드 수
    gather: 1,      // 채집할 때 얻는 재료 배수
    drop: 1,        // 적이 재료를 떨어뜨릴 확률 배수
    xp: 1,          // 경험치 배수
    cash: 1,        // 골드 배수
  };
  var cfg = {};
  for (var k in DEF) cfg[k] = DEF[k];
  var keep = true; // 자원 이어가기 (개발자 모드와 상관없이 늘 적용)
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && typeof saved === "object") {
      for (var k2 in DEF) if (typeof saved[k2] === typeof DEF[k2]) cfg[k2] = saved[k2];
      if (typeof saved.keep === "boolean") keep = saved.keep;
    }
  } catch (e) {}

  function game() { return window.__dalmuriGame || null; }
  // 개발자 권한이 있는 계정만 개발자 모드 값이 적용돼요 (브라우저 저장소를 고쳐도 소용없어요)
  function on() { var a = window.__dalmuriAuth; return !!(cfg.on && a && a.canDev && a.canDev()); }
  function local(w) {
    var g = game();
    return !(w && w.mp) && !(g && g.mp);
  }

  var api = {
    DEF: DEF,
    cfg: cfg,
    get keep() { return keep; },
    set keep(v) { keep = !!v; api.save(); },
    save: function () {
      try {
        var o = { keep: keep };
        for (var k in DEF) o[k] = cfg[k];
        localStorage.setItem(KEY, JSON.stringify(o));
      } catch (e) {}
    },
    reset: function () { for (var k in DEF) cfg[k] = DEF[k]; api.save(); },
    // 값 읽기: 개발자 모드가 켜져 있고 혼자 할 때만 바꾼 값을 써요
    get: function (w, k) {
      if (k === "ts") {
        var m = (on() && local(w)) ? cfg.floorMin : DEF.floorMin;
        return DEF.floorMin / Math.max(0.25, m);
      }
      if (!on() || !local(w)) return DEF[k];
      return cfg[k];
    },
    // 보관 자원(가방) 읽기/쓰기
    loadStash: function () {
      try { var s = JSON.parse(localStorage.getItem(STASH) || "null"); return s && typeof s === "object" ? s : null; }
      catch (e) { return null; }
    },
    writeStash: function (bag) {
      try {
        var o = {
          mats: Object.assign({}, bag.mats), shield: bag.shield, dur: bag.dur,
          potion: bag.potion, bomb: bag.bomb, sdur: Object.assign({}, bag.sdur),
        };
        var s = JSON.stringify(o);
        if (s !== api._last) { localStorage.setItem(STASH, s); api._last = s; }
      } catch (e) {}
    },
    clearStash: function () { try { localStorage.removeItem(STASH); } catch (e) {} api._last = null; },
    _last: null,
    // 새 판을 시작할 때 가방: 이어가기가 켜져 있고 혼자 하는 판이면 보관 자원을 꺼내 줘요
    bag: function (fresh, sanitize, w) {
      if (!keep || !local(w)) return fresh;
      var st = api.loadStash();
      if (!st) return fresh;
      try { var b = sanitize(st); api._last = null; return b; } catch (e) { return fresh; }
    },
  };
  window.__dalmuriDev = api;
  window.__DV = function (w, k) { return api.get(w, k); };
})();
