let isAdPlaying = false;
let isTabHidden = false;

function syncAudioMuteState() {
  const shouldMute = !state.soundEnabled || isAdPlaying || isTabHidden;
  if (sfx && sfx.ctx) {
    if (shouldMute && sfx.ctx.state === 'running') {
      sfx.ctx.suspend().catch(() => {});
    } else if (!shouldMute && sfx.ctx.state === 'suspended') {
      sfx.ctx.resume().catch(() => {});
    }
  }
}

document.addEventListener('visibilitychange', () => {
  isTabHidden = document.hidden;
  syncAudioMuteState();
  if (typeof ysdk !== 'undefined' && ysdk && ysdk.features && ysdk.features.GameplayAPI) {
    if (document.hidden) {
      ysdk.features.GameplayAPI.stop();
    } else {
      ysdk.features.GameplayAPI.start();
    }
  }
});

window.addEventListener('blur', () => {
  isTabHidden = true;
  syncAudioMuteState();
});

window.addEventListener('focus', () => {
  isTabHidden = false;
  syncAudioMuteState();
});

document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('selectstart', (e) => e.preventDefault());

function showSafeRewardedAd(onRewardCallback) {
  if (typeof ysdk === 'undefined' || !ysdk || !ysdk.adv) {
    if (typeof onRewardCallback === 'function') onRewardCallback();
    return;
  }

  let rewarded = false;
  ysdk.adv.showRewardedVideo({
    callbacks: {
      onOpen: () => {
        isAdPlaying = true;
        syncAudioMuteState();
        if (ysdk.features && ysdk.features.GameplayAPI) ysdk.features.GameplayAPI.stop();
      },
      onRewarded: () => {
        rewarded = true;
      },
      onClose: () => {
        isAdPlaying = false;
        syncAudioMuteState();
        if (ysdk.features && ysdk.features.GameplayAPI && !document.hidden) {
          ysdk.features.GameplayAPI.start();
        }
        if (rewarded && typeof onRewardCallback === 'function') {
          onRewardCallback();
        }
      },
      onError: () => {
        isAdPlaying = false;
        syncAudioMuteState();
        if (ysdk.features && ysdk.features.GameplayAPI && !document.hidden) {
          ysdk.features.GameplayAPI.start();
        }
      }
    }
  });
}

let yandexPlayer = null;
function initYandexPlayerAndCloud() {
  if (typeof ysdk === 'undefined' || !ysdk) return;
  ysdk.getPlayer({ scopes: false }).then(player => {
    yandexPlayer = player;
    return player.getData();
  }).then(cloudData => {
    if (cloudData && cloudData.totalScore && cloudData.totalScore > (state.totalScore || 0)) {
      Object.assign(state, cloudData);
      currentEraIndex = getCurrentEra();
      applyEraVisuals(currentEraIndex, false);
      renderBuildings();
      renderUpgrades();
      updateUI();
    }
  }).catch(() => {});
}

function saveToYandexCloud(payload) {
  if (yandexPlayer && typeof yandexPlayer.setData === 'function') {
    yandexPlayer.setData(payload).catch(() => {});
  }
}
