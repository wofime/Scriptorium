// Affichage du glossaire

// ===== RENDER GLOSSARY =====
function renderGlossary() {
  const list = $('glossaryList');
  const empty = $('glossaryEmpty');
  const q = searchInput.value.toLowerCase();
  const filtered = state.glossary
    .filter(g => (g.term || '').toLowerCase().includes(q) || (g.definition || '').toLowerCase().includes(q))
    .sort((a, b) => (a.term || '').localeCompare(b.term || ''));
  list.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(g => {
    const item = document.createElement('div');
    item.className = 'glossary-item';
    item.innerHTML = '<div class="glossary-content">'
      + '<span class="glossary-term">' + escapeHtml(g.term || 'Sans terme') + '</span> '
      + '<span class="card-tag">' + escapeHtml(g.category) + '</span>'
      + (g.definition ? '<p class="glossary-def">' + escapeHtml(g.definition) + '</p>' : '')
      + '</div><div>'
      + '<button class="btn btn-icon btn-secondary" onclick="editGlossary(\'' + g.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteGlossary(\'' + g.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div>';
    list.appendChild(item);
  });
}
