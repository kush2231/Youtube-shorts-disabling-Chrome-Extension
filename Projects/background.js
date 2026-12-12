// Keeps the network-level Shorts redirect rules in sync with the user's settings.
// These catch Shorts opened from outside YouTube (shared links, new tabs, bookmarks).
importScripts('defaults.js');

const RULESETS = { watch: 'redirect_watch', home: 'redirect_home' };

async function syncRules() {
  const s = await ysbGetSettings();
  const active = s.enabled ? RULESETS[s.redirect] : undefined;
  await chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: active ? [active] : [],
    disableRulesetIds: Object.values(RULESETS).filter((id) => id !== active)
  });
}

chrome.runtime.onInstalled.addListener(syncRules);
chrome.runtime.onStartup.addListener(syncRules);
chrome.storage.onChanged.addListener((_, area) => {
  if (area === 'sync') syncRules();
});
