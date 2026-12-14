import { sources, videos, passages } from './content.js';
import { STATIONS, STANZAS, QUESTION_TOPICS, QUESTION_TOPIC_GROUPS } from './matrix-config.js';
import { buildGlobalSearchIndex, buildReverseCitationIndex } from './ledger.js';
import { initPassages, numberCitations } from './passages.js';
import { initSources, sourceNumbers } from './sources.js';
import { renderCompare } from './compare.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const byId = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const stops = ['tv','record','book','today'];
const stage = $('#across-time-stage');
const narrow = matchMedia('(max-width:760px)');
const header = $('.bar');
const chapters = $('.chapters');
const cards = $$('.answer-grid > article');
const reverseIndex = buildReverseCitationIndex();
const selectPassage = initPassages();
const searchIndex = buildGlobalSearchIndex();
const ledger = initSources(reverseIndex, () => {
  if (narrow.matches) collapsePlayer();
}, filters => updateEntry({filters}));
numberCitations(sourceNumbers);

// All reading sections retain their document order. These shortcuts point back
// to the same line in the comparison, including when opened in a new tab.
$('.hero h1 br').after(' ');
const start = $('.hero-copy .button');
const actions = document.createElement('div');
actions.className = 'hero-actions-row';
start.before(actions);
actions.append(start);
actions.insertAdjacentHTML('beforeend', '<a class="button compare-link no-print" href="#compare">Compare a line <span aria-hidden="true">→</span></a>');
$('.footer-inner').insertAdjacentHTML('beforeend','<a class="no-print" href="#top">Back to overview ↑</a>');
for (const station of STATIONS) {
  const direct = stops.filter(id => station.eras[id].kind === 'beside');
  for (const id of direct) {
    const heading = $('h4', $(station.eras[id].selector));
    const second = direct.find(other => other !== id);
    const url = '#compare/' + station.id + '/' + id + (second ? '/' + second : '');
    heading.insertAdjacentHTML('beforeend', '<a class="compare-shortcut no-print" href="' + url + '">Compare across time →</a>');
  }
}

// Keep the question title, answer, labels, and existing links together.
const topicBar = document.createElement('div');
topicBar.className = 'question-filters';
topicBar.setAttribute('role','group');
topicBar.setAttribute('aria-label','Filter questions by topic');
topicBar.innerHTML = QUESTION_TOPIC_GROUPS.map(({id,label}) =>
  `<button data-topic="${id}">${esc(label)}</button>`).join('');
$('.answer-grid').before(topicBar);
// One control opens every answer at once, for a reader who wants the whole set.
let allOpen = false;
const questionTools = document.createElement('div');
questionTools.className = 'question-tools no-print';
questionTools.innerHTML = '<button id="open-all-answers" aria-pressed="false">Open all answers</button>';
$('.answer-grid').before(questionTools);
const openAll = $('button',questionTools);
openAll.addEventListener('click', () => {
  allOpen = !allOpen;
  openAll.setAttribute('aria-pressed',String(allOpen));
  openAll.textContent = allOpen ? 'Close all answers' : 'Open all answers';
  showQuestions(location.hash.split('/')[1],history.state?.topic || 'all');
});
function questionTarget(t) {
  if (t.station) return '#compare/' + t.station;
  if (t.passage) return '#song/' + t.passage;
  if (!t.stop) return t.href;
  if (t.label.includes('Stanza Diff')) return '#book/version/stanza';
  return '#' + [t.stop,t.lens,t.index].filter(v => v != null).join('/');
}
cards.forEach((card, i) => {
  const meta = QUESTION_TOPICS[i];
  const h = $('h3', card);
  const toggle = document.createElement('button');
  toggle.append(...h.childNodes);
  toggle.id = meta.id;
  toggle.setAttribute('aria-controls','answer-' + meta.id);
  toggle.dataset.number = String(i + 1).padStart(2,'0');
  h.append(toggle);
  const body = document.createElement('div');
  body.id = 'answer-' + meta.id;
  body.className = 'question-body';
  body.append(...Array.from(card.children).slice(1));
  const routes = meta.targets.filter(t => t.view !== 'moment' || t.index != null || t.lens !== 'moment');
  if (routes.length) body.insertAdjacentHTML('beforeend', '<div class="evidence-links no-print">' +
    routes.map(t => `<a href="${questionTarget(t)}">${esc(t.label.replace(/^Matrix: /,'Compare · '))} →</a>`).join('') + '</div>');
  card.append(body);
  toggle.addEventListener('click', () => {
    if (allOpen) {
      // With every answer open, a heading folds only its own answer.
      body.hidden = !body.hidden;
      toggle.setAttribute('aria-expanded',String(!body.hidden));
      return;
    }
    const open = body.hidden;
    go(open ? '#questions/' + meta.id : '#questions', {topic:history.state?.topic, sameQuestion:toggle});
  });
});
function showQuestions(selected, topic = 'all') {
  for (const btn of $$('[data-topic]',topicBar)) btn.setAttribute('aria-pressed',btn.dataset.topic === topic);
  cards.forEach((card,i) => {
    const meta = QUESTION_TOPICS[i];
    card.hidden = topic !== 'all' && meta.topic !== topic;
    $('.question-body',card).hidden = !allOpen && meta.id !== selected;
    $('h3 button',card).setAttribute('aria-expanded',allOpen || meta.id === selected);
  });
}
topicBar.addEventListener('click', e => {
  const topic = e.target.closest('[data-topic]')?.dataset.topic;
  if (topic) {
    ledger.close();
    showQuestions(null,topic);
    history.replaceState({...history.state,topic}, '', '#questions');
  }
});

