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
        return { id: String(p.id ?? '').replace(/[^\w-]/g, '') || `p_${idx}`, name: cleanName(p.name), scores };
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
    let swapPick = null; // { team: 'blue'|'red', lane: 'TOP' }
    let hasEditedSinceBalance = false;

    function savePlayers() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
      } catch (e) {}
      if (typeof window.__pushPlayersToCloud === 'function') {
        window.__pushPlayersToCloud();
      }
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2400);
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
        })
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
          const [id, name, arr] = item;
          const scores = {};
          LANES.forEach((l, i) => {
            const v = Array.isArray(arr) ? arr[i] : null;
            scores[l] = (v === null || v === undefined || Number.isNaN(Number(v))) ? null : Number(v);
          });
          return {
            id: id || `p_${Date.now()}_${idx}`,
            name: String(name || ''),
            scores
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

    function getPlayerById(id) {
      return players.find(p => p.id === id);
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
            ? 'tab-btn rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow transition sm:text-sm'
            : 'tab-btn rounded-lg px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white transition sm:text-sm';
        });
        document.getElementById('tab-balancer').classList.toggle('hidden', target !== 'balancer');
        document.getElementById('tab-editor').classList.toggle('hidden', target !== 'editor');
        document.getElementById('tab-discord').classList.toggle('hidden', target !== 'discord');
        if (target === 'editor') renderEditor();
        if (target === 'discord') renderDiscordPreview();
      });
    });

    // Mode Buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach(b => {
          b.className = b === btn
            ? 'mode-btn rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white transition'
            : 'mode-btn rounded-lg px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white transition';
        });
        updateSelectionUI();
      });
    });

    // Pool Rendering
    function renderPool() {
      const q = document.getElementById('player-search').value.trim().toLowerCase();
      const list = document.getElementById('player-pool-list');
      const filtered = players.filter(p => p.name.toLowerCase().includes(q));
      list.innerHTML = filtered.map(p => {
        const isSel = selectedIds.has(p.id);
        const badges = LANES.filter(l => p.scores[l] !== null && p.scores[l] !== undefined)
          .map(l => `<span class="rounded bg-[#1a2444] px-1.5 py-0.5 text-[10px] font-bold text-slate-300">${l} ${Number(p.scores[l]).toFixed(1)}</span>`)
          .join('');
        return `
          <div class="flex items-center justify-between gap-2 rounded-xl border ${isSel ? 'border-blue-500/60 bg-blue-500/10' : 'border-[#202c50] bg-[#0e152b]'} px-3 py-2 transition">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full ${isSel ? 'bg-blue-400' : 'bg-slate-600'}"></span>
                <span class="truncate text-xs font-bold text-white">${p.name}</span>
              </div>
              <div class="mt-1 flex flex-wrap gap-1">${badges || '<span class="text-[10px] text-slate-500">미등록</span>'}</div>
            </div>
            <button data-toggle-id="${p.id}" type="button" class="shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${isSel ? 'bg-blue-600 text-white' : 'bg-[#1a2444] text-slate-300 hover:bg-[#243260]'}">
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
            if (selectedIds.size >= 10) {
              showToast('최대 10명까지 선택할 수 있습니다.');
              return;
            }
            selectedIds.add(id);
          }
          updateSelectionUI();
        });
      });
    }

    function updateSelectionUI() {
      const count = selectedIds.size;
      document.getElementById('selected-count-badge').textContent = `${count} / 10명`;
      document.getElementById('selected-count-inline').textContent = `${count}`;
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
          <select data-lock-id="${p.id}" class="rounded-md border border-[#2f3f72] bg-[#0b1020] px-1.5 py-0.5 text-[11px] font-bold text-amber-300 focus:outline-none">
            <option value="" ${!locked ? 'selected' : ''}>자유 (Auto)</option>
            ${LANES.map(l => `<option value="${l}" ${locked === l ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        ` : '';
        return `
          <div class="inline-flex items-center gap-1.5 rounded-xl border border-[#2a3865] bg-[#0e152b] px-2.5 py-1.5 text-xs font-bold text-white">
            <span>${p.name}</span>
            ${selectHtml}
            <button data-remove-id="${p.id}" type="button" class="text-slate-400 hover:text-rose-400 transition">✕</button>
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

      // Warnings
      const overflowLanes = LANES.filter(l => laneCounts[l] > 2);
      if (overflowLanes.length > 0) {
        warnEl.textContent = `경고: ${overflowLanes.join(', ')} 라인에 2명 초과 고정되었습니다. (라인당 최대 2명)`;
        warnEl.classList.remove('hidden');
      } else {
        warnEl.classList.add('hidden');
      }

      if (mode === 'hybrid') {
        hintEl.textContent = `원하는 멤버만 고정하세요 (${lockedCount}명 고정 · 나머지 자동)`;
        resetLocksBtn.classList.toggle('hidden', lockedCount === 0);
      } else if (mode === 'fixed') {
        hintEl.textContent = `모든 멤버의 라인을 지정하세요 (${lockedCount}/10명 지정)`;
        resetLocksBtn.classList.toggle('hidden', lockedCount === 0);
      } else {
        hintEl.textContent = '';
        resetLocksBtn.classList.add('hidden');
      }

      const fixedInvalid = mode === 'fixed' && (lockedCount !== 10 || LANES.some(l => laneCounts[l] !== 2));
      balanceBtn.disabled = count !== 10 || overflowLanes.length > 0 || fixedInvalid;
    }

    document.getElementById('player-search').addEventListener('input', renderPool);
    document.getElementById('btn-clear-selection').addEventListener('click', () => {
      selectedIds.clear();
      lockedLanes = {};
      updateSelectionUI();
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
      selectedIds = new Set(shuffled.map(p => p.id));
      lockedLanes = {};
      updateSelectionUI();
      showToast('무작위 10명이 선택되었습니다.');
    });

    // Add Guest
    document.getElementById('btn-add-guest').addEventListener('click', () => {
      const name = cleanName(document.getElementById('guest-name').value);
      if (!name) { showToast('용병 이름을 입력해 주세요.'); return; }
      const scores = {};
      LANES.forEach(l => {
        const v = document.getElementById(`guest-${l}`).value;
        scores[l] = v === '' ? null : Number(v);
      });
      const newP = { id: 'g_' + Date.now(), name, scores };
      players.push(newP);
      if (selectedIds.size < 10) selectedIds.add(newP.id);
      savePlayers();
      document.getElementById('guest-name').value = '';
      LANES.forEach(l => document.getElementById(`guest-${l}`).value = '');
      updateSelectionUI();
      showToast(`${name}님이 추가되었습니다.`);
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
            <span class="ml-1.5 rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-bold text-blue-300">${m.lane}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] text-slate-400">추정 ${m.est.toFixed(1)}</span>
            <input data-missing-idx="${idx}" type="number" step="0.5" min="0" max="10" value="${m.est.toFixed(1)}" class="w-20 rounded-lg border border-[#334375] bg-[#121930] px-2 py-1 text-center text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none" />
          </div>
        </div>
      `).join('');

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
        const saveDb = document.getElementById('missing-save-db').checked;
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

    // Balancing Algorithm (Monte Carlo + Local Optimization)
    function buildValidAssignment(selectedList) {
      const slots = { TOP: [], JGL: [], MID: [], ADC: [], SUP: [] };
      const freePlayers = [];
      selectedList.forEach(p => {
        if (mode !== 'free' && lockedLanes[p.id]) {
          slots[lockedLanes[p.id]].push(p);
        } else {
          freePlayers.push(p);
        }
      });

      const openLanes = [];
      LANES.forEach(l => {
        while (slots[l].length + openLanes.filter(x => x === l).length < 2) {
          openLanes.push(l);
        }
      });

      // Shuffle free players
      const shuffledFree = [...freePlayers].sort(() => Math.random() - 0.5);
      openLanes.forEach((l, i) => {
        if (shuffledFree[i]) slots[l].push(shuffledFree[i]);
      });

      const blue = [];
      const red = [];
      LANES.forEach(l => {
        const pair = slots[l];
        const flip = Math.random() < 0.5;
        const pB = flip ? pair[0] : pair[1];
        const pR = flip ? pair[1] : pair[0];
        const sB = getEffectiveScore(pB, l);
        const sR = getEffectiveScore(pR, l);
        blue.push({ id: pB.id, name: pB.name, lane: l, score: sB.score, isEstimated: sB.isEstimated, isLocked: mode !== 'free' && lockedLanes[pB.id] === l });
        red.push({ id: pR.id, name: pR.name, lane: l, score: sR.score, isEstimated: sR.isEstimated, isLocked: mode !== 'free' && lockedLanes[pR.id] === l });
      });

      const bTotal = blue.reduce((s, x) => s + x.score, 0);
      const rTotal = red.reduce((s, x) => s + x.score, 0);
      const estPenalty = [...blue, ...red].filter(x => x.isEstimated).length * 0.15;
      return {
        blue,
        red,
        blueTotal: Math.round(bTotal * 10) / 10,
        redTotal: Math.round(rTotal * 10) / 10,
        diff: Math.round(Math.abs(bTotal - rTotal) * 10) / 10,
        rankScore: Math.abs(bTotal - rTotal) + estPenalty
      };
    }

    function runBalancing() {
      const selectedList = Array.from(selectedIds).map(id => getPlayerById(id)).filter(Boolean);
      if (selectedList.length !== 10) return;

      const results = [];
      const seenKeys = new Set();
      const iterations = 1200;
      for (let i = 0; i < iterations; i++) {
        const cand = buildValidAssignment(selectedList);
        const sig = cand.blue.map(x => `${x.lane}:${x.id}`).join('|');
        if (!seenKeys.has(sig)) {
          seenKeys.add(sig);
          results.push(cand);
        }
      }
      results.sort((a, b) => a.rankScore - b.rankScore);
      currentMatchups = results.slice(0, 4);
      activeMatchupIdx = 0;
      swapPick = null;
      hasEditedSinceBalance = false;
      renderMatchupBoard();
      showToast('최적 밸런스 조합을 찾았습니다!');
    }

    document.getElementById('btn-balance').addEventListener('click', () => {
      const missing = getMissingPairsForSelected();
      if (missing.length > 0) {
        openMissingScoreModal(missing);
      } else {
        runBalancing();
      }
    });

    document.getElementById('btn-rebalance-edited').addEventListener('click', () => {
      runBalancing();
    });

    function renderMatchupBoard() {
      const board = document.getElementById('matchup-board');
      const candBar = document.getElementById('candidate-bar');
      const candBtns = document.getElementById('candidate-buttons');
      const banner = document.getElementById('balance-summary-banner');
      const rebalBtn = document.getElementById('btn-rebalance-edited');

      if (!currentMatchups.length) {
        candBar.classList.add('hidden');
        banner.classList.add('hidden');
        board.innerHTML = `
          <div class="col-span-full rounded-2xl border border-dashed border-[#2a3865] bg-[#0e152b]/60 p-10 text-center">
            <p class="text-sm font-bold text-slate-300">왼쪽에서 10명을 선택하고 <span class="text-amber-300">최적 밸런스 조합 찾기</span>를 눌러주세요.</p>
            <p class="mt-1 text-xs text-slate-500">포지션 자유 · 일부 고정(혼합) · 포지션 지정 모드를 모두 지원합니다.</p>
          </div>
        `;
        return;
      }

      candBar.classList.remove('hidden');
      candBar.classList.add('flex');
      candBtns.innerHTML = currentMatchups.map((m, idx) => `
        <button data-cand-idx="${idx}" type="button" class="rounded-full px-3 py-1 text-xs font-extrabold transition ${idx === activeMatchupIdx ? 'bg-amber-400 text-slate-950' : 'border border-[#2a3865] bg-[#182242] text-slate-300 hover:bg-[#22305a]'}">
          ${idx + 1}안 (±${m.diff.toFixed(1)})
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
      m.blueTotal = Math.round(m.blue.reduce((s, x) => s + x.score, 0) * 10) / 10;
      m.redTotal = Math.round(m.red.reduce((s, x) => s + x.score, 0) * 10) / 10;
      m.diff = Math.round(Math.abs(m.blueTotal - m.redTotal) * 10) / 10;

      banner.classList.remove('hidden');
      banner.classList.add('flex');
      document.getElementById('diff-badge').textContent = `±${m.diff.toFixed(1)} ${m.diff <= 0.5 ? '황금 밸런스' : m.diff <= 1.5 ? '양호' : '조정 권장'}`;
      document.getElementById('banner-blue-total').textContent = m.blueTotal.toFixed(1);
      document.getElementById('banner-red-total').textContent = m.redTotal.toFixed(1);
      rebalBtn.classList.toggle('hidden', !hasEditedSinceBalance);

      const renderTeamCard = (teamKey, title, colorClass, borderClass, total, rows) => `
        <div class="rounded-2xl border ${borderClass} bg-[#0e152b] p-4 shadow-xl">
          <div class="flex items-center justify-between border-b border-[#1f2b50] pb-3">
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full ${teamKey === 'blue' ? 'bg-sky-400' : 'bg-rose-400'}"></span>
              <h3 class="text-sm font-black tracking-wide ${colorClass}">${title}</h3>
            </div>
            <div class="text-right">
              <div class="text-sm font-black text-white">총점 <span class="${colorClass}">${total.toFixed(1)}</span></div>
              <div class="text-[10px] text-slate-400">평균 ${(total / 5).toFixed(2)}</div>
            </div>
          </div>
          <div class="mt-3 space-y-2">
            ${rows.map(r => {
              const isPicked = swapPick && swapPick.team === teamKey && swapPick.lane === r.lane;
              return `
                <div data-swap-team="${teamKey}" data-swap-lane="${r.lane}" class="flex cursor-pointer items-center justify-between rounded-xl border ${isPicked ? 'border-amber-400 bg-amber-400/10' : 'border-[#1d2747] bg-[#131b36] hover:border-[#324478]'} px-3 py-2.5 transition">
                  <div class="flex items-center gap-2.5">
                    <span class="w-10 rounded-md bg-[#1d284a] py-0.5 text-center text-[10px] font-extrabold text-slate-300">${r.lane}</span>
                    <span class="text-xs font-bold text-white">${r.name}</span>
                    ${r.isEstimated ? '<span class="rounded bg-slate-700 px-1.5 py-0.5 text-[9px] font-bold text-amber-300">추정</span>' : ''}
                    ${r.isLocked ? '<span class="rounded bg-amber-500/20 px-1 py-0.5 text-[9px] text-amber-300" title="포지션 고정">🔒</span>' : ''}
                  </div>
                  <button data-edit-score-team="${teamKey}" data-edit-score-lane="${r.lane}" type="button" class="rounded-lg border border-[#334375] bg-[#0b1020] px-2.5 py-1 text-xs font-extrabold text-amber-300 hover:border-amber-400 hover:bg-amber-400/15 transition" title="클릭해 점수 수정">
                    ${r.score.toFixed(1)}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      board.innerHTML =
        renderTeamCard('blue', 'BLUE TEAM', 'text-sky-400', 'border-sky-500/30', m.blueTotal, m.blue) +
        renderTeamCard('red', 'RED TEAM', 'text-rose-400', 'border-rose-500/30', m.redTotal, m.red);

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
          const sA = getEffectiveScore(pA, lane);
          const sB = getEffectiveScore(pB, swapPick.lane);

          m[swapPick.team][idxA] = { ...b, lane: swapPick.lane, score: sB.score, isEstimated: sB.isEstimated };
          m[team][idxB] = { ...a, lane: lane, score: sA.score, isEstimated: sA.isEstimated };
          swapPick = null;
          renderMatchupBoard();
          showToast(`${a.name} ↔ ${b.name} 스왑 완료!`);
        });
      });
    }

    // Score Edit Modal
    let editingRow = null;
    function openScoreModal(row) {
      editingRow = row;
      document.getElementById('score-modal-desc').textContent = `${row.name} (${row.lane})의 점수를 입력하세요 (0~10, 0.5 단위 권장)`;
      document.getElementById('score-modal-input').value = row.score.toFixed(1);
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
      if (Number.isNaN(val)) { showToast('올바른 숫자를 입력해 주세요.'); return; }
      editingRow.score = val;
      editingRow.isEstimated = false;
      sessionScoreOverrides[`${editingRow.id}:${editingRow.lane}`] = val;

      if (document.getElementById('score-modal-save-db').checked) {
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
      showToast(`${name} (${lane}) 점수가 ${val.toFixed(1)}점으로 반영되었습니다.`);
    });

    // Tier Editor Tab
    function renderEditor() {
      const q = document.getElementById('editor-search').value.trim().toLowerCase();
      const tbody = document.getElementById('editor-tbody');
      const filtered = players.filter(p => p.name.toLowerCase().includes(q));
      tbody.innerHTML = filtered.map(p => `
        <tr class="hover:bg-[#17203d]/60">
          <td class="px-3 py-2 font-bold text-white">${p.name}</td>
          ${LANES.map(l => `
            <td class="px-2 py-1.5 text-center">
              <input data-ed-id="${p.id}" data-ed-lane="${l}" type="number" step="0.5" min="0" max="10" value="${p.scores[l] !== null && p.scores[l] !== undefined ? p.scores[l] : ''}" placeholder="-" class="w-16 rounded-lg border border-[#2a3865] bg-[#0b1020] px-1.5 py-1 text-center text-xs font-bold text-amber-300 placeholder-slate-600 focus:border-amber-400 focus:outline-none" />
            </td>
          `).join('')}
          <td class="px-3 py-2 text-right">
            <button data-del-id="${p.id}" type="button" class="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-bold text-rose-300 hover:bg-rose-500/20 transition">삭제</button>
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
          showToast(`${p.name} (${inp.dataset.edLane}) 점수가 저장되었습니다.`);
        });
      });

      tbody.querySelectorAll('[data-del-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.delId;
          const p = getPlayerById(id);
          if (!p) return;
          openConfirm('멤버 삭제', `${p.name}님을 티어표에서 삭제할까요?`, () => {
            players = players.filter(x => x.id !== id);
            selectedIds.delete(id);
            delete lockedLanes[id];
            savePlayers();
            renderEditor();
            updateSelectionUI();
            showToast(`${p.name}님이 삭제되었습니다.`);
          });
        });
      });
    }

    document.getElementById('editor-search').addEventListener('input', renderEditor);
    document.getElementById('btn-add-player').addEventListener('click', () => {
      const name = cleanName(document.getElementById('new-player-name').value);
      if (!name) { showToast('추가할 멤버 이름을 입력해 주세요.'); return; }
      players.unshift({ id: 'p_' + Date.now(), name, scores: { TOP: null, JGL: null, MID: null, ADC: null, SUP: null } });
      document.getElementById('new-player-name').value = '';
      savePlayers();
      renderEditor();
      updateSelectionUI();
      showToast(`${name}님이 추가되었습니다.`);
    });

    // Discord Formatting
    function buildDiscordTierText() {
      const lines = ['```', '========================================', '  🏆 롤 내전 포지션별 티어표 (0~10점)', '========================================'];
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
      if (!currentMatchups.length) return '아직 생성된 팀 밸런스 결과가 없습니다.';
      const m = currentMatchups[activeMatchupIdx];
      const lines = [
        '```',
        `🏆 롤 내전 5대5 매칭 결과 (차이 ±${m.diff.toFixed(1)})`,
        '----------------------------------------',
        `🔵 BLUE TEAM (총점 ${m.blueTotal.toFixed(1)})`,
        ...m.blue.map(r => `  ${r.lane} │ ${r.name} (${r.score.toFixed(1)})`),
        '----------------------------------------',
        `🔴 RED TEAM (총점 ${m.redTotal.toFixed(1)})`,
        ...m.red.map(r => `  ${r.lane} │ ${r.name} (${r.score.toFixed(1)})`),
        '```'
      ];
      return lines.join('\n');
    }

    function renderDiscordPreview() {
      document.getElementById('discord-tier-preview').textContent = buildDiscordTierText();
    }

    document.getElementById('btn-copy-matchup').addEventListener('click', () => copyText(buildDiscordMatchText(), '매칭 결과가 디스코드 형식으로 복사되었습니다!'));
    document.getElementById('btn-copy-discord-match').addEventListener('click', () => copyText(buildDiscordMatchText(), '매칭 결과가 복사되었습니다!'));
    document.getElementById('btn-copy-discord-tier').addEventListener('click', () => copyText(buildDiscordTierText(), '티어표가 디스코드 형식으로 복사되었습니다!'));

    document.getElementById('btn-reset-db').addEventListener('click', () => {
      openConfirm('초기 티어표 복원', '수정한 모든 점수와 추가한 멤버가 초기화되고 기본 0~10점 티어표로 복원됩니다. 계속할까요?', () => {
        players = JSON.parse(JSON.stringify(DEFAULT_PLAYERS));
        selectedIds.clear();
        lockedLanes = {};
        sessionScoreOverrides = {};
        savePlayers();
        renderEditor();
        updateSelectionUI();
        showToast('초기 티어표로 복원되었습니다.');
      });
    });

    // Share Code Export / Import
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const code = encodeShareCode(players);
      copyText(code, `압축 공유 코드가 복사되었습니다! (${code.length}자)`);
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
      const raw = document.getElementById('import-json-input').value.trim();
      if (!raw) {
        showToast('공유 코드를 붙여넣어 주세요.');
        return;
      }
      try {
        const parsed = decodeShareCode(raw);
        players = cleanPlayers(parsed);
        selectedIds.clear();
        lockedLanes = {};
        sessionScoreOverrides = {};
        savePlayers();
        renderEditor();
        updateSelectionUI();
        closeImportModal();
        showToast(`총 ${players.length}명의 티어표를 성공적으로 불러왔습니다!`);
      } catch (e) {
        showToast('올바른 공유 코드가 아닙니다. 다시 확인해 주세요.');
      }
    });

    // Initial Render
    updateSelectionUI();
    renderMatchupBoard();

    // Expose safe bridge for Firebase module script
    window.__getLolPlayers = () => (typeof players !== 'undefined' ? players : []);
    window.__setLolPlayers = (nextPlayers) => {
      players = cleanPlayers(nextPlayers);
    };
    window.__savePlayersLocal = () => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(players)); } catch (e) {}
    };
    window.__onCloudSyncApplied = () => {
      if (typeof renderEditor === 'function') renderEditor();
      if (typeof updateSelectionUI === 'function') updateSelectionUI();
      if (typeof renderMatchupBoard === 'function') renderMatchupBoard();
    };
