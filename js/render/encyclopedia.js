// Affichage de l'encyclopedie

// ===== RENDER ENCYCLOPEDIA =====
function renderEncyclopedia() {
  const list = $('encyclopediaList');
  const empty = $('encyclopediaEmpty');
  const q = searchInput.value.toLowerCase();
  const filtered = state.encyclopedia
    .filter(e => (e.title || '').toLowerCase().includes(q) || (e.description || '').toLowerCase().includes(q))
    .sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  list.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(e => {
    const item = document.createElement('div');
    item.className = 'encyclopedia-item';
    item.innerHTML = '<div class="encyclopedia-content">'
      + '<span class="encyclopedia-title">' + escapeHtml(e.title || 'Sans titre') + '</span>'
      + '<span class="encyclopedia-cat ' + e.category + '">' + escapeHtml(e.category === 'typelieu' ? 'type de lieu' : e.category) + '</span>'
      + (e.description ? '<p class="encyclopedia-desc">' + escapeHtml(e.description) + '</p>' : '')
      + '</div><div>'
      + '<button class="btn btn-icon btn-secondary" onclick="editEncyclopedia(\'' + e.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteEncyclopedia(\'' + e.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div>';

    if (e.secret && e.secret.trim()) {
      const sb = createSecretBlock(e.secret);
      if (sb) item.querySelector('.encyclopedia-content').appendChild(sb);
    }
    list.appendChild(item);
  });
}
