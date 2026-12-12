// Settings changes are applied live by content.js and background.js via storage.onChanged,
// so open YouTube tabs update instantly without a reload.
const $ = (id) => document.getElementById(id);
const checkboxes = ['enabled', 'hideFeed', 'hideNav'];

function render(s) {
  for (const key of checkboxes) $(key).checked = s[key];
  $('redirect').value = s.redirect;
  $('status').textContent = s.enabled ? 'Blocking is ON' : 'Blocking is OFF';
  $('options').setAttribute('aria-disabled', String(!s.enabled));
}

ysbGetSettings().then(render);

for (const key of checkboxes) {
  $(key).addEventListener('change', (e) => {
    chrome.storage.sync.set({ [key]: e.target.checked }, () => ysbGetSettings().then(render));
  });
}

$('redirect').addEventListener('change', (e) => {
  chrome.storage.sync.set({ redirect: e.target.value });
});
