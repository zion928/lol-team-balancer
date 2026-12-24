import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc, onSnapshot, deleteField } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const setSyncBadge = (state, text) => window.__syncState(state, text);

const initRealtimeSync = async () => {
  if (typeof firebaseConfig === 'undefined' || !firebaseConfig.apiKey) {
    setSyncBadge('error', '로컬 모드');
    return;
  }

  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    await signInAnonymously(auth);

    const user = auth.currentUser;
    if (!user) {
      setSyncBadge('error', '인증 실패');
      return;
    }

    const sharedDocRef = doc(db, 'lol_tier_board', 'shared_players');
    let isApplyingRemote = false;

    const pushPlayersToCloud = async (data) => {
      if (!auth.currentUser || !Array.isArray(data)) return;
      try {
        await setDoc(sharedDocRef, {
          players: JSON.stringify(data),
          updatedAt: Date.now(),
          updatedBy: auth.currentUser.uid
        });
      } catch (err) {
        console.error('Cloud sync write error:', err);
        setSyncBadge('error', '저장 실패');
      }
    };

    const getPlayersSafe = () => (typeof window.__getLolPlayers === 'function' ? window.__getLolPlayers() : []);
    const originalSavePlayersLocal = typeof window.__savePlayersLocal === 'function' ? window.__savePlayersLocal : null;

    window.__pushPlayersToCloud = () => {
      if (!isApplyingRemote) {
        pushPlayersToCloud(getPlayersSafe());
      }
    };

    onSnapshot(
      sharedDocRef,
      (snap) => {
        const currentPlayers = getPlayersSafe();
        if (!snap.exists()) {
          if (currentPlayers.length > 0) {
            pushPlayersToCloud(currentPlayers);
          }
          setSyncBadge('connected', '실시간 동기화 중');
          return;
        }
        const data = snap.data();
        if (data && data.players) {
          try {
            const remotePlayers = JSON.parse(data.players);
            if (Array.isArray(remotePlayers) && remotePlayers.length > 0) {
              const localJson = JSON.stringify(currentPlayers);
              if (localJson !== data.players) {
                isApplyingRemote = true;
                if (typeof window.__setLolPlayers === 'function') {
                  window.__setLolPlayers(remotePlayers);
                }
                if (originalSavePlayersLocal) originalSavePlayersLocal();
                if (typeof window.__onCloudSyncApplied === 'function') {
                  window.__onCloudSyncApplied();
                }
                isApplyingRemote = false;
              }
            }
          } catch (parseErr) {
            console.error('Failed to parse remote players:', parseErr);
          }
        }
        setSyncBadge('connected', '실시간 동기화 중');
      },
      (error) => {
        console.error('Firestore onSnapshot error:', error);
        setSyncBadge('error', '동기화 오류');
      }
    );

    // 오늘 서폿 기록 (날짜별 문서)
    const supportRef = (day) => doc(db, 'lol_support_log', day);
    window.__pushSupportToCloud = async (day, changes) => {
      const patch = {};
      Object.entries(changes).forEach(([id, v]) => { patch[id] = v || deleteField(); });
      try {
        await setDoc(supportRef(day), { players: patch, updatedAt: Date.now(), updatedBy: auth.currentUser.uid }, { merge: true });
      } catch (err) {
        console.error('Support log write error:', err);
        setSyncBadge('error', '저장 실패');
      }
    };
    let stopSupport = null;
    window.__subscribeSupport = (day) => {
      if (stopSupport) stopSupport();
      stopSupport = onSnapshot(supportRef(day),
        (snap) => window.__applySupportLog(day, snap.exists() ? snap.data().players : {}),
        (error) => {
          console.error('Support log read error:', error);
          setSyncBadge('error', '서폿 기록 오류');
        });
    };
    window.__subscribeSupport(window.__getDayKey());
  } catch (err) {
    console.error('Realtime sync init error:', err);
    setSyncBadge('error', '오프라인 모드');
  }
};

initRealtimeSync();
  
