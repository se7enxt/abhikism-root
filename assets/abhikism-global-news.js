/* #abhikism Global News Tab & Cross-Subdomain Unread Notification (v1.0.0)
 * CSP v2 strict: zero inline onclick, zero eval, zero remote scripts.
 * Fetches https://abhikism.com/assets/news_feed.json?v=<minute> (CORS * + connect-src *.abhikism.com).
 * Syncs seen state across *.abhikism.com via non-PII abk_news_seen cookie (+ localStorage fallback).
 */
(function (root) {
  'use strict';

  var COOKIE_NAME = 'abk_news_seen';
  var STORAGE_KEY = 'abk_news_seen';
  var STYLE_ID = 'abk-global-news-style';
  var DIALOG_ID = 'abk-gnews-dialog';
  var OVERLAY_ID = 'abk-gnews-overlay';
  var JSONLD_ID = 'abk-gnews-jsonld';

  var CATEGORY_LABELS = {
    all: 'All',
    music: 'Music',
    games: 'Games',
    festival: 'Festivals',
    code: 'Code & Apps',
    community: 'Community',
    consulting: 'Consulting'
  };

  var state = {
    items: [],
    category: 'all',
    highlightedSlug: '',
    lastTrigger: null,
    initialized: false,
    loading: false
  };

  function getTodayMidnight() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function parseDateMidnight(dateStr) {
    if (!dateStr) return null;
    var parts = String(dateStr).split('T')[0].trim().split('-');
    if (parts.length < 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d) || m < 0 || m > 11 || d < 1 || d > 31) return null;
    var dt = new Date(y, m, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m || dt.getDate() !== d) return null;
    return dt;
  }

  function isItemActive(item, todayMidnight) {
    if (!item || typeof item !== 'object') return false;
    if (item.archived === true) return false;
    var today = todayMidnight || getTodayMidnight();
    var exp = parseDateMidnight(item.expires_at);
    if (!exp) {
      var pub = parseDateMidnight(item.date);
      if (pub) exp = new Date(pub.getFullYear(), pub.getMonth(), pub.getDate() + 30);
    }
    if (!exp) return true;
    return today.getTime() <= exp.getTime();
  }

  function sortNewestFirst(items) {
    return items.slice().sort(function (a, b) {
      var da = String((a && a.date) || '');
      var db = String((b && b.date) || '');
      if (db !== da) return db < da ? -1 : 1;
      var pa = a && a.pinned ? 1 : 0;
      var pb = b && b.pinned ? 1 : 0;
      if (pb !== pa) return pb - pa;
      var sa = String((a && (a.slug || a.id)) || '');
      var sb = String((b && (b.slug || b.id)) || '');
      return sa < sb ? -1 : sa > sb ? 1 : 0;
    });
  }

  function normalizeActiveItems(raw) {
    if (!Array.isArray(raw)) return [];
    var today = getTodayMidnight();
    return sortNewestFirst(raw.filter(function (it) { return isItemActive(it, today); }));
  }

  function itemKey(item) {
    return String((item && item.date) || '') + '|' + String((item && (item.slug || item.id)) || '');
  }

  function makeSeenToken(items) {
    var active = normalizeActiveItems(items);
    if (!active.length) return '';
    var newest = active[0];
    return String(newest.date || '') + '|' + String(active.length) + '|' + String(newest.slug || newest.id || '');
  }

  function parseSeenToken(token) {
    if (!token || typeof token !== 'string') return null;
    var parts = token.split('|');
    if (parts.length < 2) return null;
    if (parts.length === 2) {
      return { date: parts[0], count: -1, slug: parts[1], raw: token };
    }
    var cnt = parseInt(parts[1], 10);
    return { date: parts[0], count: isNaN(cnt) ? -1 : cnt, slug: parts.slice(2).join('|'), raw: token };
  }

  function readCookie(name) {
    try {
      var cookies = String(document.cookie || '').split(';');
      var prefix = name + '=';
      for (var i = 0; i < cookies.length; i++) {
        var c = cookies[i].trim();
        if (c.indexOf(prefix) === 0) {
          return decodeURIComponent(c.slice(prefix.length));
        }
      }
    } catch (err) {}
    return '';
  }

  function readSeenToken() {
    var fromCookie = readCookie(COOKIE_NAME);
    if (fromCookie) return fromCookie;
    try {
      return String(localStorage.getItem(STORAGE_KEY) || '');
    } catch (err) {
      return '';
    }
  }

  function isAbhikismHost(hostname) {
    var h = String(hostname || '').toLowerCase();
    return h === 'abhikism.com' || h.slice(-13) === '.abhikism.com';
  }

  function writeSeenToken(token) {
    if (!token) return;
    try {
      var host = (root.location && root.location.hostname) || '';
      var parts = [
        COOKIE_NAME + '=' + encodeURIComponent(token),
        'Path=/',
        'Max-Age=31536000',
        'SameSite=Lax'
      ];
      if (isAbhikismHost(host)) {
        parts.push('Domain=.abhikism.com');
        parts.push('Secure');
      } else if (root.location && root.location.protocol === 'https:') {
        parts.push('Secure');
      }
      document.cookie = parts.join('; ');
    } catch (err) {}
    try {
      localStorage.setItem(STORAGE_KEY, token);
    } catch (err) {}
  }

  function computeUnread(items, seenTokenStr) {
    var active = normalizeActiveItems(items);
    if (!active.length) return 0;
    var parsed = parseSeenToken(seenTokenStr);
    if (!parsed) {
      var today = getTodayMidnight();
      var recent = 0;
      for (var i = 0; i < active.length; i++) {
        var dt = parseDateMidnight(active[i].date);
        if (!dt) continue;
        var age = Math.round((today.getTime() - dt.getTime()) / 86400000);
        if (age >= 0 && age <= 14) recent++;
      }
      return recent > 0 ? recent : 1;
    }
    var currentToken = makeSeenToken(active);
    if (parsed.raw === currentToken) return 0;
    var count = 0;
    for (var j = 0; j < active.length; j++) {
      var d = String(active[j].date || '');
      var slug = String(active[j].slug || active[j].id || '');
      if (d > parsed.date) {
        count++;
      } else if (d === parsed.date && slug && slug !== parsed.slug) {
        count++;
      }
    }
    if (count === 0 && parsed.count >= 0 && active.length > parsed.count) {
      count = active.length - parsed.count;
    }
    return count;
  }

  function safeCtaUrl(raw) {
    if (typeof raw !== 'string') return '';
    var trimmed = raw.trim();
    if (!trimmed) return '';
    if (trimmed.charAt(0) === '#') return trimmed;
    if (/^\/(?!\/)/.test(trimmed)) return trimmed;
    try {
      var u = new URL(trimmed);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
    } catch (err) {}
    return '';
  }

  function formatPrettyDate(dateStr) {
    var dt = parseDateMidnight(dateStr);
    if (!dt) return String(dateStr || '');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return dt.getDate() + ' ' + months[dt.getMonth()] + ' ' + dt.getFullYear();
  }

  function getDeadlineLabel(deadlineStr) {
    var end = parseDateMidnight(deadlineStr);
    if (!end) return '';
    var today = getTodayMidnight();
    var diff = Math.round((end.getTime() - today.getTime()) / 86400000);
    if (diff < 0) return '';
    if (diff === 0) return 'Ends today';
    if (diff === 1) return 'Ends tomorrow';
    return diff + ' days left';
  }

  function isExternalHttp(url) {
    if (!/^https?:\/\//i.test(url)) return false;
    try {
      var parsed = new URL(url);
      return parsed.hostname !== ((root.location && root.location.hostname) || '');
    } catch (err) {
      return true;
    }
  }

  function getFeedCandidates() {
    var ver = Math.floor(Date.now() / 60000);
    var host = String((root.location && root.location.hostname) || '').toLowerCase();
    var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '';
    if (isLocal) {
      return ['/assets/news_feed.json?v=' + ver, 'https://abhikism.com/assets/news_feed.json?v=' + ver];
    }
    if (host === 'abhikism.com' || host === 'www.abhikism.com' || host === 'songs.abhikism.com') {
      return ['/assets/news_feed.json?v=' + ver, 'https://abhikism.com/assets/news_feed.json?v=' + ver];
    }
    return ['https://abhikism.com/assets/news_feed.json?v=' + ver];
  }

  function injectStyles() {
    if (!document.head || document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      ':root {',
      '  --abk-news-bg: #141210;',
      '  --abk-news-surface: #1e1a16;',
      '  --abk-news-surface-2: #27221c;',
      '  --abk-news-ink: #f0eadc;',
      '  --abk-news-ink-soft: #cdc4b2;',
      '  --abk-news-muted: #9e9484;',
      '  --abk-news-rule: #3a332b;',
      '  --abk-news-signal: #cc4b2f;',
      '  --abk-news-signal-ink: #faf7f0;',
      '  --abk-news-accent: #d99b43;',
      '  --abk-news-accent-ink: #141210;',
      '  --abk-news-font-display: "Barlow Condensed", "Avenir Next Condensed", ui-sans-serif, sans-serif;',
      '  --abk-news-font-body: "Barlow", "Avenir Next", ui-sans-serif, sans-serif;',
      '  --abk-news-font-mono: "IBM Plex Mono", ui-monospace, monospace;',
      '}',
      '.abk-gnews-nav-btn {',
      '  appearance: none;',
      '  background: transparent;',
      '  border: 0;',
      '  color: inherit;',
      '  font: inherit;',
      '  font-size: inherit;',
      '  font-weight: inherit;',
      '  cursor: pointer;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  padding: 0;',
      '  line-height: inherit;',
      '  text-decoration: none;',
      '  transition: color 140ms ease;',
      '}',
      '.abk-gnews-nav-btn:hover { color: var(--abk-news-accent); text-decoration: underline; text-decoration-color: var(--abk-news-accent); text-underline-offset: 5px; }',
      '.abk-gnews-nav-btn:focus-visible, .abk-gnews-close:focus-visible, .abk-gnews-chip:focus-visible, .abk-gnews-cta:focus-visible, .abk-gnews-share:focus-visible {',
      '  outline: 2px solid var(--abk-news-accent);',
      '  outline-offset: 2px;',
      '}',
      '.abk-gnews-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  min-width: 18px;',
      '  height: 18px;',
      '  padding: 0 5px;',
      '  background: var(--abk-news-signal);',
      '  color: var(--abk-news-signal-ink);',
      '  font-family: var(--abk-news-font-mono);',
      '  font-size: 11px;',
      '  font-weight: 500;',
      '  line-height: 1;',
      '  border-radius: 999px;',
      '  font-variant-numeric: tabular-nums;',
      '}',
      '.abk-gnews-badge[hidden] { display: none; }',
      '.abk-gnews-overlay {',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 9990;',
      '  background: rgba(12, 10, 8, 0.82);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 20px;',
      '}',
      '.abk-gnews-overlay[hidden] { display: none; }',
      '.abk-gnews-dialog {',
      '  width: 100%;',
      '  max-width: 720px;',
      '  max-height: 86vh;',
      '  display: flex;',
      '  flex-direction: column;',
      '  background: var(--abk-news-bg);',
      '  color: var(--abk-news-ink-soft);',
      '  border: 1px solid var(--abk-news-rule);',
      '  border-top: 3px solid var(--abk-news-signal);',
      '  font-family: var(--abk-news-font-body);',
      '  overflow: hidden;',
      '}',
      '.abk-gnews-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px;',
      '  padding: 18px 22px 14px;',
      '  border-bottom: 1px solid var(--abk-news-rule);',
      '}',
      '.abk-gnews-title {',
      '  margin: 0;',
      '  font-family: var(--abk-news-font-display);',
      '  font-size: 32px;',
      '  font-weight: 700;',
      '  line-height: 1;',
      '  color: var(--abk-news-ink);',
      '}',
      '.abk-gnews-sub {',
      '  margin: 4px 0 0;',
      '  font-size: 13px;',
      '  color: var(--abk-news-muted);',
      '}',
      '.abk-gnews-close {',
      '  appearance: none;',
      '  background: var(--abk-news-surface);',
      '  color: var(--abk-news-ink);',
      '  border: 1px solid var(--abk-news-rule);',
      '  font-family: var(--abk-news-font-mono);',
      '  font-size: 12px;',
      '  padding: 7px 12px;',
      '  cursor: pointer;',
      '}',
      '.abk-gnews-close:hover { border-color: var(--abk-news-accent); color: var(--abk-news-accent); }',
      '.abk-gnews-filters {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  gap: 8px;',
      '  padding: 12px 22px;',
      '  border-bottom: 1px solid var(--abk-news-rule);',
      '  background: var(--abk-news-surface);',
      '}',
      '.abk-gnews-chip {',
      '  appearance: none;',
      '  background: transparent;',
      '  color: var(--abk-news-ink-soft);',
      '  border: 1px solid var(--abk-news-rule);',
      '  font-family: var(--abk-news-font-body);',
      '  font-size: 13px;',
      '  font-weight: 500;',
      '  padding: 5px 11px;',
      '  cursor: pointer;',
      '}',
      '.abk-gnews-chip[aria-pressed="true"] {',
      '  background: var(--abk-news-accent);',
      '  border-color: var(--abk-news-accent);',
      '  color: var(--abk-news-accent-ink);',
      '}',
      '.abk-gnews-list {',
      '  overflow-y: auto;',
      '  padding: 16px 22px 22px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 14px;',
      '}',
      '.abk-gnews-item {',
      '  padding: 16px;',
      '  background: var(--abk-news-surface);',
      '  border: 1px solid var(--abk-news-rule);',
      '}',
      '.abk-gnews-item.is-highlighted { border-color: var(--abk-news-accent); }',
      '.abk-gnews-meta {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  margin-bottom: 8px;',
      '}',
      '.abk-gnews-tags { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }',
      '.abk-gnews-tag {',
      '  font-family: var(--abk-news-font-mono);',
      '  font-size: 11px;',
      '  color: var(--abk-news-ink);',
      '  background: var(--abk-news-surface-2);',
      '  border: 1px solid var(--abk-news-rule);',
      '  padding: 2px 7px;',
      '}',
      '.abk-gnews-tag.is-deadline { background: var(--abk-news-signal); border-color: var(--abk-news-signal); color: var(--abk-news-signal-ink); }',
      '.abk-gnews-date { font-family: var(--abk-news-font-mono); font-size: 12px; color: var(--abk-news-muted); font-variant-numeric: tabular-nums; }',
      '.abk-gnews-item-title { margin: 0 0 6px; font-family: var(--abk-news-font-display); font-size: 24px; font-weight: 700; line-height: 1.12; color: var(--abk-news-ink); }',
      '.abk-gnews-summary { margin: 0; font-size: 14px; line-height: 1.5; color: var(--abk-news-ink-soft); }',
      '.abk-gnews-body { margin: 8px 0 0; font-size: 13px; line-height: 1.55; color: var(--abk-news-muted); }',
      '.abk-gnews-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; }',
      '.abk-gnews-cta {',
      '  display: inline-block;',
      '  background: var(--abk-news-accent);',
      '  color: var(--abk-news-accent-ink);',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  padding: 7px 14px;',
      '  text-decoration: none;',
      '}',
      '.abk-gnews-cta:hover { opacity: 0.9; }',
      '.abk-gnews-share {',
      '  appearance: none;',
      '  background: transparent;',
      '  color: var(--abk-news-ink-soft);',
      '  border: 1px solid var(--abk-news-rule);',
      '  font-family: var(--abk-news-font-mono);',
      '  font-size: 12px;',
      '  padding: 6px 10px;',
      '  cursor: pointer;',
      '}',
      '.abk-gnews-share:hover { border-color: var(--abk-news-accent); color: var(--abk-news-accent); }',
      '.abk-gnews-empty { margin: 12px 0; font-size: 14px; color: var(--abk-news-muted); }',
      '@media (max-width: 580px) {',
      '  .abk-gnews-overlay { padding: 10px; }',
      '  .abk-gnews-head, .abk-gnews-filters, .abk-gnews-list { padding-left: 14px; padding-right: 14px; }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  .abk-gnews-nav-btn { transition: none; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function updateBadges() {
    var count = computeUnread(state.items, readSeenToken());
    var badges = document.querySelectorAll('[data-abk-gnews-badge]');
    for (var i = 0; i < badges.length; i++) {
      var b = badges[i];
      if (count > 0) {
        b.textContent = count > 9 ? '9+' : String(count);
        b.hidden = false;
        if (b.parentElement) {
          b.parentElement.setAttribute('aria-label', 'News (' + count + ' unread)');
        }
      } else {
        b.textContent = '';
        b.hidden = true;
        if (b.parentElement) {
          b.parentElement.setAttribute('aria-label', 'News');
        }
      }
    }
    var legacyDot = document.getElementById('news-live-dot');
    if (legacyDot && legacyDot.classList) {
      legacyDot.classList.toggle('visible', count > 0);
    }
  }

  function injectJsonLd() {
    if (!document.head || document.getElementById('news-jsonld')) return;
    var active = normalizeActiveItems(state.items);
    var existing = document.getElementById(JSONLD_ID);
    if (!active.length) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return;
    }
    if (!existing) {
      existing = document.createElement('script');
      existing.type = 'application/ld+json';
      existing.id = JSONLD_ID;
      document.head.appendChild(existing);
    }
    var payload = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '#abhikism News & Updates',
      itemListElement: active.slice(0, 12).map(function (it, idx) {
        return {
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': it.deadline ? 'Event' : 'NewsArticle',
            headline: String(it.title || ''),
            name: String(it.title || ''),
            datePublished: String(it.date || ''),
            description: String(it.summary || ''),
            url: 'https://abhikism.com/#news/' + String(it.slug || '')
          }
        };
      })
    };
    existing.textContent = JSON.stringify(payload);
  }

  function ensureNavButton() {
    var navList = document.querySelector('header.masthead ul.nav, header.site-nav ul.nav-links');
    if (!navList) return;
    if (navList.querySelector('[data-abk-global-news-btn]')) return;
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'abk-gnews-nav-btn';
    btn.setAttribute('data-abk-global-news-btn', '1');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-controls', DIALOG_ID);
    btn.setAttribute('aria-label', 'News');

    var label = document.createElement('span');
    label.textContent = 'News';
    var badge = document.createElement('span');
    badge.className = 'abk-gnews-badge';
    badge.setAttribute('data-abk-gnews-badge', '1');
    badge.hidden = true;

    btn.appendChild(label);
    btn.appendChild(badge);
    li.appendChild(btn);

    var memberLink = navList.querySelector('a[href*="users.abhikism.com"]');
    var memberLi = memberLink ? memberLink.parentElement : null;
    if (memberLi && memberLi.parentElement === navList) {
      navList.insertBefore(li, memberLi);
    } else {
      navList.appendChild(li);
    }
  }

  function ensureModal() {
    var existing = document.getElementById(OVERLAY_ID);
    if (existing) return existing;

    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.className = 'abk-gnews-overlay';
    overlay.hidden = true;

    var dialog = document.createElement('div');
    dialog.id = DIALOG_ID;
    dialog.className = 'abk-gnews-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'abk-gnews-title');

    var head = document.createElement('div');
    head.className = 'abk-gnews-head';

    var titleWrap = document.createElement('div');
    var titleEl = document.createElement('h2');
    titleEl.id = 'abk-gnews-title';
    titleEl.className = 'abk-gnews-title';
    titleEl.textContent = 'News & updates';
    var subEl = document.createElement('p');
    subEl.className = 'abk-gnews-sub';
    subEl.textContent = 'Active #abhikism releases, games, festivals, and tools (last 30 days).';
    titleWrap.appendChild(titleEl);
    titleWrap.appendChild(subEl);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'abk-gnews-close';
    closeBtn.setAttribute('data-abk-gnews-close', '1');
    closeBtn.setAttribute('aria-label', 'Close News and updates');
    closeBtn.textContent = 'Close';

    head.appendChild(titleWrap);
    head.appendChild(closeBtn);

    var filters = document.createElement('div');
    filters.id = 'abk-gnews-filters';
    filters.className = 'abk-gnews-filters';

    var list = document.createElement('div');
    list.id = 'abk-gnews-list';
    list.className = 'abk-gnews-list';

    dialog.appendChild(head);
    dialog.appendChild(filters);
    dialog.appendChild(list);
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    return overlay;
  }

  function renderModal() {
    ensureModal();
    var filtersEl = document.getElementById('abk-gnews-filters');
    var listEl = document.getElementById('abk-gnews-list');
    if (!filtersEl || !listEl) return;

    var active = normalizeActiveItems(state.items);
    var catSet = { all: true };
    active.forEach(function (it) {
      var c = String(it.category || '').toLowerCase();
      if (c) catSet[c] = true;
    });

    filtersEl.textContent = '';
    Object.keys(CATEGORY_LABELS).forEach(function (catKey) {
      if (!catSet[catKey]) return;
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'abk-gnews-chip';
      chip.setAttribute('data-abk-gnews-cat', catKey);
      chip.setAttribute('aria-pressed', state.category === catKey ? 'true' : 'false');
      chip.textContent = CATEGORY_LABELS[catKey];
      filtersEl.appendChild(chip);
    });

    var filtered = state.category === 'all'
      ? active
      : active.filter(function (it) { return String(it.category || '').toLowerCase() === state.category; });

    listEl.textContent = '';
    if (!filtered.length) {
      var empty = document.createElement('p');
      empty.className = 'abk-gnews-empty';
      empty.textContent = state.loading ? 'Loading latest dispatches...' : 'No active updates in this category.';
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach(function (item) {
      var slug = String(item.slug || item.id || '');
      var card = document.createElement('article');
      card.className = 'abk-gnews-item' + (state.highlightedSlug && state.highlightedSlug === slug ? ' is-highlighted' : '');
      card.id = 'abk-gnews-card-' + slug;

      var meta = document.createElement('div');
      meta.className = 'abk-gnews-meta';

      var tags = document.createElement('div');
      tags.className = 'abk-gnews-tags';

      var catKey = String(item.category || '').toLowerCase();
      var catTag = document.createElement('span');
      catTag.className = 'abk-gnews-tag';
      catTag.textContent = CATEGORY_LABELS[catKey] || catKey || 'Update';
      tags.appendChild(catTag);

      var dl = getDeadlineLabel(item.deadline);
      if (dl) {
        var dlTag = document.createElement('span');
        dlTag.className = 'abk-gnews-tag is-deadline';
        dlTag.textContent = dl;
        tags.appendChild(dlTag);
      }

      var dateEl = document.createElement('span');
      dateEl.className = 'abk-gnews-date';
      dateEl.textContent = formatPrettyDate(item.date);

      meta.appendChild(tags);
      meta.appendChild(dateEl);

      var title = document.createElement('h3');
      title.className = 'abk-gnews-item-title';
      title.textContent = String(item.title || '');

      var summary = document.createElement('p');
      summary.className = 'abk-gnews-summary';
      summary.textContent = String(item.summary || '');

      card.appendChild(meta);
      card.appendChild(title);
      card.appendChild(summary);

      if (item.body) {
        var bodyP = document.createElement('p');
        bodyP.className = 'abk-gnews-body';
        bodyP.textContent = String(item.body);
        card.appendChild(bodyP);
      }

      var actions = document.createElement('div');
      actions.className = 'abk-gnews-actions';

      var safeUrl = safeCtaUrl(item.cta_url);
      if (safeUrl) {
        var cta = document.createElement('a');
        cta.className = 'abk-gnews-cta';
        cta.href = safeUrl;
        cta.textContent = String(item.cta_label || 'Open');
        if (isExternalHttp(safeUrl)) {
          cta.target = '_blank';
          cta.rel = 'noopener noreferrer';
        } else {
          cta.setAttribute('data-abk-gnews-close', '1');
        }
        actions.appendChild(cta);
      } else {
        actions.appendChild(document.createElement('span'));
      }

      if (slug) {
        var shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'abk-gnews-share';
        shareBtn.setAttribute('data-abk-gnews-share', slug);
        shareBtn.textContent = 'Copy link';
        actions.appendChild(shareBtn);
      }

      card.appendChild(actions);
      listEl.appendChild(card);
    });
  }

  function markSeen(overrideItems) {
    var source = Array.isArray(overrideItems) ? overrideItems : state.items;
    var token = makeSeenToken(source);
    if (token) writeSeenToken(token);
    updateBadges();
    return token;
  }

  function open(slug, triggerEl) {
    state.lastTrigger = triggerEl || document.activeElement || null;
    state.highlightedSlug = slug ? String(slug) : '';
    if (slug) state.category = 'all';

    // Ensure freshest active items & clear unread badge immediately across .abhikism.com
    markSeen();
    renderModal();

    var overlay = ensureModal();
    overlay.hidden = false;
    var closeBtn = overlay.querySelector('[data-abk-gnews-close]');
    if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();

    if (state.highlightedSlug) {
      var target = document.getElementById('abk-gnews-card-' + state.highlightedSlug);
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    if (!state.items.length) {
      refresh().then(function () {
        markSeen();
        renderModal();
      });
    }
  }

  function close() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) overlay.hidden = true;
    state.highlightedSlug = '';
    if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
      state.lastTrigger.focus();
    }
  }

  function copyShareLink(slug, btnEl) {
    var url = 'https://abhikism.com/#news/' + encodeURIComponent(slug);
    var done = function () {
      if (!btnEl) return;
      btnEl.textContent = 'Copied';
      setTimeout(function () { btnEl.textContent = 'Copy link'; }, 1400);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      done();
    }
  }

  function parseNewsHash() {
    var h = String((root.location && root.location.hash) || '');
    if (h === '#news' || h === '#news/') return { open: true, slug: '' };
    if (h.indexOf('#news/') === 0) return { open: true, slug: decodeURIComponent(h.slice(6).split(/[?#]/)[0]) };
    return { open: false, slug: '' };
  }

  function fetchJson(url) {
    if (typeof root.fetch !== 'function') return Promise.resolve(null);
    return root.fetch(url, { cache: 'no-store' }).then(function (resp) {
      if (!resp || !resp.ok) throw new Error('HTTP ' + (resp ? resp.status : '0'));
      return resp.json();
    });
  }

  function refresh() {
    if (state.loading) return Promise.resolve(state.items);
    state.loading = true;
    var candidates = getFeedCandidates();
    var idx = 0;

    function tryNext() {
      if (idx >= candidates.length) {
        state.loading = false;
        return Promise.resolve(state.items);
      }
      var url = candidates[idx++];
      return fetchJson(url).then(function (data) {
        if (!Array.isArray(data)) return tryNext();
        state.items = normalizeActiveItems(data);
        state.loading = false;
        updateBadges();
        injectJsonLd();
        var overlay = document.getElementById(OVERLAY_ID);
        if (overlay && !overlay.hidden) renderModal();
        return state.items;
      }).catch(function () {
        return tryNext();
      });
    }

    return tryNext();
  }

  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || typeof target.closest !== 'function') return;

      var overlay = document.getElementById(OVERLAY_ID);
      if (overlay && target === overlay) {
        close();
        return;
      }

      var openBtn = target.closest('[data-abk-global-news-btn], [data-open-global-news]');
      if (openBtn) {
        ev.preventDefault();
        open(openBtn.getAttribute('data-news-slug') || '', openBtn);
        return;
      }

      var closeBtn = target.closest('[data-abk-gnews-close]');
      if (closeBtn && overlay && !overlay.hidden) {
        close();
        return;
      }

      var catBtn = target.closest('[data-abk-gnews-cat]');
      if (catBtn) {
        state.category = catBtn.getAttribute('data-abk-gnews-cat') || 'all';
        renderModal();
        return;
      }

      var shareBtn = target.closest('[data-abk-gnews-share]');
      if (shareBtn) {
        copyShareLink(shareBtn.getAttribute('data-abk-gnews-share') || '', shareBtn);
        return;
      }

      var legacyBtn = target.closest('#news-modal-btn');
      if (legacyBtn) {
        markSeen(Array.isArray(root.NEWS_FEED_DATA) ? root.NEWS_FEED_DATA : state.items);
      }
    });

    document.addEventListener('keydown', function (ev) {
      var overlay = document.getElementById(OVERLAY_ID);
      if (ev.key === 'Escape' && overlay && !overlay.hidden) {
        close();
      }
    });

    root.addEventListener('hashchange', function () {
      var parsed = parseNewsHash();
      if (parsed.open) open(parsed.slug);
    });
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;
    injectStyles();
    ensureNavButton();
    bindEvents();
    if (Array.isArray(root.EMBEDDED_NEWS_FEED)) {
      state.items = normalizeActiveItems(root.EMBEDDED_NEWS_FEED);
      updateBadges();
    }
    refresh().then(function () {
      var parsed = parseNewsHash();
      if (parsed.open) open(parsed.slug);
    });
  }

  root.AbhikismGlobalNews = {
    open: open,
    close: close,
    refresh: refresh,
    markSeen: markSeen,
    getUnreadCount: function () { return computeUnread(state.items, readSeenToken()); },
    computeUnread: computeUnread,
    makeSeenToken: makeSeenToken,
    safeCtaUrl: safeCtaUrl,
    normalizeActiveItems: normalizeActiveItems
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
