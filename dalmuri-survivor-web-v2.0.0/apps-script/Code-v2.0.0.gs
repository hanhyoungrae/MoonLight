/**
 * 달무리 서바이버 · 계정/저장/랭킹 서버 (Google Apps Script)   v2.0.0
 *
 * 설치와 업그레이드: README.md 를 보세요.
 * 시트의 '계정' 탭에 사용자 한 명당 한 줄이 생기고, '랭킹' 탭은 시트 함수가 순위를 자동으로 계산해요.
 */

const CONFIG = {
  VERSION: '2.0.0',
  SHEET_NAME: '계정',
  RANK_SHEET: '랭킹',
  TZ: 'Asia/Seoul',
  // 관리자 계정: 개발자 모드를 쓰고 서브 개발자를 지정·해제할 수 있어요.
  // 주의: 배포한 직후, 다른 사람이 가입하기 전에 이 아이디로 먼저 계정을 만들어 두세요.
  ADMIN_IDS: ['1130한형래'],
  MAX_SUBDEV: 3,           // 서브 개발자 최대 인원
  MAX_FAILS: 5,            // 비밀번호를 이만큼 연속으로 틀리면
  LOCK_MIN: 10,            // 이 시간(분) 동안 로그인이 잠겨요
  CHUNK: 45000,            // 시트 한 칸에 넣는 저장 데이터 최대 글자 수 (한 칸 제한 50,000자)
  CHUNKS: 4,               // 저장 데이터를 나눠 담는 칸 수
  SCORE_CAP: 60000,        // 한 층에서 얻을 수 있는 점수 상한 (넘으면 저장하지 않아요, 플레이 테스트 뒤 조정)
  RANK_TOP: 10,            // 화면에 보여 줄 순위 수
  RANK_CACHE_SEC: 60,      // 순위 결과를 이만큼(초) 보관해 재사용해요
  FLOORS: 10,
};

const COLS = [
  '아이디', '비밀번호(암호화)', '가입 일시', '플레이 시간', '최종 기록', '유료코인(캐시)',
  '약초', '쇠조각', '천 조각', '달빛 가루',
  '마지막 접속', '마지막 저장', '로그인 실패', '잠금 해제(ms)', '세션', '저장 버전',
  '저장 데이터 1', '저장 데이터 2', '저장 데이터 3', '저장 데이터 4',
  '개발자 권한',
  '1층 점수', '2층 점수', '3층 점수', '4층 점수', '5층 점수', '6층 점수', '7층 점수', '8층 점수', '9층 점수', '10층 점수',
  '종합 점수', '점수 갱신 시각', '클리어한 층',
];
const C = { id: 0, pw: 1, joined: 2, play: 3, best: 4, coins: 5, herb: 6, scrap: 7, cloth: 8, dust: 9,
  login: 10, saved: 11, fails: 12, lock: 13, token: 14, rev: 15, data: 16,
  dev: 20, floor1: 21, total: 31, scoreAt: 32, cleared: 33 };

const ID_RE = /^[0-9가-힣]{2,10}$/;   // 숫자와 한글 2~10자
const PIN_RE = /^[0-9]{4}$/;          // 숫자 4자리

/* ---------- 진입점 ---------- */

function doGet() {
  return json_({ ok: true, version: CONFIG.VERSION, msg: '달무리 서바이버 서버가 동작 중이에요.' });
}

function doPost(e) {
  // 저장·순위 조회는 잠금 없이 처리하고(본인 줄만 쓰고, 중복 로그인은 세션 토큰이 막아요),
  // 줄을 새로 만들거나 권한을 바꾸는 요청만 한 번에 하나씩 처리해요.
  let req = {}, lock = null, out;
  try {
    req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (req.a === 'signup' || req.a === 'devgrant') {
      lock = LockService.getScriptLock();
      lock.waitLock(20000);
    }
    out = route_(req);
  } catch (err) {
    out = fail_('server', '서버 오류예요: ' + err.message);
  } finally {
    if (lock) { try { lock.releaseLock(); } catch (_) {} }
  }
  return json_(out);
}

/** 처음 한 번 편집기에서 실행해 권한을 허용하고 '계정'·'랭킹' 탭을 만들어 두세요. (업그레이드 때도 실행) */
function setup() { sheet_(); upgradeSchema_(); }

