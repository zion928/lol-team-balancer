// 팀 계산과 저장. 화면은 ui.js가 맡는다.
const mode = 'hybrid'; // 고정한 사람이 없으면 전원 자유와 같다
const LANES = ['TOP', 'JGL', 'MID', 'ADC', 'SUP'];
const STORAGE_KEY = 'lol_custom_balancer_players_v1';
const DEFAULT_PLAYERS = [
  { id: 'p1',  name: '최지훈', scores: { TOP: 8.5, JGL: 9.0, MID: 9.0, ADC: 10.0, SUP: 6.0 } },
  { id: 'p2',  name: '지한',   scores: { TOP: 6.0, JGL: null, MID: null, ADC: null, SUP: null } },
  { id: 'p3',  name: '김수현', scores: { TOP: 5.0, JGL: null, MID: 4.0, ADC: 8.5, SUP: null } },
  { id: 'p4',  name: '김지훈', scores: { TOP: 5.0, JGL: null, MID: 6.0, ADC: 5.5, SUP: 1.5 } },
  { id: 'p5',  name: '서준혁', scores: { TOP: 5.0, JGL: null, MID: null, ADC: null, SUP: null } },
  { id: 'p6',  name: '박보율', scores: { TOP: 4.0, JGL: 5.5, MID: 5.0, ADC: 5.5, SUP: null } },
  { id: 'p7',  name: '조수현', scores: { TOP: 4.0, JGL: 3.5, MID: null, ADC: null, SUP: null } },
  { id: 'p8',  name: '김승윤', scores: { TOP: 4.0, JGL: null, MID: 3.0, ADC: 4.5, SUP: 2.0 } },
  { id: 'p9',  name: '유재규', scores: { TOP: 3.0, JGL: null, MID: null, ADC: null, SUP: null } },
  { id: 'p10', name: '민서',   scores: { TOP: 2.0, JGL: 4.0, MID: 2.0, ADC: null, SUP: 3.0 } },
  { id: 'p11', name: '안종훈', scores: { TOP: 2.0, JGL: null, MID: null, ADC: 5.5, SUP: null } },
  { id: 'p12', name: '상현',   scores: { TOP: 1.5, JGL: 5.5, MID: null, ADC: null, SUP: 3.5 } },
  { id: 'p13', name: '한설',   scores: { TOP: 1.5, JGL: null, MID: 1.5, ADC: null, SUP: null } },
  { id: 'p14', name: '재희',   scores: { TOP: 1.5, JGL: 4.5, MID: null, ADC: null, SUP: 2.0 } },
  { id: 'p15', name: '시온',   scores: { TOP: 1.5, JGL: 2.5, MID: 0.5, ADC: null, SUP: null } },
  { id: 'p16', name: '승민',   scores: { TOP: 1.5, JGL: null, MID: null, ADC: null, SUP: 3.0 } },
  { id: 'p17', name: '강윤서', scores: { TOP: 1.5, JGL: 3.5, MID: 1.5, ADC: 3.5, SUP: null } },
  { id: 'p18', name: '박형진', scores: { TOP: 0.5, JGL: 1.5, MID: 0.0, ADC: null, SUP: null } },
  { id: 'p19', name: '지병근', scores: { TOP: null, JGL: 7.5, MID: 2.0, ADC: 3.5, SUP: 2.0 } },
  { id: 'p20', name: '안수빈', scores: { TOP: null, JGL: 5.5, MID: 6.0, ADC: null, SUP: null } },
  { id: 'p21', name: '김재민', scores: { TOP: null, JGL: 4.5, MID: null, ADC: 4.5, SUP: null } },
  { id: 'p22', name: '찬우',   scores: { TOP: null, JGL: 4.5, MID: null, ADC: null, SUP: 1.5 } },
  { id: 'p23', name: '최준영', scores: { TOP: null, JGL: 4.0, MID: null, ADC: null, SUP: null } },
  { id: 'p24', name: '선우',   scores: { TOP: null, JGL: 3.5, MID: 3.0, ADC: null, SUP: 1.5 } },
  { id: 'p25', name: '지용',   scores: { TOP: null, JGL: 3.5, MID: null, ADC: null, SUP: null } },
  { id: 'p26', name: '이재원', scores: { TOP: null, JGL: 2.5, MID: 2.0, ADC: 3.5, SUP: 1.5 } },
  { id: 'p27', name: '연우',   scores: { TOP: null, JGL: null, MID: 2.0, ADC: null, SUP: null } },
  { id: 'p28', name: '최준혁', scores: { TOP: null, JGL: null, MID: null, ADC: 4.5, SUP: null } },
  { id: 'p29', name: '박성빈', scores: { TOP: null, JGL: null, MID: null, ADC: 3.5, SUP: null } },
  { id: 'p30', name: '제범',   scores: { TOP: null, JGL: null, MID: null, ADC: 2.0, SUP: null } },
  { id: 'p31', name: '박지승', scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: 6.0 } },
  { id: 'p32', name: '원욱',   scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: 3.5 } },
  { id: 'p33', name: '현준',   scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: 1.5 } },
  { id: 'p34', name: '주희',   scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: 1.0 } }
];
const cleanName = (v) => String(v ?? '').replace(/[<>&"'`]/g, '').trim().slice(0, 30);
function cleanPlayers(list) {
  return list.filter(p => p && typeof p === 'object').slice(0, 300).map((p, idx) => {
    const scores = {};
    LANES.forEach(l => {
      const v = p.scores ? p.scores[l] : null;
      const n = Number(v);
      scores[l] = (v === null || v === undefined || v === '' || !Number.isFinite(n)) ? null : Math.max(0, Math.min(10, n));
    });
    const out = { id: String(p.id ?? '').replace(/[^\w-]/g, '') || `p_${idx}`, name: cleanName(p.name), scores };
    if (LANES.includes(p.main)) out.main = p.main;
    if (LANES.includes(p.sub) && p.sub !== p.main) out.sub = p.sub;
    return out;
  });
}
function loadPlayers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return cleanPlayers(parsed);
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_PLAYERS));
}
let players = loadPlayers();
let selectedIds = new Set();
let lockedLanes = {}; // { [playerId]: 'TOP' | ... }
let sessionScoreOverrides = {}; // { `${playerId}:${lane}`: number }
let currentMatchups = []; // Array of { blue: [...], red: [...], diff: number }
let activeMatchupIdx = 0;
let swapPick = null; // { team: 'blue'|'red'|'A'~'D', lane: 'TOP' }
const MAX_PLAYERS = 20;
const teamCount = () => selectedIds.size > 10 ? 4 : 2;
const isFullRoster = (n) => n === 10 || n === 20;
const FOUR_TEAMS = ['A', 'B', 'C', 'D'];
const isFourTeam = (m) => !!(m && m.A);
const teamKeysOf = (m) => isFourTeam(m) ? FOUR_TEAMS : ['blue', 'red'];
const sumScore = (rows) => Math.round(rows.reduce((s, x) => s + x.score, 0) * 10) / 10;
const LEVELS = ['main', 'sub', 'ok', 'avoid'];
const LEVEL_COST = { main: 0, sub: 1, ok: 2, avoid: 5 };
const PREF_KEY = 'lol_lane_prefs_v1';
const SUPPORT_KEY = 'lol_support_log_v1';
function currentDayKey(now = Date.now()) {
  return new Date(now + 2 * 3600 * 1000).toISOString().slice(0, 10);
}
function loadDaily(key) {
  try {
    const d = JSON.parse(localStorage.getItem(key));
    if (d && d.day === currentDayKey() && d.data && typeof d.data === 'object') return d.data;
  } catch (e) {}
  return {};
}
function saveDaily(key, data) {
  try { localStorage.setItem(key, JSON.stringify({ day: dayKey, data })); } catch (e) {}
}
let dayKey = currentDayKey();
let lanePrefs = loadDaily(PREF_KEY); // 직접 바꾼 사람만 { [playerId]: { TOP: 'main', ... } }
let supportLog = cleanSupportLog(loadDaily(SUPPORT_KEY)); // { [playerId]: { name, type: 'drawn'|'volunteer' } }
let drawnIds = new Set(); // 이번 판 슬롯 당첨자
const ALIAS_KEY = 'lol_name_alias_v1';
let guests = []; // 오늘만 참가하는 용병 (공용 티어표에는 저장하지 않음)
let batchConfirmed = false;
let confirmedMatchup = null; // 확정한 조합 (코인토스 대상)
function cleanSupportLog(raw) {
  const out = {};
  Object.entries(raw && typeof raw === 'object' ? raw : {}).slice(0, 300).forEach(([id, v]) => {
    if (!/^[\w-]+$/.test(id) || !v || typeof v !== 'object') return;
    out[id] = { name: cleanName(v.name), type: v.type === 'drawn' ? 'drawn' : 'volunteer' };
  });
  return out;
}
function getPrefs(player) {
  const saved = lanePrefs[player.id];
  return saved && LANES.every(l => LEVELS.includes(saved[l])) ? saved : defaultPrefs(player);
}
function getLaneLevel(player, lane) {
  const log = supportLog[player.id];
  if (lane === 'SUP' && log && log.type === 'drawn') return 'avoid';
  return getPrefs(player)[lane];
}
function isDrawExempt(player) {
  const log = supportLog[player.id];
  return !!log && (log.type === 'drawn' || getPrefs(player).SUP === 'avoid');
}
function writeSupportLog(changes) {
  Object.entries(changes).forEach(([id, v]) => {
    if (v) supportLog[id] = v; else delete supportLog[id];
  });
  saveDaily(SUPPORT_KEY, supportLog);
  if (typeof window.__pushSupportToCloud === 'function') window.__pushSupportToCloud(dayKey, changes);
}
function savePlayers() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
  } catch (e) {}
  if (typeof window.__pushPlayersToCloud === 'function') {
    window.__pushPlayersToCloud();
  }
}
const SHARE_PREFIX = 'LOL1:';
function encodeShareCode(list) {
  const compact = list.map((p, idx) => [
    p.id || `p${idx + 1}`,
    p.name,
    LANES.map(l => {
      const v = p.scores && p.scores[l];
      return (v === null || v === undefined || Number.isNaN(Number(v))) ? null : Number(v);
    }),
    ...(p.main || p.sub ? [[p.main || null, p.sub || null]] : [])
  ]);
  const jsonStr = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return SHARE_PREFIX + b64;
}
function decodeShareCode(raw) {
  const trimmed = raw.trim();
  if (trimmed.startsWith(SHARE_PREFIX)) {
    const b64url = trimmed.slice(SHARE_PREFIX.length);
    const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const jsonStr = new TextDecoder().decode(bytes);
    const compact = JSON.parse(jsonStr);
    if (!Array.isArray(compact) || compact.length === 0) throw new Error('Invalid compact code');
    return compact.map((item, idx) => {
      const [id, name, arr, lanes] = item;
      const scores = {};
      LANES.forEach((l, i) => {
        const v = Array.isArray(arr) ? arr[i] : null;
        scores[l] = (v === null || v === undefined || Number.isNaN(Number(v))) ? null : Number(v);
      });
      return {
        id: id || `p_${Date.now()}_${idx}`,
        name: String(name || ''),
        scores,
        ...(Array.isArray(lanes) ? { main: lanes[0], sub: lanes[1] } : {})
      };
    });
  }

  // Backward compatibility for legacy JSON array format
  const parsed = JSON.parse(trimmed);
  if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Invalid JSON format');
  return parsed;
}
const allPlayers = () => [...guests, ...players];
function getPlayerById(id) {
  return allPlayers().find(p => p.id === id);
}
let guestSeq = 0;
function addGuest(name, scores = {}) {
  const g = cleanPlayers([{ id: `g_${Date.now()}_${++guestSeq}`, name, scores }])[0];
  guests.push(g);
  return g;
}
function estimateScore(player, lane) {
  const vals = LANES.map(l => player.scores[l]).filter(v => v !== null && v !== undefined && !Number.isNaN(Number(v))).map(Number);
  if (vals.length === 0) return 2.5;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.round((Math.max(0, Math.min(10, avg - 0.5))) * 2) / 2;
}
function getEffectiveScore(player, lane) {
  const key = `${player.id}:${lane}`;
  if (sessionScoreOverrides[key] !== undefined) {
    return { score: Number(sessionScoreOverrides[key]), isEstimated: false, isOverridden: true };
  }
  const raw = player.scores[lane];
  if (raw !== null && raw !== undefined && !Number.isNaN(Number(raw))) {
    return { score: Number(raw), isEstimated: false, isOverridden: false };
  }
  return { score: estimateScore(player, lane), isEstimated: true, isOverridden: false };
}
const normName = (s) => String(s).toLowerCase().replace(/[\(\[（【].*?[\)\]）】]/g, '').replace(/\s+/g, '');
const fullName = (s) => String(s).toLowerCase().replace(/\s+/g, '');
let nameAliases = {};
try { nameAliases = JSON.parse(localStorage.getItem(ALIAS_KEY)) || {}; } catch (e) {}
function parseRoster(text) {
  const src = String(text).replace(/[\u200b-\u200f\u2060-\u206f\ufeff]/g, '').replace(/<@!?\d+>/g, ' ');
  let parts;
  if (src.includes('@')) parts = src.split('@').slice(1).map(s => s.split(/\r?\n/)[0]);
  else if (/[\n,，、]/.test(src)) parts = src.split(/[\n,，、]+/).map(s => s.replace(/^\s*\d+\s*[.)]\s*/, ''));
  else {
    const known = new Set(allPlayers().map(p => normName(p.name)));
    const words = src.replace(/^\s*\d+\s*[.)]\s*/, '').trim().split(/\s+/);
    parts = words.filter(w => known.has(normName(w))).length >= 2 ? words : [];
  }
  const seen = new Set();
  return parts.map(s => cleanName(s.replace(/[\s,，、/|·]+$/, ''))).filter(s => {
    const k = fullName(s);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function matchName(nick) {
  const key = normName(nick);
  const list = allPlayers();
  const full = fullName(nick);
  const remembered = Object.hasOwn(nameAliases, full) && getPlayerById(nameAliases[full]);
  if (remembered) return { kind: 'memory', id: remembered.id, candidates: [remembered] };
  const pick = (kind, found) => found.length === 1 ? { kind, id: found[0].id, candidates: found } : { kind: 'ask', id: '', candidates: found };
  const same = list.filter(p => fullName(p.name) === full);
  if (same.length) return pick('exact', same);
  const exact = list.filter(p => normName(p.name) === key);
  if (exact.length) return pick('exact', exact);
  const partial = list.filter(p => { const n = normName(p.name); return n.length >= 2 && key.length >= 2 && (n.includes(key) || key.includes(n)); });
  if (partial.length) return pick('similar', partial);
  // 성을 뺀 이름으로 비교 (예: "지훈 초이" → 최지훈, 김지훈)
  const given = list.filter(p => { const n = normName(p.name); return n.length === 3 && key.includes(n.slice(1)); });
  if (given.length) return pick('similar', given);
  return { kind: 'new', id: 'guest', candidates: [] };
}
const TOTAL_LIMIT = 1;
const LANE_LIMIT = 3;
function compareKeys(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i] - b[i]) > 1e-9) return a[i] - b[i];
  }
  return 0;
}
function findBestMatchups(selectedList, limit = 4) {
  const n = selectedList.length;
  const nL = LANES.length;
  const eff = selectedList.map(p => LANES.map(l => getEffectiveScore(p, l)));
  const level = selectedList.map(p => LANES.map(l => getLaneLevel(p, l)));
  const lockOf = selectedList.map(p => (mode !== 'free' && lockedLanes[p.id]) ? LANES.indexOf(lockedLanes[p.id]) : -1);
  const lockedAt = LANES.map((_, k) => lockOf.reduce((s, v) => s + (v === k ? 1 : 0), 0));
  const canPlay = (i, k) => lockOf[i] === k || (lockOf[i] === -1 && lockedAt[k] < 2);
  const steps = (over) => Math.ceil(Math.max(0, over) / 0.5 - 1e-9); // 기준을 0.5점씩 완화

  const search = (allFlips) => {
    let top = [];
    const offer = (key, pairs, mask) => {
      if (top.length === limit && compareKeys(key, top[limit - 1].key) >= 0) return;
      top.push({ key, pairs: pairs.map(x => x.slice()), mask });
      top.sort((x, y) => compareKeys(x.key, y.key));
      if (top.length > limit) top.pop();
    };
    const pairs = [];
    const evaluate = () => {
      const d = pairs.map(([i, j], k) => eff[i][k].score - eff[j][k].score);
      let laneOver = 0, gap = 0, avoid = 0, cost = 0, est = 0;
      for (let k = 0; k < nL; k++) {
        const g = Math.abs(d[k]);
        gap += g;
        laneOver += steps(g - LANE_LIMIT);
        for (const i of pairs[k]) {
          const c = LEVEL_COST[level[i][k]];
          if (level[i][k] === 'avoid') avoid++;
          cost += c * c;
          if (eff[i][k].isEstimated) est++;
        }
      }
      const keyFor = (total) => [steps(total - TOTAL_LIMIT), laneOver, avoid, cost, est, gap, total, Math.random()];
      let bestTotal = Infinity, bestMask = 0;
      for (let m = 0; m < (1 << (nL - 1)); m++) { // 마지막 라인은 고정해 좌우 대칭 조합을 제외
        let t = d[nL - 1];
        for (let k = 0; k < nL - 1; k++) t += (m >> k & 1) ? -d[k] : d[k];
        t = Math.abs(t);
        if (allFlips) offer(keyFor(t), pairs, m);
        else if (t < bestTotal - 1e-9) { bestTotal = t; bestMask = m; }
      }
      if (!allFlips) offer(keyFor(bestTotal), pairs, bestMask);
    };
    const fill = (k, used) => {
      if (k === nL) { evaluate(); return; }
      for (let i = 0; i < n; i++) {
        if (used >> i & 1 || !canPlay(i, k)) continue;
        for (let j = i + 1; j < n; j++) {
          if (used >> j & 1 || !canPlay(j, k)) continue;
          if (lockedAt[k] === 1 && lockOf[i] !== k && lockOf[j] !== k) continue;
          pairs[k] = [i, j];
          fill(k + 1, used | 1 << i | 1 << j);
        }
      }
    };
    fill(0, 0);
    return top;
  };

  let found = search(false);
  if (found.length < limit) found = search(true); // 대부분 고정된 경우 팀만 바꾼 조합도 보여준다
  return found.map(({ pairs, mask }) => {
    const blue = [], red = [];
    const flipAll = Math.random() < 0.5;
    LANES.forEach((l, k) => {
      const swap = (k < nL - 1 && (mask >> k & 1) === 1) !== flipAll;
      const [b, r] = swap ? [pairs[k][1], pairs[k][0]] : pairs[k];
      const row = (i) => ({ id: selectedList[i].id, name: selectedList[i].name, lane: l, score: eff[i][k].score, isEstimated: eff[i][k].isEstimated });
      blue.push(row(b));
      red.push(row(r));
    });
    const bT = blue.reduce((s, x) => s + x.score, 0);
    const rT = red.reduce((s, x) => s + x.score, 0);
    return { blue, red, blueTotal: Math.round(bT * 10) / 10, redTotal: Math.round(rT * 10) / 10, diff: Math.round(Math.abs(bT - rT) * 10) / 10 };
  });
}
function findFourTeams(selectedList, limit = 4) {
  const T = 4, nL = LANES.length, n = T * nL;
  const eff = selectedList.map(p => LANES.map(l => getEffectiveScore(p, l)));
  const level = selectedList.map(p => LANES.map(l => getLaneLevel(p, l)));
  const lockOf = selectedList.map(p => (mode !== 'free' && lockedLanes[p.id]) ? LANES.indexOf(lockedLanes[p.id]) : -1);
  const steps = (over) => Math.ceil(Math.max(0, over) / 0.5 - 1e-9);
  const S = eff.map(r => r.map(x => x.score));
  const base = level.map((r, i) => r.map((lv, k) => LEVEL_COST[lv] ** 2 + (lv === 'avoid' ? 60 : 0) + (eff[i][k].isEstimated ? 0.2 : 0)));
  const costOf = (seat) => { // seat[팀 * 5 + 라인] = 선수 번호
    let cost = 0, hiT = -1, loT = 1e9;
    for (let t = 0; t < T; t++) {
      let sum = 0;
      for (let k = 0; k < nL; k++) { const i = seat[t * nL + k]; sum += S[i][k]; cost += base[i][k]; }
      if (sum > hiT) hiT = sum;
      if (sum < loT) loT = sum;
    }
    for (let k = 0; k < nL; k++) {
      let hi = -1, lo = 99;
      for (let t = 0; t < T; t++) { const v = S[seat[t * nL + k]][k]; if (v > hi) hi = v; if (v < lo) lo = v; }
      cost += 30 * steps(hi - lo - LANE_LIMIT) + 0.05 * (hi - lo);
    }
    return cost + 200 * steps(hiT - loT - TOTAL_LIMIT) + 0.05 * (hiT - loT);
  };
  const shuffle = (list) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const start = () => {
    const seat = Array(n).fill(-1);
    const free = [];
    shuffle([...Array(n).keys()]).forEach(i => {
      if (lockOf[i] === -1) { free.push(i); return; }
      for (let t = 0; t < T; t++) if (seat[t * nL + lockOf[i]] === -1) { seat[t * nL + lockOf[i]] = i; return; }
    });
    return seat.map(v => v === -1 ? free.pop() : v);
  };
  const results = new Map();
  const ROUNDS = 40000;
  for (let run = 0; run < 10; run++) {
    const seat = start();
    let cost = costOf(seat), best = cost, bestSeat = seat.slice();
    for (let r = 0; r < ROUNDS; r++) {
      const x = Math.floor(Math.random() * n), y = Math.floor(Math.random() * n);
      const px = seat[x], py = seat[y];
      if (x === y || (lockOf[px] !== -1 && lockOf[px] !== y % nL) || (lockOf[py] !== -1 && lockOf[py] !== x % nL)) continue;
      seat[x] = py; seat[y] = px;
      const next = costOf(seat);
      const heat = 12 * (1 - r / ROUNDS) ** 2 + 0.02;
      if (next <= cost || Math.random() < Math.exp((cost - next) / heat)) {
        cost = next;
        if (cost < best - 1e-9) { best = cost; bestSeat = seat.slice(); }
      } else { seat[x] = px; seat[y] = py; }
    }
    const teams = shuffle(Array.from({ length: T }, (_, t) => bestSeat.slice(t * nL, t * nL + nL)));
    results.set(teams.map(t => t.join()).sort().join('|'), { best, teams }); // 팀 이름만 다른 조합은 하나로
  }
  return [...results.values()].sort((x, y) => x.best - y.best).slice(0, limit).map(({ teams }) => {
    const m = { diff: 0 };
    FOUR_TEAMS.forEach((key, t) => {
      m[key] = teams[t].map((i, k) => ({ id: selectedList[i].id, name: selectedList[i].name, lane: LANES[k], score: eff[i][k].score, isEstimated: eff[i][k].isEstimated }));
    });
    const totals = FOUR_TEAMS.map(key => sumScore(m[key]));
    m.diff = Math.round((Math.max(...totals) - Math.min(...totals)) * 10) / 10;
    return m;
  });
}
function randomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % max;
}

// 티어표에서 정한 주·부라인이 먼저, 없으면 점수가 높은 순서
function defaultPrefs(player) {
  const prefs = Object.fromEntries(LANES.map(l => [l, 'ok']));
  const ranked = LANES.filter(l => player.scores[l] !== null && player.scores[l] !== undefined)
    .sort((x, y) => player.scores[y] - player.scores[x]);
  const main = player.main || ranked.find(l => l !== player.sub);
  const sub = player.sub || ranked.find(l => l !== main);
  if (main) prefs[main] = 'main';
  if (sub && sub !== main) prefs[sub] = 'sub';
  return prefs;
}
