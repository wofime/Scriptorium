// Formulaire personnages

// ===== FORM HANDLERS =====

// Characters
$('characterForm').addEventListener('submit', e => {
  e.preventDefault();
  recordHistory();
  const wasEditing = !!editingCharacterId;
  const char = {
    id: editingCharacterId || generateId(),
    name: $('charName').value.trim(),
    role: $('charRole').value,
    race: $('charRace').value.trim(),
    placeId: $('charPlace').value || null,
    traits: $('charTraits').value.trim(),
    powerIds: getChecked('charPowers'),
    summonIds: getChecked('charSummons'),
    arcIds: getChecked('charArcs'),
    description: $('charDescription').value.trim(),
    secret: $('charSecret').value.trim()
  };
  if (editingCharacterId) {
    const idx = state.characters.findIndex(c => c.id === editingCharacterId);
    if (idx !== -1) state.characters[idx] = char;
  } else {
    state.characters.push(char);
  }
  save();
  renderAll();
  e.target.reset();
  resetAllEditModes();
  showToast(wasEditing ? 'Personnage modifie' : 'Personnage ajoute');
});
$('cancelEditBtn').addEventListener('click', () => {
  $('characterForm').reset();
  resetAllEditModes();
});
window.editCharacter = function (id) {
  const c = state.characters.find(c => c.id === id);
  if (!c) return;
  editingCharacterId = id;
  $('charName').value = c.name || '';
  $('charRole').value = c.role || '';
  $('charRace').value = c.race || '';
  $('charPlace').value = c.placeId || '';
  $('charTraits').value = c.traits || '';
  setChecked('charPowers', c.powerIds);
  setChecked('charSummons', c.summonIds);
  setChecked('charArcs', c.arcIds);
  $('charDescription').value = c.description || '';
  $('charSecret').value = c.secret || '';
  $('characterFormTitle').textContent = 'Modifier le personnage';
  $('cancelEditBtn').style.display = 'inline-flex';
  $('characterFormContainer').scrollIntoView({ behavior: 'smooth' });
};
window.deleteCharacter = function (id) {
  if (confirm('Supprimer ce personnage ?')) {
    recordHistory();
    state.characters = state.characters.filter(c => c.id !== id);
    state.objects.forEach(o => { if (o.ownerId === id) o.ownerId = null; });
    save();
    renderAll();
    showToast('Personnage supprime');
  }
};
