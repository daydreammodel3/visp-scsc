/**
 * Google アナリティクス（GA4）。どのプロトコルが開かれたかだけを数える。
 * 検索ボックスに入れた文字や、何手目を見ているかは送らない。
 * こども向けの表示では読みこまない。読みこんだあとで切り替えたときも、送るのを止める。
 */

/** 測定 ID（G- で始まる）。空のあいだは何も読みこまず、画面の下の案内も出さない */
export const GA_ID: string = 'G-25K13FK3CR';

/** 開発中や vercel.app のアドレスで開いた分は数えない */
const HOST = 'visp.yythzy.com';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// gtag.js は、配列ではなく arguments そのものを受けとる決まり
function gtag(..._args: unknown[]) {
  window.dataLayer!.push(arguments);
}

/**
 * 計測を始める。はじめの1回は、Google のプログラムが自分で数える（send_page_view: false は効かない）。
 * その1回をプロトコルの分にするため、名前は 'js' より先に伝える。
 */
function load(view: object) {
  window.dataLayer = [];
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false, ...view });
  gtag('js', new Date());
  gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

let last = '';

/** こども向けの表示のあいだは、何も送らない */
export function pauseAnalytics(paused: boolean) {
  if (GA_ID) Object.assign(window, { [`ga-disable-${GA_ID}`]: paused });
}

/** プロトコルが開かれたことを送る。URL の # から後ろは集計に出ないので、/名前 のような形にする */
export function countView(id: string, name: string) {
  if (!GA_ID || window.location.hostname !== HOST || id === last) return;
  const view = { page_location: `https://${HOST}/${id}`, page_title: name };
  if (last) {
    gtag('set', view);
    gtag('event', 'page_view');
  } else {
    load(view);
  }
  last = id;
}
