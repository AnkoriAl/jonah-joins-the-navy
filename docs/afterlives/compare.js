import { STATIONS, getStation, QUESTION_TOPICS, getChapterThumbnail } from './matrix-config.js';

const ERAS = [
  { id: 'tv', year: '1970', medium: 'Television' },
  { id: 'record', year: '1975', medium: 'The LP' },
  { id: 'book', year: '2012', medium: 'The book' },
  { id: 'today', year: 'Today', medium: '2026' }
];

const PIN_SOURCE = {
  volunteer: 'book',
  asleep: 'record',
  england: 'tv',
  monsters: 'tv',
  nineveh: 'record',
  commendation: 'record',
  prophet: 'record',
  technion: 'book'
};

// Shown under each era on the dial, so the reader sees which eras read the pinned line.
const DIAL_MARK = { direct: '<i>line </i>read here', connected: 'context', gap: 'no card' };

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

const eraFor = id => ERAS.find(era => era.id === id);

function compareHref(station, first, second) {
  return '#compare/' + [station, first, second].filter(Boolean).join('/');
}

function cloneContent(source) {
  if (!source) return null;
  const clone = source.cloneNode(true);

  clone.querySelectorAll('.switch, .beside-bridge, .compare-shortcut, .onward, #cite-popover, [popover], .print-only').forEach(el => el.remove());

  for (const el of [clone, ...clone.querySelectorAll('*')]) {
    el.removeAttribute('id');
    el.removeAttribute('aria-controls');
    el.removeAttribute('aria-live');
    el.classList.remove('reveal', 'jump-mark');
  }

  // Both states remain readable without controls in the comparison.
  clone.querySelectorAll('.story-sequence .extra, .ending-frame').forEach(el => { el.hidden = false; });
  return clone;
}

function appendClone(container, source, className) {
  const clone = cloneContent(source);
  if (!clone) return;
  clone.classList.add(className);
  if (clone.matches('li')) {
    const list = document.createElement('ol');
    list.className = 'dates compare-date';
    list.append(clone);
    container.append(list);
    return;
  }
  container.append(clone);
}

function openHref(config, stop) {
  if (config.kind === 'gap') return '#' + stop + '/version/stanza';
  if (config.kind === 'critic') return '#' + stop + '/version/critic';
  if (config.kind === 'version') return '#' + stop + '/version/paragraph-' + config.index;
  if (config.kind === 'pairing') return '#' + stop + '/unpack/pairing';
  if (config.kind === 'two-rooms') return '#' + stop + '/version/two-rooms';
  if (config.selector.includes('.dates')) return '#' + stop + '/version/date-' + config.index;
  const { lens, index } = config.jump;
  return '#' + stop + '/' + lens + (lens === 'version' ? '' : '/' + index);
}

function evidenceDetails(heading) {
  const details = document.createElement('details');
  details.className = 'compare-context';
  const summary = document.createElement('summary');
  summary.textContent = heading;
  details.append(summary);
  return details;
}

function recordStatus(config) {
  // Chips describe this page, never the history: the essay's own sentences carry the claims.
  if (!config || config.kind === 'gap') return ['gap', 'No card for this line here'];
  if (config.kind === 'beside') return ['direct', 'Direct lyric comparison'];
  return ['connected', 'Connected evidence'];
}

