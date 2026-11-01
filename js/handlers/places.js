// Formulaire lieux

// Places
$('placeForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingPlaceId;
  const place = {
    id: editingPlaceId || generateId(),
    name: $('placeName').value.trim(),
    type: $('placeType').value,
    description: $('placeDescription').value.trim(),
    secret: $('placeSecret').value.trim()
  };
  if (editingPlaceId) {
    const idx = state.places.findIndex(p => p.id === editingPlaceId);
    if (idx !== -1) state.places[idx] = place;
  } else {
    state.places.push(place);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Lieu modifie' : 'Lieu ajoute');
});
$('cancelPlaceEditBtn').addEventListener('click', () => {
  $('placeForm').reset();
  resetAllEditModes();
});
window.editPlace = function (id) {
  const p = state.places.find(p => p.id === id);
  if (!p) return;
  editingPlaceId = id;
  $('placeName').value = p.name || '';
  if (p.type && !Array.from($('placeType').options).some(o => o.value === p.type)) {
    const opt = document.createElement('option');
    opt.value = p.type;
    opt.textContent = p.type;
    $('placeType').insertBefore(opt, $('placeType').lastElementChild);
  }
  $('placeType').value = p.type || '';
  $('placeDescription').value = p.description || '';
  $('placeSecret').value = p.secret || '';
  $('placeFormTitle').textContent = 'Modifier le lieu';
  $('cancelPlaceEditBtn').style.display = 'inline-flex';
  $('placeFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deletePlace = function (id) {
  if (confirm('Supprimer ce lieu ?')) {
    recordHistory();
    state.places = state.places.filter(p => p.id !== id);
    state.characters.forEach(c => { if (c.placeId === id) c.placeId = null; });
    state.objects.forEach(o => { if (o.locationId === id) o.locationId = null; });
    save();
    renderAll();
    showToast('Lieu supprime');
  }
};
