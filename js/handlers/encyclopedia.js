// Formulaire encyclopedie

// Encyclopedia
$('encyclopediaForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingEncyclopediaId;
  const entry = {
    id: editingEncyclopediaId || generateId(),
    title: $('encyTitle').value.trim(),
    category: $('encyCategory').value,
    description: $('encyDescription').value.trim(),
    secret: $('encySecret').value.trim()
  };
  if (editingEncyclopediaId) {
    const idx = state.encyclopedia.findIndex(e => e.id === editingEncyclopediaId);
    if (idx !== -1) state.encyclopedia[idx] = entry;
  } else {
    state.encyclopedia.push(entry);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Fiche modifiee' : 'Fiche ajoutee');
});
$('cancelEncyEditBtn').addEventListener('click', () => {
  $('encyclopediaForm').reset();
  resetAllEditModes();
});
window.editEncyclopedia = function (id) {
  const e = state.encyclopedia.find(en => en.id === id);
  if (!e) return;
  editingEncyclopediaId = id;
  $('encyTitle').value = e.title || '';
  $('encyCategory').value = e.category || 'race';
  $('encyDescription').value = e.description || '';
  $('encySecret').value = e.secret || '';
  $('encyclopediaFormTitle').textContent = 'Modifier la fiche';
  $('cancelEncyEditBtn').style.display = 'inline-flex';
  $('encyclopediaFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteEncyclopedia = function (id) {
  if (confirm('Supprimer cette fiche ?')) {
    recordHistory();
    state.encyclopedia = state.encyclopedia.filter(e => e.id !== id);
    save();
    renderAll();
    showToast('Fiche supprimee');
  }
};