/**
 * v1 → v2 업그레이드: 기존 계정 정보를 백업하고, 새 열을 만들고, 기존 사용자의 '클리어한 층'을 변환해요.
 * 편집기에서 한 번만 실행하세요. (여러 번 실행해도 이미 변환된 줄은 건드리지 않아요)
 */
function migrate() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = sheet_();
  if (typeof sh.copyTo === 'function') {
    const bk = sh.copyTo(ss);
    bk.setName(CONFIG.SHEET_NAME + '_백업_' + Utilities.formatDate(new Date(), CONFIG.TZ, 'yyyyMMdd_HHmmss'));
  }
  upgradeSchema_();
  const n = sh.getLastRow() - 1;
  let done = 0;
  for (let i = 0; i < n; i++) {
    const row = i + 2;
    const v = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
    if (String(v[C.cleared]) !== '') continue;
    const cl = clearedFromData_(readData_(v));
    if (cl.length) { sh.getRange(row, C.cleared + 1).setValue(cl.join(',')); done++; }
  }
  return done;
}

function route_(r) {
  switch (r.a) {
    case 'ping': return ping_();
    case 'signup': return signup_(r);
    case 'login': return login_(r);
    case 'save': return save_(r, false);
    case 'logout': return save_(r, true);
    case 'rank': return rank_(r);
    case 'devlist': return devlist_(r);
    case 'devgrant': return devgrant_(r);
  }
  return fail_('bad', '알 수 없는 요청이에요');
}

/* ---------- 요청 처리 ---------- */

function ping_() {
  const sh = sheet_();
  return { ok: true, msg: '연결됐어요', version: CONFIG.VERSION, users: Math.max(0, sh.getLastRow() - 1), time: now_() };
}

function signup_(r) {
  const id = normId_(r.id), pin = String(r.pw || '');
  if (!ID_RE.test(id)) return fail_('id', '아이디는 숫자와 한글로 2~10자만 쓸 수 있어요');
  if (!PIN_RE.test(pin)) return fail_('pw', '비밀번호는 숫자 4자리예요');
  const sh = sheet_();
  if (findRow_(sh, id)) return fail_('exists', '이미 있는 아이디예요');

  const now = now_(), token = Utilities.getUuid();
  const row = new Array(COLS.length).fill('');
  row[C.id] = id; row[C.pw] = makePw_(pin); row[C.joined] = now;
  row[C.play] = 0; row[C.best] = '기록 없음'; row[C.coins] = 0;
  row[C.herb] = 0; row[C.scrap] = 0; row[C.cloth] = 0; row[C.dust] = 0;
  row[C.login] = now; row[C.fails] = 0; row[C.lock] = 0; row[C.token] = token; row[C.rev] = 0;
  for (let f = 0; f < CONFIG.FLOORS; f++) row[C.floor1 + f] = 0;
  row[C.total] = 0;

  const rr = sh.getLastRow() + 1;
  sh.getRange(rr, 1, 1, 2).setNumberFormat('@');
  sh.getRange(rr, 1, 1, COLS.length).setValues([row]);
  cacheRow_(id, rr);

  // 가입과 동시에 가져온 진행(이 브라우저에 있던 데이터)이 있으면 같이 저장해요
  if (r.data) {
    const res = save_({ a: 'save', id: id, token: token, data: r.data, sum: r.sum }, false);
    if (!res.ok) return res;
  }
  return { ok: true, token: token, id: id, isNew: true, data: null, rev: r.data ? 1 : 0, role: role_(id, ''), cleared: [], scores: zeros_() };
}

