// Formulaire notes

// Notes
$('noteForm').addEventListener('submit', e => {
  e.preventDefault();
  const chapter = state.chapters.find(c => c.id === currentChapterId);
  if (!chapter) return;
  recordHistory();
  const wasEditing = !!editingNoteId;
  const note = {
    id: editingNoteId || generateId(),
    text: $('noteText').value.trim(),
    category: $('noteCategory').value,
    secret: $('noteSecret').value.trim(),
    date: editingNoteId
      ? (chapter.notes.find(n => n.id === editingNoteId)?.date || new Date().toISOString())
      : new Date().toISOString()
  };
  if (editingNoteId) {
    const idx = chapter.notes.findIndex(n => n.id === editingNoteId);
    if (idx !== -1) chapter.notes[idx] = note;
  } else {
    chapter.notes.push(note);
  }
  save();
  renderNotes();
  e.target.reset();
  editingNoteId = null;
  showToast(wasEditing ? 'Note modifiee' : 'Note ajoutee');
});
window.editNote = function (id) {
  const chapter = state.chapters.find(c => c.id === currentChapterId);
  if (!chapter) return;
  const n = chapter.notes.find(n => n.id === id);
  if (!n) return;
  editingNoteId = id;
  $('noteText').value = n.text || '';
  $('noteCategory').value = n.category || 'intrigue';
  $('noteSecret').value = n.secret || '';
  $('noteFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteNote = function (id) {
  if (confirm('Supprimer cette note ?')) {
    recordHistory();
    const chapter = state.chapters.find(c => c.id === currentChapterId);
    if (chapter) {
      chapter.notes = chapter.notes.filter(n => n.id !== id);
      save();
      renderNotes();
      showToast('Note supprimee');
    }
  }
};
