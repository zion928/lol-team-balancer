// 화면. 계산과 저장은 core.js, 동기화는 sync.js
const $ = (id) => document.getElementById(id);
const KO = { TOP: '탑', JGL: '정글', MID: '미드', ADC: '원딜', SUP: '서폿' };
const TEAM_KO = { blue: '블루', red: '레드', A: 'A', B: 'B', C: 'C', D: 'D' };
const LEVEL_KO = { main: '주', sub: '부', ok: '가능', avoid: '비선호' };
const SESSION = 'lol_session_v2';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fix = (n) => Number(n).toFixed(1);
const hasScore = (v) => v !== null && v !== undefined;

let view = 'roster';
let rosterText = '';
let entries = []; // { nick, id, options: [id], manual } — id가 비면 확인이 필요한 사람
let draw = { vol: [], drawn: [], ignore: false, ask: false, show: null };
let ready = false;

// ---------- 저장 ----------
function saveSession() {
  if (!ready) return;
  saveDaily(SESSION, {
    rosterText, entries, guests, lockedLanes, sessionScoreOverrides, currentMatchups, activeMatchupIdx, batchConfirmed,
    draw: { vol: draw.vol, drawn: draw.drawn }, drawnIds: [...drawnIds],
    confirmedIdx: currentMatchups.indexOf(confirmedMatchup), undoLog
  });
}
function restoreSession() {
  const s = loadDaily(SESSION);
  if (Array.isArray(s.entries)) {
    guests = cleanPlayers(s.guests || []);
    rosterText = s.rosterText || '';
    entries = s.entries;
    lockedLanes = s.lockedLanes || {};
    sessionScoreOverrides = s.sessionScoreOverrides || {};
    currentMatchups = s.currentMatchups || [];
    activeMatchupIdx = currentMatchups[s.activeMatchupIdx] ? s.activeMatchupIdx : 0;
    batchConfirmed = !!s.batchConfirmed;
    confirmedMatchup = currentMatchups[s.confirmedIdx] || null;
    drawnIds = new Set(s.drawnIds || []);
    undoLog = s.undoLog || null;
    draw = { ...draw, ...(s.draw || {}) };
  }
  ready = true;
}

// ---------- 공통 ----------
let toastTimer;
function toast(msg, label, onClick) {
  const el = $('toast');
  el.textContent = msg;
  if (label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = () => { el.hidden = true; onClick(); };
    el.append(b);
  }
  ($('dialog').open ? $('dialog') : document.body).append(el); // 창이 열려 있으면 그 위에
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, label ? 7000 : 3000);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    (document.querySelector('dialog[open]') || document.body).append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) return toast('복사할 수 없습니다');
  }
  toast('복사됨');
}
// 다시 그려도 누르던 버튼에 초점을 남긴다
function put(el, html) {
  const on = document.activeElement;
  const key = on && el.contains(on) ? on.dataset.act + '|' + (on.dataset.v || '') : null;
  el.innerHTML = html;
  if (key) [...el.querySelectorAll('[data-act]')].find(b => b.dataset.act + '|' + (b.dataset.v || '') === key)?.focus();
}
function openDialog(html) {
  document.body.append($('toast'));
  $('dialog').innerHTML = html;
  if (!$('dialog').open) $('dialog').showModal();
}
const closeDialog = () => { document.body.append($('toast')); $('dialog').close(); };