function buildEra(station, era, secondary) {
  const config = station.eras[era.id];
  const [status, label] = recordStatus(config);
  const printOnlyLine = station.id === 'volunteer' && (era.id === 'tv' || era.id === 'record');
  const card = document.createElement('article');
  card.className = 'compare-era';
  card.dataset.era = era.id;
  card.dataset.secondary = secondary;
  card.innerHTML = `
    <header class="compare-era-head">
      <div class="compare-era-heading">
        <h3>${era.year}</h3>
        <span>${era.medium}</span>
      </div>
      <div class="compare-statuses">
        <span class="compare-status" data-status="${status}">${label}</span>
        ${printOnlyLine ? '<span class="compare-status" data-status="gap">No card for this line here</span>' : ''}
        ${era.id === 'today' ? '<span class="compare-status" data-status="thought">Thought experiment</span>' : ''}
      </div>
    </header>
  `;

  if (!config) return card;
  const source = document.querySelector(config.selector);
  const body = document.createElement('div');
  body.className = 'compare-evidence';

  if (source && config.kind === 'beside') {
    appendClone(body, source.querySelector(config.parts.heading), 'compare-card-title');
    const columns = document.createElement('div');
    columns.className = 'compare-excerpts';
    appendClone(columns, source.querySelector(config.parts.bible), 'compare-bible');
    appendClone(columns, source.querySelector(config.parts.israel), 'compare-dates');
    body.append(columns);
    appendClone(body, source.querySelector(config.parts.reading), 'compare-reading');
    const song = source.querySelector(config.parts.song);
    if (song) {
      const details = evidenceDetails(song.querySelector('.card-kicker')?.textContent.trim() || 'In the song');
      appendClone(details, song, 'compare-original-lyric');
      details.querySelector('.compare-original-lyric .card-kicker')?.remove();
      card.append(body, details);
    }
  } else if (config.kind === 'gap') {
    const note = document.createElement('p');
    note.className = 'compare-gap';
    note.textContent = config.note;
    body.append(note);
  } else {
    appendClone(body, config.headSelector && document.querySelector(config.headSelector), 'compare-context-item');
    appendClone(body, source, 'compare-context-item');
    appendClone(body, config.noteSelector && document.querySelector(config.noteSelector), 'compare-context-item');
  }

  if (!body.parentElement) card.append(body);

  const extras = config.kind === 'gap' ? [config.selector] : config.extraSelectors || [];
  const supplemental = extras.map(selector => document.querySelector(selector)).filter(Boolean);
  const caveat = era.id === 'today' ? document.querySelector('#today .today-caveat') : null;
  if (supplemental.length || caveat) {
    const details = evidenceDetails(config.kind === 'beside' ? 'More context in ' + era.year : 'Connected evidence');
    appendClone(details, caveat, 'compare-context-item');
    supplemental.forEach(el => appendClone(details, el, 'compare-context-item'));
    // Where the line has no card, the essay's own sentence about it stays in view.
    if (printOnlyLine && supplemental.length) details.open = true;
    card.append(details);
  }

  const open = document.createElement('a');
  open.className = 'compare-open';
  open.textContent = 'Open ' + era.year + ' →';
  open.id = 'compare-open-' + era.id;
  open.href = openHref(config, era.id);
  card.append(open);

  return card;
}

function updatePin(stage, station) {
  const quote = stage.querySelector('.compare-pin-quote');
  if (quote.dataset.station === station.id) return;

  quote.dataset.station = station.id;
  quote.replaceChildren();
  stage.querySelector('#across-time-title').textContent = station.shortTitle;
  stage.querySelector('#compare-station').value = station.id;

  const config = station.eras[PIN_SOURCE[station.id]];
  const song = config && document.querySelector(config.selector)?.querySelector(config.parts.song);
  if (song) {
    appendClone(quote, song.querySelector('.he'), 'compare-pin-he');
    appendClone(quote, song.querySelector('.en'), 'compare-pin-en');
  } else {
    const motif = document.createElement('p');
    motif.className = 'compare-pin-en';
    motif.textContent = station.motif;
    quote.append(motif);
  }
}

function relatedLinks(station) {
  const thumb = getChapterThumbnail(station.id);
  const questions = station.questionIds.map(id => {
    const q = QUESTION_TOPICS.find(item => item.id === id);
    return q ? `<a href="#questions/${q.id}" id="compare-related-${q.id}">Q${q.index + 1}: ${esc(q.title)} →</a>` : '';
  }).join('');

  return `
    <h3>Related reading</h3>
    <div class="compare-related-links">
      ${station.passageId ? `<a href="#song/${station.passageId}" id="compare-related-passage">Book passage →</a>` : ''}
      ${questions}
      ${thumb ? `<a href="${esc(thumb.hash)}">Animated Story: ${esc(thumb.title)} ↗</a>` : ''}
    </div>
  `;
}

function setupStage(stage) {
  stage.innerHTML = `
    <div class="wrap compare-wrap">
      <div class="compare-station-bar">
        <p class="compare-station-count">Pick a station <b></b></p>
        <p>Lock the line. Turn the periscope.</p>
      </div>
      <nav class="compare-stations" aria-label="Stations"></nav>
      <div class="compare-station-field">
        <a class="compare-station-step" id="compare-station-prev" data-compare-focus="station-prev"><span aria-hidden="true">←</span><span class="sr-only"></span></a>
        <label class="sr-only" for="compare-station">Station</label>
        <select id="compare-station">
          ${STATIONS.map((station, i) => `<option value="${station.id}">${i + 1}. ${esc(station.shortTitle)}</option>`).join('')}
        </select>
        <a class="compare-station-step" id="compare-station-next" data-compare-focus="station-next"><span aria-hidden="true">→</span><span class="sr-only"></span></a>
      </div>
      <div class="compare-sightline">
        <div class="compare-pin">
          <div class="compare-pin-rail" aria-hidden="true"><i></i></div>
          <h2 id="across-time-title"></h2>
          <div class="compare-pin-quote"></div>
        </div>
        <nav class="compare-dial" aria-label="Compare by era"></nav>
      </div>
      <div class="compare-toolbar">
        <div class="compare-stepper"></div>
        <div class="compare-pair-field">
          <label for="compare-pair">Compare with</label>
          <select id="compare-pair"></select>
        </div>
      </div>
      <div class="compare-cards"></div>
      <aside class="compare-related"></aside>
    </div>
  `;
}

