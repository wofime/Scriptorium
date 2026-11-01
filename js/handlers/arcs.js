// Formulaire arcs, selection de chapitre

// Arcs
$('arcForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingArcId;
  const arc = {
    id: editingArcId || generateId(),
    title: $('arcTitle').value.trim(),
    description: $('arcDescription').value.trim()
  };
  if (wasEditing) {
    const idx = state.arcs.findIndex(a => a.id === editingArcId);
    if (idx !== -1) state.arcs[idx] = arc;
  } else {
    state.arcs.push(arc);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Arc modifie' : 'Arc ajoute');
});
$('cancelArcEditBtn').addEventListener('click', () => {
  $('arcForm').reset();
  resetAllEditModes();
});
window.editArc = function (id) {
  const a = state.arcs.find(a => a.id === id);
  if (!a) return;
  editingArcId = id;
  $('arcTitle').value = a.title || '';
  $('arcDescription').value = a.description || '';
  $('arcFormTitle').textContent = 'Modifier l\'arc';
  $('cancelArcEditBtn').style.display = 'inline-flex';
  $('arcFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteArc = function (id) {
  if (confirm('Supprimer cet arc ?')) {
    recordHistory();
    state.arcs = state.arcs.filter(a => a.id !== id);
    state.characters.forEach(c => { if (c.arcIds) c.arcIds = c.arcIds.filter(i => i !== id); });
    state.objects.forEach(o => { if (o.arcIds) o.arcIds = o.arcIds.filter(i => i !== id); });
    state.chapters.forEach(ch => { if (ch.arcId === id) ch.arcId = null; });
    save();
    renderAll();
    showToast('Arc supprime');
  }
};
window.selectChapter = function (id) {
  currentChapterId = id;
  renderChapters();
  renderNotes();
  $('noteFormContainer').scrollIntoView({ behavior: 'smooth' });
};
$('chapterArc').addEventListener('change', e => {
  const chapter = state.chapters.find(c => c.id === currentChapterId);
  if (!chapter) return;
  recordHistory();
  chapter.arcId = e.target.value || null;
  save();
  renderArcs();
  renderChapters();
});
