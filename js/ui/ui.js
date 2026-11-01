// Theme, mode focus, secrets, navigation, menu mobile

// ===== THEME =====
function updateThemeIcon(theme) {
  themeIcon.innerHTML = theme === 'dark'
    ? '<circle cx="12" cy="12" r="5"></circle>'
      + '<line x1="12" y1="1" x2="12" y2="3"></line>'
      + '<line x1="12" y1="21" x2="12" y2="23"></line>'
      + '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>'
      + '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>'
      + '<line x1="1" y1="12" x2="3" y2="12"></line>'
      + '<line x1="21" y1="12" x2="23" y2="12"></line>'
      + '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>'
      + '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
}

function toggleTheme() {
  const curr = document.body.getAttribute('data-theme') || 'light';
  const next = curr === 'light' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', next);
  localStorage.setItem('scriptorium_theme', next);
  updateThemeIcon(next);
}

// ===== FOCUS & SECRETS =====
function toggleFocus() {
  focusMode = !focusMode;
  sidebar.classList.toggle('hidden', focusMode);
  mainContent.classList.toggle('expanded', focusMode);
  focusModeBtn.classList.toggle('active', focusMode);
  document.querySelectorAll('.form-container').forEach(f => f.classList.toggle('hidden', focusMode));
}

function toggleSecrets() {
  hideSecrets = !hideSecrets;
  secretsToggleBtn.classList.toggle('active', hideSecrets);
  renderAll();
}

// ===== NAVIGATION =====
function switchSection(id) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.section === id));
  document.querySelectorAll('.section').forEach(s => s.classList.toggle('active', s.id === id + 'Section'));
  closeMobile();
  searchInput.value = '';
  renderAll();
}
document.querySelectorAll('.nav-item').forEach(n => {
  n.addEventListener('click', () => switchSection(n.dataset.section));
});

// ===== MOBILE =====
function closeMobile() {
  sidebar.classList.remove('open');
  mobileOverlay.classList.remove('active');
}
mobileMenuBtn.addEventListener('click', () => sidebar.classList.add('open'));
mobileOverlay.addEventListener('click', closeMobile);
