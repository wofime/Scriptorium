// Affichage des arcs

// ===== RENDER ARCS =====
function renderArcs() {
  const list = $('arcsList');
  const q = searchInput.value.toLowerCase();
  const filtered = state.arcs.filter(a =>
    (a.title || '').toLowerCase().includes(q) || (a.description || '').toLowerCase().includes(q)
  );
  list.innerHTML = '';

  filtered.forEach(a => {
    const chapters = state.chapters.filter(ch => ch.arcId === a.id);
    const chars = state.characters.filter(c => (c.arcIds || []).includes(a.id));
    const objs = state.objects.filter(o => (o.arcIds || []).includes(a.id));
    const item = document.createElement('div');
    item.className = 'glossary-item';

    let html = '<div class="glossary-content">'
      + '<span class="glossary-term">' + escapeHtml(a.title || 'Sans titre') + '</span> '
      + '<span class="card-tag">Arc</span>'
      + (a.description ? '<p class="glossary-def">' + escapeHtml(a.description) + '</p>' : '');
    if (chapters.length) {
      html += '<div class="card-section" style="margin-top:0.5rem;"><div class="card-label">Chapitres</div>'
        + chapters.map(ch => '<span class="link-tag" onclick="selectChapter(\'' + ch.id + '\')">' + escapeHtml(ch.title) + '</span>').join('')
        + '</div>';
    }
    if (chars.length) {
      html += '<div class="card-section" style="margin-top:0.4rem;"><div class="card-label">Personnages</div>'
        + chars.map(c => linkTag(c.name, 'characters')).join('') + '</div>';
    }
    if (objs.length) {
      html += '<div class="card-section" style="margin-top:0.4rem;"><div class="card-label">Objets</div>'
        + objs.map(o => linkTag(o.name, 'objects')).join('') + '</div>';
    }
    html += '</div><div>'
      + '<button class="btn btn-icon btn-secondary" onclick="editArc(\'' + a.id + '\')" title="Modifier">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>'
      + '<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>'
      + '<button class="btn btn-icon btn-danger" onclick="deleteArc(\'' + a.id + '\')" title="Supprimer">'
      + '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'
      + '<polyline points="3 6 5 6 21 6"/>'
      + '<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>'
      + '</div>';
    item.innerHTML = html;
    list.appendChild(item);
  });
}
