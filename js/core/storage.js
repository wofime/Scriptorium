// Utilitaires, sauvegarde localStorage, historique (annuler), toast

// ===== UTILITIES =====
const escapeHtml = t => {
  const d = document.createElement('div');
  d.textContent = t || '';
  return d.innerHTML;
};
const formatDate = iso => new Date(iso).toLocaleDateString('fr-FR', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
});
const countWords = t => (t || '').trim().split(/\s+/).filter(w => w.length > 0).length;
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      ['powers', 'summons', 'arcs'].forEach(k => { if (!Array.isArray(state[k])) state[k] = []; });
      if (!state.chapters || state.chapters.length === 0) {
        state.chapters = [{ id: 'ch1', title: 'Chapitre 1', notes: [] }];
      }
      currentChapterId = state.chapters[0].id;
    } catch (e) {
      console.error(e);
    }
  }
  const theme = localStorage.getItem('scriptorium_theme');
  if (theme) {
    document.body.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }
}

function recordHistory() {
  history.push(JSON.stringify(state));
  if (history.length > 30) history.shift();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function undo() {
  if (history.length === 0) {
    showToast('Rien a annuler');
    return;
  }
  const prevState = history.pop();
  state = JSON.parse(prevState);
  ['powers', 'summons', 'arcs'].forEach(k => { if (!Array.isArray(state[k])) state[k] = []; });
  if (!state.chapters || state.chapters.length === 0) {
    state.chapters = [{ id: 'ch1', title: 'Chapitre 1', notes: [] }];
  }
  if (!state.chapters.some(c => c.id === currentChapterId)) currentChapterId = state.chapters[0].id;
  save();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  resetAllEditModes();
  renderAll();
  showToast('Action annulee');
}

function showToast(msg) {
  toastMessage.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}
