/* Google Analytics for duostrick.com and our web games. One file for all sites: the original is company/analytics/ga.js in the
   business folder; copy it with `node company/analytics/spread.mjs`. Never edit a copy. Not part of the portal copies.
   - Visitors in the EEA, the UK and Switzerland are asked first; until they say yes nothing of Google is loaded.
   - Nothing is sent when the browser asks not to be tracked, when counting is switched off in the game, on localhost, to bots,
     or in our own browsers (open any page once with ?ds=me; ?ds=visitor undoes it).
   - Google's own automatic events ("enhanced measurement") are switched off for this stream: they ignored our settings and sent raw addresses.
   - Shared puzzles travel behind the # of an address; that part is never sent. Behind ? only campaign tags are kept.
   - Google's tag counts the page a visit starts on by itself (exactly once, tested); this file adds the later screens. */
(() => {
  const ID = 'G-63QHXLET1P', tag = document.currentScript, site = tag?.dataset.site || 'site', isGame = site !== 'site';
  const GAMES = ['islemend', 'embersneeze', 'mailferry', 'toyblink', 'knotbreeze', 'purlpeak', 'slumbermoss', 'marginfox', 'nonoglow', 'alibilane'];
  const EEA = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH AX GF GP MQ YT RE MF GI'.split(' ');
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } };
  const q = new URLSearchParams(location.search); if (q.get('ds') === 'me') put('ds-internal', '1'); if (q.get('ds') === 'visitor') { try { localStorage.removeItem('ds-internal'); } catch { /* */ } }
  const TEST = q.get('ds') === 'test'; /* our own check: marks everything as debug traffic, and works in a driven browser */
  const never = () => (!TEST && (navigator.webdriver || /^(localhost|127\.|\[::1\]|192\.168\.)/.test(location.hostname) || get('ds-internal') === '1')) || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const switchedOff = () => { if (get('ds-ga') === 'no') return true; try { return JSON.parse(get(site) || '{}')?.set?.count === false; } catch { return false; } };
  let started = false, needAsk = false, asked = false, page = ''; const waiting = [];
  window.dataLayer = window.dataLayer || []; function gtag() { window.dataLayer.push(arguments); }

  /* address without shared puzzles or typed text */
  const clean = (href) => { const u = new URL(href, location.href), keep = new URLSearchParams(); for (const [k, v] of u.searchParams) if (/^(utm_\w+|gclid|_gl)$/.test(k)) keep.set(k, v); const s = keep.toString(); return u.origin + u.pathname + (s ? '?' + s : ''); };
  const levelOf = () => { const p = location.pathname.split('/').filter(Boolean); return p.length > 1 && /^[\w-]{1,24}$/.test(p.at(-1)) ? p.at(-1) : p[0] || 'home'; };

  function send(name, params = {}) {
    if (never() || switchedOff()) return; const all = { site, content_group: site, page_location: page, ...params };
    if (!started) { if (waiting.length < 40) waiting.push([name, all]); return; } gtag('event', name, all);
  }
  /* also for what Google adds by itself (first visit, time on page) */
  const defaults = () => gtag('set', { page_location: page, site, content_group: site });
  function view() {
    const now = clean(location.href); if (now === page) return; const from = page; page = now; if (started) defaults(); if (!from) return;
    send('page_view', { page_location: now, page_title: document.title, page_referrer: from });
  }
  function start() {
    if (started || never() || switchedOff()) return; started = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('set', 'linker', { domains: ['duostrick.com', ...GAMES.map((g) => g + '.pages.dev')] });
    defaults(); gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000, ...(TEST ? { debug_mode: true } : {}) });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.append(s);
    for (const [n, p] of waiting.splice(0)) gtag('event', n, p);
  }

  /* what the games count (src/kit/count.js) → names in Google Analytics */
  const NAMES = { play: 'level_start', solve: 'level_complete', daily: 'daily_play', custom: 'friend_puzzle', hint: 'hint_used', help: 'hint_used', open: 'chapter_open', decor: 'item_buy', story: 'story_finish', storyend: 'story_finish', end: 'story_finish', share: 'share' };
  const TOOLS = { maker: 1, solver: 1, print: 1, grid: 1 };
  window.dsTrack = (e) => {
    if (e === 'visit') return; if (TOOLS[e]) return send('tool_use', { tool: e });
    send(NAMES[e] || 'game_' + String(e).replace(/\W/g, '').slice(0, 30), { level_name: levelOf() }); if (e === 'solve' && needAsk) setTimeout(ask, 1800);
  };

  /* the question for Europe: small, two equal buttons, never over a puzzle in play */
  function ask() {
    if (asked || get('ds-ga') || never() || switchedOff()) return; asked = true;
    const d = document.createElement('div'); d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Visitor statistics');
    d.style.cssText = `position:fixed;z-index:99999;left:50%;transform:translateX(-50%);${isGame && document.getElementById('app') ? 'top:calc(8px + env(safe-area-inset-top))' : 'bottom:calc(12px + env(safe-area-inset-bottom))'};width:min(430px,calc(100vw - 24px));box-sizing:border-box;padding:14px 16px;border-radius:16px;background:#fffdf8;color:#26222f;box-shadow:0 10px 34px rgba(20,14,50,.28);font:500 16px/1.45 inherit;font-family:inherit;text-align:left`;
    const p = document.createElement('p'); p.style.cssText = 'margin:0 0 10px'; p.append('May Google Analytics count your visit? It helps us see which games people like. '); const a = document.createElement('a'); a.href = isGame ? '/privacy/' : '/privacy-policy'; a.textContent = 'What it stores'; a.style.color = '#3b3a9e'; p.append(a);
    const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
    for (const [t, v] of [['No, thanks', 'no'], ['Yes, count me', 'yes']]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'flex:1;min-height:46px;border:2px solid #3b3a9e;border-radius:12px;background:#fff;color:#2b2a80;font:700 16px/1 inherit;font-family:inherit;cursor:pointer'; b.addEventListener('click', () => { choose(v); d.remove(); }); row.append(b); }
    d.append(p, row); document.body.append(d);
  }
  function choose(v) { put('ds-ga', v); window['ga-disable-' + ID] = v === 'no'; if (v === 'yes') { needAsk = false; start(); } else { waiting.length = 0; for (const c of document.cookie.split('; ')) if (/^_ga/.test(c)) for (const dom of ['', '; domain=' + location.hostname, '; domain=.' + location.hostname]) document.cookie = c.split('=')[0] + '=; max-age=0; path=/' + dom; } panel(); }
  /* the switch on the privacy page */
  function panel() {
    const el = document.getElementById('ga-choice'); if (!el) return; el.textContent = '';
    if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') { el.textContent = 'Google Analytics is off: your browser asks not to be tracked.'; return; }
    const on = get('ds-ga') === 'yes' || (!needAsk && !switchedOff()), b = document.createElement('button'); b.type = 'button'; b.textContent = on ? 'Turn it off' : 'Turn it on'; b.style.cssText = 'min-height:44px;padding:0 18px;margin-left:10px;border:2px solid currentColor;border-radius:12px;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer';
    b.addEventListener('click', () => choose(on ? 'no' : 'yes')); el.append(`Google Analytics is ${on ? 'on' : 'off'} in this browser.`, b);
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'); if (!a) return; let u; try { u = new URL(a.href); } catch { return; }
    const place = location.pathname.split('/').filter(Boolean)[0] || 'home', game = GAMES.find((g) => u.hostname === g + '.pages.dev');
    if (u.hostname === 'play.google.com') send('store_click', { target: u.searchParams.get('id') || 'developer', place }); else if (game && game !== site) send('game_open', { target: game, place }); else if (u.hostname === 'duostrick.com' && isGame) send('studio_click', { target: 'duostrick', place }); else if (/^https?:$/.test(u.protocol) && u.hostname !== location.hostname) send('outbound_click', { target: u.hostname, place });
  }, true);
  let errors = 0; addEventListener('error', (e) => { if (e.filename?.startsWith(location.origin) && errors++ < 3) send('exception', { description: String(e.message).slice(0, 100), fatal: false }); });

  view();
  for (const f of ['pushState', 'replaceState']) { const was = history[f]; history[f] = function (...x) { const r = was.apply(this, x); setTimeout(view, 60); return r; }; } addEventListener('popstate', () => setTimeout(view, 60));

  /* start after the page is ready, so the game never waits for Google */
  const ready = async () => {
    if (never()) return panel(); const said = get('ds-ga');
    if (said !== 'yes' && said !== 'no') { let land = ''; try { land = ((await (await fetch('/cdn-cgi/trace')).text()).match(/^loc=(\w+)/m) || [])[1] || ''; } catch { /* unknown: ask */ } needAsk = !land || land === 'XX' || land === 'T1' || EEA.includes(land); }
    panel(); if (switchedOff()) return; if (!needAsk) return start(); if (!isGame || !document.getElementById('app')) ask();
  };
  const soon = () => (window.requestIdleCallback ? requestIdleCallback(ready, { timeout: 2500 }) : setTimeout(ready, 1200)); if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
})();
