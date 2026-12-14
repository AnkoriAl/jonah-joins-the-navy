/**
 * Source ledger, reverse citation index, and instant `/` Global Search
 * for The Periscope Deck v2 (/afterlives/).
 *
 * Zero-dependency ESM module importing `sources`, `sourceGroups`, and `passages`
 * directly from `./content.js`. Designed to run alongside `hidden="until-found"`
 * as a Safari-safe search fallback.
 */

import { sources, sourceGroups, passages } from './content.js';

const ERA_LABELS = Object.freeze({
  tv: '1970',
  record: '1975',
  book: '2012',
  today: 'Today'
});

const KIND_LABELS = Object.freeze({
  primary: 'Primary',
  scholarship: 'Scholarship',
  news: 'News report'
});

const GROUP_LABELS = new Map(sourceGroups);

const TYPE_LABELS = Object.freeze({
  overview: 'Overview',
  song: 'The Song',
  passage: 'Beside the Book',
  moment: 'Moment',
  version: 'Version & Trail',
  beside: 'Song Line',
  unpack: 'Deep Unpacking',
  trail: 'Dated Trail',
  question: 'Question',
  method: 'Method',
  limit: 'Unsettled Limit',
  closing: 'Closing Question',
  source: 'Source'
});

/**
 * Strip Hebrew cantillation/niqqud, normalize punctuation, and fold case
 * so searches match Hebrew with or without vowel points and English curly quotes.
 *
 * @param {string | null | undefined} value Input text.
 * @returns {string}
 */
