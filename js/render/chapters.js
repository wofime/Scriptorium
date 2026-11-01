// Affichage des chapitres

// ===== RENDER CHAPTERS =====
function renderChapters() {
  const list = $('chaptersList');
  list.innerHTML = '<div class="nav-label">Chapitres</div>';

  state.chapters.forEach(ch => {
    const item = document.createElement('div');
    item.className = 'chapter-item' + (ch.id === currentChapterId ? ' active' : '');
    const chArc = state.arcs.find(a => a.id === ch.arcId);
    item.innerHTML = '<span>' + escapeHtml(ch.title)
      + (chArc ? '<span class="chapter-arc-label">' + escapeHtml(chArc.title) + '</span>' : '')
      + '</span><span class="chapter-count">' + ch.notes.length + '</span>';

    item.addEventListener('click', () => {
      currentChapterId = ch.id;
      renderChapters();
      renderNotes();
    });

    item.addEventListener('contextmenu', async e => {
      e.preventDefault();
      const newName = await askText('Renommer le chapitre :', ch.title);
      if (newName && newName.trim()) {
        recordHistory();
        ch.title = newName.trim();
        save();
        renderChapters();
        renderNotes();
        showToast('Chapitre renomme');
      }
    });
    list.appendChild(item);
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'btn btn-secondary add-chapter-btn';
  addBtn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
    + '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Nouveau chapitre';
  addBtn.addEventListener('click', async () => {
    const title = await askText('Titre du nouveau chapitre :');
    if (title && title.trim()) {
      recordHistory();
      const ch = { id: generateId(), title: title.trim(), notes: [] };
      state.chapters.push(ch);
      currentChapterId = ch.id;
      save();
      renderChapters();
      renderNotes();
      showToast('Chapitre cree');
    }
  });
  list.appendChild(addBtn);
}
