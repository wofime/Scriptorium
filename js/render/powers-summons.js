// Affichage des pouvoirs et des invocations

// ===== RENDER POWERS / SUMMONS =====
const ENT = {
  power: {
    key: 'powers', holder: 'powerIds', holderLabel: 'Porteurs',
    newTitle: 'Nouveau pouvoir', editTitle: 'Modifier le pouvoir', confirmMsg: 'Supprimer ce pouvoir ?',
    added: 'Pouvoir ajoute', edited: 'Pouvoir modifie', deleted: 'Pouvoir supprime'
  },
  summon: {
    key: 'summons', holder: 'summonIds', holderLabel: 'Invocateurs',
    newTitle: 'Nouvelle invocation', editTitle: 'Modifier l\'invocation', confirmMsg: 'Supprimer cette invocation ?',
    added: 'Invocation ajoutee', edited: 'Invocation modifiee', deleted: 'Invocation supprimee'
  }
};
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

function renderEntity(prefix) {
  const cfg = ENT[prefix];
  const grid = $(cfg.key + 'Grid');
  const empty = $(cfg.key + 'Empty');
  const q = searchInput.value.toLowerCase();
  const filtered = state[cfg.key].filter(x =>
    (x.name || '').toLowerCase().includes(q) || (x.description || '').toLowerCase().includes(q)
  );
  grid.innerHTML = '';
  empty.style.display = filtered.length ? 'none' : 'block';

  filtered.forEach(x => {
    const holders = state.characters.filter(c => (c[cfg.holder] || []).includes(x.id));
    const card = document.createElement('div');
    card.className = 'card';

    let html = '<div class="card-header"><div><h3 class="card-name">' + escapeHtml(x.name || 'Sans nom') + '</h3></div>'
      + '<div class="card-actions">'
      + '<button class="btn btn-icon btn-secondary" onclick="edit' + cap(prefix) + '(\'' + x.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="delete' + cap(prefix) + '(\'' + x.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div></div><div class="card-body">';

    if (x.description) {
      html += '<div class="card-section"><div class="card-label">Description</div><p class="card-text">' + escapeHtml(x.description) + '</p></div>';
    }
    if (holders.length) {
      html += '<div class="card-section"><div class="card-label">' + cfg.holderLabel + '</div>'
        + holders.map(h => linkTag(h.name, 'characters')).join('') + '</div>';
    }
    html += '</div>';
    card.innerHTML = html;

    if (x.secret && x.secret.trim()) {
      const sb = createSecretBlock(x.secret);
      if (sb) card.querySelector('.card-body').appendChild(sb);
    }
    grid.appendChild(card);
  });
}
function renderPowers() { renderEntity('power'); }
function renderSummons() { renderEntity('summon'); }