// Search is a normal page so even very long lists use the browser scrollbar.
const query = $('#query');
function find(value) {
  const results = $('#results');
  const count = $('#search-count');
  if (!value.trim()) {
    count.textContent = '';
    results.replaceChildren();
    return;
  }
  const matches = searchIndex.search(value,{limit:searchIndex.entries.length});
  count.textContent = matches.total + (matches.total === 1 ? ' result' : ' results');
  results.innerHTML = matches.results.map(m =>
    `<a id="result-${esc(m.id)}" href="#${esc(m.target)}"><span class="eyebrow">${esc(m.typeLabel)}</span><strong dir="auto">${esc(m.title)}</strong><span dir="auto">${esc(m.excerpt)}</span></a>`).join('');
}
query.addEventListener('input', () => {
  find(query.value);
  updateEntry({query:query.value});
});
function exitSearch() {
  if (history.state?.fromSearchButton) history.back();
  else go('#top');
}
$('#exit-search').addEventListener('click',exitSearch);

// The player stays mounted across reading destinations. Minimize preserves
// the recording, whereas closing deliberately removes the iframe.
const dock = $('#media-dock');
const track = $('#track');
const listen = $('#listen-toggle');
const player = $('#recording');
const stanzaMap = $('#stanza-map');
const stanzaTargets = ['#compare/prophet/tv/record','#compare/asleep/record/today','#book/version/stanza',
  '#compare/england/tv/today','#song/fish','#compare/nineveh/record/today','#compare/technion/book/today'];
stanzaMap.innerHTML = STANZAS.map((s,i) => `<a href="${stanzaTargets[i]}"><b>${s.number}</b> ${esc(s.label.split(' · ')[1])} ${s.printOnly ? '<small>2012 print only</small>' : ''}</a>`).join('') +
  '<a href="#record/unpack/pairing">Refrain</a>';
function mapOpen(open) {
  stanzaMap.hidden = !open;
  $('#map-toggle').setAttribute('aria-expanded',String(open));
  dock.classList.toggle('mapping', open);
}
function collapsePlayer() {
  dock.hidden = true;
  listen.setAttribute('aria-expanded','false');
  mapOpen(false);
}
function showPlayer(id = track.value) {
  const v = videos[id];
  if (!v) return;
  track.value = id;
  if (player.dataset.track !== id) {
    const src = 'https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0' + (v.start ? '&start=' + v.start : '');
    player.innerHTML = `<iframe title="${esc(v.title)}" src="${src}" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <p dir="auto">${esc(v.note)} <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></p>`;
    player.dataset.track = id;
  }
  dock.hidden = false;
  listen.setAttribute('aria-expanded','true');
  listen.classList.add('loaded');
  mapOpen(false);
}
listen.addEventListener('click', () => dock.hidden ? showPlayer() : collapsePlayer());
track.addEventListener('change', () => showPlayer());
$('#map-toggle').addEventListener('click', () => mapOpen(stanzaMap.hidden));
$('#minimize-player').addEventListener('click', () => { collapsePlayer(); listen.focus(); });
$('#close-player').addEventListener('click', () => {
  collapsePlayer();
  player.replaceChildren();
  delete player.dataset.track;
  listen.classList.remove('loaded');
  listen.focus();
});
for (const b of $$('[data-video]')) b.addEventListener('click',()=>showPlayer(b.dataset.video));

