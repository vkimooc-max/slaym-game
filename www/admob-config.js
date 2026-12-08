// إعداد إعلانات AdMob (معرفات تجريبية رسمية من جوجل - استبدلها بمعرفاتك قبل النشر)
const ADMOB_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';
const ADMOB_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';

async function initAdMob() {
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  if (!AdMob) return;
  try {
    await AdMob.initialize({ initializeForTesting: true });
    await showBannerAd();
  } catch (e) {
    console.warn('AdMob init error:', e);
  }
}

async function showBannerAd() {
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  if (!AdMob) return;
  try {
    await AdMob.showBanner({
      adId: ADMOB_BANNER_ID,
      adSize: 'ADAPTIVE_BANNER',
      position: 'BOTTOM_CENTER',
      margin: 0,
      isTesting: true
    });
  } catch (e) {
    console.warn('Banner error:', e);
  }
}

async function hideBannerAd() {
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  if (!AdMob) return;
  try {
    await AdMob.hideBanner();
  } catch (e) {}
}

async function showRewardedAd(onReward) {
  const AdMob = window.Capacitor?.Plugins?.AdMob;
  if (!AdMob) {
    if (onReward) onReward();
    return;
  }
  try {
    await AdMob.prepareRewardVideoAd({ adId: ADMOB_REWARDED_ID, isTesting: true });
    const reward = await AdMob.showRewardVideoAd();
    if (reward && onReward) onReward(reward);
  } catch (e) {
    console.warn('Rewarded ad error:', e);
  }
}

window.DS_ADS = {
  init: initAdMob,
  showBanner: showBannerAd,
  hideBanner: hideBannerAd,
  showRewarded: showRewardedAd
};

document.addEventListener('DOMContentLoaded', initAdMob);
