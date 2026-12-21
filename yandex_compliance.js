let isAdPlaying = false;
let isTabHidden = false;
let yandexPlayer = null;

// 1. Запрет контекстного меню и выделения (требование для мобильных устройств)
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());

// 2. Автоматическая пауза звука при сворачивании вкладки или открытии рекламы
function syncAudioMuteState() {
  if (typeof sfx === 'undefined' || !sfx.ctx) return;
  const shouldMute = isAdPlaying || isTabHidden || !state.soundEnabled;
  if (shouldMute && sfx.ctx.state === 'running') {
    sfx.ctx.suspend().catch(() => {});
  } else if (!shouldMute && sfx.ctx.state === 'suspended') {
    sfx.ctx.resume().catch(() => {});
  }
}

document.addEventListener('visibilitychange', () => {
  isTabHidden = document.hidden;
  syncAudioMuteState();
  if (ysdk && ysdk.features && ysdk.features.GameplayAPI) {
    if (isTabHidden) {
      ysdk.features.GameplayAPI.stop();
    } else if (!isAdPlaying) {
      ysdk.features.GameplayAPI.start();
    }
  }
});

// 3. Безопасный вызов рекламы с обязательной паузой звука и GameplayAPI
function showSafeRewardedAd(onRewardCallback) {
  if (!ysdk) {
    if (onRewardCallback) onRewardCallback();
    return;
  }

  isAdPlaying = true;
  syncAudioMuteState();
  ysdk.features?.GameplayAPI?.stop();

  ysdk.adv.showRewardedVideo({
    callbacks: {
      onOpen: () => {
        isAdPlaying = true;
        syncAudioMuteState();
      },
      onRewarded: () => {
        if (onRewardCallback) onRewardCallback();
      },
      onClose: () => {
        isAdPlaying = false;
        syncAudioMuteState();
        if (!isTabHidden) ysdk.features?.GameplayAPI?.start();
      },
      onError: () => {
        isAdPlaying = false;
        syncAudioMuteState();
        if (!isTabHidden) ysdk.features?.GameplayAPI?.start();
      }
    }
  });
}

// 4. Инициализация игрока Яндекс и облачных сохранений
function initYandexPlayerAndCloud() {
  if (!ysdk) return;
  ysdk.getPlayer({ scopes: false }).then(_player => {
    yandexPlayer = _player;
    return yandexPlayer.getData(['cyber_save']);
  }).then(data => {
    if (data && data.cyber_save) {
      const cloud = data.cyber_save;
      if ((cloud.totalScore || 0) > (state.totalScore || 0) || (cloud.neuroChips || 0) > (state.neuroChips || 0)) {
        Object.assign(state, cloud);
        currentEraIndex = getCurrentEra();
        applyEraVisuals(currentEraIndex, false);
        renderBuildings();
        renderUpgrades();
        updateUI();
      }
    }
  }).catch(() => {});
}

function saveToYandexCloud(payload) {
  if (yandexPlayer) {
    yandexPlayer.setData({ cyber_save: payload }, true).catch(() => {});
  }
}
