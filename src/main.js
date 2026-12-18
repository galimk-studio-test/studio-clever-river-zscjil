const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** @returns {void} */
function syncTheme() {
  root.style.colorScheme = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && preference.matches) ? 'dark' : 'light';
}
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
syncTheme();