function login_(r) {
  const id = normId_(r.id), pin = String(r.pw || '');
  if (!ID_RE.test(id) || !PIN_RE.test(pin)) return fail_('bad', '아이디와 비밀번호를 확인해 주세요');
  const sh = sheet_();
  const row = findRow_(sh, id);
  if (!row) return fail_('nouser', '없는 아이디예요. 처음이면 "계정 만들기"를 눌러 주세요');
  const v = sh.getRange(row, 1, 1, COLS.length).getValues()[0];

  const lockUntil = Number(v[C.lock]) || 0;
  if (lockUntil > Date.now()) {
    const min = Math.ceil((lockUntil - Date.now()) / 60000);
    return fail_('locked', '비밀번호를 여러 번 틀려서 잠겼어요. ' + min + '분 뒤에 다시 해 주세요');
  }
  const chk = checkPw_(v[C.pw], pin);
  if (!chk.ok) {
    let fails = (Number(v[C.fails]) || 0) + 1, lock = 0;
    if (fails >= CONFIG.MAX_FAILS) { lock = Date.now() + CONFIG.LOCK_MIN * 60000; fails = 0; }
    sh.getRange(row, C.fails + 1, 1, 2).setValues([[fails, lock]]);
    return lock
      ? fail_('locked', '비밀번호를 ' + CONFIG.MAX_FAILS + '번 틀려서 ' + CONFIG.LOCK_MIN + '분간 잠겼어요')
      : fail_('pw', '비밀번호가 달라요 (' + (CONFIG.MAX_FAILS - fails) + '번 더 틀리면 잠겨요)');
  }

  const token = Utilities.getUuid();
  if (chk.legacy) sh.getRange(row, C.pw + 1).setNumberFormat('@').setValue(makePw_(pin)); // 시트에서 직접 바꾼 비밀번호는 암호화해 둬요
  sh.getRange(row, C.login + 1).setValue(now_());
  sh.getRange(row, C.fails + 1, 1, 2).setValues([[0, 0]]);
  sh.getRange(row, C.token + 1).setValue(token);

  let data = null;
  const raw = readData_(v);
  if (raw) { try { data = JSON.parse(raw); } catch (_) { data = null; } }

  // 기존(v1) 사용자: 클리어한 층 정보가 없으면 기존 최고 층 아래를 클리어한 것으로 한 번 변환해요
  let cleared = parseList_(v[C.cleared]);
  if (!cleared.length && String(v[C.cleared]) === '' && raw) {
    cleared = clearedFromData_(raw);
    if (cleared.length) sh.getRange(row, C.cleared + 1).setValue(cleared.join(','));
  }
  const scores = [];
  for (let f = 0; f < CONFIG.FLOORS; f++) scores.push(n_(v[C.floor1 + f]));
  return { ok: true, token: token, id: id, isNew: false, data: data, rev: Number(v[C.rev]) || 0,
    role: role_(id, v[C.dev]), cleared: cleared, scores: scores };
}

/** 저장(logout=false) 또는 마지막 저장 후 세션 종료(logout=true). 잠금 없이 본인 줄만 써요. */
function save_(r, logout) {
  const id = normId_(r.id);
  const sh = sheet_();
  const row = findRow_(sh, id);
  if (!row) return fail_('nouser', '없는 아이디예요');
  // 세션 확인과 점수 비교에 필요한 칸만 읽어요 (저장 데이터 4칸은 읽지 않아요)
  const head = sh.getRange(row, 1, 1, C.rev + 1).getValues()[0];
  if (!r.token || String(head[C.token]) !== String(r.token)) {
    return fail_('session', '다른 곳에서 로그인해서 이 화면은 로그아웃됐어요');
  }

  let rev = Number(head[C.rev]) || 0;
  if (r.data) {
    const str = JSON.stringify(r.data);
    if (str.length > CONFIG.CHUNK * CONFIG.CHUNKS) return fail_('big', '저장 데이터가 너무 커요');
    const s = r.sum || {}, m = s.mats || {};
    sh.getRange(row, C.play + 1, 1, 7).setValues([[
      n_(s.play) / 86400, str_(s.best, 80) || '기록 없음', n_(s.coins),
      n_(m.herb), n_(m.scrap), n_(m.cloth), n_(m.dust),
    ]]);
    const chunks = [];
    for (let i = 0; i < CONFIG.CHUNKS; i++) chunks.push(str.slice(i * CONFIG.CHUNK, (i + 1) * CONFIG.CHUNK));
    sh.getRange(row, C.saved + 1).setValue(now_());
    rev += 1;
    sh.getRange(row, C.rev + 1).setValue(rev);
    sh.getRange(row, C.data + 1, 1, CONFIG.CHUNKS).setValues([chunks]);
    saveScores_(sh, row, s);
  }
  if (logout) sh.getRange(row, C.token + 1).setValue('');
  return { ok: true, rev: rev, savedAt: now_() };
}

