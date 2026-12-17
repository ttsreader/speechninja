// ttsreader's own analytics (AppAnalytics in ttsreader-player-i18n/public/index.html), for speechninja.co.
// Events go to /analytics/{day}/sn_web_{event} in ttsreader's database, under a random visitor id that is only used here.
// What people type or say is never sent.
window.AppAnalytics = (function () {
  const KEY_ID = 'speechninja.analytics.id';
  const KEY_START = 'speechninja.analytics.start_ms';
  const MAX_EVENTS_PER_SESSION = 60;
  const sent = new Set();
  const ua = navigator.userAgent.toLowerCase();
  const isBot = /bot|crawler|spider|crawling|facebookexternalhit|slurp|bingpreview|embedly|pinterest|whatsapp/.test(ua);
  const isLive = location.hostname === 'speechninja.co'; // development visits are not visitors

  function info() {
    const os = /iphone|ipad|ipod/.test(ua) ? 'ios' : /android/.test(ua) ? 'android' : ua.includes('win') ? 'win' : ua.includes('mac') ? 'mac' : ua.includes('linux') ? 'linux' : 'other';
    const browser = ua.includes('edg') ? 'edge' : ua.includes('firefox') ? 'firefox' : ua.includes('chrome') ? 'chrome' : ua.includes('safari') ? 'safari' : 'other';
    return {deviceType: /mobile|android|iphone|ipad|ipod/.test(ua) ? 'mobile' : 'desktop', os, browser, lang: document.documentElement.lang};
  }

  function sendEvent(name) {
    try {
      if (!isLive || isBot || typeof firebase === 'undefined' || !firebase.apps.length || sent.has(name) || sent.size >= MAX_EVENTS_PER_SESSION) {
        return;
      }
      sent.add(name);
      const now = Date.now();
      let id = localStorage.getItem(KEY_ID);
      const isFirstVisit = !id;
      if (isFirstVisit) {
        id = 'SN1217_' + Math.random().toString(36).substring(2, 17);
        localStorage.setItem(KEY_ID, id);
        localStorage.setItem(KEY_START, String(now));
      }
      const eventType = 'sn_web_' + name;
      const day = new Date(now).toISOString().slice(0, 10).replace(/-/g, '');
      firebase.database().ref('analytics/' + day + '/' + eventType).push({
        id, eventType, info: info(), timestamp: new Date(now).toISOString(),
        secondsSinceStart: Math.floor((now - Number(localStorage.getItem(KEY_START) || now)) / 1000)
      }).catch(() => {});
      if (isFirstVisit) {
        sendEvent('firstVisit');
      }
    } catch (e) {
      console.error('Analytics:', e); // never disturbs the app
    }
  }

  return {sendEvent};
})();
