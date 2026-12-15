/*
 * JCMD analytics + consent plumbing — DORMANT.
 *
 * Nothing here talks to any server and nothing loads from a third party.
 * The site currently has no analytics, so ANALYTICS_ENABLED is false and:
 *   - trackEvent() / trackPageview() do nothing,
 *   - the consent banner is never created (no HTML, no CSS is injected).
 *
 * To turn analytics on later:
 *   1. Build your own analytics endpoint.
 *   2. Fill in send() below with the call to it.
 *   3. Flip ANALYTICS_ENABLED to true.
 *   4. Update privacy.html (the "Analytics" section) before you deploy.
 * The banner then asks first-time visitors, and events are only sent after
 * they press Accept.
 *
 * Public API (window.JCMDAnalytics):
 *   getConsent()          -> 'accepted' | 'declined' | null
 *   setConsent(value)     -> store 'accepted' or 'declined'
 *   resetConsent()        -> forget the choice (the banner shows again)
 *   trackEvent(name, data)
 *   trackPageview()
 *   isActive()            -> true only when enabled AND accepted
 *
 * Debugging: add ?analytics-debug to the URL (or set localStorage
 * 'jcmd-analytics-debug' to '1') to log would-be events with console.debug.
 */
(function () {
  'use strict';

  const ANALYTICS_ENABLED = false; // flip to true when real analytics exists

  const CONSENT_KEY = 'jcmd-analytics-consent';
  const DISMISS_KEY = 'jcmd-analytics-banner-dismissed'; // session only
  const VALID = ['accepted', 'declined'];

  // ── Storage (wrapped: private modes and blocked storage can throw) ──
  function read(store, key) {
    try { return window[store].getItem(key); } catch (e) { return null; }
  }
  function write(store, key, value) {
    try {
      if (value === null) window[store].removeItem(key);
      else window[store].setItem(key, value);
      return true;
    } catch (e) { return false; }
  }

  const DEBUG = /[?&]analytics-debug\b/.test(location.search) || read('localStorage', 'jcmd-analytics-debug') === '1';
  function debug() {
    if (DEBUG && window.console && console.debug) console.debug.apply(console, ['[analytics]'].concat([].slice.call(arguments)));
  }

  // ── Consent API ──
  function getConsent() {
    const v = read('localStorage', CONSENT_KEY);
    return VALID.indexOf(v) !== -1 ? v : null;
  }
  function setConsent(value) {
    if (VALID.indexOf(value) === -1) throw new Error("setConsent expects 'accepted' or 'declined'");
    write('localStorage', CONSENT_KEY, value);
    debug('consent set to', value);
    document.dispatchEvent(new CustomEvent('jcmd:consent', { detail: { consent: value } }));
  }
  function resetConsent() {
    write('localStorage', CONSENT_KEY, null);
    write('sessionStorage', DISMISS_KEY, null);
    debug('consent reset');
    document.dispatchEvent(new CustomEvent('jcmd:consent', { detail: { consent: null } }));
  }

  // A browser-level "do not sell or share" signal counts as a refusal.
  function globalOptOut() {
    return navigator.globalPrivacyControl === true;
  }

  function isActive() {
    return ANALYTICS_ENABLED === true && getConsent() === 'accepted' && !globalOptOut();
  }

  // ── Tracking (no-op stubs until there is a backend) ──
  function send(payload) {
    // When you build your own analytics backend, send the event from here, e.g.
    //   navigator.sendBeacon('/your-endpoint', JSON.stringify(payload));
    // Keep payloads free of personal data (no names, emails or phone numbers).
    debug('would send', payload);
  }

  function trackEvent(name, data) {
    if (!isActive()) { debug('skipped event (inactive):', name, data || {}); return; }
    send({ type: 'event', name: String(name), data: data || {}, path: location.pathname, ts: Date.now() });
  }

  function trackPageview() {
    if (!isActive()) { debug('skipped pageview (inactive):', location.pathname); return; }
    send({ type: 'pageview', path: location.pathname, referrer: document.referrer || null, ts: Date.now() });
  }

  // ── Consent banner ──
  // Only built when analytics is enabled and the visitor has not chosen yet.
  const BANNER_CSS = `
    .consent-banner {
      position: fixed; z-index: 900; left: 50%; bottom: 20px;
      width: min(680px, calc(100% - 32px)); transform: translateX(-50%);
      display: flex; align-items: center; gap: 16px;
      padding: 16px 18px 16px 20px; border-radius: 16px;
      background: var(--surface, #FFFFFF); color: var(--text, #1A1A1A);
      border: 1px solid var(--border, #E8E8E5);
      box-shadow: 0 16px 48px rgba(26, 26, 26, 0.12);
      font-family: 'Inter', sans-serif; font-size: 13px; line-height: 1.55;
    }
    .consent-banner[hidden] { display: none; }
    .consent-icon {
      flex-shrink: 0; width: 36px; height: 36px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      background: var(--blue-dim, rgba(74,144,217,0.08)); color: var(--blue, #4A90D9); font-size: 18px;
    }
    .consent-text { flex: 1; min-width: 0; color: var(--muted, #6B6B68); }
    .consent-text strong { color: var(--text, #1A1A1A); font-weight: 700; }
    .consent-text a { color: var(--blue, #4A90D9); font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
    .consent-actions { display: flex; gap: 8px; flex-shrink: 0; }
    .consent-btn {
      min-height: 44px; padding: 0 18px; border-radius: 8px; cursor: pointer;
      font: inherit; font-size: 13px; font-weight: 600;
      border: 1px solid var(--border, #E8E8E5); background: transparent; color: var(--text, #1A1A1A);
      transition: background 0.2s, border-color 0.2s, color 0.2s;
    }
    .consent-btn:hover { background: rgba(0,0,0,0.03); border-color: var(--border-hover, #D5D5D0); }
    .consent-btn.accept { background: var(--blue, #4A90D9); border-color: var(--blue, #4A90D9); color: #FFF; }
    .consent-btn.accept:hover { background: var(--blue-hover, #357ABD); border-color: var(--blue-hover, #357ABD); }
    .consent-btn:focus-visible, .consent-close:focus-visible, .consent-text a:focus-visible {
      outline: 3px solid rgba(74,144,217,0.35); outline-offset: 2px;
    }
    .consent-close {
      position: absolute; top: 4px; right: 4px; width: 44px; height: 44px;
      display: none; align-items: center; justify-content: center;
      border: none; background: none; cursor: pointer; border-radius: 8px;
      color: var(--hint, #ADADAA); font-size: 18px;
    }
    .consent-close:hover { color: var(--text, #1A1A1A); }
    @media (prefers-reduced-motion: no-preference) {
      .consent-banner { animation: consentIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both; }
      .consent-banner.is-leaving { animation: consentOut 0.25s ease-in both; }
      @keyframes consentIn  { from { opacity: 0; transform: translate(-50%, 16px); } to { opacity: 1; transform: translate(-50%, 0); } }
      @keyframes consentOut { from { opacity: 1; transform: translate(-50%, 0); } to { opacity: 0; transform: translate(-50%, 12px); } }
    }
    @media (max-width: 640px) {
      .consent-banner {
        left: 0; right: 0; bottom: 0; width: 100%; transform: none;
        flex-direction: column; align-items: stretch; gap: 12px;
        padding: 18px 16px calc(16px + env(safe-area-inset-bottom)); border-radius: 16px 16px 0 0;
        border-left: none; border-right: none; border-bottom: none;
      }
      .consent-icon { display: none; }
      .consent-text { padding-right: 36px; }
      .consent-text a { display: inline-block; padding: 12px 0; margin: -12px 0; }
      .consent-close { display: flex; }
      .consent-actions { display: grid; grid-template-columns: 1fr 1fr; }
      @media (prefers-reduced-motion: no-preference) {
        @keyframes consentIn  { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes consentOut { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(12px); } }
      }
    }
  `;

  function privacyHref() {
    // Works from the site root and from file:// previews.
    return location.protocol === 'file:' ? 'privacy.html' : '/privacy';
  }

  function shouldShowBanner() {
    return ANALYTICS_ENABLED === true && getConsent() === null && !globalOptOut()
      && read('sessionStorage', DISMISS_KEY) !== '1';
  }

  function hideBanner(el) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { el.remove(); return; }
    el.classList.add('is-leaving');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 400); // fallback if the animation never runs
  }

  function showBanner() {
    if (document.getElementById('consent-banner')) return;

    if (!document.getElementById('consent-banner-css')) {
      const style = document.createElement('style');
      style.id = 'consent-banner-css';
      style.textContent = BANNER_CSS;
      document.head.appendChild(style);
    }

    const el = document.createElement('div');
    el.id = 'consent-banner';
    el.className = 'consent-banner';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Analytics consent');
    el.innerHTML =
      '<div class="consent-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M7 15v-4"/><path d="M12 15V7"/><path d="M17 15v-6"/></svg></div>' +
      '<p class="consent-text"><strong>Help improve JCMD?</strong> With your OK, this site counts page visits ' +
      'anonymously, with no ads and no selling of data. You can change your mind any time. ' +
      '<a href="' + privacyHref() + '">Privacy policy</a></p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="consent-btn decline">Decline</button>' +
        '<button type="button" class="consent-btn accept">Accept</button>' +
      '</div>' +
      '<button type="button" class="consent-close" aria-label="Close and decide later">&times;</button>';

    el.querySelector('.accept').addEventListener('click', () => {
      setConsent('accepted'); hideBanner(el); trackPageview();
    });
    el.querySelector('.decline').addEventListener('click', () => {
      setConsent('declined'); hideBanner(el);
    });
    // Closing is "not now": nothing is tracked and no choice is stored; asks again next visit.
    el.querySelector('.consent-close').addEventListener('click', () => {
      write('sessionStorage', DISMISS_KEY, '1'); hideBanner(el);
    });

    document.body.appendChild(el);
  }

  // ── Optional consent controls on the privacy page ──
  // Any element with [data-consent-controls] stays hidden unless analytics is enabled.
  function initConsentControls() {
    document.querySelectorAll('[data-consent-controls]').forEach(box => {
      if (!ANALYTICS_ENABLED) { box.hidden = true; return; }
      const status = box.querySelector('[data-consent-status]');
      const render = () => {
        const c = globalOptOut() ? 'declined (your browser sends a Global Privacy Control signal)' : (getConsent() || 'not chosen yet');
        if (status) status.textContent = c;
      };
      box.querySelectorAll('[data-consent-set]').forEach(btn => {
        btn.addEventListener('click', () => setConsent(btn.getAttribute('data-consent-set')));
      });
      box.querySelectorAll('[data-consent-reset]').forEach(btn => {
        btn.addEventListener('click', () => { resetConsent(); if (shouldShowBanner()) showBanner(); });
      });
      document.addEventListener('jcmd:consent', render);
      render();
      box.hidden = false;
    });
  }

  function init() {
    initConsentControls();
    if (shouldShowBanner()) showBanner();
    trackPageview();
  }

  window.JCMDAnalytics = {
    enabled: ANALYTICS_ENABLED,
    getConsent: getConsent,
    setConsent: setConsent,
    resetConsent: resetConsent,
    trackEvent: trackEvent,
    trackPageview: trackPageview,
    isActive: isActive,
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
