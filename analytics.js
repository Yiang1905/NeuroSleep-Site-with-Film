/* Analytics loader — NeuroSleep Technology
 *
 * Status: ENABLED (Google Analytics 4). Measurement ID G-J23VNSTMWR,
 * created 2026-12-06. The loader sends page views to GA4 (anonymize_ip
 * on). See ANALYTICS-SETUP.md for details.
 *
 * HOW TO ENABLE (pick one):
 *   A. Google Analytics 4 — create a GA4 property, copy its Measurement ID
 *      (looks like G-XXXXXXXXXX), and paste it into GA_MEASUREMENT_ID below.
 *   B. GoatCounter (free, no cookies) — create a site at goatcounter.com and
 *      paste its address (e.g. "yianghealth.goatcounter.com") into
 *      GOATCOUNTER_SITE below.
 *
 * Do NOT invent a Measurement ID: a wrong or placeholder ID means no data is
 * collected at all, which is exactly what this file does on purpose.
 */
(function () {
  'use strict';

  var GA_MEASUREMENT_ID = 'G-J23VNSTMWR'; // GA4 Measurement ID (NeuroSleep), created 2026-12-06
  var GOATCOUNTER_SITE = ''; // TODO (alternative): e.g. 'neurosleep.goatcounter.com'

  function isPlaceholder(id) {
    return !id || id === 'G-XXXXXXXXXX' || !/^G-[A-Z0-9]{6,}$/.test(id);
  }

  function loadScript(src, attrs) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    if (attrs) {
      for (var k in attrs) s.setAttribute(k, attrs[k]);
    }
    document.head.appendChild(s);
    return s;
  }

  // Only run on real web pages, not when a file is opened directly from disk.
  if (location.protocol !== 'http:' && location.protocol !== 'https:') return;

  if (GOATCOUNTER_SITE) {
    // GoatCounter: privacy-friendly, no cookies, no personal data.
    loadScript('https://' + GOATCOUNTER_SITE + '/count.js', {
      'data-goatcounter': 'https://' + GOATCOUNTER_SITE + '/count'
    });
    return;
  }

  if (isPlaceholder(GA_MEASUREMENT_ID)) {
    if (window.console && console.info) {
      console.info('[analytics] disabled — no Measurement ID configured. See ANALYTICS-SETUP.md.');
    }
    return;
  }

  // Google Analytics 4.
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  loadScript('https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID);
})();
