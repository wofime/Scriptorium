// Boite de saisie maison : remplace prompt(), qui n'est pas supporte par Electron.
// Utilisation : const nom = await askText('Question ?', 'valeur par defaut');
// Renvoie le texte saisi, ou null si l'utilisateur annule.

function askText(message, defaultValue) {
  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.className = 'dialog-overlay';
    overlay.innerHTML = '<div class="dialog-box" role="dialog" aria-modal="true">'
      + '<h3 class="dialog-title"></h3>'
      + '<input type="text" class="form-input dialog-input">'
      + '<div class="dialog-actions">'
      + '<button type="button" class="btn btn-secondary" data-act="cancel">Annuler</button>'
      + '<button type="button" class="btn btn-primary" data-act="ok">Valider</button>'
      + '</div></div>';

    overlay.querySelector('.dialog-title').textContent = message;
    const input = overlay.querySelector('.dialog-input');
    input.value = defaultValue || '';

    function close(value) {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(value);
    }

    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(null);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        close(input.value);
      }
    }

    overlay.addEventListener('click', e => {
      if (e.target === overlay) close(null);
    });
    overlay.querySelector('[data-act="cancel"]').addEventListener('click', () => close(null));
    overlay.querySelector('[data-act="ok"]').addEventListener('click', () => close(input.value));
    document.addEventListener('keydown', onKey, true);

    document.body.appendChild(overlay);
    input.focus();
    input.select();
  });
}