// ---------- 명단 ----------
const duplicateIds = () => entries.map(e => e.id).filter((id, i, all) => id && all.indexOf(id) !== i);
function laneLimitOver() {
  return LANES.filter(l => entries.filter(e => e.id && lockedLanes[e.id] === l).length > teamCount());
}
function syncSelection() {
  entries = entries.filter(e => !e.id || getPlayerById(e.id));
  selectedIds = new Set(entries.map(e => e.id).filter(Boolean));
  Object.keys(lockedLanes).forEach(id => { if (!selectedIds.has(id)) delete lockedLanes[id]; });
  draw.vol = draw.vol.filter(id => selectedIds.has(id)).slice(0, teamCount());
  draw.drawn = draw.drawn.filter(id => selectedIds.has(id)).slice(0, teamCount() - draw.vol.length);
}
function toEntry(nick) {
  const m = matchName(nick);
  return { nick, id: m.kind === 'new' ? '' : m.id, options: m.candidates.map(p => p.id) };
}
function readRoster(text) {
  rosterText = text;
  const names = parseRoster(text);
  if (!names.length) return;
  const manual = entries.filter(e => e.manual);
  const next = names.map(n => entries.find(e => !e.manual && e.nick === n && e.id) || toEntry(n));
  entries = [...next, ...manual.filter(m => !next.some(e => e.id === m.id))];
}
function rosterState() {
  const open = entries.find(e => !e.id);
  if (open) return { msg: `${open.nick} 확인 필요` };
  const dup = duplicateIds()[0];
  if (dup) return { msg: `${getPlayerById(dup).name} 중복` };
  const over = laneLimitOver()[0];
  if (over) return { msg: `${KO[over]} 고정은 ${teamCount()}명까지` };
  const n = entries.length;
  if (!n) return { msg: '' };
  if (n > 20) return { msg: `${n}명. ${n - 20}명을 빼세요` };
  if (n === 10 || n === 20) return { msg: `${n}명`, ok: true };
  return { msg: n < 10 ? `${n}명. ${10 - n}명 부족` : `${n}명. 2팀은 ${n - 10}명 초과, 4팀은 ${20 - n}명 부족` };
}
function laneText(p) {
  const prefs = getPrefs(p);
  const of = (lv) => LANES.filter(l => prefs[l] === lv).map(l => KO[l]).join(' ');
  return [
    of('main') && `<b>${of('main')}</b>`, of('sub'),
    of('avoid') && `비선호 ${of('avoid')}`,
    lockedLanes[p.id] && `<b>${KO[lockedLanes[p.id]]} 고정</b>`,
    supportLog[p.id] && '오늘 서폿'
  ].filter(Boolean).join(', ').replace(', ', ' ');
}
function renderRoster() {
  if (document.activeElement !== $('names')) $('names').value = rosterText;
  const dups = duplicateIds();
  put($('entries'), entries.map((e, i) => {
    const p = getPlayerById(e.id);
    if (!p) {
      const rest = allPlayers().filter(x => !e.options.includes(x.id));
      return `<div class="row"><span class="name">${e.nick}</span><span class="asks">
        ${e.options.slice(0, 3).map(id => `<button type="button" class="pick" data-act="choose" data-v="${i}:${id}">${getPlayerById(id)?.name || ''}</button>`).join('')}
        ${e.options.length ? '' : `<button type="button" class="pick" data-act="as-guest" data-v="${i}">용병</button>`}
        <select data-act="choose-other" data-v="${i}" aria-label="${e.nick} 다른 멤버"><option value="">다른 멤버</option>${rest.map(x => `<option value="${x.id}">${x.name}</option>`).join('')}${e.options.length ? '<option value="guest">용병으로 추가</option>' : ''}</select>
        <button type="button" class="link" data-act="drop" data-v="${i}">빼기</button></span></div>`;
    }
    const alias = fullName(e.nick) !== fullName(p.name) ? `<small>${e.nick}</small>` : '';
    return `<button type="button" class="row" data-act="person" data-v="${i}">
      <span class="name">${p.name}${alias}${guests.includes(p) ? '<small>용병</small>' : ''}</span>
      <span class="what">${dups.includes(e.id) ? '<b>중복</b>' : laneText(p)}</span></button>`;
  }).join(''));
  const st = rosterState();
  put($('roster-foot'), `<span class="soft">${st.msg}</span>
    <button type="button" class="go" data-act="to-support" ${st.ok ? '' : 'disabled'}>서폿 뽑기</button>`);
  renderMatches();
}
function renderMatches() {
  const q = $('add').value.trim();
  const open = q || document.activeElement === $('add') || $('matches').contains(document.activeElement);
  if (!open) { $('matches').innerHTML = ''; return; }
  const list = allPlayers().filter(p => !selectedIds.has(p.id) && normName(p.name).includes(normName(q)));
  put($('matches'), list.map(p => `<button type="button" data-act="add" data-v="${p.id}">${p.name}</button>`).join('')
    + (q && !list.some(p => fullName(p.name) === fullName(q)) ? `<button type="button" class="link" data-act="add-guest">${cleanName(q)}, 용병으로 추가</button>` : ''));
}
function rememberAlias(nick, id) {
  const p = getPlayerById(id);
  if (!p || guests.includes(p) || fullName(p.name) === fullName(nick)) return;
  nameAliases[fullName(nick)] = id;
  try { localStorage.setItem(ALIAS_KEY, JSON.stringify(nameAliases)); } catch (e) {}
}
function addPerson(id) {
  if (entries.length >= 40) return;
  entries.push({ nick: getPlayerById(id).name, id, options: [], manual: true });
  $('add').value = '';
  $('add').focus();
}

