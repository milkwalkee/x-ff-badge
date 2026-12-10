(() => {
  'use strict';

  const SETTINGS_KEY = 'xffSettings';
  const CLEAR_KEY = 'xffClearCacheAt';

  function pushSettingsToMain(settings) {
    if (!settings) return;
    const root = document.documentElement;
    if (!root) {
      window.addEventListener(
        'DOMContentLoaded',
        () => pushSettingsToMain(settings),
        { once: true }
      );
      return;
    }
    root.dataset.xffSettings = JSON.stringify(settings);
    window.dispatchEvent(new CustomEvent('xff-settings-updated'));
  }

  try {
    chrome.storage.local.get([SETTINGS_KEY], (res) => {
      if (chrome.runtime.lastError) return;
      if (res && res[SETTINGS_KEY]) {
        pushSettingsToMain(res[SETTINGS_KEY]);
      }
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes[SETTINGS_KEY] && changes[SETTINGS_KEY].newValue) {
        pushSettingsToMain(changes[SETTINGS_KEY].newValue);
      }
      if (changes[CLEAR_KEY]) {
        window.dispatchEvent(new CustomEvent('xff-clear-cache'));
      }
    });
  } catch (_) {}
})();
