const cssRoboto = document.createElement('link');
cssRoboto.href = chrome.runtime.getURL('css/fonts/roboto.css');
cssRoboto.rel = 'stylesheet';
cssRoboto.type = 'text/css';
(document.head || document.documentElement).prepend(cssRoboto);

// --- SIH Firefox compatibility bridge (added for Firefox port) ---
// epicGamesPage.bundle.js is injected into PAGE context below via <script
// src>, same as the Steam siteExt bundles. In Firefox that page-context
// script has zero access to chrome.*/browser.* (unlike Chrome, where a
// script whose src is a chrome-extension:// URL keeps extension privileges
// even once appended into a normal page). Reuse the same polyfill + relay
// that js/sih_global.js already sets up for steamcommunity.com.
const SIH_REAL_ASSET_BASE = chrome.runtime.getURL('').replace(/\/$/, '');

(function sihRuntimeBridge() {
  const ports = {};
  window.addEventListener('message', function (event) {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.__sihBridge !== true) return;

    if (data.action === 'sendMessage') {
      try {
        chrome.runtime.sendMessage(data.targetId, data.message, function (response) {
          window.postMessage(
            { __sihBridge: true, action: 'sendMessageResponse', reqId: data.reqId, response: response },
            '*'
          );
        });
      } catch (err) {
        window.postMessage(
          { __sihBridge: true, action: 'sendMessageResponse', reqId: data.reqId, response: undefined, error: String(err) },
          '*'
        );
      }
    } else if (data.action === 'connect') {
      try {
        const port = chrome.runtime.connect(data.targetId, { name: data.portName });
        ports[data.reqId] = port;
        port.onMessage.addListener(function (msg) {
          window.postMessage({ __sihBridge: true, action: 'portMessage', portId: data.reqId, msg: msg }, '*');
        });
        port.onDisconnect.addListener(function () {
          window.postMessage({ __sihBridge: true, action: 'portDisconnect', portId: data.reqId }, '*');
          delete ports[data.reqId];
        });
      } catch (err) {
        window.postMessage({ __sihBridge: true, action: 'portDisconnect', portId: data.reqId, error: String(err) }, '*');
      }
    } else if (data.action === 'portPostMessage') {
      const port = ports[data.portId];
      if (port) port.postMessage(data.msg);
    } else if (data.action === 'portDisconnectRequest') {
      const port = ports[data.portId];
      if (port) {
        port.disconnect();
        delete ports[data.portId];
      }
    }
  });
})();
// --- end SIH Firefox compatibility bridge ---

chrome.storage.sync.get(
  {
    lang: '',
  },
  function (items) {
    $.getJSON(chrome.runtime.getURL(`_locales/en/controls.json`), (enData) => {
      $.getJSON(chrome.runtime.getURL(`_locales/${items.lang}/controls.json`), (langData) => {
        langData = jQuery.extend(true, {}, enData, langData);

        const sJquery = document.createElement('script');
        sJquery.src = chrome.runtime.getURL('js/jquery/jquery-1.10.2.min.js');
        (document.head || document.documentElement).appendChild(sJquery);
        sJquery.onload = function () {
          const actualCode = [
            `window.SIHID = '${chrome.runtime.id}'`,
            `window.SIHLang = ${JSON.stringify(langData)}`,
            `window.$J = window.jQuery.noConflict(true)`,
          ].join('\r\n');

          document.documentElement.setAttribute('onreset', actualCode);
          document.documentElement.dispatchEvent(new CustomEvent('reset'));
          document.documentElement.removeAttribute('onreset');

          const cssEpicGames = document.createElement('link');
          cssEpicGames.href = chrome.runtime.getURL('js/siteExt/epicGamesPage.css');
          cssEpicGames.rel = 'stylesheet';
          cssEpicGames.type = 'text/css';
          (document.head || document.documentElement).prepend(cssEpicGames);

          // Load the chrome.* polyfill into the page BEFORE the bundle, same
          // ordering as sih_global.js does for Steam pages.
          const sChromePolyfill = document.createElement('script');
          sChromePolyfill.src = chrome.runtime.getURL('js/steam_hooks.script.js');
          (document.head || document.documentElement).appendChild(sChromePolyfill);
          sChromePolyfill.onload = function () {
            sChromePolyfill.parentNode.removeChild(sChromePolyfill);

            const bridgeCode = {
              SIHID: chrome.runtime.id,
              SIH_ASSET_BASE: SIH_REAL_ASSET_BASE,
            };
            const bridgeEvent = new CustomEvent('set-actual-code', {
              detail: (typeof cloneInto === 'function' ? cloneInto(bridgeCode, document.defaultView) : bridgeCode),
            });
            document.dispatchEvent(bridgeEvent);

            const sEpicGamesBundle = document.createElement('script');
            sEpicGamesBundle.src = chrome.runtime.getURL('js/siteExt/epicGamesPage.bundle.js');
            (document.head || document.documentElement).appendChild(sEpicGamesBundle);
            sEpicGamesBundle.onload = function () {
              sEpicGamesBundle.parentNode.removeChild(sEpicGamesBundle);
            };
          };

          sJquery.parentNode.removeChild(sJquery);
        };
      });
    });
  }
);