export function renderCompare(stationId = 'monsters', stopId = 'tv', secondStopId = 'book', go) {
  const stage = document.querySelector('#across-time-stage');
  if (!stage) return;

  const station = getStation(stationId) || getStation('monsters');
  const primary = eraFor(stopId) || ERAS[0];
  const secondary = secondStopId === primary.id ? null : eraFor(secondStopId);
  // Selecting the second era moves the original primary to the other column.
  const eraHref = id => compareHref(station.id, id, secondary?.id === id ? primary.id : secondary?.id);
  const activeLink = document.activeElement?.closest('[data-compare-focus]');
  const focusKey = stage.contains(activeLink) ? activeLink.dataset.compareFocus : null;
  if (!stage.querySelector('.compare-wrap')) setupStage(stage);

  updatePin(stage, station);
  stage.querySelector('#compare-station').onchange = event => go(compareHref(event.target.value, primary.id, secondary?.id));

  // Every station stays in view as a numbered tab, so the reader sees there are nine to switch between.
  const stationHref = id => compareHref(id, primary.id, secondary?.id);
  const stationIndex = STATIONS.findIndex(item => item.id === station.id);
  stage.querySelector('.compare-station-count b').textContent = `${stationIndex + 1} of ${STATIONS.length}`;
  stage.querySelector('.compare-stations').innerHTML = STATIONS.map((item, i) => `
    <a href="${stationHref(item.id)}" id="compare-station-tab-${item.id}" data-compare-focus="station-${item.id}"
      ${item.id === station.id ? 'aria-current="true"' : ''}>
      <b>${i + 1}</b><span>${esc(item.shortTitle)}</span>
    </a>
  `).join('');
  for (const [key, step, word] of [['prev', STATIONS.length - 1, 'Previous'], ['next', 1, 'Next']]) {
    const i = (stationIndex + step) % STATIONS.length;
    const link = stage.querySelector('#compare-station-' + key);
    link.href = stationHref(STATIONS[i].id);
    link.querySelector('.sr-only').textContent = `${word} station: ${i + 1}. ${STATIONS[i].shortTitle}`;
  }

  const dial = stage.querySelector('.compare-dial');
  dial.innerHTML = ERAS.map(era => {
    const [status] = recordStatus(station.eras[era.id]);
    return `
    <a href="${eraHref(era.id)}" id="compare-era-${era.id}" data-compare-focus="era-${era.id}" data-status="${status}"
      ${primary.id === era.id ? 'aria-current="true"' : ''}
      ${secondary?.id === era.id ? 'data-in-pair' : ''}>
      <span>${era.year}</span><small>${era.medium}</small><b class="compare-dial-mark">${DIAL_MARK[status]}</b>
    </a>
  `;
  }).join('');

  const index = ERAS.indexOf(primary);
  stage.querySelector('.compare-pin-rail').style.setProperty('--bearing', (12.5 + index * 25) + '%');
  const prev = ERAS[(index + ERAS.length - 1) % ERAS.length];
  const next = ERAS[(index + 1) % ERAS.length];
  stage.querySelector('.compare-stepper').innerHTML = `
    <a href="${eraHref(prev.id)}" id="compare-prev" data-compare-focus="prev" aria-label="Prev era: ${prev.year}">← Prev era</a>
    <a href="${eraHref(next.id)}" id="compare-next" data-compare-focus="next" aria-label="Next era: ${next.year}">Next era →</a>
  `;

  const pairSelect = stage.querySelector('#compare-pair');
  pairSelect.innerHTML = '<option value="">Single era</option>' + ERAS
    .filter(era => era !== primary)
    .map(era => `<option value="${era.id}">${era.year}</option>`).join('');
  pairSelect.value = secondary?.id || '';
  pairSelect.onchange = event => go(compareHref(station.id, primary.id, event.target.value));

  const cards = stage.querySelector('.compare-cards');
  cards.dataset.paired = Boolean(secondary);
  cards.replaceChildren(buildEra(station, primary, false));
  if (secondary) cards.append(buildEra(station, secondary, true));
  stage.querySelector('.compare-related').innerHTML = relatedLinks(station);

  if (focusKey) stage.querySelector('[data-compare-focus="' + focusKey + '"]')?.focus({ preventScroll: true });
}