// ---------- 한 사람 설정 ----------
let person = null; // entries 번호
function renderPerson(note = '') {
  const e = entries[person];
  const p = getPlayerById(e.id);
  const prefs = getPrefs(p);
  const isGuest = guests.includes(p);
  const lock = lockedLanes[p.id] || '';
  openDialog(`<h2 id="dialog-title">${p.name}</h2>
    ${isGuest ? `<div class="five">${LANES.map(l => `<label>${KO[l]}<input class="box" type="number" min="0" max="10" step="0.5" inputmode="decimal" data-act="guest-score" data-v="${l}" value="${hasScore(p.scores[l]) ? p.scores[l] : ''}"></label>`).join('')}</div>` : ''}
    ${LANES.map(l => `<div class="line"><span>${KO[l]}</span><span class="choices" role="group" aria-label="${KO[l]}">${LEVELS.map(lv =>
      `<button type="button" data-act="level" data-v="${l}:${lv}" aria-pressed="${prefs[l] === lv}">${LEVEL_KO[lv]}</button>`).join('')}</span></div>`).join('')}
    ${e.manual || fullName(e.nick) === fullName(p.name) ? '' : `<div class="line"><label for="who">명단의 ${e.nick}</label><select id="who" data-act="rename">${allPlayers().map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></div>`}
    <div class="line"><label for="lock">라인 고정</label><select id="lock" data-act="lock"><option value="">없음</option>${LANES.map(l => `<option value="${l}" ${lock === l ? 'selected' : ''}>${KO[l]}</option>`).join('')}</select></div>
    ${supportLog[p.id] ? `<div class="line"><span>오늘 서폿 ${supportLog[p.id].type === 'drawn' ? '당첨' : '자원'}</span><button type="button" class="link" data-act="forget-support">기록 삭제</button></div>` : ''}
    <p role="status" style="min-height:25px;margin:12px 0 0">${note || (lanePrefs[p.id] ? '라인 선호는 오전 7시에 초기화됩니다' : '')}</p>
    <div class="end"><span><button type="button" class="link" data-act="drop" data-v="${person}">명단에서 빼기</button>
      ${isGuest ? '&ensp;<button type="button" class="link" data-act="register">티어표에 등록</button>' : ''}</span>
      <button type="button" class="go" data-act="close">닫기</button></div>`);
}
function setLevel(lane, lv) {
  const p = getPlayerById(entries[person].id);
  const prefs = { ...getPrefs(p) };
  const old = prefs[lane];
  if (old === lv) return '';
  if (lv === 'main' || lv === 'sub') {
    const holder = LANES.find(l => prefs[l] === lv);
    if (holder) prefs[holder] = old === 'main' || old === 'sub' ? old : 'ok';
  } else if (old === 'main' || old === 'sub') {
    return `다른 라인을 ${LEVEL_KO[old]}라인으로 먼저 정하세요`;
  } else if (lv === 'avoid' && !(Object.values(prefs).includes('main') && Object.values(prefs).includes('sub'))) {
    return '주라인과 부라인을 먼저 정하세요';
  }
  prefs[lane] = lv;
  lanePrefs[p.id] = prefs;
  saveDaily(PREF_KEY, lanePrefs);
  return '';
}

// ---------- 서폿 ----------
let spinTimer;
const pickedPlayers = () => entries.map(e => getPlayerById(e.id)).filter(Boolean);
const pool = () => pickedPlayers().filter(p => !draw.vol.includes(p.id) && (draw.ignore || !isDrawExempt(p)));
function renderSupport() {
  const cap = teamCount();
  const need = cap - draw.vol.length;
  const spinning = !!draw.show;
  const ids = [...draw.vol, ...(draw.show || draw.drawn)];
  const full = !spinning && ids.length === cap;
  $('support-title').textContent = full ? '서폿 확정' : `서폿 ${need}자리 남음`;
  $('slots').className = cap === 4 ? 'slots4' : '';
  $('slots').innerHTML = Array.from({ length: cap }, (_, i) => {
    const p = getPlayerById(ids[i]);
    const live = spinning && i >= draw.vol.length;
    return `<div class="slot ${p ? live ? 'live' : 'set' : ''}"><span>${!p ? '빈자리' : i < draw.vol.length ? '자원' : live ? '' : '당첨'}</span><strong>${p ? p.name : ''}</strong></div>`;
  }).join('');
  put($('volunteers'), pickedPlayers().map(p => {
    const on = draw.vol.includes(p.id);
    const out = !on && !draw.ignore && isDrawExempt(p);
    const note = on ? '<b>자원</b>' : !spinning && draw.drawn.includes(p.id) ? '<b>당첨</b>' : out ? '오늘 완료, 뽑기 제외' : getPrefs(p).SUP === 'main' ? '주라인 서폿' : '';
    return `<button type="button" class="row ${out ? 'off' : ''}" data-act="volunteer" data-v="${p.id}" aria-pressed="${on}"><span class="name">${p.name}</span><span class="what">${note}</span></button>`;
  }).join(''));
  const list = pool();
  const short = list.length < need;
  const mains = list.filter(p => getPrefs(p).SUP === 'main').map(p => p.name).join(', ');
  const msg = full || spinning ? '' : short ? `후보 ${list.length}명, ${need - list.length}명 부족` : draw.ask ? `${mains} 자원 확인` : `자원자를 누르세요. 후보 ${list.length}명`;
  put($('support-foot'), `<span class="${draw.ask ? '' : 'soft'}">${msg}</span><span class="right">${spinning ? '<button type="button" class="go" disabled>뽑는 중</button>'
    : batchConfirmed ? '<button type="button" class="go" data-act="next-draw">다음 판 뽑기</button>'
    : full ? `${draw.drawn.length ? '<button type="button" class="link" data-act="draw-reset">뽑기 취소</button>' : ''}<button type="button" class="go" data-act="make-team">팀 짜기</button>`
    : `<button type="button" class="link" data-act="skip-draw">뽑지 않고 팀 짜기</button><button type="button" class="go" data-act="draw">${short ? '면제 풀고 뽑기' : draw.ask ? '자원 없이 뽑기' : `${need}명 뽑기`}</button>`}</span>`);
}
function startDraw() {
  const need = teamCount() - draw.vol.length;
  if (pool().length < need) { draw.ignore = true; return renderSupport(); }
  if (!draw.ask && pool().some(p => getPrefs(p).SUP === 'main')) { draw.ask = true; return renderSupport(); }
  draw.ask = false;
  const all = pool();
  const bag = [...all];
  // 결과를 먼저 정하고 저장한다. 새로고침으로 다시 뽑을 수 없다.
  draw.drawn = Array.from({ length: need }, () => bag.splice(randomInt(bag.length), 1)[0].id);
  saveSession();
  let wait = 50;
  const step = () => {
    if (calm() || wait > 420) { draw.show = null; render(); return; }
    draw.show = draw.drawn.map(() => all[randomInt(all.length)].id);
    renderSupport();
    wait *= 1.1;
    spinTimer = setTimeout(step, wait);
  };
  step();
}

// ---------- 팀 ----------
let undoLog = null; // 확정 취소용
let tossing = null;
function nextRound() {
  currentMatchups = []; confirmedMatchup = null; batchConfirmed = false; undoLog = null; drawnIds = new Set();
  Object.keys(lockedLanes).forEach(id => { if (lockedLanes[id] === 'SUP') delete lockedLanes[id]; });
  draw = { vol: [], drawn: [], ignore: false, ask: false, show: null };
}
function makeTeam(skipDraw) {
  if (!skipDraw) {
    Object.keys(lockedLanes).forEach(id => { if (lockedLanes[id] === 'SUP') delete lockedLanes[id]; });
    [...draw.vol, ...draw.drawn].forEach(id => { lockedLanes[id] = 'SUP'; });
    drawnIds = new Set(draw.drawn);
  }
  const over = laneLimitOver()[0];
  if (over) return toast(`${KO[over]} 고정은 ${teamCount()}명까지`);
  const list = pickedPlayers();
  if (!isFullRoster(list.length)) return go('roster');
  const found = list.length === 20 ? findFourTeams(list) : findBestMatchups(list);
  if (!found.length) return toast('팀을 짤 수 없습니다. 라인 고정을 확인하세요');
  currentMatchups = found;
  activeMatchupIdx = 0;
  swapPick = null;
  batchConfirmed = false;
  confirmedMatchup = null;
  undoLog = null;
  go('team');
}
const rowsOf = (m) => teamKeysOf(m).flatMap(k => m[k]);
const teamName = (rows) => `${rows[0].name} 팀`;
function noteOf(r) {
  const p = getPlayerById(r.id);
  if (!p || (r.lane === 'SUP' && (drawnIds.has(r.id) || supportLog[r.id]))) return '';
  const lv = getLaneLevel(p, r.lane);
  return lv === 'avoid' ? '비선호' : lv === 'ok' ? '주·부라인 아님' : '';
}
const isStale = (m) => { const ids = rowsOf(m).map(r => r.id); return ids.length !== selectedIds.size || ids.some(id => !selectedIds.has(id)); };
function renderTeam() {
  const m = currentMatchups[activeMatchupIdx];
  if (!m) { $('team-head').innerHTML = $('board').innerHTML = $('team-foot').innerHTML = ''; return; }
  const four = isFourTeam(m);
  const keys = teamKeysOf(m);
  const totals = keys.map(k => sumScore(m[k]));
  m.diff = Math.round((Math.max(...totals) - Math.min(...totals)) * 10) / 10;
  const t = m.toss;
  const title = tossing || (t && t.phase === 'pick' ? `${teamName(m[t.winner])} 승` : `${fix(m.diff)}점 차`);
  $('team-head').className = 'pad' + (four ? ' one' : '');
  $('team-head').innerHTML = four ? `<h1>${title}</h1>`
    : `<div class="total">블루 ${fix(totals[0])}</div><h1 aria-live="polite">${title}</h1><div class="total r">${fix(totals[1])} 레드</div>`;
  const on = (k, l) => swapPick && swapPick.team === k && swapPick.lane === l;
  const who = (k, r) => `<button type="button" class="who" data-act="swap" data-v="${k}:${r.lane}" aria-pressed="${!!on(k, r.lane)}">${four ? `<span>${KO[r.lane]}</span>` : ''}<strong>${r.name}</strong>${noteOf(r) ? `<span>${noteOf(r)}</span>` : ''}</button>`;
  const pt = (k, r) => `<button type="button" class="pt" data-act="score" data-v="${k}:${r.lane}" aria-label="${r.name} ${KO[r.lane]} 점수 ${fix(r.score)}${r.isEstimated ? ' 추정' : ''}, 수정">${fix(r.score)}${r.isEstimated ? '<small>추정</small>' : ''}</button>`;
  $('board').className = four ? 'four pad' : '';
  put($('board'), four
    ? keys.map((k, i) => `<section><h2>${k}<span>${fix(totals[i])}</span></h2>${m[k].map(r => `<div class="man ${on(k, r.lane) ? 'on' : ''}">${who(k, r)}${pt(k, r)}</div>`).join('')}</section>`).join('')
    : LANES.map((l, i) => {
      const [b, r] = [m.blue[i], m.red[i]];
      const narrow = innerWidth < 600;
      const at = 50 + Math.max(narrow ? -9 : -16, Math.min(narrow ? 9 : 16, (b.score - r.score) * (narrow ? 1.8 : 3.4)));
      return `<div class="duel" style="--at:${at}%"><div class="side b ${on('blue', l) ? 'on' : ''}">${who('blue', b)}${pt('blue', b)}</div><div class="side r ${on('red', l) ? 'on' : ''}">${pt('red', r)}${who('red', r)}</div><span class="lane">${KO[l]}</span></div>`;
    }).join(''));

  const picked = swapPick && m[swapPick.team].find(r => r.lane === swapPick.lane);
  let left, right;
  if (isStale(m) && !batchConfirmed) {
    left = '명단이 바뀌었습니다';
    right = '<button type="button" class="go" data-act="remake">팀 다시 짜기</button>';
  } else if (!batchConfirmed) {
    left = `<div class="tabs" role="group" aria-label="추천 조합">${currentMatchups.map((_, i) => `<button type="button" data-act="plan" data-v="${i}" aria-pressed="${i === activeMatchupIdx}">${i + 1}안</button>`).join('')}</div>
      <span class="soft">${picked ? `${picked.name} 선택됨. 바꿀 사람을 누르세요` : '두 사람을 누르면 자리 교체'}</span>`;
    right = '<button type="button" class="link" data-act="remake">다시 짜기</button><button type="button" class="go" data-act="confirm">팀 확정</button>';
  } else if (tossing) {
    left = ''; right = '<button type="button" class="go" disabled>던지는 중</button>';
  } else if (t && t.phase === 'pick') {
    left = '진영 선택';
    right = '<button type="button" class="go blue" data-act="side" data-v="blue">블루</button><button type="button" class="go red" data-act="side" data-v="red">레드</button>';
  } else {
    const sups = keys.map(k => m[k][4].name).join(', ');
    left = `<span class="soft">오늘 서폿: ${sups}${t ? `<br>코인토스: ${teamName(m[t.winner])} ${TEAM_KO[t.winner]} 선택` : ''}</span>`;
    const copyBtn = (main) => `<button type="button" class="${main ? 'go' : 'link'}" data-act="copy-team">디스코드에 복사</button>`;
    right = four || t ? `<button type="button" class="link" data-act="next">다음 판</button>${copyBtn(true)}`
      : `<button type="button" class="link" data-act="unconfirm">확정 취소</button>${copyBtn(false)}<button type="button" class="go" data-act="toss">동전 던지기</button>`;
    if (four) right = '<button type="button" class="link" data-act="unconfirm">확정 취소</button>' + right;
  }
  put($('team-foot'), `<div>${left}</div><span class="right">${right}</span>`);
}
function swap(team, lane) {
  const m = currentMatchups[activeMatchupIdx];
  if (batchConfirmed) return;
  if (!swapPick) { swapPick = { team, lane }; return; }
  const from = swapPick;
  swapPick = null;
  if (from.team === team && from.lane === lane) return;
  const i = LANES.indexOf(from.lane), j = LANES.indexOf(lane);
  const a = m[from.team][i], b = m[team][j];
  const seat = (r, l) => {
    const p = getPlayerById(r.id);
    const s = p ? getEffectiveScore(p, l) : r;
    return { id: r.id, name: r.name, lane: l, score: s.score, isEstimated: s.isEstimated };
  };
  m[from.team][i] = seat(b, from.lane);
  m[team][j] = seat(a, lane);
}
function confirmTeam() {
  const m = currentMatchups[activeMatchupIdx];
  const changes = {}, before = {};
  teamKeysOf(m).map(k => m[k][4]).forEach(s => {
    const old = supportLog[s.id];
    before[s.id] = old || null;
    changes[s.id] = { name: s.name, type: drawnIds.has(s.id) || (old && old.type === 'drawn') ? 'drawn' : 'volunteer' };
  });
  undoLog = { day: dayKey, before };
  writeSupportLog(changes);
  batchConfirmed = true;
  confirmedMatchup = m;
  swapPick = null;
}
function throwCoin() {
  const m = confirmedMatchup;
  if (m.toss) return;
  m.toss = { winner: randomInt(2) ? 'blue' : 'red', phase: 'pick' }; // 먼저 정해 저장한다
  saveSession();
  let wait = 60, side = 0;
  const step = () => {
    if (calm() || wait > 400) { tossing = null; render(); return; }
    tossing = teamName(m[['blue', 'red'][side ^= 1]]);
    renderTeam();
    wait *= 1.12;
    setTimeout(step, wait);
  };
  step();
}
function teamText(m) {
  const lines = ['```', `내전 ${fix(m.diff)}점 차`];
  teamKeysOf(m).forEach(k => {
    lines.push('', `${TEAM_KO[k]}${isFourTeam(m) ? '팀' : ''} ${fix(sumScore(m[k]))}`, ...m[k].map(r => `  ${KO[r.lane].padEnd(2, '　')} ${r.name} (${fix(r.score)})`));
  });
  if (m.toss) lines.push('', `코인토스: ${teamName(m[m.toss.winner])} ${TEAM_KO[m.toss.winner]} 선택`);
  return [...lines, '```'].join('\n');
}
let scoring = null;
function openScore(team, lane) {
  scoring = currentMatchups[activeMatchupIdx][team].find(r => r.lane === lane);
  openDialog(`<h2 id="dialog-title"><label for="score">${scoring.name} ${KO[lane]}</label></h2>
    <input id="score" class="box" type="number" min="0" max="10" step="0.5" inputmode="decimal" value="${scoring.score}">
    <label class="check"><input id="score-save" type="checkbox">티어표에도 저장</label>
    <div class="end"><button type="button" class="link" data-act="close">취소</button><button type="button" class="go" data-act="score-save">저장</button></div>`);
  $('score').select();
}

// ---------- 티어표 ----------
let tierDirty = false;
function renderTier() {
  // 입력 중에는 다시 그리지 않고, 입력이 끝나면 그린다
  if ($('tier-table').contains(document.activeElement) && /INPUT|SELECT/.test(document.activeElement.tagName)) { tierDirty = true; return; }
  tierDirty = false;
  const q = normName($('find').value);
  const laneSelect = (p, key) => {
    const auto = defaultPrefs({ ...p, main: key === 'main' ? undefined : p.main, sub: key === 'sub' ? undefined : p.sub });
    const lane = LANES.find(l => auto[l] === key);
    return `<select data-act="lane" data-v="${p.id}:${key}" aria-label="${p.name} ${key === 'main' ? '주라인' : '부라인'}" class="${p[key] ? '' : 'auto'}"><option value="">자동${lane ? ` (${KO[lane]})` : ''}</option>${LANES.map(l => `<option value="${l}" ${p[key] === l ? 'selected' : ''}>${KO[l]}</option>`).join('')}</select>`;
  };
  put($('tier-table'), `<thead><tr><th scope="col">이름</th>${LANES.map(l => `<th scope="col">${KO[l]}</th>`).join('')}<th scope="col">주라인</th><th scope="col">부라인</th></tr></thead><tbody>${
    players.filter(p => normName(p.name).includes(q)).map(p => {
      const top = Math.max(...LANES.map(l => hasScore(p.scores[l]) ? p.scores[l] : -1));
      return `<tr><th scope="row"><button type="button" data-act="member" data-v="${p.id}">${p.name}</button></th>${LANES.map(l => {
        const v = p.scores[l];
        return `<td><input type="number" min="0" max="10" step="0.5" inputmode="decimal" placeholder="–" data-act="cell" data-v="${p.id}:${l}" aria-label="${p.name} ${KO[l]}" class="${hasScore(v) && v === top ? 'top' : ''}" value="${hasScore(v) ? fix(v) : ''}"></td>`;
      }).join('')}<td>${laneSelect(p, 'main')}</td><td>${laneSelect(p, 'sub')}</td></tr>`;
    }).join('')}</tbody>`);
}
function tierText() {
  const lines = ['```', '내전 티어표'];
  LANES.forEach(l => {
    const by = {};
    players.forEach(p => { if (hasScore(p.scores[l])) (by[fix(p.scores[l])] ||= []).push(p.name); });
    lines.push('', KO[l], ...Object.keys(by).sort((a, b) => b - a).map(k => `${k.padStart(4)}  ${by[k].join(' ')}`));
  });
  return [...lines, '```'].join('\n');
}
function openShare() {
  openDialog(`<h2 id="dialog-title">공유, 복원</h2>
    <div class="line"><span>디스코드용 티어표</span><button type="button" class="link" data-act="copy-tier">복사</button></div>
    <div class="line"><span>공유 코드</span><button type="button" class="link" data-act="copy-code">복사</button></div>
    <div class="line" style="display:block;padding-top:14px"><label for="code">공유 코드 불러오기</label>
      <textarea id="code" class="box" style="margin-top:8px"></textarea></div>
    <div class="end"><span><button type="button" class="link" data-act="reset-tier">초기 티어표로 복원</button></span>
      <span><button type="button" class="link" data-act="close">닫기</button>&emsp;<button type="button" class="go" data-act="load-code">불러오기</button></span></div>`);
}
// 티어표를 통째로 바꾸는 일은 되돌릴 수 있게 한다
function replacePlayers(next, msg) {
  const before = players;
  players = cleanPlayers(next);
  savePlayers();
  closeDialog();
  render();
  toast(msg, '되돌리기', () => { players = before; savePlayers(); render(); });
}

// ---------- 동작 ----------
const acts = {
  close: closeDialog,
  clear() {
    if (!entries.length && !rosterText) return;
    const before = { entries, rosterText, lockedLanes: { ...lockedLanes }, draw: { ...draw } };
    entries = []; rosterText = ''; $('names').value = '';
    render();
    toast('명단을 비웠습니다', '되돌리기', () => {
      ({ entries, rosterText, lockedLanes, draw } = before);
      $('names').value = rosterText;
      render();
    });
  },
  choose(v) { const [i, id] = v.split(':'); entries[i].id = id; rememberAlias(entries[i].nick, id); },
  'choose-other'(v, el) {
    if (el.value === 'guest') return acts['as-guest'](v);
    if (el.value) { entries[v].id = el.value; rememberAlias(entries[v].nick, el.value); }
  },
  'as-guest'(v) { entries[v].id = addGuest(entries[v].nick).id; },
  drop(v) {
    const gone = entries[v];
    const at = Number(v);
    entries.splice(at, 1);
    if ($('dialog').open) closeDialog();
    toast(`${getPlayerById(gone.id)?.name || gone.nick} 뺌`, '되돌리기', () => { entries.splice(at, 0, gone); render(); });
  },
  add: addPerson,
  'add-guest'() { addPerson(addGuest(cleanName($('add').value)).id); },
  person(v) { person = Number(v); renderPerson(); },
  level(v) { const [l, lv] = v.split(':'); renderPerson(setLevel(l, lv)); },
  lock(v, el) {
    const id = entries[person].id;
    if (el.value) lockedLanes[id] = el.value; else delete lockedLanes[id];
    draw.vol = draw.vol.filter(x => x !== id);
    if (el.value === 'SUP') { draw.drawn = []; draw.vol.push(id); }
  },
  rename(v, el) {
    const e = entries[person];
    e.id = el.value;
    rememberAlias(e.nick, e.id);
    renderPerson();
  },
  'guest-score'(l, el) { getPlayerById(entries[person].id).scores[l] = readScore(el); },
  'forget-support'() { writeSupportLog({ [entries[person].id]: null }); renderPerson(); },
  register() {
    const p = getPlayerById(entries[person].id);
    guests = guests.filter(g => g !== p);
    players.push(p);
    savePlayers();
    closeDialog();
    toast(`${p.name} 티어표에 등록됨`);
  },
  'to-support'() { if (batchConfirmed) nextRound(); go('support'); },
  'next-draw': nextRound,
  volunteer(id) {
    if (draw.show || draw.drawn.length || batchConfirmed) return;
    if (draw.vol.includes(id)) {
      draw.vol = draw.vol.filter(x => x !== id);
      if (lockedLanes[id] === 'SUP') delete lockedLanes[id];
    }
    else if (draw.vol.length < teamCount()) draw.vol = [...draw.vol, id];
    draw.ask = false;
  },
  draw: startDraw,
  'draw-reset'() { draw.drawn = []; draw.ignore = false; },
  'make-team'() { makeTeam(false); },
  'skip-draw'() { draw.drawn = []; makeTeam(false); },
  remake() { makeTeam(true); },
  plan(v) { activeMatchupIdx = Number(v); swapPick = null; },
  swap(v) { swap(...v.split(':')); },
  score(v) { openScore(...v.split(':')); },
  'score-save'() {
    const v = readScore($('score'));
    if (v === null) return;
    scoring.score = v;
    scoring.isEstimated = false;
    sessionScoreOverrides[`${scoring.id}:${scoring.lane}`] = v;
    const p = getPlayerById(scoring.id);
    if (p && $('score-save').checked) { p.scores[scoring.lane] = v; if (!guests.includes(p)) savePlayers(); }
    closeDialog();
  },
  confirm: confirmTeam,
  unconfirm() {
    if (undoLog && undoLog.day === dayKey) writeSupportLog(undoLog.before);
    undoLog = null; batchConfirmed = false; confirmedMatchup = null;
  },
  toss: throwCoin,
  side(v) {
    const m = confirmedMatchup;
    if (!m.toss || m.toss.phase !== 'pick') return;
    if (m.toss.winner !== v) [m.blue, m.red] = [m.red, m.blue];
    m.toss = { winner: v, phase: 'done' };
  },
  'copy-team'() { copy(teamText(currentMatchups[activeMatchupIdx])); },
  next() { nextRound(); go('roster'); },
  share: openShare,
  'copy-tier'() { copy(tierText()); },
  'copy-code'() { copy(encodeShareCode(players)); },
  'load-code'() {
    try { replacePlayers(decodeShareCode($('code').value), '공유 코드를 불러왔습니다'); }
    catch (e) { toast('공유 코드를 읽을 수 없습니다. 전체를 복사했는지 확인하세요'); }
  },
  'reset-tier'() { replacePlayers(JSON.parse(JSON.stringify(DEFAULT_PLAYERS)), '초기 티어표로 복원됨'); },
  'new-member'() {
    openDialog(`<h2 id="dialog-title"><label for="member-name">멤버 추가</label></h2><input id="member-name" class="box" maxlength="30" autocomplete="off">
      <div class="end"><button type="button" class="link" data-act="close">취소</button><button type="button" class="go" data-act="member-add">추가</button></div>`);
  },
  'member-add'() {
    const name = cleanName($('member-name').value);
    if (!name) return;
    players.unshift(cleanPlayers([{ id: `p_${Date.now()}`, name }])[0]);
    savePlayers();
    $('find').value = '';
    closeDialog();
  },
  member(id) {
    const p = getPlayerById(id);
    openDialog(`<h2 id="dialog-title"><label for="member-name">이름</label></h2><input id="member-name" class="box" maxlength="30" autocomplete="off" value="${p.name}">
      <div class="end"><button type="button" class="link" data-act="member-del" data-v="${id}">멤버 삭제</button>
      <span><button type="button" class="link" data-act="close">취소</button>&emsp;<button type="button" class="go" data-act="member-save" data-v="${id}">저장</button></span></div>`);
  },
  'member-save'(id) {
    const name = cleanName($('member-name').value);
    const p = getPlayerById(id);
    if (!name || !p) return;
    p.name = name;
    savePlayers();
    closeDialog();
  },
  'member-del'(id) {
    const at = players.findIndex(p => p.id === id);
    if (at < 0) return;
    const [gone] = players.splice(at, 1);
    savePlayers();
    closeDialog();
    toast(`${gone.name} 삭제됨`, '되돌리기', () => { players.splice(at, 0, gone); savePlayers(); render(); });
  },
  cell(v, el) {
    const [id, l] = v.split(':');
    const p = getPlayerById(id);
    if (!p) return;
    p.scores[l] = readScore(el);
    el.value = hasScore(p.scores[l]) ? fix(p.scores[l]) : '';
    delete sessionScoreOverrides[`${id}:${l}`];
    savePlayers();
  },
  lane(v, el) {
    const [id, key] = v.split(':');
    const p = getPlayerById(id);
    if (!p) return;
    const other = key === 'main' ? 'sub' : 'main';
    if (el.value) { p[key] = el.value; if (p[other] === el.value) delete p[other]; } else delete p[key];
    savePlayers();
    el.blur();
  }
};
function readScore(el) {
  const n = Number(el.value);
  return el.value.trim() === '' || !Number.isFinite(n) ? null : Math.max(0, Math.min(10, n));
}
const isField = (el) => /INPUT|SELECT|TEXTAREA/.test(el.tagName);
function run(el) {
  acts[el.dataset.act](el.dataset.v, el);
  render();
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && !isField(el) && !el.disabled) run(el);
  else if (e.target === $('dialog')) closeDialog();
});
document.addEventListener('change', (e) => { if (e.target.dataset.act && isField(e.target)) run(e.target); });
$('tier-table').addEventListener('focusout', () => setTimeout(() => { if (tierDirty) renderTier(); }));
$('dialog').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !e.isComposing) { e.preventDefault(); $('dialog').querySelector('.go').click(); }
});
$('names').addEventListener('input', () => { readRoster($('names').value); render(); });
$('add').addEventListener('input', renderMatches);
$('add').addEventListener('focus', renderMatches);
$('add').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.isComposing && $('add').value.trim()) $('matches').querySelector('button')?.click();
});
document.querySelector('.add').addEventListener('focusout', () => setTimeout(renderMatches, 150));
$('find').addEventListener('input', renderTier);

