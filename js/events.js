// Navigation, boutons du haut et raccourcis clavier

// Navigation helper
window.navigateTo = function (section) {
  switchSection(section);
};

// ===== EVENT LISTENERS =====
themeToggleBtn.addEventListener('click', toggleTheme);
focusModeBtn.addEventListener('click', toggleFocus);
secretsToggleBtn.addEventListener('click', toggleSecrets);

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    save();
    showToast('Sauvegarde effectuee');
  }
  if (e.key === 'z' && (e.ctrlKey || e.metaKey)) {
    const t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    e.preventDefault();
    undo();
  }
  if (e.key === 'Escape') {
    $('characterForm').reset();
    $('placeForm').reset();
    $('objectForm').reset();
    $('encyclopediaForm').reset();
    $('glossaryForm').reset();
    $('powerForm').reset();
    $('summonForm').reset();
    $('arcForm').reset();
    $('noteForm').reset();
    resetAllEditModes();
    editingNoteId = null;
  }
});
