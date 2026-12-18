const root = document.documentElement;
const mode = matchMedia('(prefers-color-scheme: dark)');
/** @returns {void} */
function applyTheme() {
  const dark = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && mode.matches);
  root.classList.toggle('dark-surface', dark);
}
applyTheme();
mode.addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
