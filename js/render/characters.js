// Affichage des personnages

// ===== RENDER CHARACTERS =====
function renderCharacters() {
  const grid = $('charactersGrid');
  const empty = $('charactersEmpty');
  const q = searchInput.value.toLowerCase();
  const filtered = state.characters.filter(c =>
    (c.name || '').toLowerCase().includes(q) ||
    (c.role || '').toLowerCase().includes(q) ||
    (c.race || '').toLowerCase().includes(q) ||
    (c.description || '').toLowerCase().includes(q)
  );
  grid.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';

    const fields = [c.name, c.role, c.description, c.traits, c.race];
    const filled = fields.filter(f => f && f.trim()).length;
    const pct = Math.round((filled / 5) * 100);
    const circ = 2 * Math.PI * 15;
    const offset = circ - (pct / 100) * circ;
    const traits = (c.traits || '').split(',').map(t => t.trim()).filter(Boolean);
    const placeName = getPlaceName(c.placeId);

    let html = '<div class="card-progress"><svg width="28" height="28" viewBox="0 0 36 36">'
      + '<circle class="card-progress-bg" cx="18" cy="18" r="15"></circle>'
      + '<circle class="card-progress-fill" cx="18" cy="18" r="15" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '"></circle>'
      + '</svg><span class="card-progress-text">' + pct + '%</span></div>';

    html += '<div class="card-header"><div><h3 class="card-name">' + escapeHtml(c.name || 'Sans nom') + '</h3>';
    if (c.role) html += '<span class="card-tag">' + escapeHtml(c.role) + '</span>';
    if (c.race) html += '<span class="card-tag">' + escapeHtml(c.race) + '</span>';

    html += '</div><div class="card-actions">'
      + '<button class="btn btn-icon btn-secondary" onclick="editCharacter(\'' + c.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteCharacter(\'' + c.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div></div><div class="card-body">';

    if (c.description) {
      html += '<div class="card-section"><div class="card-label">Description</div><p class="card-text">' + escapeHtml(c.description) + '</p></div>';
    }
    if (placeName) {
      html += '<div class="card-section"><div class="card-label">Localisation</div>'
        + '<span class="link-tag" onclick="navigateTo(\'places\')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
        + '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/></svg>' + escapeHtml(placeName) + '</span></div>';
    }
    if (traits.length) {
      html += '<div class="card-section"><div class="card-label">Traits</div><div class="traits-list">'
        + traits.map(t => '<span class="trait-tag">' + escapeHtml(t) + '</span>').join('')
        + '</div></div>';
    }
    html += idSection('Pouvoirs', c.powerIds, state.powers, 'name', 'powers');
    html += idSection('Invocations', c.summonIds, state.summons, 'name', 'summons');
    html += idSection('Arcs', c.arcIds, state.arcs, 'title', 'chapters');
    html += '</div>';
    card.innerHTML = html;

    if (c.secret && c.secret.trim()) {
      const sb = createSecretBlock(c.secret);
      if (sb) card.querySelector('.card-body').appendChild(sb);
    }
    grid.appendChild(card);
  });
}
