(() => {
  'use strict';

  const SETTINGS_KEY = 'xffSettings';
  const DEFAULT_SETTINGS = {
    enabled: true,
    followedRing: true,
    showFFBadge: true,
    position: 'above-name',
    layoutMigratedV222: true,
    minFFRatio: 0.1,
    maxFFRatio: 2.0,
    showPercent: true,
    includeReplies: true,
    quoteAsSelf: true,
    selfHighPct: 70,
    selfLowPct: 35,
    showQuoteBadge: true,
    quoteHighPct: 35,
    showReplyBadge: true,
    replyHighPct: 50,
    showOnewayBadge: false,
    showMassFollow: true,
    massFollowThreshold: 2000,
    showNewAccount: true,
    newAccountDays: 90,
    showVeteranAccount: true,
    veteranYears: 10,
    dimLowFF: true,
    dimFFThreshold: 0.25,
    dimRtSpam: true,
    hoverRestore: true,
    hoverTooltip: true,
  };

  const FIELD_IDS = [
    'enabled',
    'followedRing',
    'showFFBadge',
    'hoverTooltip',
    'hoverRestore',
    'position',
    'showPercent',
    'quoteAsSelf',
    'includeReplies',
    'showQuoteBadge',
    'quoteHighPct',
    'showReplyBadge',
    'replyHighPct',
    'showOnewayBadge',
    'showMassFollow',
    'massFollowThreshold',
    'showNewAccount',
    'newAccountDays',
    'showVeteranAccount',
    'veteranYears',
    'dimLowFF',
    'dimFFThreshold',
    'dimRtSpam',
  ];

  let loadedSettings = { ...DEFAULT_SETTINGS };
  const statusEl = document.getElementById('statusMsg');

  function flashStatus(msg) {
    statusEl.textContent = msg;
    setTimeout(() => {
      if (statusEl.textContent === msg) statusEl.textContent = '';
    }, 1500);
  }

  chrome.storage.local.get([SETTINGS_KEY], (res) => {
    const saved = res?.[SETTINGS_KEY] || {};
    loadedSettings = { ...DEFAULT_SETTINGS, ...saved };
    if (!saved.layoutMigratedV222 && saved.position === 'before-name') {
      loadedSettings.position = 'above-name';
    }
    loadedSettings.layoutMigratedV222 = true;
    for (const id of FIELD_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.type === 'checkbox') {
        el.checked = Boolean(loadedSettings[id]);
      } else {
        el.value = loadedSettings[id];
      }
      el.addEventListener('change', saveAll);
    }
  });

  function saveAll() {
    const next = { ...loadedSettings };
    for (const id of FIELD_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.type === 'checkbox') {
        next[id] = el.checked;
      } else if (el.type === 'number') {
        const num = Number(el.value);
        next[id] = Number.isFinite(num) && el.value !== '' ? num : DEFAULT_SETTINGS[id];
      } else {
        next[id] = el.value;
      }
    }
    next.layoutMigratedV222 = true;
    loadedSettings = next;
    chrome.storage.local.set({ [SETTINGS_KEY]: next }, () => {
      flashStatus('✓ 反映しました');
    });
  }

  document.getElementById('clearCacheBtn').addEventListener('click', () => {
    chrome.storage.local.set({ xffClearCacheAt: Date.now() }, () => {
      flashStatus('✓ 蓄積データをリセットしました');
    });
  });
})();