/**
 * 층별 점수와 클리어한 층을 올려요. 값은 늘어나기만 하고(줄어들지 않아요), 층마다 상한을 넘으면 무시해요.
 * 점수 칸을 쓰는 건 점수가 오를 때뿐이라, 평소 저장은 '랭킹' 탭의 함수를 다시 계산하게 만들지 않아요.
 */
function saveScores_(sh, row, s) {
  const cur = sh.getRange(row, C.floor1 + 1, 1, CONFIG.FLOORS + 3).getValues()[0]; // 1~10층, 종합, 갱신 시각, 클리어
  const next = [], old = [];
  let changed = false, total = 0;
  for (let f = 0; f < CONFIG.FLOORS; f++) {
    const o = n_(cur[f]);
    let v = n_(s.scores && s.scores[f]);
    if (v > CONFIG.SCORE_CAP) v = 0;   // 상한을 넘는 값은 조작으로 보고 올리지 않아요
    if (v < o) v = o;
    if (v > o) changed = true;
    next.push(v); old.push(o); total += v;
  }
  if (changed) {
    sh.getRange(row, C.floor1 + 1, 1, CONFIG.FLOORS + 2).setValues([next.concat([total, now_()])]);
    // 내 순위 카드는 바로 새로 계산되게 (TOP 10 표는 짧게 캐시해 두고 재사용해요)
    const keys = [], id = normId_(sh.getRange(row, 1).getValue());
    for (let t = 0; t <= CONFIG.FLOORS; t++) keys.push('rkm:' + id + ':' + t);
    CacheService.getScriptCache().removeAll(keys);
  }
  // 클리어한 층 (합집합으로만 늘어나요)
  const set = {};
  parseList_(cur[CONFIG.FLOORS + 2]).forEach(function (x) { set[x] = 1; });
  let grew = false;
  (Array.isArray(s.cleared) ? s.cleared : []).forEach(function (x) {
    x = Math.floor(Number(x));
    if (x >= 1 && x <= CONFIG.FLOORS && !set[x]) { set[x] = 1; grew = true; }
  });
  if (grew) {
    const list = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
    sh.getRange(row, C.cleared + 1).setValue(list.join(','));
  }
}

/* ---------- 랭킹 ---------- */

/** 탭 번호: 0 = 종합, 1~10 = 층별 */
function rank_(r) {
  const who = auth_(r);
  if (!who.ok) return who;
  const tab = Math.floor(Number(r.tab));
  if (!(tab >= 0 && tab <= CONFIG.FLOORS)) return fail_('bad', '알 수 없는 랭킹이에요');
  const cache = CacheService.getScriptCache();

  let top = null;
  const k = 'rk2:' + tab;
  const hit = cache.get(k);
  if (hit) { try { top = JSON.parse(hit); } catch (_) { top = null; } }
  if (!top) {
    top = readTop_(tab);
    cache.put(k, JSON.stringify(top), CONFIG.RANK_CACHE_SEC);
  }

  const mk = 'rkm:' + who.id + ':' + tab;
  let me = null;
  const mhit = cache.get(mk);
  if (mhit) { try { me = JSON.parse(mhit); } catch (_) { me = null; } }
  if (!me) {
    me = findMe_(who, tab);
    cache.put(mk, JSON.stringify(me), CONFIG.RANK_CACHE_SEC);
  }
  return { ok: true, tab: tab, top: top.rows, via: top.via, me: me, at: now_() };
}

function scoreCol_(tab) { return tab === 0 ? C.total : C.floor1 + tab - 1; }

/** '랭킹' 탭(시트 함수 결과)에서 위쪽 10줄만 읽어요. 함수가 동작하지 않으면 '계정' 탭에서 직접 계산해요. */
function readTop_(tab) {
  const rk = rankSheet_();
  if (rk) {
    const vals = rk.getRange(2, tab * 3 + 1, CONFIG.RANK_TOP, 3).getValues();
    const rows = [];
    vals.forEach(function (v, i) {
      if (v[0] !== '' && typeof v[0] === 'string' && v[0].charAt(0) !== '#') rows.push({ r: i + 1, id: v[0], score: n_(v[1]) });
    });
    if (rows.length || !hasScores_(tab)) return { rows: rows, via: 'sheet' };
  }
  const list = computeRank_(tab);
  return { rows: list.slice(0, CONFIG.RANK_TOP).map(function (x, i) { return { r: i + 1, id: x.id, score: x.score }; }), via: 'script' };
}

