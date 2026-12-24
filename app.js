    const LANES = ['TOP', 'JGL', 'MID', 'ADC', 'SUP'];
    const STORAGE_KEY = 'lol_custom_balancer_players_v1';

    // Default 0~10 Scale Tier Table (0.5 step rounded from SOOP 멸망전 conversion)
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

    // 공유 데이터는 누구나 수정할 수 있으므로 화면에 넣기 전에 정리한다.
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
    let mode = 'free'; // 'free' | 'hybrid' | 'fixed'
    let lockedLanes = {}; // { [playerId]: 'TOP' | ... }
    let sessionScoreOverrides = {}; // { `${playerId}:${lane}`: number }
    let currentMatchups = []; // Array of { blue: [...], red: [...], diff: number }
    let activeMatchupIdx = 0;
    let swapPick = null; // { team: 'blue'|'red'|'A'~'D', lane: 'TOP' }

    // 10명이면 블루·레드 2팀, 20명이면 A~D 4팀
    const MAX_PLAYERS = 20;
    const teamCount = () => selectedIds.size > 10 ? 4 : 2;
    const isFullRoster = (n) => n === 10 || n === 20;
    const FOUR_TEAMS = ['A', 'B', 'C', 'D'];
    const isFourTeam = (m) => !!(m && m.A);
    const teamKeysOf = (m) => isFourTeam(m) ? FOUR_TEAMS : ['blue', 'red'];
    const sumScore = (rows) => Math.round(rows.reduce((s, x) => s + x.score, 0) * 10) / 10;
    const TEAM_STYLE = {
      blue: { title: 'BLUE TEAM', icon: '🔵', color: 'text-sky-400', border: 'border-sky-500/30', dot: 'bg-sky-400' },
      red: { title: 'RED TEAM', icon: '🔴', color: 'text-rose-400', border: 'border-rose-500/30', dot: 'bg-rose-400' },
      A: { title: 'A팀', color: 'text-amber-300', border: 'border-amber-500/30', dot: 'bg-amber-300' },
      B: { title: 'B팀', color: 'text-emerald-300', border: 'border-emerald-500/30', dot: 'bg-emerald-300' },
      C: { title: 'C팀', color: 'text-sky-300', border: 'border-sky-500/30', dot: 'bg-sky-300' },
      D: { title: 'D팀', color: 'text-fuchsia-300', border: 'border-fuchsia-500/30', dot: 'bg-fuchsia-300' }
    };
    let hasEditedSinceBalance = false;

    // ===== 라인 선호 (주/부/가능/비선호) =====
    const LEVELS = ['main', 'sub', 'ok', 'avoid'];
    const LEVEL_LABEL = { main: '주', sub: '부', ok: '가능', avoid: '비선호' };
    const LEVEL_COST = { main: 0, sub: 1, ok: 2, avoid: 5 };
    const LEVEL_CLASS = {
      main: 'bg-amber-400 text-slate-950',
      sub: 'bg-sky-500/30 text-sky-200',
      ok: 'bg-[#1a2444] text-slate-400',
      avoid: 'bg-rose-500/20 text-rose-300 line-through'
    };
    const PREF_KEY = 'lol_lane_prefs_v1';
    const SUPPORT_KEY = 'lol_support_log_v1';

    // 하루 = 한국 시간 오전 7시 ~ 다음 날 오전 7시 (UTC+9 - 7시간 = UTC+2)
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
    const SESSION_KEY = 'lol_session_v1';
    const ALIAS_KEY = 'lol_name_alias_v1';
    let guests = []; // 오늘만 참가하는 용병 (공용 티어표에는 저장하지 않음)
    let sessionReady = false;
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

    // 기본값: 티어표에 정한 주·부라인, 없으면 점수가 높은 순서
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
    function getPrefs(player) {
      const saved = lanePrefs[player.id];
      return saved && LANES.every(l => LEVELS.includes(saved[l])) ? saved : defaultPrefs(player);
    }
    // 오늘 뽑혀서 서폿을 한 사람은 서폿 배정에서 비선호와 같게 취급한다.
    function getLaneLevel(player, lane) {
      const log = supportLog[player.id];
      if (lane === 'SUP' && log && log.type === 'drawn') return 'avoid';
      return getPrefs(player)[lane];
    }
    // 슬롯 면제: 뽑혀서 했거나, 자원해서 했는데 서폿을 비선호로 둔 사람
    function isDrawExempt(player) {
      const log = supportLog[player.id];
      return !!log && (log.type === 'drawn' || getPrefs(player).SUP === 'avoid');
    }

    // changes: { [playerId]: { name, type } | null(삭제) }
    function writeSupportLog(changes) {
      Object.entries(changes).forEach(([id, v]) => {
        if (v) supportLog[id] = v; else delete supportLog[id];
      });
      saveDaily(SUPPORT_KEY, supportLog);
      if (typeof window.__pushSupportToCloud === 'function') window.__pushSupportToCloud(dayKey, changes);
    }
    function rollDay() {
      const next = currentDayKey();
      if (next === dayKey) return;
      dayKey = next;
      supportLog = {};
      lanePrefs = {};
      saveDaily(SUPPORT_KEY, supportLog);
      saveDaily(PREF_KEY, lanePrefs);
      if (typeof window.__subscribeSupport === 'function') window.__subscribeSupport(dayKey);
      updateSelectionUI();
      renderMatchupBoard();
    }
    setInterval(rollDay, 30000);

    // 티어표 수정 권한. 실제 차단은 firestore.rules가 하고, 여기서는 화면만 맞춘다.
    let canEdit = false;
    window.__setCanEdit = (v) => {
      canEdit = v;
      document.body.classList.toggle('can-edit', v);
      document.getElementById('editor-hint').textContent = v ? '0~10점. 수정하면 모두에게 반영됩니다' : '0~10점. 수정은 관리자만 할 수 있습니다';
      if (!v) closeAdminModals();
      renderEditor();
    };
    function closeAdminModals() {
      const m = document.getElementById('import-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    // 관리자 링크(#admin=키): 주소창에 키가 남지 않게 읽자마자 지운다.
    function takeAdminKey() {
      const m = location.hash.match(/^#admin=([A-Za-z0-9_-]{20,64})$/);
      if (!m) return;
      window.__adminKeyFromLink = m[1];
      history.replaceState(null, '', location.pathname + location.search);
      if (window.__checkAdmin) window.__checkAdmin();
    }
    takeAdminKey();
    window.addEventListener('hashchange', takeAdminKey);

    function savePlayers() {
      if (!canEdit) return;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
      } catch (e) {}
      if (typeof window.__pushPlayersToCloud === 'function') {
        window.__pushPlayersToCloud();
      }
    }

    // action: { label, onClick } 을 주면 버튼이 있는 알림을 더 오래 띄운다.
    function showToast(msg, action) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.toggle('pointer-events-none', !action);
      if (action) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'toast-action';
        btn.className = 'ml-3 rounded-lg bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-950 hover:bg-amber-300';
        btn.textContent = action.label;
        btn.addEventListener('click', () => { action.onClick(); });
        el.appendChild(btn);
      }
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, action ? 7000 : 2400);
    }

    function copyText(text, okMsg = '클립보드에 복사되었습니다.') {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(okMsg);
      } catch (e) {
        showToast('복사에 실패했습니다.');
      }
      document.body.removeChild(ta);
    }

    // Compact share code helpers (LOL1:<base64url of compact tuple array>)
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

    let confirmCallback = null;
    function openConfirm(title, message, onOk) {
      document.getElementById('confirm-title').textContent = title;
      document.getElementById('confirm-message').textContent = message;
      confirmCallback = onOk;
      const modal = document.getElementById('confirm-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    const closeConfirm = () => {
      const modal = document.getElementById('confirm-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      confirmCallback = null;
    };
    document.getElementById('confirm-cancel').addEventListener('click', closeConfirm);
    document.getElementById('confirm-ok').addEventListener('click', () => {
      if (confirmCallback) confirmCallback();
      closeConfirm();
    });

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

    // 진행 중인 판을 저장해 새로고침해도 이어서 할 수 있게 한다.
    function saveSession() {
      if (!sessionReady) return;
      saveDaily(SESSION_KEY, {
        guests, mode, lockedLanes, sessionScoreOverrides, currentMatchups, activeMatchupIdx, hasEditedSinceBalance, batchConfirmed,
        selected: [...selectedIds], drawn: [...drawnIds], confirmedIdx: currentMatchups.indexOf(confirmedMatchup)
      });
    }
    function restoreSession() {
      const s = loadDaily(SESSION_KEY);
      try {
        if (Array.isArray(s.selected)) {
          guests = cleanPlayers(s.guests || []);
          selectedIds = new Set(s.selected);
          lockedLanes = s.lockedLanes || {};
          sessionScoreOverrides = s.sessionScoreOverrides || {};
          drawnIds = new Set(s.drawn || []);
          currentMatchups = s.currentMatchups || [];
          activeMatchupIdx = currentMatchups[s.activeMatchupIdx] ? s.activeMatchupIdx : 0;
          hasEditedSinceBalance = !!s.hasEditedSinceBalance;
          batchConfirmed = !!s.batchConfirmed;
          confirmedMatchup = currentMatchups[s.confirmedIdx] || null;
          const m = confirmedMatchup;
          if (m && m.toss) {
            if (m.toss.phase === 'spin') m.toss.phase = 'pick'; // 이미 정해진 결과는 유지
            if (m.toss.phase === 'pick') m.toss.teams = [m.blue, m.red];
          }
        }
      } catch (e) { console.error('Session restore error:', e); }
      sessionReady = true;
      setMode(['free', 'hybrid', 'fixed'].includes(s.mode) ? s.mode : 'free');
    }

    // 선택을 한꺼번에 바꾸는 동작은 되돌릴 수 있게 한다.
    function replaceSelection(ids, msg) {
      const before = { selectedIds, lockedLanes, drawnIds };
      const next = new Set(ids);
      selectedIds = next;
      lockedLanes = Object.fromEntries(Object.entries(before.lockedLanes).filter(([id]) => next.has(id)));
      drawnIds = new Set([...before.drawnIds].filter(id => next.has(id)));
      updateSelectionUI();
      showToast(msg, before.selectedIds.size ? { label: '되돌리기', onClick: () => {
        ({ selectedIds, lockedLanes, drawnIds } = before);
        updateSelectionUI();
        showToast('이전 선택으로 되돌렸습니다.');
      } } : undefined);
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

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => {
          b.className = b === btn
            ? 'tab-btn min-h-[40px] flex-1 whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow transition sm:text-sm'
            : 'tab-btn min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white transition sm:text-sm';
        });
        window.scrollTo(0, 0);
        document.getElementById('tab-balancer').classList.toggle('hidden', target !== 'balancer');
        document.getElementById('tab-editor').classList.toggle('hidden', target !== 'editor');
        document.getElementById('tab-discord').classList.toggle('hidden', target !== 'discord');
        if (target === 'editor') renderEditor();
        if (target === 'discord') renderDiscordPreview();
      });
    });

    // Mode Buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });
    function setMode(next) {
      mode = next;
      document.querySelectorAll('.mode-btn').forEach(b => {
        b.className = b.dataset.mode === mode
          ? 'mode-btn min-h-[36px] rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white transition'
          : 'mode-btn min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white transition';
      });
      updateSelectionUI();
    }

    // Pool Rendering
    function renderPool() {
      const q = document.getElementById('player-search').value.trim().toLowerCase();
      const list = document.getElementById('player-pool-list');
      const filtered = allPlayers().filter(p => p.name.toLowerCase().includes(q));
      list.innerHTML = filtered.map(p => {
        const isSel = selectedIds.has(p.id);
        return `
          <div class="flex items-center justify-between gap-2 rounded-xl border ${isSel ? 'border-blue-500/60 bg-blue-500/10' : 'border-[#202c50] bg-[#0e152b]'} ${guests.includes(p) ? 'col-span-2 sm:col-span-1 ' : ''}min-w-0 py-1 pl-2.5 pr-1.5 transition">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full ${isSel ? 'bg-blue-400' : 'bg-slate-600'}"></span>
                <span class="truncate text-xs font-bold text-white">${p.name}</span>
                ${guests.includes(p) ? `<span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[12px] font-bold text-amber-300">용병</span><button data-guest-del="${p.id}" type="button" class="-my-1 px-2 py-1 text-xs text-slate-400 hover:text-rose-400" aria-label="${p.name} 용병 삭제">✕</button>` : ''}
              </div>
            </div>
            <button data-toggle-id="${p.id}" type="button" class="min-h-[32px] w-[54px] shrink-0 rounded-lg text-[13px] font-bold transition ${isSel ? 'bg-blue-600 text-white' : 'bg-[#1a2444] text-slate-300 hover:bg-[#243260]'}">
              ${isSel ? '선택됨' : '선택'}
            </button>
          </div>
        `;
      }).join('');

      list.querySelectorAll('[data-toggle-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleId;
          if (selectedIds.has(id)) {
            selectedIds.delete(id);
            delete lockedLanes[id];
          } else {
            if (selectedIds.size >= MAX_PLAYERS) {
              showToast(`최대 ${MAX_PLAYERS}명(4팀)까지 선택할 수 있습니다.`);
              return;
            }
            selectedIds.add(id);
            const search = document.getElementById('player-search');
            if (search.value) { search.value = ''; search.focus(); }
          }
          updateSelectionUI();
        });
      });
      list.querySelectorAll('[data-guest-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.guestDel;
          guests = guests.filter(g => g.id !== id);
          selectedIds.delete(id);
          delete lockedLanes[id];
          updateSelectionUI();
        });
      });
    }

    function updateSelectionUI() {
      const count = selectedIds.size;
      document.getElementById('selected-count-badge').textContent = `${count} / ${teamCount() * 5}명`;
      document.getElementById('selected-count-inline').textContent = `${count}`;
      document.getElementById('selected-count-max').textContent = `${teamCount() * 5}`;
      const sizeHint = document.getElementById('size-hint');
      sizeHint.classList.toggle('hidden', count <= 10);
      sizeHint.textContent = count === 20 ? '20명, 4팀'
        : count > 20 ? `${count}명. ${count - 20}명을 빼세요` : `${count}명. 2팀은 ${count - 10}명 초과, 4팀은 ${20 - count}명 부족`;
      renderPool();

      const chipsEl = document.getElementById('selected-chips');
      const warnEl = document.getElementById('lane-conflict-warning');
      const hintEl = document.getElementById('lock-hint-text');
      const resetLocksBtn = document.getElementById('btn-reset-locks');
      const balanceBtn = document.getElementById('btn-balance');

      const laneCounts = { TOP: 0, JGL: 0, MID: 0, ADC: 0, SUP: 0 };
      let lockedCount = 0;

      const selectedList = Array.from(selectedIds).map(id => getPlayerById(id)).filter(Boolean);
      chipsEl.innerHTML = selectedList.map(p => {
        const locked = lockedLanes[p.id] || '';
        if (mode !== 'free' && locked) {
          laneCounts[locked]++;
          lockedCount++;
        }
        const selectHtml = mode !== 'free' ? `
          <select data-lock-id="${p.id}" class="rounded-md border border-[#2f3f72] bg-[#0b1020] px-1.5 py-1.5 text-[13px] font-bold text-amber-300" aria-label="${p.name} 라인 고정">
            <option value="" ${!locked ? 'selected' : ''}>자동</option>
            ${LANES.map(l => `<option value="${l}" ${locked === l ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        ` : '';
        const prefHtml = `
          <button data-pref-id="${p.id}" type="button" class="inline-flex gap-0.5 rounded-md py-1.5 hover:bg-[#22305a] transition" title="눌러서 라인 선호 바꾸기" aria-label="${p.name} 라인 선호 바꾸기">
            ${LANES.map(l => { const lv = getPrefs(p)[l]; return `<span class="rounded px-[3px] py-0.5 text-[12px] font-extrabold ${LEVEL_CLASS[lv]}">${l}</span>`; }).join('')}
          </button>`;
        const log = supportLog[p.id];
        const logHtml = log ? `
          <button data-log-id="${p.id}" type="button" class="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-1.5 py-0.5 text-[12px] font-bold text-emerald-300 hover:bg-emerald-500/25 transition" title="눌러서 기록 지우기">오늘 서폿 ${log.type === 'drawn' ? '완료' : '자원'}</button>
        ` : '';
        return `
          <div class="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#2a3865] bg-[#0e152b] px-2.5 py-1.5 text-xs font-bold text-white">
            <span>${p.name}</span>
            ${prefHtml}
            ${logHtml}
            ${selectHtml}
            <button data-remove-id="${p.id}" type="button" class="-my-1 -mr-1.5 px-1.5 py-1.5 text-slate-400 hover:text-rose-400 transition" aria-label="${p.name} 빼기">✕</button>
          </div>
        `;
      }).join('');

      chipsEl.querySelectorAll('[data-remove-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.removeId;
          selectedIds.delete(id);
          delete lockedLanes[id];
          updateSelectionUI();
        });
      });

      chipsEl.querySelectorAll('[data-lock-id]').forEach(sel => {
        sel.addEventListener('change', () => {
          const id = sel.dataset.lockId;
          if (sel.value) lockedLanes[id] = sel.value;
          else delete lockedLanes[id];
          updateSelectionUI();
        });
      });

      chipsEl.querySelectorAll('[data-pref-id]').forEach(btn => {
        btn.addEventListener('click', () => openPrefModal(btn.dataset.prefId));
      });
      chipsEl.querySelectorAll('[data-log-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = getPlayerById(btn.dataset.logId);
          if (!p) return;
          openConfirm('오늘 서폿 기록 삭제', `${p.name}의 기록을 지우면 다시 뽑기 후보가 됩니다`, () => {
            writeSupportLog({ [p.id]: null });
            updateSelectionUI();
            showToast(`${p.name} 서폿 기록 삭제됨`);
          });
        });
      });
      document.getElementById('pref-legend').classList.toggle('hidden', count === 0);
      document.getElementById('btn-draw-support').disabled = !isFullRoster(count) || mode === 'fixed';

      // Warnings
      const overflowLanes = LANES.filter(l => laneCounts[l] > teamCount());
      if (overflowLanes.length > 0) {
        warnEl.textContent = `${overflowLanes.join(', ')} 고정은 ${teamCount()}명까지`;
        warnEl.classList.remove('hidden');
      } else {
        warnEl.classList.add('hidden');
      }

      if (mode === 'hybrid') {
        hintEl.textContent = `${lockedCount}명 고정`;
        resetLocksBtn.classList.toggle('hidden', lockedCount === 0);
      } else if (mode === 'fixed') {
        hintEl.textContent = `${lockedCount}/${teamCount() * 5}명 지정`;
        resetLocksBtn.classList.toggle('hidden', lockedCount === 0);
      } else {
        hintEl.textContent = '';
        resetLocksBtn.classList.add('hidden');
      }

      const fixedInvalid = mode === 'fixed' && (lockedCount !== count || LANES.some(l => laneCounts[l] !== teamCount()));
      balanceBtn.disabled = !isFullRoster(count) || overflowLanes.length > 0 || fixedInvalid;
      saveSession();
    }

    // ===== 디스코드 명단 붙여넣기 =====
    const normName = (s) => String(s).toLowerCase().replace(/[\(\[（【].*?[\)\]）】]/g, '').replace(/\s+/g, '');
    // 괄호까지 포함한 전체 이름. "이재원"과 "이재원(보율팟)"은 다른 사람이다.
    const fullName = (s) => String(s).toLowerCase().replace(/\s+/g, '');
    let nameAliases = {};
    try { nameAliases = JSON.parse(localStorage.getItem(ALIAS_KEY)) || {}; } catch (e) {}

    // "1. @원욱 @지훈 초이", 줄바꿈·쉼표 목록, 등록된 이름을 띄어 쓴 목록을 이름 배열로 바꾼다.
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

    const ROSTER_LABEL = {
      exact: ['같은 이름', 'text-emerald-300'], memory: ['기억한 이름', 'text-emerald-300'], similar: ['비슷한 이름', 'text-sky-300'],
      ask: ['확인 필요', 'text-amber-300'], new: ['티어표에 없음', 'text-rose-300']
    };
    let roster = [];
    function openRoster(text) {
      const names = parseRoster(text);
      if (names.length < 2) return false;
      roster = names.map(nick => { const m = matchName(nick); return { nick, ...m, auto: m.id }; });
      renderRoster();
      toggleModal('roster-modal', true);
      return true;
    }
    function rosterSummary() {
      const ids = roster.map(r => r.id).filter(id => id && id !== 'guest' && id !== 'skip');
      const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
      const open = roster.filter(r => !r.id).length;
      const total = new Set(ids).size + roster.filter(r => r.id === 'guest').length;
      const msg = open ? `${open}명 확인 필요`
        : dup.length ? `${getPlayerById(dup[0]).name} 중복`
        : total > 20 ? `${total}명. ${total - 20}명을 제외하세요`
        : total === 20 ? '20명, 4팀'
        : total > 10 ? `${total}명. 2팀은 ${total - 10}명 초과, 4팀은 ${20 - total}명 부족`
        : total < 10 ? `${total}명. ${10 - total}명 부족` : '10명';
      return { ok: !open && !dup.length && total > 0 && total <= MAX_PLAYERS, msg };
    }
    function renderRoster() {
      const everyone = allPlayers();
      document.getElementById('roster-list').innerHTML = roster.map((r, i) => {
        const [label, color] = r.id === r.auto || !r.id ? ROSTER_LABEL[r.kind] : ['직접 고름', 'text-emerald-300'];
        const opt = (id, text) => `<option value="${id}" ${r.id === id ? 'selected' : ''}>${text}</option>`;
        const rest = everyone.filter(p => !r.candidates.includes(p));
        return `
          <div class="flex items-center gap-2 rounded-xl border ${r.id ? 'border-[#232f55]' : 'border-amber-400/70'} bg-[#0b1020] px-3 py-2">
            <div class="min-w-0 flex-1">
              <div class="truncate text-xs font-bold text-white">${r.nick}</div>
              <div class="text-[12px] font-bold ${color}">${label}</div>
            </div>
            <select data-roster-idx="${i}" aria-label="${r.nick} 연결" class="w-40 rounded-lg border border-[#334375] bg-[#121930] px-2 py-1.5 text-xs font-bold text-amber-300 focus:outline-none">
              ${r.id ? '' : '<option value="" selected>선택하세요</option>'}
              ${r.candidates.map(p => opt(p.id, p.name)).join('')}
              ${opt('guest', '용병으로 추가')}
              ${opt('skip', '제외')}
              <optgroup label="다른 멤버">${rest.map(p => opt(p.id, p.name)).join('')}</optgroup>
            </select>
          </div>`;
      }).join('');
      document.querySelectorAll('[data-roster-idx]').forEach(sel => sel.addEventListener('change', () => {
        roster[Number(sel.dataset.rosterIdx)].id = sel.value;
        renderRoster();
      }));
      const { ok, msg } = rosterSummary();
      document.getElementById('roster-status').textContent = msg;
      document.getElementById('roster-apply').disabled = !ok;
    }
    document.getElementById('roster-cancel').addEventListener('click', () => toggleModal('roster-modal', false));
    document.getElementById('roster-apply').addEventListener('click', () => {
      if (!rosterSummary().ok) return;
      const ids = [];
      let added = 0;
      roster.forEach(r => {
        if (r.id === 'skip') return;
        if (r.id === 'guest') { ids.push(addGuest(r.nick).id); added++; return; }
        ids.push(r.id);
        if (r.id !== r.auto && !guests.some(g => g.id === r.id)) nameAliases[fullName(r.nick)] = r.id;
      });
      try { localStorage.setItem(ALIAS_KEY, JSON.stringify(nameAliases)); } catch (e) {}
      document.getElementById('player-search').value = '';
      toggleModal('roster-modal', false);
      replaceSelection(ids, `명단에서 ${ids.length}명을 선택했습니다.${added ? ` (용병 ${added}명)` : ''}`);
    });
    const searchBox = document.getElementById('player-search');
    searchBox.addEventListener('paste', (e) => {
      const text = e.clipboardData && e.clipboardData.getData('text');
      if (text && openRoster(text)) e.preventDefault();
    });
    searchBox.addEventListener('input', renderPool);
    searchBox.addEventListener('keydown', (e) => { // 직접 입력한 명단은 Enter로 연다
      if (e.key === 'Enter' && !e.isComposing && openRoster(searchBox.value)) { searchBox.value = ''; renderPool(); }
    });
    document.getElementById('btn-clear-selection').addEventListener('click', () => {
      if (selectedIds.size) replaceSelection([], '선택을 비웠습니다.');
    });
    document.getElementById('btn-reset-locks').addEventListener('click', () => {
      lockedLanes = {};
      updateSelectionUI();
    });
    document.getElementById('btn-random-10').addEventListener('click', () => {
      if (players.length < 10) {
        showToast('등록된 멤버가 10명 미만입니다.');
        return;
      }
      const shuffled = [...players].sort(() => Math.random() - 0.5).slice(0, 10);
      replaceSelection(shuffled.map(p => p.id), '무작위 10명이 선택되었습니다.');
    });

    // Add Guest
    document.getElementById('btn-add-guest').addEventListener('click', () => {
      const name = cleanName(document.getElementById('guest-name').value);
      if (!name) { showToast('용병 이름을 입력하세요'); return; }
      const scores = {};
      LANES.forEach(l => {
        const v = document.getElementById(`guest-${l}`).value;
        scores[l] = v === '' ? null : Number(v);
      });
      const permanent = canEdit && document.getElementById('guest-permanent').checked;
      const newP = addGuest(name, scores);
      if (permanent) {
        guests = guests.filter(g => g !== newP);
        players.push(newP);
        savePlayers();
      }
      if (selectedIds.size < MAX_PLAYERS) selectedIds.add(newP.id);
      document.getElementById('guest-permanent').checked = false;
      document.getElementById('guest-name').value = '';
      LANES.forEach(l => document.getElementById(`guest-${l}`).value = '');
      updateSelectionUI();
      showToast(permanent ? `${name} 티어표에 추가됨` : `${name} 용병으로 추가됨`);
    });

    // Pre-Balance Missing Score Check (1안)
    function getMissingPairsForSelected() {
      const selectedList = Array.from(selectedIds).map(id => getPlayerById(id)).filter(Boolean);
      const missing = [];
      selectedList.forEach(p => {
        if (mode !== 'free' && lockedLanes[p.id]) {
          const lane = lockedLanes[p.id];
          if (p.scores[lane] === null || p.scores[lane] === undefined) {
            if (sessionScoreOverrides[`${p.id}:${lane}`] === undefined) {
              missing.push({ player: p, lane, est: estimateScore(p, lane) });
            }
          }
        }
      });
      return missing;
    }

    function openMissingScoreModal(missingList) {
      const container = document.getElementById('missing-score-list');
      container.innerHTML = missingList.map((m, idx) => `
        <div class="flex items-center justify-between gap-3 rounded-xl border border-[#232f55] bg-[#0b1020] px-3 py-2">
          <div>
            <span class="text-xs font-bold text-white">${m.player.name}</span>
            <span class="ml-1.5 rounded bg-blue-500/20 px-1.5 py-0.5 text-[12px] font-bold text-blue-300">${m.lane}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[12px] text-slate-400">추정 ${m.est.toFixed(1)}</span>
            <input data-missing-idx="${idx}" type="number" step="0.5" min="0" max="10" value="${m.est.toFixed(1)}" class="w-20 rounded-lg border border-[#334375] bg-[#121930] px-2 py-1 text-center text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none" />
          </div>
        </div>
      `).join('');

      // 뽑혀서 가는 라인의 추정 점수가 티어표(와 기본 부라인)를 바꾸지 않도록 저장을 기본으로 끈다.
      document.getElementById('missing-save-db').checked = !missingList.some(m => drawnIds.has(m.player.id));
      const modal = document.getElementById('missing-score-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');

      const close = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      };

      document.getElementById('missing-skip-btn').onclick = () => {
        close();
        runBalancing();
      };
      document.getElementById('missing-apply-btn').onclick = () => {
        const saveDb = canEdit && document.getElementById('missing-save-db').checked;
        let changedDb = false;
        missingList.forEach((m, idx) => {
          const inp = container.querySelector(`[data-missing-idx="${idx}"]`);
          const val = Math.max(0, Math.min(10, Number(inp.value)));
          if (!Number.isNaN(val)) {
            sessionScoreOverrides[`${m.player.id}:${m.lane}`] = val;
            if (saveDb) {
              m.player.scores[m.lane] = val;
              changedDb = true;
            }
          }
        });
        if (changedDb) savePlayers();
        close();
        runBalancing();
        updateSelectionUI();
      };
    }

    // Balancing Algorithm (모든 조합 확인)
    // 비교 순서: 총점 차이 1점 초과분 → 라인 차이 3점 초과분 → 비선호 인원
    //          → 불편 점수 제곱합 → 추정 점수 인원 → 라인별 차이 합 → 총점 차이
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

    // 20명 → 4팀. 경우의 수가 너무 많아 자리 바꾸기를 반복하며 좋은 조합을 찾는다(담금질 기법).
    // 기준은 2팀과 같고, 총점·라인 차이는 네 팀 중 가장 높은 값과 낮은 값으로 잰다.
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

    function runBalancing() {
      const selectedList = Array.from(selectedIds).map(id => getPlayerById(id)).filter(Boolean);
      if (!isFullRoster(selectedList.length)) return;
      const found = selectedList.length === 20 ? findFourTeams(selectedList) : findBestMatchups(selectedList);
      if (!found.length) { showToast('팀을 짤 수 없습니다. 라인 고정을 확인하세요'); return; }
      currentMatchups = found;
      activeMatchupIdx = 0;
      swapPick = null;
      hasEditedSinceBalance = false;
      batchConfirmed = false;
      confirmedMatchup = null;
      renderMatchupBoard();
      const bar = document.getElementById('candidate-bar');
      const top = bar.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6 || top < 0) bar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function startBalancing() {
      const missing = getMissingPairsForSelected();
      if (missing.length > 0) openMissingScoreModal(missing);
      else runBalancing();
    }

    // ===== 라인 선호 모달 =====
    const toggleModal = (id, open) => {
      const el = document.getElementById(id);
      el.classList.toggle('hidden', !open);
      el.classList.toggle('flex', open);
    };
    let prefEditing = null; // { id, prefs }
    function openPrefModal(id) {
      const p = getPlayerById(id);
      if (!p) return;
      prefEditing = { id, prefs: { ...getPrefs(p) } };
      document.getElementById('pref-title').textContent = `${p.name} 라인 선호`;
      renderPrefRows();
      toggleModal('pref-modal', true);
    }
    function renderPrefRows() {
      const box = document.getElementById('pref-rows');
      box.innerHTML = LANES.map(l => `
        <div class="flex items-center justify-between gap-2 rounded-xl border border-[#232f55] bg-[#0b1020] px-3 py-2">
          <span class="w-10 text-xs font-extrabold text-slate-200">${l}</span>
          <div class="flex gap-1">
            ${LEVELS.map(lv => `<button data-pl="${l}" data-lv="${lv}" type="button" aria-pressed="${prefEditing.prefs[l] === lv}" class="min-h-[36px] rounded-lg px-2.5 py-1 text-[13px] font-bold transition ${prefEditing.prefs[l] === lv ? LEVEL_CLASS[lv].replace('line-through', '') + ' ring-1 ring-white/40' : 'bg-[#121930] text-slate-400 hover:text-white'}">${LEVEL_LABEL[lv]}</button>`).join('')}
          </div>
        </div>`).join('');
      box.querySelectorAll('[data-pl]').forEach(btn => btn.addEventListener('click', () => {
        const { pl: lane, lv } = btn.dataset;
        const prefs = prefEditing.prefs;
        const old = prefs[lane];
        if (old === lv) return;
        if (lv === 'main' || lv === 'sub') {
          const holder = LANES.find(l => prefs[l] === lv);
          if (holder) prefs[holder] = (old === 'main' || old === 'sub') ? old : 'ok';
        }
        prefs[lane] = lv;
        renderPrefRows();
      }));
    }
    document.getElementById('pref-cancel').addEventListener('click', () => toggleModal('pref-modal', false));
    document.getElementById('pref-reset').addEventListener('click', () => {
      delete lanePrefs[prefEditing.id];
      saveDaily(PREF_KEY, lanePrefs);
      toggleModal('pref-modal', false);
      updateSelectionUI();
      renderMatchupBoard();
    });
    document.getElementById('pref-apply').addEventListener('click', () => {
      const levels = Object.values(prefEditing.prefs);
      if (!levels.includes('main') || !levels.includes('sub')) {
        showToast('주라인과 부라인을 하나씩 정하세요');
        return;
      }
      lanePrefs[prefEditing.id] = prefEditing.prefs;
      saveDaily(PREF_KEY, lanePrefs);
      toggleModal('pref-modal', false);
      updateSelectionUI();
      renderMatchupBoard();
    });

    // ===== 서폿 뽑기 (슬롯머신) =====
    let draw = null; // { volunteers:Set, ignoreExempt, winners:[], phase:'ready'|'spin'|'done' }
    function randomInt(max) {
      const limit = Math.floor(0x100000000 / max) * max;
      const buf = new Uint32Array(1);
      do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
      return buf[0] % max;
    }
    const selectedPlayers = () => Array.from(selectedIds).map(id => getPlayerById(id)).filter(Boolean);
    const drawPool = () => selectedPlayers().filter(p => !draw.volunteers.has(p.id) && (draw.ignoreExempt || !isDrawExempt(p)));

    document.getElementById('btn-draw-support').addEventListener('click', () => {
      rollDay();
      // 이미 SUP으로 고정된 사람은 자원자. 지난 슬롯 당첨자는 다시 후보로 돌린다.
      const vol = mode === 'free' ? [] : selectedPlayers().filter(p => lockedLanes[p.id] === 'SUP' && !drawnIds.has(p.id)).slice(0, teamCount());
      draw = { volunteers: new Set(vol.map(p => p.id)), ignoreExempt: false, winners: [], phase: 'ready', asking: false };
      renderDraw();
      toggleModal('draw-modal', true);
    });

    function renderDraw() {
      const need = teamCount() - draw.volunteers.size;
      const pool = drawPool();
      const short = pool.length < need;
      const ready = draw.phase === 'ready';
      const mains = pool.filter(p => getPrefs(p).SUP === 'main');
      if (need === 0 || !mains.length) draw.asking = false;
      document.getElementById('draw-people').innerHTML = selectedPlayers().map(p => {
        const vol = draw.volunteers.has(p.id);
        const ex = !vol && !draw.ignoreExempt && isDrawExempt(p);
        const cls = vol ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200' : ex ? 'border-[#232f55] bg-transparent text-slate-500 line-through' : 'border-[#334375] bg-[#0b1020] text-slate-200';
        return `<button data-vol-id="${p.id}" type="button" ${ready ? '' : 'disabled'} aria-pressed="${vol}" class="min-h-[36px] rounded-lg border px-3 py-1 text-xs font-bold transition ${cls}">${p.name}${vol ? ' 자원' : ex ? ' 면제' : getPrefs(p).SUP === 'main' ? ' (주라인 서폿)' : ''}</button>`;
      }).join('');
      document.querySelectorAll('[data-vol-id]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.volId;
        if (draw.volunteers.has(id)) draw.volunteers.delete(id);
        else if (draw.volunteers.size >= teamCount()) { showToast(`서폿은 ${teamCount()}명까지`); return; }
        else draw.volunteers.add(id);
        renderDraw();
      }));
      if (ready) {
        document.getElementById('draw-reels').innerHTML = Array.from({ length: need }, () => `
          <div class="relative h-16 flex-1 overflow-hidden rounded-xl border-2 border-amber-400/60 bg-[#0b1020]">
            <div data-reel class="will-change-transform"><div class="flex h-16 items-center justify-center text-2xl font-black text-slate-600">?</div></div>
          </div>`).join('');
      }
      document.getElementById('draw-status').textContent =
        draw.phase === 'done' ? `당첨: ${draw.winners.map(p => p.name).join(', ')}`
        : draw.phase === 'spin' ? '뽑는 중'
        : draw.asking ? `${mains.map(p => p.name).join(', ')} 자원 확인`
        : need === 0 ? `서폿 ${teamCount()}명 확정`
        : short ? `후보 ${pool.length}명, ${need - pool.length}명 부족`
        : `후보 ${pool.length}명 중 ${need}명`;
      const main = document.getElementById('draw-main');
      main.textContent = draw.phase === 'done' || need === 0 ? '팀 짜기' : short ? '면제 풀고 뽑기' : draw.asking ? '자원 없이 뽑기' : `${need}명 뽑기`;
      main.disabled = draw.phase === 'spin';
      document.getElementById('draw-cancel').disabled = draw.phase === 'spin';
    }

    function spinReels() {
      const need = teamCount() - draw.volunteers.size;
      const pool = drawPool();
      const bag = [...pool];
      draw.winners = Array.from({ length: need }, () => bag.splice(randomInt(bag.length), 1)[0]);
      draw.phase = 'spin';
      renderDraw();
      const H = 64;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let last = 0;
      document.querySelectorAll('[data-reel]').forEach((reel, r) => {
        const names = Array.from({ length: 28 + r * 10 }, () => pool[randomInt(pool.length)].name).concat(draw.winners[r].name);
        reel.innerHTML = names.map(nm => `<div class="flex h-16 items-center justify-center px-2 text-xl font-black text-amber-300"><span class="truncate">${nm}</span></div>`).join('');
        const ms = calm ? 200 : 2600 + r * (need > 2 ? 700 : 1100);
        last = Math.max(last, ms);
        reel.style.transition = 'none';
        reel.style.transform = 'translateY(0)';
        reel.getBoundingClientRect();
        reel.style.transition = `transform ${ms}ms cubic-bezier(0.12, 0.75, 0.15, 1)`;
        reel.style.transform = `translateY(-${(names.length - 1) * H}px)`;
      });
      setTimeout(() => { draw.phase = 'done'; renderDraw(); }, last + 150);
    }

    document.getElementById('draw-cancel').addEventListener('click', () => toggleModal('draw-modal', false));
    document.getElementById('draw-main').addEventListener('click', () => {
      const need = teamCount() - draw.volunteers.size;
      if (draw.phase === 'ready' && need > 0) {
        if (drawPool().length < need) { draw.ignoreExempt = true; renderDraw(); return; }
        if (!draw.asking && drawPool().some(p => getPrefs(p).SUP === 'main')) { draw.asking = true; renderDraw(); return; }
        draw.asking = false;
        spinReels();
        return;
      }
      if (mode === 'free') lockedLanes = {};
      Object.keys(lockedLanes).forEach(id => { if (lockedLanes[id] === 'SUP') delete lockedLanes[id]; });
      draw.volunteers.forEach(id => { lockedLanes[id] = 'SUP'; });
      draw.winners.forEach(p => { lockedLanes[p.id] = 'SUP'; });
      drawnIds = new Set(draw.winners.map(p => p.id));
      toggleModal('draw-modal', false);
      setMode('hybrid');
      if (document.getElementById('btn-balance').disabled) showToast('라인 고정을 확인하세요');
      else startBalancing();
    });

    // ===== 조합 확정: 오늘 서폿 기록 =====
    document.getElementById('btn-confirm-matchup').addEventListener('click', () => {
      if (!currentMatchups.length) return;
      if (batchConfirmed) { openToss(); return; }
      rollDay();
      const m = currentMatchups[activeMatchupIdx];
      const sups = teamKeysOf(m).map(k => m[k].find(x => x.lane === 'SUP'));
      const changes = {};
      sups.forEach(s => {
        const before = supportLog[s.id];
        const drawn = drawnIds.has(s.id) || (before && before.type === 'drawn');
        changes[s.id] = { name: s.name, type: drawn ? 'drawn' : 'volunteer' };
      });
      writeSupportLog(changes);
      // 다음 판을 위해 SUP 고정을 푼다.
      Object.keys(lockedLanes).forEach(id => { if (lockedLanes[id] === 'SUP') delete lockedLanes[id]; });
      drawnIds = new Set();
      batchConfirmed = true;
      confirmedMatchup = m;
      updateSelectionUI();
      renderMatchupBoard();
      showToast(`오늘 서폿 기록: ${sups.map(s => s.name).join(', ')}`);
      openToss();
    });

    // ===== 코인토스: 이긴 팀이 진영 선택 =====
    // toss = { teams: [A팀, B팀], winner: 0|1, phase: 'ready'|'spin'|'pick'|'done', winnerSide }
    // 결과를 조합에 붙여 두므로 창을 닫았다 열어도 다시 던질 수 없다.
    const coinEl = document.getElementById('toss-coin');
    const COIN_REST = 32; // 탁자에 놓인 동전을 비스듬히 내려다보는 각도
    let coinHint = false;
    let coinDrag = null;

    function coinFace(letter, silver) {
      const id = `coin-${letter}`;
      const [hi, mid, lo, ink] = silver ? ['#ffffff', '#c3ccd6', '#7d8996', '#4b5663'] : ['#fff3b8', '#eebb3c', '#a87412', '#7a4f08'];
      const leaves = [-1, 1].map(s => Array.from({ length: 8 }, (_, k) => {
        const deg = 90 - s * (20 + k * 17), r = Math.PI / 180;
        const x = 64 + 38 * Math.cos(deg * r), y = 64 + 38 * Math.sin(deg * r);
        return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="2.5" transform="rotate(${(deg - s * 62).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }).join('')).join('');
      const beads = Array.from({ length: 48 }, (_, k) => `<circle cx="${(64 + 52 * Math.cos(k * Math.PI / 24)).toFixed(1)}" cy="${(64 + 52 * Math.sin(k * Math.PI / 24)).toFixed(1)}" r="1.3"/>`).join('');
      const text = (dx, dy, fill) => `<text x="${64 + dx}" y="${82 + dy}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="50" font-weight="700" fill="${fill}">${letter}</text>`;
      return `<svg viewBox="0 0 128 128"><defs>
        <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#d99e27"/><stop offset="1" stop-color="#8a5a0a"/></linearGradient>
        <linearGradient id="${id}-in" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#8a5a0a"/></linearGradient>
        <radialGradient id="${id}-f" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></radialGradient></defs>
        <circle cx="64" cy="64" r="64" fill="url(#${id}-rim)"/><circle cx="64" cy="64" r="58" fill="url(#${id}-in)"/><circle cx="64" cy="64" r="56" fill="url(#${id}-rim)"/>
        <g fill="#fff3bd" opacity=".85">${beads}</g>
        <circle cx="64" cy="64" r="47.5" fill="${ink}" opacity=".55"/><circle cx="64" cy="64" r="46" fill="url(#${id}-f)"/>
        <g fill="${hi}" transform="translate(-.8 -.8)">${leaves}</g><g fill="${ink}" opacity=".75">${leaves}</g>
        ${text(-1.3, -1.3, hi)}${text(1.2, 1.2, 'rgba(0,0,0,.35)')}${text(0, 0, ink)}
        <path d="M20 40A50 50 0 0 1 66 13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/></svg>`;
    }
    coinEl.innerHTML = Array.from({ length: 11 }, (_, k) => `<div class="coin-edge" style="transform:translateZ(${k - 5}px)"></div>`).join('')
      + `<div class="coin-face" style="transform:translateZ(5.6px)">${coinFace('A', false)}</div>`
      + `<div class="coin-face" style="transform:rotateX(180deg) translateZ(5.6px)">${coinFace('B', true)}</div>`;

    // x: 좌우 위치, up: 탁자에서 뜬 높이, turn: 앞뒤 회전, axis: 회전축 기울기, wob: 착지 뒤 흔들림
    function setCoin({ x = 0, up = 0, turn = 0, axis = 0, wob = 0, tilt = COIN_REST } = {}) {
      coinEl.style.transform = `translate(${x}px, ${-up}px) scale(${1 + Math.max(0, up) / 1400}) perspective(700px) rotateX(${tilt + wob}deg) rotateY(${wob * 0.7}deg) rotateZ(${axis}deg) rotateX(${turn}deg) rotateZ(${-axis}deg)`;
      const light = 0.72 + 0.4 * Math.abs(Math.cos((turn + tilt - 20) * Math.PI / 180));
      coinEl.querySelectorAll('.coin-face').forEach(f => { f.style.filter = `brightness(${light.toFixed(2)})`; });
      const lift = Math.min(1, Math.max(0, up) / 320);
      const shadow = document.getElementById('toss-shadow');
      shadow.style.transform = `translateX(${x}px) scale(${1 - lift * 0.45})`;
      shadow.style.opacity = 1 - lift * 0.75;
    }

    // 결과(winner)는 손을 놓는 순간 난수로 이미 정해지고, 던진 세기는 높이와 회전수만 바꾼다.
    function flyCoin(from, vx, vy, winner, done) {
      const stage = document.getElementById('toss-stage').getBoundingClientRect();
      const room = Math.max(150, stage.top + 24 - 16); // 화면 위로 나가지 않는 높이
      const G = 0.0016, BOUNCE = 0.38;
      const peak = Math.min(room, Math.max(from.up + 120, from.up + vy * vy / (2 * G)));
      const v0 = Math.sqrt(2 * G * Math.max(20, peak - from.up));
      const vLand = Math.sqrt(2 * G * peak);
      const tFly = (v0 + vLand) / G;
      const t1 = 2 * vLand * BOUNCE / G, t2 = t1 * BOUNCE, tEnd = 420;
      const limit = Math.max(0, stage.width / 2 - 76);
      const xLand = Math.max(-limit, Math.min(limit, from.x + vx * tFly * 0.3));
      const xStop = Math.max(-limit, Math.min(limit, xLand + (xLand - from.x) * 0.15));
      const spins = 3 + Math.round(peak / 110);
      const total = 360 * spins + winner * 180;
      const axis = Math.max(-16, Math.min(16, vx * 14)) || 6;
      const hop = (t, v) => v * t - G * t * t / 2;
      const start = performance.now();
      const frame = (now) => {
        const t = Math.max(0, now - start);
        if (t < tFly) {
          const k = t / tFly;
          setCoin({ x: from.x + (xLand - from.x) * k, up: from.up + v0 * t - G * t * t / 2, turn: (total - 360) * k, axis: axis * (1 - k), tilt: from.tilt + (COIN_REST - from.tilt) * k });
        } else if (t < tFly + t1) {
          const s = t - tFly, k = s / t1;
          setCoin({ x: xLand + (xStop - xLand) * k, up: hop(s, vLand * BOUNCE), turn: total - 360 + 360 * k });
        } else if (t < tFly + t1 + t2) {
          const s = t - tFly - t1;
          setCoin({ x: xStop, up: hop(s, vLand * BOUNCE * BOUNCE), turn: total, wob: 12 * Math.sin(Math.PI * s / t2) });
        } else if (t < tFly + t1 + t2 + tEnd) {
          const k = (t - tFly - t1 - t2) / tEnd;
          setCoin({ x: xStop, turn: total, wob: -9 * Math.sin(k * Math.PI * 4) * (1 - k) * (1 - k) });
        } else {
          setCoin({ x: xStop, turn: winner * 180 });
          done();
          return;
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
    function throwCoin(from = { x: 0, up: 0, tilt: COIN_REST }, vx = 0, vy = 1) {
      const t = confirmedMatchup && confirmedMatchup.toss;
      if (!t || t.phase !== 'ready') return;
      t.winner = randomInt(2);
      t.phase = 'spin';
      renderToss();
      const done = () => { t.phase = 'pick'; renderToss(); };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCoin({ turn: t.winner * 180 });
        setTimeout(done, 300);
        return;
      }
      flyCoin(from, vx, vy, t.winner, done);
    }

    // 동전을 잡아 끌다가 위로 튕기듯 놓으면 던진다. 약하게 놓으면 제자리로 돌아간다.
    const dragPos = (d, e) => {
      const box = d.home;
      const x = Math.max(-box.left + 4, Math.min(innerWidth - box.right - 4, e.clientX - d.x));
      const up = Math.max(-24, Math.min(box.top - 4, d.y - e.clientY));
      return { x, up, tilt: 14 };
    };
    coinEl.addEventListener('pointerdown', (e) => {
      const t = confirmedMatchup && confirmedMatchup.toss;
      if (!t || t.phase !== 'ready' || coinDrag || e.button > 0) return;
      e.preventDefault();
      const s = document.getElementById('toss-stage').getBoundingClientRect();
      const cx = s.left + s.width / 2, cy = s.top + s.height / 2;
      coinDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, home: { left: cx - 64, right: cx + 64, top: cy - 64 }, log: [[e.timeStamp, e.clientX, e.clientY]], pos: { x: 0, up: 0, tilt: 14 } };
      coinEl.setPointerCapture(e.pointerId);
      coinEl.classList.add('held');
      setCoin(coinDrag.pos);
    });
    coinEl.addEventListener('pointermove', (e) => {
      const d = coinDrag;
      if (!d || e.pointerId !== d.id) return;
      d.log.push([e.timeStamp, e.clientX, e.clientY]);
      while (d.log.length > 2 && e.timeStamp - d.log[0][0] > 140) d.log.shift();
      d.pos = dragPos(d, e);
      const [t0, x0, y0] = d.log[0], dt = Math.max(8, e.timeStamp - t0);
      const lean = (v) => Math.max(-22, Math.min(22, v / dt * 14));
      setCoin({ ...d.pos, turn: -lean(e.clientY - y0), axis: lean(e.clientX - x0) });
    });
    const dropCoin = (d) => {
      const start = performance.now();
      const back = (now) => {
        const t = confirmedMatchup && confirmedMatchup.toss;
        if (coinDrag || !t || t.phase !== 'ready') return;
        const k = Math.min(1, Math.max(0, now - start) / 260), r = 1 - k * k;
        setCoin({ x: d.pos.x * r, up: d.pos.up * r, tilt: COIN_REST - (COIN_REST - d.pos.tilt) * r });
        if (k < 1) requestAnimationFrame(back);
      };
      requestAnimationFrame(back);
    };
    coinEl.addEventListener('pointerup', (e) => {
      const d = coinDrag;
      if (!d || e.pointerId !== d.id) return;
      coinDrag = null;
      coinEl.classList.remove('held');
      // 손을 놓기 직전에는 느려지기 쉬우므로 마지막 140ms 중 가장 빨랐던 구간을 쓴다.
      const log = d.log.filter(p => e.timeStamp - p[0] <= 140);
      let vx = 0, vy = 0;
      for (let i = 0; i < log.length; i++) {
        for (let j = i + 1; j < log.length; j++) {
          const dt = log[j][0] - log[i][0];
          if (dt < 24) continue;
          const v = (log[i][2] - log[j][2]) / dt;
          if (v > vy) { vy = v; vx = (log[j][1] - log[i][1]) / dt; }
        }
      }
      if (vy > 0.22) { throwCoin(d.pos, vx, vy); return; }
      coinHint = true;
      renderToss();
      dropCoin(d);
    });
    coinEl.addEventListener('pointercancel', () => {
      const d = coinDrag;
      coinDrag = null;
      coinEl.classList.remove('held');
      if (d) dropCoin(d);
    });

    function openToss() {
      const m = confirmedMatchup;
      if (!m || isFourTeam(m) || (m.toss && m.toss.phase === 'done')) return; // 4팀은 코인토스 없음
      if (!m.toss) {
        m.toss = { phase: 'ready' };
        coinHint = false;
        setCoin();
      }
      if (m.toss.phase === 'pick') { // 새로고침 뒤에도 이긴 팀 면을 보여준다
        setCoin({ turn: m.toss.winner * 180 });
      }
      if (m.toss.phase === 'ready') m.toss.teams = [m.blue, m.red]; // 던지기 전 수동 스왑을 반영
      renderToss();
      toggleModal('toss-modal', true);
    }
    function renderToss() {
      saveSession();
      const t = confirmedMatchup.toss;
      const decided = t.phase === 'pick';
      document.getElementById('toss-teams').innerHTML = t.teams.map((rows, i) => `
        <div class="flex-1 rounded-xl border px-3 py-2 transition ${decided && t.winner === i ? 'border-amber-400 bg-amber-400/10' : 'border-[#232f55] bg-[#0b1020]'} ${decided && t.winner !== i ? 'opacity-50' : ''}">
          <div class="text-xs font-black ${i === 0 ? 'text-amber-300' : 'text-slate-200'}">${'AB'[i]}팀</div>
          <div class="mt-1 text-[13px] leading-relaxed text-slate-300">${rows.map(r => r.name).join(', ')}</div>
        </div>`).join('');
      document.getElementById('toss-status').textContent =
        t.phase === 'spin' ? '던지는 중' : decided ? `${'AB'[t.winner]}팀 승. 진영을 고르세요` : coinHint ? '위로 더 세게 던지세요' : '동전을 위로 끌어 던지세요';
      coinEl.classList.toggle('ready', t.phase === 'ready');
      document.getElementById('toss-throw').classList.toggle('hidden', decided);
      document.getElementById('toss-throw').disabled = t.phase === 'spin';
      document.getElementById('toss-later').disabled = t.phase === 'spin';
      document.getElementById('toss-pick').classList.toggle('hidden', !decided);
      document.getElementById('toss-pick').classList.toggle('flex', decided);
    }
    document.getElementById('toss-later').addEventListener('click', () => toggleModal('toss-modal', false));
    document.getElementById('toss-throw').addEventListener('click', () => throwCoin());
    document.querySelectorAll('[data-side]').forEach(btn => btn.addEventListener('click', () => {
      const m = confirmedMatchup;
      const t = m && m.toss;
      if (!t || t.phase !== 'pick') return;
      const side = btn.dataset.side;
      const win = t.teams[t.winner], lose = t.teams[1 - t.winner];
      m.blue = side === 'blue' ? win : lose;
      m.red = side === 'blue' ? lose : win;
      t.winnerSide = side;
      t.phase = 'done';
      swapPick = null;
      activeMatchupIdx = currentMatchups.indexOf(m);
      toggleModal('toss-modal', false);
      renderMatchupBoard();
      showToast(`${'AB'[t.winner]}팀 ${side === 'blue' ? '블루' : '레드'} 선택`);
    }));

    document.getElementById('btn-balance').addEventListener('click', () => {
      startBalancing();
    });

    document.getElementById('btn-rebalance-edited').addEventListener('click', () => {
      runBalancing();
    });

    function renderMatchupBoard() {
      saveSession();
      const board = document.getElementById('matchup-board');
      const candBar = document.getElementById('candidate-bar');
      const candBtns = document.getElementById('candidate-buttons');
      const banner = document.getElementById('balance-summary-banner');
      const rebalBtn = document.getElementById('btn-rebalance-edited');

      document.getElementById('btn-copy-matchup').disabled = !currentMatchups.length;
      if (!currentMatchups.length) {
        candBar.classList.add('hidden');
        banner.classList.add('hidden');
        board.innerHTML = `
          <div class="col-span-full rounded-2xl border border-dashed border-[#2a3865] bg-[#0e152b]/60 p-10 text-center">
            <p class="text-sm font-bold text-slate-300">10명 또는 20명을 선택하고 팀 짜기를 누르세요</p>
          </div>
        `;
        return;
      }

      candBar.classList.remove('hidden');
      candBar.classList.add('flex');
      candBtns.innerHTML = currentMatchups.map((m, idx) => `
        <button data-cand-idx="${idx}" type="button" class="min-h-[36px] rounded-full px-3.5 py-1 text-xs font-extrabold transition ${idx === activeMatchupIdx ? 'bg-amber-400 text-slate-950' : 'border border-[#2a3865] bg-[#182242] text-slate-300 hover:bg-[#22305a]'}">
          ${idx + 1}안 (${m.diff.toFixed(1)})
        </button>
      `).join('');
      candBtns.querySelectorAll('[data-cand-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeMatchupIdx = Number(btn.dataset.candIdx);
          swapPick = null;
          renderMatchupBoard();
        });
      });

      const m = currentMatchups[activeMatchupIdx];
      queueMicrotask(saveSession);
      const keys = teamKeysOf(m);
      const totals = keys.map(k => sumScore(m[k]));
      m.diff = Math.round((Math.max(...totals) - Math.min(...totals)) * 10) / 10;

      banner.classList.remove('hidden');
      banner.classList.add('flex');
      document.getElementById('diff-badge').textContent = `${m.diff.toFixed(1)}점 차`;
      document.getElementById('banner-totals').innerHTML = keys.map((k, i) =>
        `<span class="${TEAM_STYLE[k].color}">${isFourTeam(m) ? k : k === 'blue' ? '블루' : '레드'} ${totals[i].toFixed(1)}</span>`
      ).join(isFourTeam(m) ? '' : '<span class="text-slate-400">:</span>');
      rebalBtn.classList.toggle('hidden', !hasEditedSinceBalance);
      const levelOf = (r) => { const p = getPlayerById(r.id); return p ? getLaneLevel(p, r.lane) : 'ok'; };
      const avoided = keys.flatMap(k => m[k]).filter(r => levelOf(r) === 'avoid' && !(r.lane === 'SUP' && (batchConfirmed || drawnIds.has(r.id))));
      const avoidNote = document.getElementById('avoid-note');
      avoidNote.classList.toggle('hidden', avoided.length === 0);
      avoidNote.textContent = `비선호 배정 ${avoided.length}명: ${avoided.map(r => `${r.name}(${r.lane})`).join(', ')}`;
      const confirmBtn = document.getElementById('btn-confirm-matchup');
      const tossDone = isFourTeam(confirmedMatchup) || !!(confirmedMatchup && confirmedMatchup.toss && confirmedMatchup.toss.phase === 'done');
      const isConfirmed = m === confirmedMatchup;
      confirmBtn.disabled = batchConfirmed && (tossDone || !isConfirmed);
      confirmBtn.textContent = !batchConfirmed ? '팀 확정'
        : !isConfirmed ? `${currentMatchups.indexOf(confirmedMatchup) + 1}안 확정됨`
        : tossDone ? '확정됨' : '코인토스';

      const renderTeamCard = (teamKey, title, colorClass, borderClass, total, rows) => `
        <div class="rounded-2xl border ${borderClass} bg-[#0e152b] p-4 shadow-xl">
          <div class="flex items-center justify-between border-b border-[#1f2b50] pb-3">
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full ${TEAM_STYLE[teamKey].dot}"></span>
              <h3 class="text-sm font-black tracking-wide ${colorClass}">${title}</h3>
              ${m.toss && m.toss.phase === 'done' && m.toss.winnerSide === teamKey ? '<span class="rounded bg-amber-400/20 px-1.5 py-0.5 text-[12px] font-extrabold text-amber-300">코인토스 승</span>' : ''}
            </div>
            <div class="text-right">
              <div class="text-sm font-black text-white">총점 <span class="${colorClass}">${total.toFixed(1)}</span></div>
              <div class="text-[12px] text-slate-400">평균 ${(total / 5).toFixed(2)}</div>
            </div>
          </div>
          <div class="mt-3 space-y-2">
            ${rows.map(r => {
              const isPicked = swapPick && swapPick.team === teamKey && swapPick.lane === r.lane;
              return `
                <div data-swap-team="${teamKey}" data-swap-lane="${r.lane}" class="flex cursor-pointer items-center justify-between rounded-xl border ${isPicked ? 'border-amber-400 bg-amber-400/10' : 'border-[#1d2747] bg-[#131b36] hover:border-[#324478]'} px-3 py-2.5 transition">
                  <div class="flex items-center gap-2.5">
                    <span class="w-11 rounded-md bg-[#1d284a] py-0.5 text-center text-[12px] font-extrabold text-slate-300">${r.lane}</span>
                    <span class="text-sm font-bold text-white">${r.name}</span>
                    ${r.isEstimated ? '<span class="rounded bg-slate-700 px-1.5 py-0.5 text-[12px] font-bold text-amber-300">추정</span>' : ''}
                    ${levelOf(r) !== 'ok' ? `<span class="rounded px-1.5 py-0.5 text-[12px] font-extrabold ${LEVEL_CLASS[levelOf(r)].replace('line-through', '')}">${LEVEL_LABEL[levelOf(r)]}</span>` : ''}
                    ${mode !== 'free' && lockedLanes[r.id] === r.lane ? '<span class="rounded bg-amber-500/20 px-1 py-0.5 text-[12px] text-amber-300" title="포지션 고정">고정</span>' : ''}
                  </div>
                  <button data-edit-score-team="${teamKey}" data-edit-score-lane="${r.lane}" type="button" class="rounded-lg border border-[#334375] bg-[#0b1020] px-3 py-1.5 text-sm font-extrabold text-amber-300 hover:border-amber-400 hover:bg-amber-400/15 transition" title="클릭해 점수 수정">
                    ${r.score.toFixed(1)}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      board.innerHTML =
        keys.map((k, i) => renderTeamCard(k, TEAM_STYLE[k].title, TEAM_STYLE[k].color, TEAM_STYLE[k].border, totals[i], m[k])).join('');

      // Score Edit Modal Trigger
      board.querySelectorAll('[data-edit-score-team]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const team = btn.dataset.editScoreTeam;
          const lane = btn.dataset.editScoreLane;
          const row = m[team].find(x => x.lane === lane);
          if (!row) return;
          openScoreModal(row);
        });
      });

      // Manual Swap
      board.querySelectorAll('[data-swap-team]').forEach(card => {
        card.addEventListener('click', () => {
          const team = card.dataset.swapTeam;
          const lane = card.dataset.swapLane;
          if (!swapPick) {
            swapPick = { team, lane };
            renderMatchupBoard();
            return;
          }
          if (swapPick.team === team && swapPick.lane === lane) {
            swapPick = null;
            renderMatchupBoard();
            return;
          }
          const idxA = m[swapPick.team].findIndex(x => x.lane === swapPick.lane);
          const idxB = m[team].findIndex(x => x.lane === lane);
          const a = m[swapPick.team][idxA];
          const b = m[team][idxB];

          // Swap player identity & recalc score for new lane
          const pA = getPlayerById(a.id);
          const pB = getPlayerById(b.id);
          if (!pA || !pB) { swapPick = null; renderMatchupBoard(); showToast('티어표에서 삭제된 멤버입니다'); return; }
          const sA = getEffectiveScore(pA, lane);
          const sB = getEffectiveScore(pB, swapPick.lane);

          m[swapPick.team][idxA] = { ...b, lane: swapPick.lane, score: sB.score, isEstimated: sB.isEstimated };
          m[team][idxB] = { ...a, lane: lane, score: sA.score, isEstimated: sA.isEstimated };
          swapPick = null;
          renderMatchupBoard();
          showToast(`${a.name} ↔ ${b.name} 교체됨`);
        });
      });
    }

    // Score Edit Modal
    let editingRow = null;
    function openScoreModal(row) {
      editingRow = row;
      document.getElementById('score-modal-desc').textContent = `${row.name} (${row.lane}) 0~10점`;
      document.getElementById('score-modal-input').value = row.score.toFixed(1);
      document.getElementById('score-modal-save-db').checked = false;
      const modal = document.getElementById('score-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    const closeScoreModal = () => {
      const modal = document.getElementById('score-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      editingRow = null;
    };
    document.getElementById('score-modal-cancel').addEventListener('click', closeScoreModal);
    document.getElementById('score-modal-apply').addEventListener('click', () => {
      if (!editingRow) return;
      const val = Math.max(0, Math.min(10, Number(document.getElementById('score-modal-input').value)));
      if (Number.isNaN(val)) { showToast('0~10 사이 숫자를 입력하세요'); return; }
      editingRow.score = val;
      editingRow.isEstimated = false;
      sessionScoreOverrides[`${editingRow.id}:${editingRow.lane}`] = val;

      if (canEdit && document.getElementById('score-modal-save-db').checked) {
        const p = getPlayerById(editingRow.id);
        if (p) {
          p.scores[editingRow.lane] = val;
          savePlayers();
        }
      }
      hasEditedSinceBalance = true;
      const { name, lane } = editingRow;
      closeScoreModal();
      renderMatchupBoard();
      showToast(`${name} (${lane}) ${val.toFixed(1)}점`);
    });

    // Tier Editor Tab
    // 점수를 고치면 '자동' 라인 표시만 갱신한다 (입력 칸의 포커스 유지)
    function renderEditorLanes(p) {
      document.querySelectorAll(`[data-ed-main="${p.id}"]`).forEach(sel => {
        const k = sel.dataset.edKind;
        sel.options[0].textContent = `자동 ${LANES.find(l => defaultPrefs({ ...p, [k]: undefined })[l] === k) || ''}`;
      });
    }
    const hasEd = (v) => v !== null && v !== undefined;
    function renderEditor() {
      const q = document.getElementById('editor-search').value.trim().toLowerCase();
      const tbody = document.getElementById('editor-tbody');
      const filtered = players.filter(p => p.name.toLowerCase().includes(q));
      tbody.innerHTML = filtered.map(p => `
        <tr>
          <td class="sticky left-0 z-10 max-w-[110px] bg-[#11182f] py-1.5 pr-2 font-bold text-white">${p.name}</td>
          ${LANES.map(l => `
            <td class="px-0.5 py-1.5 text-center sm:px-1">
              ${canEdit ? `<input data-ed-id="${p.id}" data-ed-lane="${l}" type="number" step="0.5" min="0" max="10" value="${p.scores[l] !== null && p.scores[l] !== undefined ? p.scores[l] : ''}" aria-label="${p.name} ${l} 점수" placeholder="-" class="no-spin w-11 rounded-lg border border-[#2a3865] bg-[#0b1020] px-0.5 py-2 sm:w-16 text-center text-xs font-bold text-amber-300 placeholder-slate-600 focus:border-amber-400 focus:outline-none" />` : `<span class="text-xs font-bold ${hasEd(p.scores[l]) ? 'text-amber-300' : 'text-slate-500'}">${hasEd(p.scores[l]) ? Number(p.scores[l]).toFixed(1) : '-'}</span>`}
            </td>
          `).join('')}
          ${['main', 'sub'].map(k => `
            <td class="px-1 py-1.5">
              ${canEdit ? `<select data-ed-main="${p.id}" data-ed-kind="${k}" aria-label="${p.name} ${k === 'main' ? '주라인' : '부라인'}" class="w-28 rounded-lg border border-[#2a3865] bg-[#0b1020] px-1.5 py-2 text-xs font-bold ${p[k] ? (k === 'main' ? 'text-amber-300' : 'text-sky-300') : 'text-slate-400'}">
                <option value="">자동 ${LANES.find(l => defaultPrefs({ ...p, [k]: undefined })[l] === k) || ''}</option>
                ${LANES.map(l => `<option value="${l}" ${p[k] === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>` : `<span class="text-xs font-bold ${k === 'main' ? 'text-amber-300' : 'text-sky-300'}">${LANES.find(l => defaultPrefs(p)[l] === k) || '-'}</span>`}
            </td>`).join('')}
          <td class="py-1.5 pl-1 text-right">
            ${canEdit ? `<button data-del-id="${p.id}" type="button" class="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-[13px] font-bold text-rose-300 hover:bg-rose-500/20 transition">삭제</button>` : ''}
          </td>
        </tr>
      `).join('');

      tbody.querySelectorAll('[data-ed-id]').forEach(inp => {
        inp.addEventListener('change', () => {
          const p = getPlayerById(inp.dataset.edId);
          if (!p) return;
          const v = inp.value.trim();
          p.scores[inp.dataset.edLane] = v === '' ? null : Math.max(0, Math.min(10, Number(v)));
          savePlayers();
          updateSelectionUI();
          showToast(`${p.name} ${inp.dataset.edLane} 저장됨`);
          renderEditorLanes(p);
        });
      });

      tbody.querySelectorAll('[data-ed-main]').forEach(sel => {
        sel.addEventListener('change', () => {
          const p = getPlayerById(sel.dataset.edMain);
          if (!p) return;
          const kind = sel.dataset.edKind, other = kind === 'main' ? 'sub' : 'main';
          if (sel.value) p[kind] = sel.value; else delete p[kind];
          if (p[other] && p[other] === p[kind]) delete p[other];
          savePlayers();
          renderEditor();
          updateSelectionUI();
          document.querySelector(`[data-ed-main="${p.id}"][data-ed-kind="${kind}"]`)?.focus();
        });
      });

      tbody.querySelectorAll('[data-del-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.delId;
          const p = getPlayerById(id);
          if (!p) return;
          openConfirm('멤버 삭제', `${p.name}을(를) 모두의 티어표에서 삭제합니다`, () => {
            if (!canEdit) return;
            players = players.filter(x => x.id !== id);
            selectedIds.delete(id);
            delete lockedLanes[id];
            savePlayers();
            renderEditor();
            updateSelectionUI();
            showToast(`${p.name} 삭제됨`);
          });
        });
      });
    }

    document.getElementById('editor-search').addEventListener('input', renderEditor);
    document.getElementById('btn-add-player').addEventListener('click', () => {
      if (!canEdit) return;
      const name = cleanName(document.getElementById('new-player-name').value);
      if (!name) { showToast('이름을 입력하세요'); return; }
      players.unshift({ id: 'p_' + Date.now(), name, scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: null } });
      document.getElementById('new-player-name').value = '';
      savePlayers();
      renderEditor();
      updateSelectionUI();
      showToast(`${name} 추가됨`);
    });

    // Discord Formatting
    function buildDiscordTierText() {
      const lines = ['```', '========================================', '  롤 내전 티어표', '========================================'];
      LANES.forEach(l => {
        lines.push(`[${l}]`);
        const grouped = {};
        players.forEach(p => {
          const v = p.scores[l];
          if (v !== null && v !== undefined) {
            const k = Number(v).toFixed(1);
            if (!grouped[k]) grouped[k] = [];
            grouped[k].push(p.name);
          }
        });
        Object.keys(grouped).sort((a, b) => Number(b) - Number(a)).forEach(k => {
          lines.push(` ${k.padStart(4, ' ')} │ ${grouped[k].join(' ')}`);
        });
        lines.push('----------------------------------------');
      });
      lines.push('```');
      return lines.join('\n');
    }

    function buildDiscordMatchText() {
      if (!currentMatchups.length) return '팀 결과가 없습니다';
      const m = currentMatchups[activeMatchupIdx];
      const bar = '----------------------------------------';
      const lines = ['```', `롤 내전 ${m.diff.toFixed(1)}점 차`];
      teamKeysOf(m).forEach(k => {
        const { title, icon } = TEAM_STYLE[k];
        lines.push(bar, `${isFourTeam(m) ? '' : icon + ' '}${title} (총점 ${sumScore(m[k]).toFixed(1)})`,
          ...m[k].map(r => `  ${r.lane} │ ${r.name} (${r.score.toFixed(1)})`));
      });
      if (m.toss && m.toss.phase === 'done') lines.push(bar, `코인토스 승: ${TEAM_STYLE[m.toss.winnerSide].title} (진영 선택)`);
      lines.push('```');
      return lines.join('\n');
    }

    function renderDiscordPreview() {
      document.getElementById('discord-tier-preview').textContent = buildDiscordTierText();
    }

    document.getElementById('btn-copy-matchup').addEventListener('click', () => copyText(buildDiscordMatchText(), '복사됨'));
    document.getElementById('btn-copy-discord-match').addEventListener('click', () => copyText(buildDiscordMatchText(), '복사됨'));
    document.getElementById('btn-copy-discord-tier').addEventListener('click', () => copyText(buildDiscordTierText(), '복사됨'));

    document.getElementById('btn-reset-db').addEventListener('click', () => {
      openConfirm('처음 티어표로 복원', '모두의 티어표에서 수정한 점수와 추가한 멤버가 사라집니다. 되돌릴 수 없습니다', () => {
        if (!canEdit) return;
        players = JSON.parse(JSON.stringify(DEFAULT_PLAYERS));
        selectedIds.clear();
        lockedLanes = {};
        sessionScoreOverrides = {};
        lanePrefs = {};
        saveDaily(PREF_KEY, lanePrefs);
        savePlayers();
        renderEditor();
        updateSelectionUI();
        showToast('복원됨');
      });
    });

    // Share Code Export / Import
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const code = encodeShareCode(players);
      copyText(code, '복사됨');
    });

    const importModal = document.getElementById('import-modal');
    const closeImportModal = () => {
      importModal.classList.add('hidden');
      importModal.classList.remove('flex');
    };
    document.getElementById('btn-import-json').addEventListener('click', () => {
      document.getElementById('import-json-input').value = '';
      importModal.classList.remove('hidden');
      importModal.classList.add('flex');
    });
    document.getElementById('import-modal-close').addEventListener('click', closeImportModal);
    document.getElementById('import-modal-cancel').addEventListener('click', closeImportModal);
    importModal.addEventListener('click', (e) => {
      if (e.target.id === 'import-modal') closeImportModal();
    });
    document.getElementById('import-modal-apply').addEventListener('click', () => {
      if (!canEdit) return;
      const raw = document.getElementById('import-json-input').value.trim();
      if (!raw) {
        showToast('공유 코드를 붙여넣으세요');
        return;
      }
      try {
        const parsed = decodeShareCode(raw);
        players = cleanPlayers(parsed);
        selectedIds.clear();
        lockedLanes = {};
        sessionScoreOverrides = {};
        lanePrefs = {};
        saveDaily(PREF_KEY, lanePrefs);
        savePlayers();
        renderEditor();
        updateSelectionUI();
        closeImportModal();
        showToast(`${players.length}명 불러옴`);
      } catch (e) {
        showToast('공유 코드를 읽을 수 없습니다. 전체를 복사했는지 확인하세요');
      }
    });

    // Initial Render
    restoreSession();
    renderMatchupBoard();

    // Expose safe bridge for Firebase module script
    window.__getLolPlayers = () => (typeof players !== 'undefined' ? players : []);
    window.__setLolPlayers = (nextPlayers) => {
      players = cleanPlayers(nextPlayers);
    };
    window.__getDayKey = () => dayKey;
    window.__applySupportLog = (day, raw) => {
      if (day !== dayKey) return;
      supportLog = cleanSupportLog(raw);
      saveDaily(SUPPORT_KEY, supportLog);
      updateSelectionUI();
      renderMatchupBoard();
    };
    window.__savePlayersLocal = () => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(players)); } catch (e) {}
    };
    window.__onCloudSyncApplied = () => {
      if (typeof renderEditor === 'function') renderEditor();
      selectedIds = new Set([...selectedIds].filter(id => getPlayerById(id)));
      if (typeof updateSelectionUI === 'function') updateSelectionUI();
      if (typeof renderMatchupBoard === 'function') renderMatchupBoard();
    };

    // Esc: 열려 있는 창의 취소 버튼을 누른 것과 같다
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.isComposing) return;
      const open = [...document.querySelectorAll('[id$="-modal"]')].filter(m => !m.classList.contains('hidden')).pop();
      if (!open) return;
      const cancel = open.querySelector('[id$="-cancel"], #toss-later');
      if (cancel) cancel.click(); else open.classList.replace('flex', 'hidden');
    });
