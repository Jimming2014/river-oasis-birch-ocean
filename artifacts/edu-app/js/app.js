// ===== STATE =====
const state = {
  xp: 0,
  streak: 0,
  badges: [],
  lastPlayDate: null
};

// Load from localStorage
function loadState() {
  try {
    const saved = localStorage.getItem('eduplay_state');
    if (saved) {
      Object.assign(state, JSON.parse(saved));
    }
  } catch (e) {}
  updateUIStats();
  updateBadges();
}

function saveState() {
  localStorage.setItem('eduplay_state', JSON.stringify(state));
}

function addXP(amount, reason = '') {
  state.xp += amount;
  saveState();
  updateUIStats();
  showToast(`+${amount} XP ${reason}`);
  checkBadges();
}

function updateUIStats() {
  document.getElementById('xp-value').textContent = state.xp;
  document.getElementById('streak-value').textContent = state.streak;
}

function updateBadges() {
  const list = document.getElementById('badges-list');
  if (!list) return;
  const allBadges = [
    { id: 'first_code', emoji: '🐍', name: 'Coder đầu tiên' },
    { id: 'vocab_10', emoji: '📚', name: 'Học 10 từ' },
    { id: 'geo_5', emoji: '🗺️', name: 'Địa lý gia' },
    { id: 'streak_3', emoji: '🔥', name: '3 ngày liên tiếp' },
    { id: 'xp_100', emoji: '⭐', name: '100 XP' }
  ];
  list.innerHTML = allBadges.map(b => {
    const unlocked = state.badges.includes(b.id);
    return `<div class="badge ${unlocked ? 'unlocked' : 'locked'}" title="${b.name}">${unlocked ? b.emoji : '🔒'}</div>`;
  }).join('');
}

function checkBadges() {
  if (state.xp >= 100 && !state.badges.includes('xp_100')) {
    state.badges.push('xp_100');
    showToast('🏆 Huy hiệu mới: 100 XP!');
  }
  if (state.streak >= 3 && !state.badges.includes('streak_3')) {
    state.badges.push('streak_3');
    showToast('🏆 Huy hiệu mới: 3 ngày liên tiếp!');
  }
  saveState();
  updateBadges();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2500);
}

// Navigation
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById('screen-' + id);
  if (screen) screen.classList.add('active');

  // Init module if needed
  if (id === 'english') initEnglish();
  if (id === 'geo') initGeo();
  if (id === 'python') initPythonUI();
}

// Track daily streak
function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastPlayDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (state.lastPlayDate === yesterday.toDateString()) {
      state.streak += 1;
    } else {
      state.streak = 1;
    }
    state.lastPlayDate = today;
    saveState();
    updateUIStats();
  }
}

// Init
window.addEventListener('DOMContentLoaded', async () => {
  loadState();
  updateStreak();

  // Hide loading after short delay (Pyodide loads later)
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
  }, 800);
});

// PWA install prompt (basic)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});
