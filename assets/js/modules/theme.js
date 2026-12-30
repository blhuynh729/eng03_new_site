// Light/dark toggle. The saved choice is applied before paint by the inline
// script in _includes/head.html; this module handles clicks. New visitors
// start in light mode whatever their device is set to.
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

function storedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* private mode: the choice just won't persist */
  }
}

function applyTheme(theme) {
  if (theme) root.dataset.theme = theme;
  else delete root.dataset.theme;
  root.dataset.themeResolved = theme || (media.matches ? 'dark' : 'light');
  // The header switch is "on" in dark mode
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-checked', String(root.dataset.themeResolved === 'dark'));
  });
}

// Switch instantly: hover/color transitions are paused until the new colors
// are computed (forced reflow), so nothing fades between themes
function switchInstantly(next) {
  root.classList.add('theme-switching');
  applyTheme(next);
  void root.offsetWidth;
  setTimeout(() => root.classList.remove('theme-switching'));
}

export function initTheme() {
  // Light by default; a visitor's saved choice wins
  applyTheme(storedTheme() || 'light');

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.dataset.themeResolved === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      switchInstantly(next);
    });
  });
}
