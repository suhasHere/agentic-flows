// Shared by the overview and the walkthrough: icons, escaping, organization colours, and the theme switch.
const ICONS = {
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.3"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14.5 10h4M14.5 13.5h3"/>',
  agent: '<rect x="4.5" y="8" width="15" height="11.5" rx="3.5"/><circle cx="9.5" cy="13.7" r="1.3"/><circle cx="14.5" cy="13.7" r="1.3"/><path d="M12 4.5V8"/><circle cx="12" cy="3.6" r="1.1"/>',
  agents: '<rect x="2.5" y="10" width="9" height="8" rx="2.5"/><rect x="12.5" y="10" width="9" height="8" rx="2.5"/><path d="M7 6.5V10M17 6.5V10"/><circle cx="7" cy="5.6" r="1"/><circle cx="17" cy="5.6" r="1"/>',
  server: '<rect x="4" y="3.5" width="16" height="7" rx="2"/><rect x="4" y="13.5" width="16" height="7" rx="2"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>',
  tool: '<path d="M14.7 5.3a4.2 4.2 0 0 0-5.6 5.6L3.5 16.5l4 4 5.6-5.6a4.2 4.2 0 0 0 5.6-5.6l-2.6 2.6-2.8-1.2-1.2-2.8z"/>',
  cloud: '<path d="M7 19h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 11.4 3.8 3.8 0 0 0 7 19z"/>',
  relay: '<circle cx="5" cy="12" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="19" cy="18" r="2.4"/><path d="M7.2 11 16.8 7M7.2 13l9.6 4"/>',
  log: '<path d="M5 4.5h11.5a2.5 2.5 0 0 1 2.5 2.5v13.5H7.5A2.5 2.5 0 0 1 5 18z"/><path d="M5 18a2.5 2.5 0 0 1 2.5-2.5H19M9 8.5h6M9 11.5h4"/>',
  gov: '<path d="M3 9.5 12 4l9 5.5M5.5 10v7.5M10 10v7.5M14 10v7.5M18.5 10v7.5M3.5 20.5h17"/>',
};
const SHIELD = '<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M12 1.5 21.5 5v7c0 6.4-4.3 10.6-9.5 12.5C6.8 22.6 2.5 18.4 2.5 12V5z"/></svg>';
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rename = t => RENAME.reduce((s, [re, to]) => s.replace(re, to), t);
const orgVar = id => `var(${ORGS[ACTORS[id][2]][1]})`;

// theme
const themeBtns = document.querySelectorAll('#theme button');
const markTheme = t => themeBtns.forEach(x => x.setAttribute('aria-pressed', x.dataset.t === t));
markTheme(document.documentElement.dataset.theme || 'auto');
themeBtns.forEach(b => b.addEventListener('click', () => {
  const t = b.dataset.t;
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  try { t === 'auto' ? localStorage.removeItem('theme') : localStorage.setItem('theme', t); } catch (e) {}
  markTheme(t);
}));