function findMe_(who, tab) {
  if (who.role) return { excluded: true };     // 개발자 권한이 있는 계정은 랭킹에서 제외
  const rk = rankSheet_();
  if (rk && hasScores_(tab)) {
    const last = rk.getLastRow();
    if (last >= 2) {
      const col = tab * 3 + 1;
      const f = rk.getRange(2, col, last - 1, 1).createTextFinder(who.id).matchEntireCell(true).findNext();
      if (f) {
        const rr = f.getRow(), rank = rr - 1;
        const sc = n_(rk.getRange(rr, col + 1).getValue());
        const above = rank > 1 ? n_(rk.getRange(rr - 1, col + 1).getValue()) : null;
        return { rank: rank, score: sc, above: above };
      }
      if (rk.getRange(2, col).getValue() !== '') return { rank: 0, score: 0 };  // 아직 이 탭에 점수가 없어요
    }
  }
  const list = computeRank_(tab);
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === who.id) return { rank: i + 1, score: list[i].score, above: i > 0 ? list[i - 1].score : null };
  }
  return { rank: 0, score: 0 };
}

/** 함수가 없을 때를 위한 대비: 아이디·권한·점수·시각 열만 읽어서 정렬해요 (저장 데이터는 읽지 않아요) */
function computeRank_(tab) {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const ids = sh.getRange(2, 1, n, 1).getValues();
  const dev = sh.getRange(2, C.dev + 1, n, 1).getValues();
  const sc = sh.getRange(2, scoreCol_(tab) + 1, n, 1).getValues();
  const at = sh.getRange(2, C.scoreAt + 1, n, 1).getValues();
  const list = [];
  for (let i = 0; i < n; i++) {
    const id = normId_(ids[i][0]), s = n_(sc[i][0]);
    if (!id || s <= 0 || dev[i][0] !== '' || CONFIG.ADMIN_IDS.indexOf(id) >= 0) continue;
    list.push({ id: id, score: s, at: String(at[i][0]) });
  }
  list.sort(function (a, b) { return b.score - a.score || (a.at < b.at ? -1 : a.at > b.at ? 1 : 0); });
  return list;
}

function hasScores_(tab) {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return false;
  const vals = sh.getRange(2, scoreCol_(tab) + 1, n, 1).getValues();
  for (let i = 0; i < vals.length; i++) if (n_(vals[i][0]) > 0) return true;
  return false;
}

/* ---------- 개발자 권한 ---------- */

function role_(id, cell) {
  if (CONFIG.ADMIN_IDS.indexOf(id) >= 0) return 'admin';
  return String(cell || '') === '서브' ? 'sub' : '';
}

function devlist_(r) {
  const who = auth_(r);
  if (!who.ok) return who;
  if (who.role !== 'admin') return fail_('perm', '관리자만 할 수 있어요');
  return { ok: true, subs: subs_(), max: CONFIG.MAX_SUBDEV };
}

function devgrant_(r) {
  const who = auth_(r);
  if (!who.ok) return who;
  if (who.role !== 'admin') return fail_('perm', '관리자만 할 수 있어요');
  const target = normId_(r.target), on = !!r.on;
  if (!ID_RE.test(target)) return fail_('id', '아이디를 확인해 주세요');
  if (CONFIG.ADMIN_IDS.indexOf(target) >= 0) return fail_('admin', '관리자는 바꿀 수 없어요');
  const sh = sheet_();
  const row = findRow_(sh, target);
  if (!row) return fail_('nouser', '없는 아이디예요');
  const list = subs_();
  const has = list.indexOf(target) >= 0;
  if (on && !has) {
    if (list.length >= CONFIG.MAX_SUBDEV) return fail_('full', '서브 개발자는 최대 ' + CONFIG.MAX_SUBDEV + '명이에요');
    sh.getRange(row, C.dev + 1).setValue('서브');
  } else if (!on && has) {
    sh.getRange(row, C.dev + 1).setValue('');
  }
  const keys = [];
  for (let t = 0; t <= CONFIG.FLOORS; t++) keys.push('rk2:' + t, 'rkm:' + target + ':' + t);
  CacheService.getScriptCache().removeAll(keys);
  return { ok: true, subs: subs_(), max: CONFIG.MAX_SUBDEV };
}

