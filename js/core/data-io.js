// Export / import JSON

// ===== EXPORT / IMPORT =====
function exportData() {
  const data = { ...state, exportDate: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'scriptorium_' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  showToast('Grimoire exporte');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      recordHistory();
      state = { ...state, ...data };
      ['powers', 'summons', 'arcs'].forEach(k => { if (!Array.isArray(state[k])) state[k] = []; });
      if (!state.chapters || state.chapters.length === 0) {
        state.chapters = [{ id: 'ch1', title: 'Chapitre 1', notes: [] }];
      }
      currentChapterId = state.chapters[0].id;
      resetAllEditModes();
      save();
      renderAll();
      showToast('Grimoire importe');
    } catch (err) {
      showToast('Erreur d\'import');
    }
  };
  reader.readAsText(file);
  importInput.value = '';
}

exportBtn.addEventListener('click', exportData);
importBtn.addEventListener('click', () => importInput.click());
importInput.addEventListener('change', e => {
  if (e.target.files[0]) importData(e.target.files[0]);
});
undoBtn.addEventListener('click', undo);
searchInput.addEventListener('input', renderAll);
