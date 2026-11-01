// Formulaire objets

// Objects
$('objectForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingObjectId;
  const obj = {
    id: editingObjectId || generateId(),
    name: $('objectName').value.trim(),
    type: $('objectType').value,
    ownerId: $('objectOwner').value || null,
    locationId: $('objectLocation').value || null,
    arcIds: getChecked('objectArcs'),
    description: $('objectDescription').value.trim(),
    secret: $('objectSecret').value.trim()
  };
  if (editingObjectId) {
    const idx = state.objects.findIndex(o => o.id === editingObjectId);
    if (idx !== -1) state.objects[idx] = obj;
  } else {
    state.objects.push(obj);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Objet modifie' : 'Objet ajoute');
});
$('cancelObjectEditBtn').addEventListener('click', () => {
  $('objectForm').reset();
  resetAllEditModes();
});
window.editObject = function (id) {
  const o = state.objects.find(o => o.id === id);
  if (!o) return;
  editingObjectId = id;
  $('objectName').value = o.name || '';
  $('objectType').value = o.type || '';
  $('objectOwner').value = o.ownerId || '';
  $('objectLocation').value = o.locationId || '';
  setChecked('objectArcs', o.arcIds);
  $('objectDescription').value = o.description || '';
  $('objectSecret').value = o.secret || '';
  $('objectFormTitle').textContent = 'Modifier l\'objet';
  $('cancelObjectEditBtn').style.display = 'inline-flex';
  $('objectFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteObject = function (id) {
  if (confirm('Supprimer cet objet ?')) {
    recordHistory();
    state.objects = state.objects.filter(o => o.id !== id);
    save();
    renderAll();
    showToast('Objet supprime');
  }
};