function subs_() {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const ids = sh.getRange(2, 1, n, 1).getValues();
  const dev = sh.getRange(2, C.dev + 1, n, 1).getValues();
  const out = [];
  for (let i = 0; i < n; i++) if (String(dev[i][0]) === '서브') out.push(normId_(ids[i][0]));
  return out;
}

/** 요청한 사람의 아이디와 세션을 확인해요 */
function auth_(r) {
  const id = normId_(r.id);
  const sh = sheet_();
  const row = findRow_(sh, id);
  if (!row || !r.token) return fail_('session', '다시 로그인해 주세요');
  const cells = sh.getRange(row, C.token + 1, 1, C.dev - C.token + 1).getValues()[0];
  if (String(cells[0]) !== String(r.token)) return fail_('session', '다른 곳에서 로그인해서 이 화면은 로그아웃됐어요');
  return { ok: true, id: id, row: row, role: role_(id, cells[C.dev - C.token]) };
}

/* ---------- 시트 준비 ---------- */

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sh) sh = ss.insertSheet(CONFIG.SHEET_NAME);
  if (sh.getLastRow() < 1) {
    const max = sh.getMaxRows();
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS])
      .setFontWeight('bold').setBackground('#2a1f5c').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    // 숫자만 있는 아이디·비밀번호(예: 0123)가 숫자로 바뀌지 않게 글자 형식으로
    [C.id, C.pw, C.joined, C.best, C.login, C.saved, C.token, C.scoreAt, C.cleared].forEach(function (c) {
      sh.getRange(2, c + 1, max - 1, 1).setNumberFormat('@');
    });
    sh.getRange(2, C.data + 1, max - 1, CONFIG.CHUNKS).setNumberFormat('@');
    sh.getRange(2, C.play + 1, max - 1, 1).setNumberFormat('[h]:mm:ss');
    sh.hideColumns(C.fails + 1, 3);            // 로그인 실패·잠금·세션은 숨겨 둬요 (필요하면 열어서 보세요)
    sh.hideColumns(C.data + 1, CONFIG.CHUNKS); // 저장 데이터도 숨김. 지우면 그 사용자의 진행이 사라져요
  } else {
    ensureSchema_(sh);
  }
  return sh;
}

/** v1 시트에는 새 열이 없어서, 처음 한 번 열 이름과 '랭킹' 탭을 만들어 줘요. (확인 결과는 잠시 기억해 매번 읽지 않아요) */
function ensureSchema_(sh) {
  const cache = CacheService.getScriptCache();
  if (cache.get('schema:' + CONFIG.VERSION)) return;
  const have = sh.getRange(1, C.cleared + 1).getValue();
  if (have !== COLS[C.cleared]) upgradeSchema_(sh);
  cache.put('schema:' + CONFIG.VERSION, '1', 21600);
}

function upgradeSchema_(sh) {
  sh = sh || SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  if (!sh) return;
  const max = sh.getMaxRows();
  sh.getRange(1, C.dev + 1, 1, COLS.length - C.dev).setValues([COLS.slice(C.dev)])
    .setFontWeight('bold').setBackground('#2a1f5c').setFontColor('#ffffff');
  [C.dev, C.scoreAt, C.cleared].forEach(function (c) { sh.getRange(2, c + 1, max - 1, 1).setNumberFormat('@'); });
  sh.getRange(2, C.floor1 + 1, max - 1, CONFIG.FLOORS + 1).setNumberFormat('0');
  buildRankSheet_();
}

/** '랭킹' 탭: 종합과 1~10층의 정렬된 순위를 시트 함수가 자동으로 계산해요 (개발자 권한 계정은 제외) */
function rankSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.RANK_SHEET);
}

function buildRankSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let rk = ss.getSheetByName(CONFIG.RANK_SHEET);
  if (!rk) rk = ss.insertSheet(CONFIG.RANK_SHEET);
  const A = "'" + CONFIG.SHEET_NAME + "'!";
  const L = function (c) { return colLetter_(c + 1); };
  for (let t = 0; t <= CONFIG.FLOORS; t++) {
    const col = t * 3 + 1;
    const sc = L(scoreCol_(t)), at = L(C.scoreAt), dv = L(C.dev);
    rk.getRange(1, col, 1, 3).setValues([[t === 0 ? '종합 아이디' : t + '층 아이디', t === 0 ? '종합 점수' : t + '층 점수', '달성 시각']]);
    const f = '=IFERROR(SORT(FILTER({' + A + '$A$2:$A, ' + A + '$' + sc + '$2:$' + sc + ', ' + A + '$' + at + '$2:$' + at + '}, '
      + A + '$A$2:$A<>"", ' + A + '$' + dv + '$2:$' + dv + '="", ' + A + '$' + sc + '$2:$' + sc + '>0), 2, FALSE, 3, TRUE), "")';
    rk.getRange(2, col).setFormula(f);
  }
  rk.setFrozenRows(1);
}