// Hashes remain usable on a static server. Push meaningful jumps and keep
// filters, reading position and focus on the entry the reader can return to.
const tourSteps = ['compare/monsters/tv','compare/monsters/book','questions/q6','tv/unpack/2','method'];
const tour = $('.tour');
const sections = $$('main > section');
let activeView;
let marked;
history.scrollRestoration = 'manual';
function updateEntry(changes) {
  history.replaceState({...history.state,...changes},'');
}
function targetFor(path) {
  const [id,kind,key] = path;
  if (id === 'song' && kind) return $('.passage-row');
  if (id === 'method' && kind?.startsWith('limit-')) return $$('.limits li')[Number(kind.slice(6))];
  const root = byId(id);
  if (!stops.includes(id) || !kind) return root || $('.hero');
  const special = {critic:'.critic', stanza:'.stanza','two-rooms':'.two-rooms','room-note':'.two-rooms + .note',pairing:'.pairing',ending:'.ending'};
  if (Object.hasOwn(special,key)) return $(special[key],root) || root;
  if (key?.startsWith('paragraph-')) return $$('.version > p',root)[Number(key.slice(10))] || root;
  if (key?.startsWith('date-')) return $$('.dates li',root)[Number(key.slice(5))] || root;
  const region = {moment:'.moment-card',beside:'.beside-card',unpack:'.unpack .block',version:'.version'}[kind];
  return region && $$(region,root)[Number(key || 0)] || root;
}
function refreshChapters() {
  if (activeView !== 'read') return;
  const links = $$('a', chapters);
  const current = links.filter(link => byId(link.hash.slice(1)).getBoundingClientRect().top <= header.offsetHeight + chapters.offsetHeight + 60).pop();
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function sizeBar() {
  document.documentElement.style.setProperty('--bar',header.offsetHeight+'px');
  document.documentElement.style.setProperty('--tour',tour.offsetHeight+'px');
}
new ResizeObserver(sizeBar).observe(header);
new ResizeObserver(sizeBar).observe(tour);
window.addEventListener('scroll', refreshChapters,{passive:true});

function applyRoute(options = {}) {
  ledger.close();
  marked?.classList.remove('jump-mark');
  const data = history.state || {};
  let route = location.hash.slice(1).split('/');
  const step = route[0] === 'tour' ? Number(route[1]) : 0;
  tour.hidden = !tourSteps[step-1];
  if (!tour.hidden) {
    const prev = step > 1 ? `<a href="#tour/${step-1}">← Previous</a>` : '';
    const next = step < tourSteps.length ? `<a href="#tour/${step+1}">Next →</a>` : '';
    route = tourSteps[step-1].split('/');
    tour.innerHTML = `<b>Tour · ${step} / ${tourSteps.length}</b><span class="tour-caption"></span>${prev}${next}<a href="#${route.join('/')}">Exit tour</a>`;
  }
  if (route[0] === 'moment') route.shift();
  if (route[0] === 'matrix' || route[0] === 'across-time-stage') route[0] = 'compare';
  if (route[0] === 'overview') route[0] = 'top';
  if (route[0].startsWith('src-')) route = ['sources',route[0].slice(4)];
  const [id,key,era,other] = route;
  const view = ['compare','questions','sources','search'].includes(id) ? id : 'read';
  activeView = view;
  document.body.dataset.view = view;
  const destinations = {'across-time-stage':'compare',questions:'questions',sources:'sources',search:'search'};
  for (const section of sections) section.hidden = (destinations[section.id] || 'read') !== view;
  chapters.hidden = view !== 'read' || !tour.hidden;
  for (const a of $$('.destinations a')) {
    if (a.dataset.page === view) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  if (view !== 'compare') stage.replaceChildren();
  let target;
  if (view === 'compare') {
    const station = STATIONS.find(s => s.id === key) || STATIONS.find(s => s.id === 'monsters');
    const primary = stops.includes(era) ? era : station.id === 'volunteer' ? 'book' : station.id === 'asleep' ? 'record' : 'tv';
    const pair = era ? (stops.includes(other) && other !== primary ? other : null) :
      stops.find(s => s !== primary && station.eras[s].kind === 'beside') || 'record';
    renderCompare(station.id,primary,pair,go);
    if (options.restore) {
      for (const i of data.expanded || []) {
        const details = $$('details',stage)[i];
        if (details) details.open = true;
      }
    }
    $('#live-announcer').textContent = station.shortTitle + ' · ' + $('.compare-era-head',stage).innerText;
    target = stage.contains(document.activeElement) ? document.activeElement : stage;
  } else if (view === 'questions') {
    showQuestions(key,data.topic);
    target = cards.find((c,i) => QUESTION_TOPICS[i].id === key) || $('#questions');
  } else if (view === 'sources') {
    ledger.setFilters(data.filters || {});
    target = byId('src-'+key) || $('#sources');
  } else if (view === 'search') {
    query.value = data.query || '';
    find(query.value);
    target = query;
  } else {
    if (id === 'song' && key) selectPassage(key === 'passage' ? era : key);
    target = targetFor(route);
  }
  sizeBar();
  if (options.restore) ledger.restore(data.citation);
  const dest = target || $('.hero');
  if (!tour.hidden) $('.tour-caption',tour).textContent = tourCaption(view,dest);
  const saved = options.restore && (data.noteLink != null
    ? $$('#cite-popover a')[data.noteLink]
    : data.focus && byId(data.focus));
  const focus = saved || options.sameQuestion || (dest.matches('.answer-grid article') ? $('button',dest) : dest);
  if (!focus.matches('a,button,input,select,[tabindex]')) focus.tabIndex = -1;
  focus.focus({preventScroll:true});
  if (options.restore && Number.isFinite(data.y)) {
    window.scrollTo(0,data.y);
  } else if (view === 'compare' && options.pinTop != null) {
    // Turn to the next era without pushing a sticky lyric back down the screen.
    window.scrollTo(0,0);
    const pin = $('.compare-sightline',stage);
    window.scrollTo(0, Math.max(0,Math.ceil(pin.getBoundingClientRect().top - options.pinTop)));
  } else if (options.sameQuestion && !key) {
    // Collapsing a question leaves its heading in place.
  } else if ((view === 'read' && (!id || id === 'top')) || view === 'compare' || view === 'search' || dest.parentElement === $('main')) {
    window.scrollTo(0,0);
    if (view === 'read' && id && id !== 'top') position(dest);
  } else position(dest);
  if (key && (stops.includes(id) || view === 'sources')) {
    marked = dest;
    marked.classList.add('jump-mark');
  }
  refreshChapters();
}
// The tour names each stop with the heading the page already gives it.
function tourCaption(view, dest) {
  const tidy = el => el.textContent.replace(/\s+/g,' ').trim();
  if (view === 'compare') return tidy($('#across-time-title',stage)) + ' · ' + tidy($('.compare-era-heading',stage));
  const question = view === 'questions' && $('h3 button',dest);
  if (question) return 'Question ' + Number(question.dataset.number) + ' · ' + tidy(question);
  const heading = $('h2,h3,h4',dest) || $('h2',dest.closest('section') || document);
  const year = {tv:'1970',record:'1975',book:'2012',today:'Today'}[dest.closest('[data-stop]')?.dataset.stop];
  return (year && !dest.matches('section') ? year + ' · ' : '') + (heading ? tidy(heading) : '');
}
function position(el) {
  const offset = header.offsetHeight + tour.offsetHeight + (getComputedStyle(chapters).position === 'sticky' ? chapters.offsetHeight : 0) + 12;
  window.scrollBy(0,el.getBoundingClientRect().top - offset);
}
let focusSerial = 0;
function go(hash, options = {}) {
  const anchor = options.origin || document.activeElement;
  if (anchor && anchor !== document.body && !anchor.id) anchor.id = 'back-focus-' + ++focusSerial;
  const citation = ledger.snapshot();
  const noteLink = citation && anchor?.closest('#cite-popover') ? $$('#cite-popover a').indexOf(anchor) : null;
  const expanded = $$('details',stage).flatMap((d,i) => d.open ? [i] : []);
  updateEntry({y:window.scrollY,focus:anchor?.id,citation,noteLink,expanded});
  if (anchor?.closest('.compare-dial,.compare-stepper,.compare-pair-field') && tour.hidden) {
    options.pinTop = $('.compare-sightline',stage).getBoundingClientRect().top;
  }
  const state = {topic:options.topic,fromSearchButton:hash === '#search'};
  if (location.hash === hash) history.replaceState(state,'',hash);
  else history.pushState(state,'',hash);
  applyRoute(options);
}
document.addEventListener('click',e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.defaultPrevented || e.metaKey || e.shiftKey || e.ctrlKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  if (dock.contains(link) || narrow.matches) collapsePlayer();
  go(link.hash,{origin:link});
});
for (const btn of $$('[data-passage]')) btn.addEventListener('click',()=>go('#song/'+btn.dataset.passage));
window.addEventListener('popstate',()=>applyRoute({restore:true}));
document.addEventListener('keydown',e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape' && !dock.hidden) { collapsePlayer(); listen.focus(); }
  else if (e.key === 'Escape' && activeView === 'search' && !query.value) exitSearch();
  else if (e.key === '/' && !e.target.closest('input,select,textarea,[contenteditable]')) {
    e.preventDefault();
    go('#search');
  }
});
document.documentElement.classList.add('ready');
$('#print-trigger').addEventListener('click',()=>window.print());
applyRoute({restore:true});
if (location.hash && !Number.isFinite(history.state?.y)) {
  // Local fonts can change the height of preceding chapters on a cold deep link.
  // Do not move the page again if the reader has already taken over.
  const initial = location.hash;
  const listener = new AbortController();
  for (const name of ['wheel','touchstart','pointerdown','keydown']) {
    window.addEventListener(name, () => listener.abort(), {once:true,passive:true,signal:listener.signal});
  }
  document.fonts.ready.then(() => {
    if (!listener.signal.aborted && location.hash === initial) applyRoute();
    listener.abort();
  });
}
