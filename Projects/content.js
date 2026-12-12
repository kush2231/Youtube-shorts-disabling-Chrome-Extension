// Runs at document_start on www.youtube.com.
// Hiding is done by styles.css; this script only toggles it and handles Shorts navigation.
(() => {
  const root = document.documentElement;
  let settings = { ...YSB_DEFAULTS };

  const SHORTS_PATH = /^\/shorts(\/|$)/;
  const SHORTS_ID = /^\/shorts\/([A-Za-z0-9_-]+)/;

  const redirectActive = () => settings.enabled && settings.redirect !== 'off';

  // Where a Shorts URL should go instead.
  function targetFor(url) {
    const id = url.pathname.match(SHORTS_ID);
    return settings.redirect === 'watch' && id ? `/watch?v=${id[1]}` : '/';
  }

  function checkUrl() {
    if (redirectActive() && SHORTS_PATH.test(location.pathname)) {
      location.replace(targetFor(location));
    }
  }

  function applyAttributes() {
    root.toggleAttribute('data-ysb-feed', settings.enabled && settings.hideFeed);
    root.toggleAttribute('data-ysb-nav', settings.enabled && settings.hideNav);
  }

  function apply() {
    applyAttributes();
    checkUrl();
  }

  // Apply defaults immediately so Shorts never flash while settings load.
  applyAttributes();
  ysbGetSettings().then((s) => {
    settings = s;
    apply();
  });

  // Live updates from the popup: no page reload needed.
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    for (const [key, { newValue }] of Object.entries(changes)) {
      if (key in YSB_DEFAULTS) settings[key] = newValue ?? YSB_DEFAULTS[key];
    }
    apply();
  });

  // Catch plain left-clicks on Shorts links before YouTube's router opens the Shorts player.
  // Ctrl/Cmd/middle clicks open a new tab, where the declarativeNetRequest rules redirect instead.
  // Listen on window (capture) so this runs before any of YouTube's own click handlers.
  window.addEventListener('click', (e) => {
    if (!redirectActive() || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.composedPath().find((el) => el instanceof HTMLAnchorElement && el.href);
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.hostname !== location.hostname || !SHORTS_PATH.test(url.pathname)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.assign(targetFor(url));
  }, true);

  // In-app (SPA) navigation: YouTube fires these instead of full page loads.
  for (const evt of ['yt-navigate-start', 'yt-navigate-finish']) {
    document.addEventListener(evt, checkUrl);
  }
  window.addEventListener('popstate', checkUrl);

  // Fallback in case YouTube renames its navigation events.
  let lastPath = location.pathname;
  setInterval(() => {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      checkUrl();
    }
  }, 1000);
})();
