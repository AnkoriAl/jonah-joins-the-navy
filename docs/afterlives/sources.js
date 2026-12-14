import { sources, sourceGroups } from './content.js';
import { filterSources, formatSourceAccessLabel, isRecommendedSource } from './ledger.js';

const sourceIds = Object.keys(sources);
const groups = sourceGroups.map(([id, label]) => ({
  id,
  label,
  sourceIds: sourceIds.filter(sourceId => sources[sourceId].group === id)
}));

export const sourceNumbers = Object.fromEntries(
  groups.flatMap(group => group.sourceIds).map((id, index) => [id, index + 1])
);

const defaultFilters = { query: '', group: 'all', kind: 'all', recommendedOnly: false };
const kinds = { primary: 'Primary', scholarship: 'Scholarship', news: 'News report' };
const escape = text => String(text ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

// Isolate Hebrew runs without modifying their text or surrounding punctuation.
const hebrew = /[\u0590-\u05FF](?:[\u0590-\u05FF\- ]*[\u0590-\u05FF])?/g;
const formatText = text => escape(text).replace(hebrew, run => `<span lang="he" dir="rtl">${run}</span>`);

function reverseLinks(refs, label) {
  if (!refs.length) return '';
  return `<div class="cited-in-row"><span class="cited-in-label">${label}</span>${refs.map(ref =>
    `<a class="cited-chip" href="#${escape(ref.target)}">${formatText(ref.label)}</a>`
  ).join('')}</div>`;
}

function sourceNote(id, heading, headingId = '') {
  const source = sources[id];
  const accessText = escape(formatSourceAccessLabel(source));
  const access = source.href
    ? `<a href="${escape(source.href)}" target="_blank" rel="noopener noreferrer">${accessText}</a>`
    : `<span class="no-link">${accessText}</span>`;
  const recommended = isRecommendedSource(source) ? ' · recommended' : '';
  return `
    <div class="source-catalogue">
      <span class="source-number">[${sourceNumbers[id]}]</span>
      <span class="source-kind">${kinds[source.kind]}${recommended}</span>
    </div>
    <div class="source-copy">
      <${heading}${headingId ? ` id="${headingId}"` : ''}>${formatText(source.title)}</${heading}>
      <p class="source-meta">${formatText(source.meta)}</p>
      <p>${formatText(source.text)}</p>
      ${access}
    </div>`;
}

export function initSources(reverseIndex, onCitation, onFilters) {
  const list = document.getElementById('source-list');
  const controls = document.createElement('search');
  const totals = filterSources();
  controls.className = 'source-controls';
  controls.setAttribute('aria-label', 'Filter 115 sources');
  controls.innerHTML = `
    <div class="source-search-row">
      <label for="source-query" class="sr-only">Filter 115 sources</label>
      <input type="search" id="source-query" placeholder="Search all 115 sources…" aria-controls="source-list">
      <span id="source-count" class="source-count" role="status"></span>
    </div>
    <select id="source-group-picker" aria-label="Filter by topic group" aria-controls="source-list">
      <option value="all">All groups (${totals.totalAll})</option>
      ${groups.map(({id,label,sourceIds}) => `<option value="${escape(id)}">${escape(label.split(':')[0])} (${sourceIds.length})</option>`).join('')}
    </select>
    <div class="source-filter-row group-buttons" role="group" aria-label="Filter by topic group">
      <button type="button" class="src-pill" data-src-group="all">All groups (${totals.totalAll})</button>
      ${groups.map(({ id, label }) => `<button type="button" class="src-pill" data-src-group="${escape(id)}">${escape(label.split(':')[0])}</button>`).join('')}
    </div>
    <div class="source-filter-row" role="group" aria-label="Filter by source kind">
      <button type="button" class="src-pill" data-src-kind="all">All kinds</button>
      <button type="button" class="src-pill" data-src-kind="primary">Primary (${totals.countsByKind.primary})</button>
      <button type="button" class="src-pill" data-src-kind="scholarship">Scholarship (${totals.countsByKind.scholarship})</button>
      <button type="button" class="src-pill" data-src-kind="news">News (${totals.countsByKind.news})</button>
      <button type="button" class="src-pill" id="src-recommended-btn">Recommended by instructor (${totals.recommendedCount})</button>
    </div>`;
  list.before(controls);
  list.insertAdjacentHTML('beforeend', `
    <p class="note source-empty" hidden>No sources match that filter. <button type="button" class="bridge-pivot" id="reset-source-filters">Reset source filters</button></p>
    ${groups.map(group => `<section class="source-group" data-group="${escape(group.id)}" aria-labelledby="source-group-${escape(group.id)}">
      <h3 class="group-title" id="source-group-${escape(group.id)}">${escape(group.label)} (${group.sourceIds.length})</h3>
      ${group.sourceIds.map(id => `<article class="source-entry" id="src-${escape(id)}" data-source-id="${escape(id)}" tabindex="-1">
        ${sourceNote(id, 'h4')}
        ${reverseLinks(reverseIndex.getCitations(id), 'Cited in:')}
      </article>`).join('')}
    </section>`).join('')}`);

  const query = controls.querySelector('#source-query');
  const count = controls.querySelector('#source-count');
  const groupPicker = controls.querySelector('#source-group-picker');
  const groupButtons = controls.querySelectorAll('[data-src-group]');
  const kindButtons = controls.querySelectorAll('[data-src-kind]');
  const recommended = controls.querySelector('#src-recommended-btn');
  const empty = list.querySelector('.source-empty');
  const groupNodes = list.querySelectorAll('.source-group');
  const entries = list.querySelectorAll('.source-entry');
  let filters;

  function setFilters(next = {}) {
    const selected = { ...defaultFilters, ...next };
    if (filters && Object.keys(defaultFilters).every(key => selected[key] === filters[key])) return;
    filters = selected;
    groupPicker.value = filters.group;
    const result = filterSources(filters);
    const matched = new Set(result.ids);
    if (query.value !== filters.query) query.value = filters.query;
    const countLabel = `${result.total} of ${result.totalAll} sources`;
    if (count.textContent !== countLabel) count.textContent = countLabel;
    for (const button of groupButtons) button.setAttribute('aria-pressed', String(button.dataset.srcGroup === filters.group));
    for (const button of kindButtons) button.setAttribute('aria-pressed', String(button.dataset.srcKind === filters.kind));
    recommended.setAttribute('aria-pressed', String(filters.recommendedOnly));
    for (const entry of entries) entry.hidden = !matched.has(entry.dataset.sourceId);
    for (const group of groupNodes) group.hidden = result.countsByGroup[group.dataset.group] === 0;
    empty.hidden = result.total > 0;
  }

  function updateFilters(next) {
    setFilters(next);
    onFilters?.({ ...filters });
  }

  groupPicker.addEventListener('change', () => updateFilters({ ...filters, group: groupPicker.value }));
  query.addEventListener('input', () => updateFilters({ ...filters, query: query.value }));
  for (const button of groupButtons) {
    button.addEventListener('click', () => updateFilters({ ...filters, group: button.dataset.srcGroup }));
  }
  for (const button of kindButtons) {
    button.addEventListener('click', () => updateFilters({ ...filters, kind: button.dataset.srcKind }));
  }
  recommended.addEventListener('click', () => updateFilters({ ...filters, recommendedOnly: !filters.recommendedOnly }));
  empty.querySelector('button').addEventListener('click', () => {
    updateFilters({});
    query.focus();
  });
  setFilters();

  const panel = document.getElementById('cite-popover');
  const panelHome = document.createComment('Inline citation panel');
  panel.before(panelHome);
  const panelBody = panel.querySelector('#cite-pop-body');
  const closeButton = panel.querySelector('#close-cite-popover');
  panel.removeAttribute('popover');
  panel.classList.remove('cite-popover');
  panel.classList.add('citation-note', 'no-print');
  panel.querySelector('#cite-pop-kicker').textContent = 'SOURCE';
  panel.hidden = true;
  let trigger, originY;

  function close(restoreFocus = false) {
    if (!trigger) return;
    const previous = trigger;
    trigger = undefined;
    previous.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    panelHome.after(panel);
    if (restoreFocus && previous.isConnected) {
      window.scrollTo(0,originY);
      previous.focus({ preventScroll: true });
    }
  }

  function open(button, id) {
    close();
    originY = window.scrollY;
    onCitation?.();
    const block = button.closest('p, li, dd, .reading-links');
    const wide = button.closest('.compare-excerpts, .beside-cols, .compass-head');
    const grid = button.closest('.moment-grid');
    if (grid && matchMedia('(min-width:681px)').matches) grid.after(panel);
    else if (wide) wide.after(panel);
    else if (block?.matches('p, .reading-links')) block.after(panel);
    else (block || button.closest('div, article, section, figure, blockquote') || button.parentElement).append(panel);
    panelBody.innerHTML = `<article class="source-preview">${sourceNote(id, 'h3', 'cite-pop-title')}</article>
      ${reverseLinks(reverseIndex.getCitations(id).slice(0, 4), 'Also cited in:')}
      <p class="dialog-more"><a href="#sources/${escape(id)}">Inspect in 115-Source Ledger →</a></p>`;
    trigger = button;
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    closeButton.focus({ preventScroll: true });
    const bar = document.querySelector('.bar');
    const rail = document.querySelector('.compare-sightline') || document.querySelector('.chapters');
    const clearance = bar.offsetHeight + (rail && getComputedStyle(rail).position === 'sticky' ? rail.offsetHeight : 0)
      + document.querySelector('.tour').offsetHeight + 16;
    const rect = panel.getBoundingClientRect();
    if (rect.top < clearance) window.scrollBy(0,rect.top - clearance);
    else if (rect.bottom > innerHeight - 16) {
      window.scrollBy(0,Math.min(rect.top - clearance,rect.bottom - innerHeight + 16));
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.cite[data-source]');
    if (!button || !Object.hasOwn(sources, button.dataset.source)) return;
    event.preventDefault();
    if (trigger === button) close(true);
    else open(button, button.dataset.source);
  });
  closeButton.addEventListener('click', () => close(true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && trigger) {
      event.preventDefault();
      close(true);
    }
  });

  // A reverse-citation jump can be undone even after Compare rebuilds a card.
  function snapshot() {
    if (!trigger) return null;
    const citations = [...document.querySelectorAll('.cite[data-source]')];
    return {index:citations.indexOf(trigger),id:trigger.dataset.source,originY};
  }

  function restore(saved) {
    if (!saved) return;
    const button = document.querySelectorAll('.cite[data-source]')[saved.index];
    if (button?.dataset.source !== saved.id || !button.getClientRects().length) return;
    open(button, saved.id);
    originY = saved.originY;
  }

  return { setFilters, close, snapshot, restore };
}
