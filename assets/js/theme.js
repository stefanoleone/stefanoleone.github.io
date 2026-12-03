(function() {
  'use strict';

  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    preference = localStorage.getItem('theme');
  } catch {
    // Theme switching also works when storage is disabled.
  }

  function applyTheme() {
    const dark = preference ? preference === 'dark' : systemTheme.matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('themeToggle');
    if (button) button.setAttribute('aria-pressed', String(dark));
  }

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('themeToggle');
    button.hidden = false;
    applyTheme();
    button.addEventListener('click', function() {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch {
        // Keep the selected theme for this visit.
      }
    });
  });
})();
