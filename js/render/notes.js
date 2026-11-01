// Affichage des notes (glisser-deposer)

// ===== RENDER NOTES =====
function renderNotes() {
  const list = $('notesList');
  const empty = $('notesEmpty');
  const chapter = state.chapters.find(c => c.id === currentChapterId);
  if (!chapter) {
    empty.style.display = 'block';
    list.innerHTML = '';
    return;
  }

  $('noteFormTitle').textContent = 'Ajouter a "' + chapter.title + '"';
  $('chapterArc').value = chapter.arcId || '';
  const q = searchInput.value.toLowerCase();
  const filtered = chapter.notes.filter(n => n.text.toLowerCase().includes(q));
  list.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach((n, i) => {
    const item = document.createElement('div');
    item.className = 'note-item';
    item.setAttribute('draggable', 'true');
    item.setAttribute('data-id', n.id);
    item.innerHTML = '<div class="note-number">' + (i + 1) + '</div>'
      + '<div class="note-content">'
      + '<span class="note-category ' + n.category + '">' + escapeHtml(n.category) + '</span>'
      + '<p class="note-text">' + escapeHtml(n.text) + '</p>'
      + '<div class="note-meta"><span class="note-date">' + formatDate(n.date) + '</span><div>'
      + '<button class="btn btn-icon btn-secondary" onclick="editNote(\'' + n.id + '\')" title="Modifier">'
      + '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteNote(\'' + n.id + '\')" title="Supprimer">'
      + '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div></div></div>'
      + '<div class="drag-handle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/>'
      + '<circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg></div>';

    if (n.secret && n.secret.trim()) {
      const sb = createSecretBlock(n.secret);
      if (sb) item.querySelector('.note-content').insertBefore(sb, item.querySelector('.note-meta'));
    }

    item.addEventListener('dragstart', e => {
      draggedNote = item;
      item.classList.add('dragging');
    });
    item.addEventListener('dragend', () => {
      draggedNote = null;
      item.classList.remove('dragging');
    });
    item.addEventListener('dragover', e => {
      e.preventDefault();
      item.classList.add('drag-over');
    });
    item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
    item.addEventListener('drop', e => {
      e.preventDefault();
      item.classList.remove('drag-over');
      if (draggedNote && draggedNote !== item) {
        const fromId = draggedNote.getAttribute('data-id');
        const toId = item.getAttribute('data-id');
        const notes = chapter.notes;
        const fromIdx = notes.findIndex(n => n.id === fromId);
        const toIdx = notes.findIndex(n => n.id === toId);
        if (fromIdx !== -1 && toIdx !== -1) {
          const [removed] = notes.splice(fromIdx, 1);
          notes.splice(toIdx, 0, removed);
          save();
          renderNotes();
        }
      }
    });
    list.appendChild(item);
  });
}
