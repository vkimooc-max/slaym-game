// إعداد الدفع داخل التطبيق (Google Play Billing عبر cordova-plugin-purchase)
// تأكد من إنشاء نفس معرفات المنتجات في Google Play Console -> Monetize -> Products
const IAP_PRODUCTS = {
  COINS_100: 'coins_100',
  COINS_500: 'coins_500',
  REMOVE_ADS: 'remove_ads'
};

let iapStore = null;

function initBilling() {
  if (!window.CdvPurchase || !window.CdvPurchase.store) return;
  const { store, ProductType, Platform } = window.CdvPurchase;
  iapStore = store;

  store.register([
    { id: IAP_PRODUCTS.COINS_100, type: ProductType.CONSUMABLE, platform: Platform.GOOGLE_PLAY },
    { id: IAP_PRODUCTS.COINS_500, type: ProductType.CONSUMABLE, platform: Platform.GOOGLE_PLAY },
    { id: IAP_PRODUCTS.REMOVE_ADS, type: ProductType.NON_CONSUMABLE, platform: Platform.GOOGLE_PLAY }
  ]);

  store.when().approved(transaction => {
    const id = transaction.products[0]?.id;
    if (id === IAP_PRODUCTS.REMOVE_ADS && window.DS_ADS) {
      window.DS_ADS.hideBanner();
      localStorage.setItem('ds_no_ads', '1');
    }
    transaction.finish();
  });

  store.initialize([Platform.GOOGLE_PLAY]);
}

async function buyProduct(productId) {
  if (!iapStore) {
    console.warn('Billing is only available inside the Android app.');
    return false;
  }
  const offer = iapStore.get(productId)?.getOffer();
  if (!offer) return false;
  await iapStore.order(offer);
  return true;
}

window.DS_BILLING = {
  PRODUCTS: IAP_PRODUCTS,
  init: initBilling,
  buy: buyProduct
};

document.addEventListener('deviceready', initBilling, false);
