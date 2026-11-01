// Formulaire glossaire

// Glossary
$('glossaryForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingGlossaryId;
  const term = {
    id: editingGlossaryId || generateId(),
    term: $('glossaryTerm').value.trim(),
    category: $('glossaryCat').value,
    definition: $('glossaryDef').value.trim()
  };
  if (editingGlossaryId) {
    const idx = state.glossary.findIndex(g => g.id === editingGlossaryId);
    if (idx !== -1) state.glossary[idx] = term;
  } else {
    state.glossary.push(term);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Terme modifie' : 'Terme ajoute');
});
$('cancelGlossaryEditBtn').addEventListener('click', () => {
  $('glossaryForm').reset();
  resetAllEditModes();
});
window.editGlossary = function (id) {
  const g = state.glossary.find(gl => gl.id === id);
  if (!g) return;
  editingGlossaryId = id;
  $('glossaryTerm').value = g.term || '';
  $('glossaryCat').value = g.category || 'Langue';
  $('glossaryDef').value = g.definition || '';
  $('glossaryFormTitle').textContent = 'Modifier le terme';
  $('cancelGlossaryEditBtn').style.display = 'inline-flex';
  $('glossaryFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteGlossary = function (id) {
  if (confirm('Supprimer ce terme ?')) {
    recordHistory();
    state.glossary = state.glossary.filter(g => g.id !== id);
    save();
    renderAll();
    showToast('Terme supprime');
  }
};