function colLetter_(n) {
  let s = '';
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

/* ---------- 도우미 ---------- */

/** 아이디 → 줄 번호. 한 번 찾은 줄은 잠시 기억해 두고, 시트 전체를 읽지 않아요 */
function findRow_(sh, id) {
  const cache = CacheService.getScriptCache();
  const hit = Number(cache.get('row:' + id));
  if (hit >= 2 && normId_(sh.getRange(hit, 1).getValue()) === id) return hit;
  const n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  const f = sh.getRange(2, 1, n, 1).createTextFinder(id).matchEntireCell(true).findNext();
  if (f && normId_(f.getValue ? f.getValue() : sh.getRange(f.getRow(), 1).getValue()) === id) {
    cacheRow_(id, f.getRow());
    return f.getRow();
  }
  return 0;
}
function cacheRow_(id, row) { try { CacheService.getScriptCache().put('row:' + id, String(row), 21600); } catch (_) {} }

function readData_(v) {
  let s = '';
  for (let i = 0; i < CONFIG.CHUNKS; i++) s += String(v[C.data + i] || '');
  return s;
}

/** 기존 저장 데이터의 최고 층 바로 아래까지를 클리어한 층으로 계산해요 */
function clearedFromData_(raw) {
  try {
    const d = JSON.parse(raw);
    const save = JSON.parse(d['dalmuri-save-v1'] || 'null') || {};
    const bf = Math.floor(Number(save.best && save.best.floor) || 0);
    const out = [];
    for (let f = 1; f < Math.min(bf, CONFIG.FLOORS + 1); f++) out.push(f);
    return out;
  } catch (_) { return []; }
}
function parseList_(x) {
  return String(x === undefined || x === null ? '' : x).split(',').map(Number).filter(function (v) { return v >= 1 && v <= CONFIG.FLOORS; });
}
function zeros_() { const a = []; for (let i = 0; i < CONFIG.FLOORS; i++) a.push(0); return a; }

function normId_(x) { return String(x === undefined || x === null ? '' : x).normalize('NFC').trim(); }
function n_(x) { x = Number(x); return isFinite(x) && x > 0 ? Math.floor(x) : 0; }
function str_(x, max) { // 시트에서 수식으로 읽히지 않게
  x = String(x === undefined || x === null ? '' : x).slice(0, max);
  return /^[=+\-@]/.test(x) ? ' ' + x : x;
}
function now_() { return Utilities.formatDate(new Date(), CONFIG.TZ, 'yyyy-MM-dd HH:mm:ss'); }
function fail_(code, msg) { return { ok: false, err: code, msg: msg }; }
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// 비밀번호는 시트에 '무작위값:SHA-256' 형태로 저장돼요 (원문은 남지 않아요).
// 비밀번호를 잊은 사용자는: 시트의 '비밀번호(암호화)' 칸에 새 숫자 4자리만 적어 주면 다음 로그인 때 자동으로 암호화돼요.
function hash_(salt, pin) {
  const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + pin, Utilities.Charset.UTF_8);
  return d.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function makePw_(pin) {
  const salt = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
  return salt + ':' + hash_(salt, pin);
}
function checkPw_(stored, pin) {
  let s = typeof stored === 'number' ? String(stored) : String(stored || '');
  if (/^\d{1,4}$/.test(s)) { // 시트에서 직접 적은 4자리 (숫자로 바뀌어 앞 0이 빠진 경우도 맞춰 줘요)
    while (s.length < 4) s = '0' + s;
    return { ok: s === pin, legacy: true };
  }
  const i = s.indexOf(':');
  if (i < 1) return { ok: false };
  return { ok: hash_(s.slice(0, i), pin) === s.slice(i + 1), legacy: false };
}
