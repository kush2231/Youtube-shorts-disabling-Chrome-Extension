// Shared settings used by the content script, popup and background worker.
const YSB_DEFAULTS = {
  enabled: true,     // master switch
  hideFeed: true,    // Shorts shelves and Shorts cards in home, subscriptions, search, watch sidebar
  hideNav: true,     // "Shorts" entry in the sidebar / mini sidebar and channel "Shorts" tab
  redirect: 'watch'  // 'watch' = open Shorts in the normal player, 'home' = send to homepage, 'off' = allow
};

function ysbGetSettings() {
  return new Promise((resolve) => chrome.storage.sync.get(YSB_DEFAULTS, resolve));
}