// ---------- 화면 전환 ----------
const allowed = (v) => v === 'support' ? !!rosterState().ok : v === 'team' ? currentMatchups.length > 0 : ['roster', 'tier'].includes(v);
function go(v) {
  if (location.hash.slice(1) === v) return show();
  location.hash = v;
}
function show() {
  const v = location.hash.slice(1), prev = view;
  view = allowed(v) ? v : 'roster';
  if (view !== prev) $('toast').hidden = true;
  swapPick = null;
  render();
  scrollTo(0, 0);
}
function render() {
  syncSelection();
  ['roster', 'support', 'team', 'tier'].forEach(v => { $('v-' + v).hidden = v !== view; });
  document.querySelectorAll('[data-nav]').forEach(a => {
    a.toggleAttribute('aria-current', a.dataset.nav === view);
    if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
    if (allowed(a.dataset.nav)) a.removeAttribute('aria-disabled'); else a.setAttribute('aria-disabled', 'true');
  });
  ({ roster: renderRoster, support: renderSupport, team: renderTeam, tier: renderTier })[view]();
  saveSession();
}
addEventListener('hashchange', show);
addEventListener('resize', () => { if (view === 'team') renderTeam(); });

function rollDay() {
  const next = currentDayKey();
  if (next === dayKey) return;
  dayKey = next;
  supportLog = {};
  lanePrefs = {};
  undoLog = null;
  saveDaily(SUPPORT_KEY, supportLog);
  saveDaily(PREF_KEY, lanePrefs);
  window.__subscribeSupport?.(dayKey);
  render();
}
setInterval(rollDay, 30000);

// ---------- sync.js가 쓰는 연결 ----------
window.__getLolPlayers = () => players;
window.__setLolPlayers = (next) => { players = cleanPlayers(next); };
window.__savePlayersLocal = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(players)); } catch (e) {} };
window.__onCloudSyncApplied = render;
window.__getDayKey = () => dayKey;
window.__applySupportLog = (day, raw) => {
  if (day !== dayKey) return;
  supportLog = cleanSupportLog(raw);
  saveDaily(SUPPORT_KEY, supportLog);
  render();
};
// 문제가 있을 때만 알린다
window.__syncState = (state, text) => { $('sync').textContent = state === 'error' ? (text === '저장 실패' ? '저장 안 됨' : '이 브라우저에만 저장') : ''; };

restoreSession();
$('names').value = rosterText;
show();
