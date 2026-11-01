// Aides : listes a cocher, selects, blocs secrets, reset des modes

// ===== HELPERS =====
function getPlaceName(id) {
  const p = state.places.find(p => p.id === id);
  return p ? p.name : null;
}

function getCharName(id) {
  const c = state.characters.find(c => c.id === id);
  return c ? c.name : null;
}

function linkTag(label, section) {
  return '<span class="link-tag" onclick="navigateTo(\'' + section + '\')">' + escapeHtml(label || 'Sans nom') + '</span>';
}

function idSection(label, ids, list, key, section) {
  const items = (ids || []).map(id => list.find(x => x.id === id)).filter(Boolean);
  if (!items.length) return '';
  return '<div class="card-section"><div class="card-label">' + label + '</div>'
    + items.map(x => linkTag(x[key], section)).join('') + '</div>';
}

function getChecked(containerId) {
  return Array.from($(containerId).querySelectorAll('input:checked')).map(i => i.value);
}

function setChecked(containerId, ids) {
  const set = new Set(ids || []);
  $(containerId).querySelectorAll('input').forEach(i => { i.checked = set.has(i.value); });
}

function populateChecklist(containerId, items, key, emptyText) {
  const box = $(containerId);
  const prev = new Set(getChecked(containerId));
  box.innerHTML = '';
  if (!items.length) {
    box.innerHTML = '<span class="check-empty">' + emptyText + '</span>';
    return;
  }
  items.forEach(it => {
    const label = document.createElement('label');
    label.className = 'checkbox-group';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = it.id;
    input.checked = prev.has(it.id);
    const span = document.createElement('span');
    span.textContent = it[key] || 'Sans nom';
    label.appendChild(input);
    label.appendChild(span);
    box.appendChild(label);
  });
}

function populateSelects() {
  const keepVals = ['placeType', 'charPlace', 'objectOwner', 'objectLocation'].map(id => [id, $(id).value]);
  const baseTypes = ['Village', 'Ville', 'Chateau', 'Foret', 'Planete', 'Royaume'];
  const customTypes = [];
  state.encyclopedia.filter(e => e.category === 'typelieu' && (e.title || '').trim()).forEach(e => {
    const t = e.title.trim();
    if (![...baseTypes, 'Autre', ...customTypes].some(x => x.toLowerCase() === t.toLowerCase())) customTypes.push(t);
  });
  $('placeType').innerHTML = '<option value="">Choisir...</option>'
    + [...baseTypes, ...customTypes, 'Autre'].map(t => '<option value="' + escapeHtml(t) + '">' + escapeHtml(t) + '</option>').join('');
  populateChecklist('charPowers', state.powers, 'name', 'Aucun pouvoir cree (menu Pouvoirs)');
  populateChecklist('charSummons', state.summons, 'name', 'Aucune invocation creee (menu Invocations)');
  populateChecklist('charArcs', state.arcs, 'title', 'Aucun arc cree (menu Chronologie)');
  populateChecklist('objectArcs', state.arcs, 'title', 'Aucun arc cree (menu Chronologie)');
  const chapArc = $('chapterArc');
  chapArc.innerHTML = '<option value="">Aucun arc</option>'
    + state.arcs.map(a => '<option value="' + a.id + '">' + escapeHtml(a.title || 'Sans nom') + '</option>').join('');

  const charPlace = $('charPlace');
  const objOwner = $('objectOwner');
  const objLoc = $('objectLocation');

  charPlace.innerHTML = '<option value="">Aucun</option>'
    + state.places.map(p => '<option value="' + p.id + '">' + escapeHtml(p.name || 'Sans nom') + '</option>').join('');
  objOwner.innerHTML = '<option value="">Inconnu</option>'
    + state.characters.map(c => '<option value="' + c.id + '">' + escapeHtml(c.name || 'Sans nom') + '</option>').join('');
  objLoc.innerHTML = '<option value="">Inconnue</option>'
    + state.places.map(p => '<option value="' + p.id + '">' + escapeHtml(p.name || 'Sans nom') + '</option>').join('');
  keepVals.forEach(([id, v]) => {
    if (v && Array.from($(id).options).some(o => o.value === v)) $(id).value = v;
  });
}

function createSecretBlock(secret) {
  if (!secret || !secret.trim()) return null;
  const block = document.createElement('div');
  block.className = 'secret-block has-secret' + (hideSecrets ? ' is-blurred' : '');
  block.innerHTML = '<p class="card-text">' + escapeHtml(secret) + '</p>';
  if (hideSecrets) block.addEventListener('click', () => block.classList.add('revealed'));
  return block;
}

function resetAllEditModes() {
  editingCharacterId = editingPlaceId = editingObjectId = editingEncyclopediaId = editingGlossaryId = editingNoteId = null;
  $('characterFormTitle').textContent = 'Nouveau personnage';
  $('placeFormTitle').textContent = 'Nouveau lieu';
  $('objectFormTitle').textContent = 'Nouvel objet';
  $('encyclopediaFormTitle').textContent = 'Nouvelle fiche';
  $('glossaryFormTitle').textContent = 'Nouveau terme';
  $('cancelEditBtn').style.display = 'none';
  $('cancelPlaceEditBtn').style.display = 'none';
  $('cancelObjectEditBtn').style.display = 'none';
  $('cancelEncyEditBtn').style.display = 'none';
  $('cancelGlossaryEditBtn').style.display = 'none';
  editingArcId = null;
  editingSimple.power = editingSimple.summon = null;
  $('arcFormTitle').textContent = 'Nouvel arc';
  $('cancelArcEditBtn').style.display = 'none';
  $('powerFormTitle').textContent = 'Nouveau pouvoir';
  $('cancelPowerEditBtn').style.display = 'none';
  $('summonFormTitle').textContent = 'Nouvelle invocation';
  $('cancelSummonEditBtn').style.display = 'none';
}
