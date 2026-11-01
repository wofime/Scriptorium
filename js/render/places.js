// Affichage des lieux

// ===== RENDER PLACES =====
function renderPlaces() {
  const grid = $('placesGrid');
  const empty = $('placesEmpty');
  const q = searchInput.value.toLowerCase();
  const filtered = state.places.filter(p =>
    (p.name || '').toLowerCase().includes(q) ||
    (p.type || '').toLowerCase().includes(q) ||
    (p.description || '').toLowerCase().includes(q)
  );
  grid.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(p => {
    const residents = state.characters.filter(c => c.placeId === p.id);
    const card = document.createElement('div');
    card.className = 'card';

    let html = '<div class="card-header"><div><h3 class="card-name">' + escapeHtml(p.name || 'Sans nom') + '</h3>';
    if (p.type) html += '<span class="card-tag">' + escapeHtml(p.type) + '</span>';

    html += '</div><div class="card-actions">'
      + '<button class="btn btn-icon btn-secondary" onclick="editPlace(\'' + p.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deletePlace(\'' + p.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div></div><div class="card-body">';

    if (p.description) {
      html += '<div class="card-section"><div class="card-label">Description</div><p class="card-text">' + escapeHtml(p.description) + '</p></div>';
    }
    if (residents.length) {
      html += '<div class="card-section"><div class="card-label">Habitants</div>'
        + residents.map(r =>
          '<span class="link-tag" onclick="navigateTo(\'characters\')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
          + '<circle cx="9" cy="7" r="4"/></svg>' + escapeHtml(r.name || 'Sans nom') + '</span>'
        ).join('')
        + '</div>';
    }
    html += '</div>';
    card.innerHTML = html;

    if (p.secret && p.secret.trim()) {
      const sb = createSecretBlock(p.secret);
      if (sb) card.querySelector('.card-body').appendChild(sb);
    }
    grid.appendChild(card);
  });
}
