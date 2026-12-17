/**
 * PharmaTrack - Professional Clinical & Dark Theme Engine
 * Clean, Impeccable Theme Management (Light mode default)
 */

(function (window, document) {
  'use strict';

  const STORAGE_KEY = 'pharmatrack_theme';
  const DEFAULT_THEME = 'light';

  function getSavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved || saved === 'light') return 'light';
    if (saved === 'dark' || saved === 'cyber') return 'dark';
    return DEFAULT_THEME;
  }

  function applyTheme(themeName) {
    const isDark = (themeName === 'dark' || themeName === 'cyber');
    const resolvedTheme = isDark ? 'dark' : 'light';
    
    if (isDark) {
      if (document.body) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('cyber-theme');
      }
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      if (document.body) {
        document.body.classList.remove('dark-theme');
        document.body.classList.remove('cyber-theme');
      }
      document.documentElement.setAttribute('data-theme', 'light');
    }

    localStorage.setItem(STORAGE_KEY, resolvedTheme);
    updateToggleUI(resolvedTheme);

    if (window.Chart) {
      const tickColor = isDark ? '#94a3b8' : '#64748b';
      Chart.defaults.color = tickColor;
    }

    window.dispatchEvent(new CustomEvent('pharmatrack:themechange', { detail: { theme: resolvedTheme, isDark } }));
  }

  function updateToggleUI(themeName) {
    const btn = document.getElementById('header-theme-toggle');
    if (!btn) return;

    const isDark = (themeName === 'dark' || themeName === 'cyber');
    const icon = btn.querySelector('i');
    const label = btn.querySelector('.theme-label');

    if (isDark) {
      if (icon) icon.className = 'ri-sun-line text-warning';
      if (label) label.textContent = 'Light Mode';
      btn.title = 'Switch to Light Mode';
    } else {
      if (icon) icon.className = 'ri-moon-line text-muted';
      if (label) label.textContent = 'Dark Mode';
      btn.title = 'Switch to Dark Mode';
    }
  }

  function toggleTheme() {
    const current = getSavedTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  // Pre-apply theme before render to eliminate FOUC
  const initialTheme = getSavedTheme();
  document.documentElement.setAttribute('data-theme', initialTheme);
  if (initialTheme === 'dark' && document.body) {
    document.body.classList.add('dark-theme');
  }

  window.ThemeSwitcher = {
    apply: applyTheme,
    toggle: toggleTheme,
    getTheme: getSavedTheme
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getSavedTheme());

    const btn = document.getElementById('header-theme-toggle');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleTheme();
      });
    }
  });

})(window, document);
