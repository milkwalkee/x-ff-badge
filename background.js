// background.js
// アイコンクリックでサイドパネルを開くようにする

chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
    .catch((err) => console.error('sidePanel behavior error:', err));
});

// すでにインストール済みの場合も有効にする
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
  .catch((err) => console.error('sidePanel behavior error:', err));

// 念のため action クリックでも明示的に開く
chrome.action.onClicked.addListener(async (tab) => {
  if (tab?.id) {
    try {
      await chrome.sidePanel.open({ tabId: tab.id });
    } catch (e) {
      console.error('Failed to open side panel:', e);
    }
  }
});