export function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[’‘]/g, "'")
    .replace(/[”“]/g, '"')
    .replace(/[\u05BE\u05C0\u05C3–—-]/g, ' ')
    .replace(/[\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

// Separate adjacent blocks in search snippets without changing the source text.
function searchText(element) {
  if (!element?.cloneNode) return element?.textContent || '';
  const copy = element.cloneNode(true);
  copy.querySelectorAll('.print-only,.switch,.go').forEach(item => item.remove());
  copy.querySelectorAll('h1,h2,h3,h4,li,p,br,div,blockquote,small,.card-kicker span,.moment-tie-k')
    .forEach(item => { item.before(' '); item.after(' '); });
  return copy.textContent;
}

function makeSnippet(value, maxLen = 170) {
  const cleaned = cleanText(value);
  if (cleaned.length <= maxLen) return cleaned;
  const cut = cleaned.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function makeMatchExcerpt(text, tokens, maxLen = 170) {
  const cleaned = cleanText(text);
  if (!cleaned) return '';
  if (!tokens.length || cleaned.length <= maxLen) return makeSnippet(cleaned, maxLen);

  // Locate earliest token occurrence in normalized text, then map conservatively.
  const norm = normalizeSearchText(cleaned);
  let bestPos = -1;
  for (const tok of tokens) {
    const pos = norm.indexOf(tok);
    if (pos !== -1 && (bestPos === -1 || pos < bestPos)) bestPos = pos;
  }
  if (bestPos <= 40) return makeSnippet(cleaned, maxLen);

  // Use proportional offset when niqqud length differs slightly from visible length.
  const approxStart = Math.max(0, Math.floor((bestPos / Math.max(1, norm.length)) * cleaned.length) - 45);
  const spaceBefore = cleaned.indexOf(' ', approxStart);
  const start = spaceBefore > 0 && spaceBefore - approxStart < 20 ? spaceBefore + 1 : approxStart;
  const slice = cleaned.slice(start, start + maxLen - 2);
  const lastSpace = slice.lastIndexOf(' ');
  const endSlice = slice.length >= maxLen - 2 && lastSpace > 60 ? slice.slice(0, lastSpace) : slice;
  return `${start > 0 ? '…' : ''}${endSlice.trim()}${start + endSlice.length < cleaned.length ? '…' : ''}`;
}

/**
 * Whether a source entry is marked as recommended by the course instructor.
 *
 * @param {{meta?: string} | null | undefined} source Source record from `content.js`.
 * @returns {boolean}
 */
export function isRecommendedSource(source) {
  return Boolean(source && /recommended by my course instructor/i.test(source.meta || ''));
}

/**
 * Whether a source entry links to Canvas (`instructure.com`) and requires JTS sign-in.
 *
 * @param {{href?: string} | null | undefined} source Source record from `content.js`.
 * @returns {boolean}
 */
export function requiresJtsSignIn(source) {
  return Boolean(source && source.href && source.href.includes('instructure.com'));
}

/**
 * Human-readable link/access label matching the existing `(JTS sign-in)` convention.
 *
 * @param {{href?: string} | null | undefined} source Source record from `content.js`.
 * @returns {string}
 */
export function formatSourceAccessLabel(source) {
  if (!source || !source.href) return 'Print or archive copy; no public link';
  return requiresJtsSignIn(source) ? 'Open the source (JTS sign-in) ↗' : 'Open the source ↗';
}

/* ---------- Reverse citation index ---------- */

function describeCitationNode(button) {
  const section = button.closest('section[id]');
  const sectionId = section ? section.id : '';

  if (sectionId === 'tv' || sectionId === 'record' || sectionId === 'book' || sectionId === 'today') {
    const era = ERA_LABELS[sectionId];

    const momentCard = button.closest('.moment-card');
    if (momentCard) {
      const cards = [...section.querySelectorAll('.moment-card')];
      const idx = cards.indexOf(momentCard);
      const kicker = cleanText(momentCard.querySelector('.moment-k')?.textContent);
      return {
        label: `${era} · ${kicker || 'Moment'}`,
        view: 'moment',
        target: `${sectionId}/moment/${idx}`,
        stop: sectionId,
        lens: 'moment',
        index: idx
      };
    }

    const besideCard = button.closest('.beside-card');
    if (besideCard) {
      const cards = [...section.querySelectorAll('.beside-card')];
      const idx = cards.indexOf(besideCard);
      const heading = cleanText(besideCard.querySelector('h4')?.textContent);
      return {
        label: `${era} Line · ${heading || 'Comparison'}`,
        view: 'moment',
        target: `${sectionId}/beside/${idx}`,
        stop: sectionId,
        lens: 'beside',
        index: idx
      };
    }

    const pairing = button.closest('.pairing');
    if (pairing) {
      const pairingLabel = sectionId === 'record' ? '2 Kings 14:25' : 'Jonah 4:10–11';
      return {
        label: `${era} Pairing · ${pairingLabel}`,
        view: 'moment',
        target: `${sectionId}/unpack/pairing`,
        stop: sectionId,
        lens: 'unpack',
        index: 0
      };
    }

    const unpackBlock = button.closest('.unpack .block');
    if (unpackBlock) {
      const blocks = [...section.querySelectorAll('.unpack .block')];
      const idx = blocks.indexOf(unpackBlock);
      const heading = cleanText(unpackBlock.querySelector('h3')?.textContent);
      return {
        label: `${era} · ${heading || 'Unpacking'}`,
        view: 'moment',
        target: `${sectionId}/unpack/${idx}`,
        stop: sectionId,
        lens: 'unpack',
        index: idx
      };
    }

    const dateItem = button.closest('.context .dates li');
    if (dateItem) {
      const items = [...section.querySelectorAll('.context .dates li')];
      const idx = items.indexOf(dateItem);
      const dateLabel = cleanText(dateItem.querySelector('b')?.textContent);
      return {
        label: `${era} Trail · ${dateLabel || 'Date'}`,
        view: 'moment',
        target: `${sectionId}/version/date-${idx}`,
        stop: sectionId,
        lens: 'version',
        index: idx
      };
    }

    if (button.closest('.critic')) {
      return {
        label: `${era} · Critic`,
        view: 'moment',
        target: `${sectionId}/version/critic`,
        stop: sectionId,
        lens: 'version',
        index: 0
      };
    }

    if (button.closest('.stanza')) {
      return {
        label: `${era} · Stanza 3`,
        view: 'moment',
        target: `${sectionId}/version/stanza`,
        stop: sectionId,
        lens: 'version',
        index: 0
      };
    }

    const parentP = button.closest('p');
    if (button.closest('.two-rooms') || (parentP && parentP.previousElementSibling?.classList.contains('two-rooms'))) {
      return {
        label: 'Today · The room',
        view: 'moment',
        target: button.closest('.two-rooms') ? 'today/version/two-rooms' : 'today/version/room-note',
        stop: 'today',
        lens: 'version',
        index: 0
      };
    }

    if (button.closest('.version')) {
      return {
        label: `${era} · Version`,
        view: 'moment',
        target: `${sectionId}/version`,
        stop: sectionId,
        lens: 'version',
        index: 0
      };
    }

    return {
      label: era,
      view: 'moment',
      target: sectionId,
      stop: sectionId,
      lens: 'moment',
      index: 0
    };
  }

  if (sectionId === 'questions') {
    const card = button.closest('.answer-grid > article');
    const cards = [...section.querySelectorAll('.answer-grid > article')];
    const idx = card ? cards.indexOf(card) : -1;
    const heading = cleanText(card?.querySelector('h3')?.textContent);
    const qNum = idx >= 0 ? idx + 1 : 1;
    return {
      label: `Q${qNum} · ${heading || 'Question'}`,
      view: 'questions',
      target: `questions/q${qNum}`,
      index: idx >= 0 ? idx : 0
    };
  }

  if (sectionId === 'method') {
    let heading = '';
    const p = button.closest('p');
    let prev = p ? p.previousElementSibling : null;
    while (prev) {
      if (prev.tagName === 'H3') {
        heading = cleanText(prev.textContent);
        break;
      }
      prev = prev.previousElementSibling;
    }
    return {
      label: `Method · ${heading || 'How I know'}`,
      view: 'method',
      target: 'method'
    };
  }

  return {
    label: cleanText(button.textContent) || 'Reference',
    view: 'overview',
    target: sectionId || 'top'
  };
}

/**
 * Scan all static `.cite[data-source]` buttons in `rootEl` plus `passages`
 * in `content.js` to build a reverse citation index for *"Cited in: …"* chips.
 *
 * @param {ParentNode | null} [rootEl=document] Root DOM node (defaults to `document`).
 * @returns {{
 *   bySource: Map<string, Array<{label: string, view: string, target: string, stop?: string, lens?: string, index?: number, passage?: string}>>,
 *   totalCitations: number,
 *   getCitations: (id: string) => Array<{label: string, view: string, target: string}>
 * }}
 */
export function buildReverseCitationIndex(rootEl = typeof document !== 'undefined' ? document : null) {
  /** @type {Map<string, Array<any>>} */
  const bySource = new Map();
  /** @type {Map<string, Set<string>>} */
  const seenTargets = new Map();

  for (const id of Object.keys(sources)) {
    bySource.set(id, []);
    seenTargets.set(id, new Set());
  }

  const addRef = (id, ref) => {
    if (!id) return;
    if (!bySource.has(id)) {
      bySource.set(id, []);
      seenTargets.set(id, new Set());
    }
    const seen = seenTargets.get(id);
    if (seen.has(ref.target)) return;
    seen.add(ref.target);
    bySource.get(id).push(ref);
  };

  let totalCitations = 0;

  if (rootEl && typeof rootEl.querySelectorAll === 'function') {
    const buttons = rootEl.querySelectorAll('.cite[data-source]');
    for (const button of buttons) {
      // Ignore dynamically populated modal/popover/compass copies so references stay canonical.
      if (button.closest('#inline-compass, #cite-popover, #reading-dialog, #source-list, #across-time-stage, #search-dialog')) {
        continue;
      }
      const id = button.dataset?.source || button.getAttribute('data-source');
      if (!id) continue;
      totalCitations += 1;
      addRef(id, describeCitationNode(button));
    }
  }

  for (const [passageId, passage] of Object.entries(passages)) {
    for (const sid of passage.sources || []) {
      totalCitations += 1;
      addRef(sid, {
        label: `Passage ${passage.ref} · ${passage.name}`,
        view: 'song',
        target: `song/passage/${passageId}`,
        passage: passageId
      });
    }
  }

  return {
    bySource,
    totalCitations,
    getCitations(id) {
      return bySource.get(id) || [];
    }
  };
}

/* ---------- 115-Source filtering ---------- */

const SOURCE_RECORDS = Object.keys(sources).map(id => {
  const s = sources[id];
  const recommended = isRecommendedSource(s);
  const jtsSignIn = requiresJtsSignIn(s);
  const groupLabel = GROUP_LABELS.get(s.group) || s.group;
  const kindLabel = KIND_LABELS[s.kind] || s.kind;
  const accessLabel = formatSourceAccessLabel(s);
  const searchText = normalizeSearchText([
    id,
    s.title,
    s.meta,
    s.text,
    s.group,
    groupLabel,
    s.kind,
    kindLabel,
    recommended ? 'recommended by my course instructor' : '',
    jtsSignIn ? '(JTS sign-in) JTS sign-in instructure canvas course reading' : '',
    s.href || 'print archive copy no public link'
  ].join(' '));

  return Object.freeze({
    id,
    group: s.group,
    groupLabel,
    kind: s.kind,
    kindLabel,
    title: s.title,
    meta: s.meta,
    text: s.text,
    href: s.href || '',
    recommended,
    jtsSignIn,
    accessLabel,
    searchText
  });
});

/**
 * Filter across all 115 sources by keyword, group, kind, and instructor recommendation.
 * Matches title, author/meta, annotation text, group, kind, `recommended`, and
 * `(JTS sign-in)` awareness for the 5 Canvas `instructure.com` links.
 *
 * @param {{
 *   query?: string,
 *   group?: string,
 *   kind?: string,
 *   recommendedOnly?: boolean
 * }} [filters]
 * @returns {{
 *   ids: string[],
 *   items: typeof SOURCE_RECORDS,
 *   total: number,
 *   totalAll: number,
 *   countsByGroup: Record<string, number>,
 *   countsByKind: Record<string, number>,
 *   recommendedCount: number,
 *   jtsSignInCount: number
 * }}
 */
export function filterSources({ query = '', group = 'all', kind = 'all', recommendedOnly = false } = {}) {
  const normQuery = normalizeSearchText(query);
  const tokens = normQuery ? normQuery.split(' ').filter(Boolean) : [];
  const activeGroup = group && group !== 'all' ? group : '';
  const activeKind = kind && kind !== 'all' ? kind : '';

  const items = [];
  const ids = [];
  const countsByGroup = Object.fromEntries(sourceGroups.map(([g]) => [g, 0]));
  const countsByKind = { primary: 0, scholarship: 0, news: 0 };
  let recommendedCount = 0;
  let jtsSignInCount = 0;

  for (const record of SOURCE_RECORDS) {
    if (activeGroup && record.group !== activeGroup) continue;
    if (activeKind && record.kind !== activeKind) continue;
    if (recommendedOnly && !record.recommended) continue;
    if (tokens.length && !tokens.every(tok => record.searchText.includes(tok))) continue;

    items.push(record);
    ids.push(record.id);
    countsByGroup[record.group] = (countsByGroup[record.group] || 0) + 1;
    countsByKind[record.kind] = (countsByKind[record.kind] || 0) + 1;
    if (record.recommended) recommendedCount += 1;
    if (record.jtsSignIn) jtsSignInCount += 1;
  }

  return {
    ids,
    items,
    total: items.length,
    totalAll: SOURCE_RECORDS.length,
    countsByGroup,
    countsByKind,
    recommendedCount,
    jtsSignInCount
  };
}

/* ---------- Global Search Index (Safari-safe alongside hidden="until-found") ---------- */

/**
 * Search a built global index with token matching and title-weighted scoring.
 *
 * @param {ReturnType<typeof buildGlobalSearchIndex>} indexObj Index object or entries array.
 * @param {string} query Search query string.
 * @param {{ type?: string, stop?: string, limit?: number }} [options]
 * @returns {{ query: string, total: number, results: Array<any> }}
 */
export function searchGlobalIndex(indexObj, query, { type = 'all', stop = 'all', limit = 40 } = {}) {
  const entries = Array.isArray(indexObj) ? indexObj : (indexObj?.entries || []);
  const normQuery = normalizeSearchText(query);
  const tokens = normQuery ? normQuery.split(' ').filter(Boolean) : [];
  const activeType = type && type !== 'all' ? type : '';
  const activeStop = stop && stop !== 'all' ? stop : '';

  const scored = [];
  for (let order = 0; order < entries.length; order += 1) {
    const entry = entries[order];
    if (activeType && entry.type !== activeType) continue;
    if (activeStop && entry.stop !== activeStop) continue;
    if (tokens.length && !tokens.every(tok => entry.searchText.includes(tok))) continue;

    let score = 0;
    if (tokens.length) {
      if (entry.titleNorm.includes(normQuery)) score += 120;
      for (const tok of tokens) {
        if (entry.titleNorm.includes(tok)) score += 35;
        if (entry.searchText.includes(tok)) score += 10;
      }
      if (entry.type === 'question' || entry.type === 'beside' || entry.type === 'moment') score += 5;
    }

    scored.push({
      entry,
      score,
      order,
      excerpt: makeMatchExcerpt(entry.text, tokens, 165)
    });
  }

  scored.sort((a, b) => (b.score - a.score) || (a.order - b.order));
  const total = scored.length;
  const results = scored.slice(0, limit).map(({ entry, score, excerpt }) => ({
    ...entry,
    score,
    excerpt
  }));

  return { query: cleanText(query), total, results };
}

/**
 * Build a lightweight searchable index across stops, moments, beside cards,
 * unpack blocks, questions, method limits, passages, and all 115 sources.
 *
 * @param {ParentNode | null} [rootEl=document] Root DOM node (defaults to `document`).
 * @returns {{
 *   entries: Array<any>,
 *   counts: Record<string, number>,
 *   search: (query: string, options?: { type?: string, stop?: string, limit?: number }) => { query: string, total: number, results: Array<any> }
 * }}
 */
export function buildGlobalSearchIndex(rootEl = typeof document !== 'undefined' ? document : null) {
  const entries = [];
  const counts = {};

  const pushEntry = item => {
    const title = cleanText(item.title);
    const text = cleanText(item.text);
    const extra = cleanText(item.extra || '');
    const record = {
      ...item,
      title,
      text,
      typeLabel: TYPE_LABELS[item.type] || item.type,
      snippet: makeSnippet(text || title, 165),
      titleNorm: normalizeSearchText(title),
      searchText: normalizeSearchText(`${title} ${text} ${extra} ${TYPE_LABELS[item.type] || ''}`)
    };
    entries.push(record);
    counts[record.type] = (counts[record.type] || 0) + 1;
  };

  if (rootEl && typeof rootEl.querySelector === 'function') {
    // 1. Overview (Hero)
    const hero = rootEl.querySelector('.hero');
    if (hero) {
      const h1 = searchText(hero.querySelector('h1'));
      const body = [...hero.querySelectorAll('.hero-lede, .hero-question, .hero-credit')]
        .map(el => el.textContent)
        .join(' ');
      pushEntry({
        id: 'overview-hero',
        type: 'overview',
        title: h1 || 'One song. Four moments.',
        text: body,
        view: 'overview',
        stop: null,
        lens: null,
        index: null,
        target: 'overview',
        element: hero
      });
    }

    // 2. Song Intro
    const songSec = rootEl.querySelector('#song');
    if (songSec) {
      const h2 = songSec.querySelector('h2')?.textContent;
      const body = [...songSec.querySelectorAll('.prose p')].map(p => p.textContent).join(' ');
      pushEntry({
        id: 'song-intro',
        type: 'song',
        title: h2 || 'The song in thirty seconds',
        text: body,
        view: 'song',
        stop: null,
        lens: null,
        index: null,
        target: 'song',
        element: songSec
      });
    }

    // 3. Stops: Moments, Version/Critic/Stanza/Ending/Room, Beside cards, Unpack/Pairing, Dated Trail
    for (const stopId of ['tv', 'record', 'book', 'today']) {
      const sec = rootEl.querySelector(`#${stopId}`);
      if (!sec) continue;
      const era = ERA_LABELS[stopId];
      const stopTitle = cleanText(sec.querySelector('.stop-head h2')?.textContent);

      // Stop lead + moment intro
      const momentHead = sec.querySelector('.moment-head');
      const momentNote = sec.querySelector('.moment > .note');
      const caveat = sec.querySelector('.today-caveat');
      pushEntry({
        id: `stop-${stopId}`,
        type: 'version',
        title: `${era} · ${stopTitle}`,
        text: [searchText(momentHead), caveat?.textContent, momentNote?.textContent].filter(Boolean).join(' '),
        extra: `${era} ${stopId}`,
        view: 'moment',
        stop: stopId,
        lens: 'moment',
        index: null,
        target: stopId,
        element: sec
      });

      // Moment cards
      sec.querySelectorAll('.moment-card').forEach((card, idx) => {
        const kicker = cleanText(card.querySelector('.moment-k')?.textContent);
        pushEntry({
          id: `${stopId}-moment-${idx}`,
          type: 'moment',
          title: `${era} Moment · ${kicker}`,
          text: searchText(card),
          extra: era,
          view: 'moment',
          stop: stopId,
          lens: 'moment',
          index: idx,
          target: `${stopId}/moment/${idx}`,
          element: card
        });
      });

      // Version + Critic + Stanza + Two Rooms
      const versionEl = sec.querySelector('.version');
      if (versionEl) {
        pushEntry({
          id: `${stopId}-version`,
          type: 'version',
          title: `${era} · Version & reception`,
          text: searchText(versionEl),
          extra: era,
          view: 'moment',
          stop: stopId,
          lens: 'version',
          index: 0,
          target: `${stopId}/version`,
          element: versionEl
        });
      }

      const stanzaEl = sec.querySelector('.stanza');
      if (stanzaEl) {
        pushEntry({
          id: `${stopId}-stanza`,
          type: 'version',
          title: `${era} · Only in the printed text (Stanza 3)`,
          text: searchText(stanzaEl),
          extra: `${era} stanza 3 volunteer`,
          view: 'moment',
          stop: stopId,
          lens: 'version',
          index: 0,
          target: `${stopId}/version/stanza`,
          element: stanzaEl
        });
      }

      const twoRooms = sec.querySelector('.two-rooms');
      if (twoRooms) {
        const roomNote = twoRooms.nextElementSibling?.classList.contains('note') ? twoRooms.nextElementSibling.textContent : '';
        pushEntry({
          id: `${stopId}-two-rooms`,
          type: 'version',
          title: `${era} · The room it would play to`,
          text: `${searchText(twoRooms)} ${roomNote}`,
          extra: `${era} progressive liberal room`,
          view: 'moment',
          stop: stopId,
          lens: 'version',
          index: 0,
          target: `${stopId}/version/two-rooms`,
          element: twoRooms
        });
      }

      // Beside cards
      sec.querySelectorAll('.beside .beside-card').forEach((card, idx) => {
        const heading = cleanText(card.querySelector('h4')?.textContent);
        pushEntry({
          id: `${stopId}-beside-${idx}`,
          type: 'beside',
          title: `${era} Line · ${heading}`,
          text: searchText(card),
          extra: era,
          view: 'moment',
          stop: stopId,
          lens: 'beside',
          index: idx,
          target: `${stopId}/beside/${idx}`,
          element: card
        });
      });

      // Pairing cards
      const pairing = sec.querySelector('.pairing');
      if (pairing) {
        const label = stopId === 'record' ? '2 Kings 14:25 & Refrain' : 'Jonah 4:10–11 & Last stanza';
        pushEntry({
          id: `${stopId}-pairing`,
          type: 'unpack',
          title: `${era} Pairing · ${label}`,
          text: searchText(pairing),
          extra: era,
          view: 'moment',
          stop: stopId,
          lens: 'unpack',
          index: 0,
          target: `${stopId}/unpack/pairing`,
          element: pairing
        });
      }

      // Unpack blocks
      sec.querySelectorAll('.unpack .block').forEach((block, idx) => {
        const heading = cleanText(block.querySelector('h3')?.textContent);
        pushEntry({
          id: `${stopId}-unpack-${idx}`,
          type: 'unpack',
          title: `${era} · ${heading}`,
          text: searchText(block),
          extra: era,
          view: 'moment',
          stop: stopId,
          lens: 'unpack',
          index: idx,
          target: `${stopId}/unpack/${idx}`,
          element: block
        });
      });

      const ending = sec.querySelector('.ending');
      if (ending) {
        pushEntry({
          id: `${stopId}-ending`,
          type: 'unpack',
          title: `${era} · Who is in the last frame?`,
          text: searchText(ending),
          extra: `${era} 4:11 last frame`,
          view: 'moment',
          stop: stopId,
          lens: 'unpack',
          index: 0,
          target: `${stopId}/unpack/ending`,
          element: ending
        });
      }

      // Dated trail entries
      sec.querySelectorAll('.context .dates li').forEach((li, idx) => {
        const dateLabel = cleanText(li.querySelector('b')?.textContent);
        const body = cleanText(li.querySelector('p')?.textContent);
        pushEntry({
          id: `${stopId}-date-${idx}`,
          type: 'trail',
          title: `${era} Trail · ${dateLabel}`,
          text: body,
          extra: `${era} ${dateLabel}`,
          view: 'moment',
          stop: stopId,
          lens: 'version',
          index: idx,
          target: `${stopId}/version/date-${idx}`,
          element: li
        });
      });
    }

    // 4. 14 Questions
    rootEl.querySelectorAll('#questions .answer-grid > article').forEach((card, idx) => {
      const heading = cleanText(card.querySelector('h3')?.textContent);
      pushEntry({
        id: `question-${idx + 1}`,
        type: 'question',
        title: `Q${idx + 1} · ${heading}`,
        text: searchText(card),
        extra: `question ${idx + 1}`,
        view: 'questions',
        stop: null,
        lens: null,
        index: idx,
        questionId: `q${idx + 1}`,
        target: `questions/q${idx + 1}`,
        element: card
      });
    });

    // 5. Method & Limits & Closing
    const methodSec = rootEl.querySelector('#method');
    if (methodSec) {
      methodSec.querySelectorAll('.legend-list > div').forEach((row, idx) => {
        const dt = cleanText(row.querySelector('dt')?.textContent);
        const dd = cleanText(row.querySelector('dd')?.textContent);
        pushEntry({
          id: `method-legend-${idx}`,
          type: 'method',
          title: `Label · ${dt}`,
          text: dd,
          view: 'method',
          stop: null,
          lens: null,
          index: idx,
          target: 'method',
          element: row
        });
      });

      methodSec.querySelectorAll('.prose > h3').forEach((h3, idx) => {
        const heading = cleanText(h3.textContent);
        const parts = [];
        let next = h3.nextElementSibling;
        while (next && next.tagName !== 'H3') {
          if (!next.classList.contains('limits')) parts.push(next.textContent);
          next = next.nextElementSibling;
        }
        if (!parts.length) return;
        pushEntry({
          id: `method-block-${idx}`,
          type: 'method',
          title: `Method · ${heading}`,
          text: parts.join(' '),
          view: 'method',
          stop: null,
          lens: null,
          index: idx,
          target: 'method',
          element: h3
        });
      });

      methodSec.querySelectorAll('.limits li').forEach((li, idx) => {
        const heading = cleanText(li.querySelector('b')?.textContent);
        pushEntry({
          id: `method-limit-${idx}`,
          type: 'limit',
          title: `Limit · ${heading}`,
          text: searchText(li),
          extra: 'what I could not settle limits',
          view: 'method',
          stop: null,
          lens: null,
          index: idx,
          target: `method/limit-${idx}`,
          element: li
        });
      });
    }

    const closingSec = rootEl.querySelector('#ending');
    if (closingSec) {
      pushEntry({
        id: 'closing-question',
        type: 'closing',
        title: cleanText(closingSec.querySelector('h2')?.textContent) || 'A last question',
        text: searchText(closingSec),
        view: 'method',
        stop: null,
        lens: null,
        index: null,
        target: 'ending',
        element: closingSec
      });
    }
  }

  // 6. 5 Biblical Compass Passages (from content.js)
  for (const [passageId, p] of Object.entries(passages)) {
    pushEntry({
      id: `passage-${passageId}`,
      type: 'passage',
      title: `${p.ref} · ${p.name}`,
      text: [p.he, p.en, p.bible, p.song, p.change, p.lens, p.limit].filter(Boolean).join(' '),
      extra: `${p.ref} passage`,
      view: 'song',
      stop: null,
      lens: null,
      index: null,
      passageId,
      target: `song/passage/${passageId}`,
      element: null
    });
  }

  // 7. 115 Sources (from content.js)
  for (const record of SOURCE_RECORDS) {
    pushEntry({
      id: `source-${record.id}`,
      type: 'source',
      title: record.title,
      text: `${record.meta} — ${record.text}`,
      extra: [
        record.id,
        record.groupLabel,
        record.kindLabel,
        record.recommended ? 'recommended by my course instructor' : '',
        record.jtsSignIn ? '(JTS sign-in) instructure canvas' : ''
      ].join(' '),
      view: 'sources',
      stop: null,
      lens: null,
      index: null,
      sourceId: record.id,
      recommended: record.recommended,
      jtsSignIn: record.jtsSignIn,
      target: `sources/${record.id}`,
      element: null
    });
  }

  return {
    entries,
    counts,
    search(query, options) {
      return searchGlobalIndex(entries, query, options);
    }
  };
}
