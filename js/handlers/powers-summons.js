// Formulaires pouvoirs et invocations

// Powers & Summons
['power', 'summon'].forEach(prefix => {
  const cfg = ENT[prefix];
  const P = cap(prefix);

  $(prefix + 'Form').addEventListener('submit', e => {
    e.preventDefault();
    recordHistory();
    const wasEditing = !!editingSimple[prefix];
    const entry = {
      id: editingSimple[prefix] || generateId(),
      name: $(prefix + 'Name').value.trim(),
      description: $(prefix + 'Description').value.trim(),
      secret: $(prefix + 'Secret').value.trim()
    };
    if (wasEditing) {
      const idx = state[cfg.key].findIndex(x => x.id === editingSimple[prefix]);
      if (idx !== -1) state[cfg.key][idx] = entry;
    } else {
      state[cfg.key].push(entry);
    }
    save();
    renderAll();
    e.target.reset();
    resetAllEditModes();
    showToast(wasEditing ? cfg.edited : cfg.added);
  });
  $('cancel' + P + 'EditBtn').addEventListener('click', () => {
    $(prefix + 'Form').reset();
    resetAllEditModes();
  });
  window['edit' + P] = function (id) {
    const x = state[cfg.key].find(x => x.id === id);
    if (!x) return;
    editingSimple[prefix] = id;
    $(prefix + 'Name').value = x.name || '';
    $(prefix + 'Description').value = x.description || '';
    $(prefix + 'Secret').value = x.secret || '';
    $(prefix + 'FormTitle').textContent = cfg.editTitle;
    $('cancel' + P + 'EditBtn').style.display = 'inline-flex';
    $(prefix + 'FormContainer').scrollIntoView({ behavior: 'smooth' });
  };
  window['delete' + P] = function (id) {
    if (confirm(cfg.confirmMsg)) {
      recordHistory();
      state[cfg.key] = state[cfg.key].filter(x => x.id !== id);
      state.characters.forEach(c => { if (c[cfg.holder]) c[cfg.holder] = c[cfg.holder].filter(i => i !== id); });
      save();
      renderAll();
      showToast(cfg.deleted);
    }
  };
});
