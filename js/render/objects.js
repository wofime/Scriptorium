// Affichage des objets

// ===== RENDER OBJECTS =====
function renderObjects() {
  const grid = $('objectsGrid');
  const empty = $('objectsEmpty');
  const q = searchInput.value.toLowerCase();
  const filtered = state.objects.filter(o =>
    (o.name || '').toLowerCase().includes(q) ||
    (o.type || '').toLowerCase().includes(q) ||
    (o.description || '').toLowerCase().includes(q)
  );
  grid.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(o => {
    const ownerName = getCharName(o.ownerId);
    const locName = getPlaceName(o.locationId);
    const card = document.createElement('div');
    card.className = 'card';

    let html = '<div class="card-header"><div><h3 class="card-name">' + escapeHtml(o.name || 'Sans nom') + '</h3>';
    if (o.type) html += '<span class="card-tag">' + escapeHtml(o.type) + '</span>';

    html += '</div><div class="card-actions">'
      + '<button class="btn btn-icon btn-secondary" onclick="editObject(\'' + o.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteObject(\'' + o.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div></div><div class="card-body">';

    if (o.description) {
      html += '<div class="card-section"><div class="card-label">Description</div><p class="card-text">' + escapeHtml(o.description) + '</p></div>';
    }

    let links = '';
    if (ownerName) {
      links += '<span class="link-tag" onclick="navigateTo(\'characters\')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
        + '<circle cx="9" cy="7" r="4"/></svg>' + escapeHtml(ownerName) + '</span>';
    }
    if (locName) {
      links += '<span class="link-tag" onclick="navigateTo(\'places\')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
        + '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/></svg>' + escapeHtml(locName) + '</span>';
    }
    if (links) {
      html += '<div class="card-section"><div class="card-label">Liens</div>' + links + '</div>';
    }
    html += idSection('Arcs', o.arcIds, state.arcs, 'title', 'chapters');
    html += '</div>';
    card.innerHTML = html;

    if (o.secret && o.secret.trim()) {
      const sb = createSecretBlock(o.secret);
      if (sb) card.querySelector('.card-body').appendChild(sb);
    }
    grid.appendChild(card);
  });
}
