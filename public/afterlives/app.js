import {sources, sourceGroups, passages, videos} from './content.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Escape, then isolate Hebrew runs so they don't reorder the English around them.
const HEB = /[\u0590-\u05FF](?:[\u0590-\u05FF\u05F3\u05F4\- ]*[\u0590-\u05FF\u05F3\u05F4])?/g;
const txt = text => esc(text).replace(HEB, run => `<span lang="he" dir="rtl">${run}</span>`);

/* ---------- Dialog ---------- */
const dialog = $('#reading-dialog');
let returnFocus = null;
function openPanel(kicker, markup){
  if(!dialog.open) returnFocus = document.activeElement;
  $('#dialog-kicker').textContent = kicker;
  $('#dialog-content').innerHTML = markup;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#close-dialog').focus();
}
function closePanel(){ if(dialog.open) dialog.close(); }
dialog.addEventListener('close', () => {
  // The close event arrives after a tick; skip clearing if another panel has opened since.
  if(dialog.open) return;
  $('#dialog-content').replaceChildren();
  if(returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus({preventScroll:true});
});
dialog.addEventListener('click', event => {
  if(event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closePanel();
});
$('#close-dialog').addEventListener('click', closePanel);

/* ---------- Sources ---------- */
const recommended = id => /recommended by my course instructor/.test(sources[id].meta);
function sourceEntry(id, {heading = 'h3'} = {}){
  const s = sources[id];
  if(!s) return '';
  const link = s.href
    ? `<a href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">Open the source${s.href.includes('instructure.com') ? ' (JTS sign-in)' : ''} ↗</a>`
    : `<span class="no-link">Print or archive copy; no public link</span>`;
  return `<article class="source-entry" id="src-${esc(id)}">
    <p class="source-kind">${s.kind === 'primary' ? 'Primary' : s.kind === 'news' ? 'News report' : 'Scholarship'}${recommended(id) ? ' · recommended' : ''}</p>
    <div><${heading}>${txt(s.title)}</${heading}><p class="source-meta">${txt(s.meta)}</p><p>${txt(s.text)}</p>${link}</div>
  </article>`;
}
function renderSourceList(){
  const box = $('#source-list');
  if(!box) return;
  const ids = Object.keys(sources);
  box.innerHTML = sourceGroups.map(([group, label]) => {
    const inGroup = ids.filter(id => sources[id].group === group);
    if(!inGroup.length) return '';
    return `<section class="source-group" aria-label="${esc(label)}"><h3 class="group-title">${esc(label)}</h3>${inGroup.map(id => sourceEntry(id, {heading:'h4'})).join('')}</section>`;
  }).join('');
}
function openSource(id){
  if(!sources[id]) return;
  openPanel('SOURCE', `<h2 id="dialog-title" class="sr-only">${txt(sources[id].title)}</h2>${sourceEntry(id)}<p class="dialog-more"><a href="#sources" data-close>See all sources ↘</a></p>`);
}

/* ---------- Bible comparisons ---------- */
function openPassage(id){
  const p = passages[id];
  if(!p) return;
  openPanel(`THE SONG BESIDE THE BOOK · ${p.ref.toUpperCase()}`, `
    <h2 id="dialog-title">${esc(p.name)}</h2>
    <div class="comparison-grid">
      <div><p class="eyebrow">In the book</p><p class="he" lang="he" dir="rtl">${esc(p.he)}</p><p class="en">“${esc(p.en)}”</p><p>${txt(p.bible)}</p></div>
      <div><p class="eyebrow">In the song</p><p>${txt(p.song)}</p></div>
    </div>
    <div class="compare-takeaway"><p class="eyebrow">What changes</p><p>${txt(p.change)}</p></div>
    <p class="compare-lens"><b>Read with:</b> ${txt(p.lens)}</p>
    ${p.limit ? `<p class="note">${txt(p.limit)}</p>` : ''}
    <p class="note">Hebrew from the Masoretic text; English and summaries are mine.</p>
    <div class="reading-links">${p.sources.map(sid => `<button class="cite" data-source="${esc(sid)}">${txt(sources[sid].title.split(/[,“]/)[0].trim() || sources[sid].title)}</button>`).join('')}</div>`);
}

/* ---------- Video ---------- */
function openVideo(key){
  const v = videos[key];
  if(!v) return;
  const src = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0${v.start ? `&start=${v.start}` : ''}`;
  openPanel('LISTEN', `<h2 id="dialog-title">${txt(v.title)}</h2><p>${txt(v.note)}</p>
    <div class="video-frame"><iframe src="${src}" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <p class="note">Needs an internet connection. If the player doesn’t load, open it on YouTube.</p>
    <a class="button outline" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Open on YouTube <span aria-hidden="true">↗</span></a>`);
}

/* ---------- Toggles ---------- */
function setPressed(attr, value){
  $$(`[data-${attr}]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === value)));
}
function renderStanza(mode){
  setPressed('stanza', mode);
  const steps = [
    {text:'Enlists, boards INS Tarshish, is washed overboard in a storm.'},
    ...(mode === 'print' ? [{text:'Can’t swim, asks for a transfer to a torpedo boat, the rolling never stops, volunteers as a diver.', extra:true}] : []),
    {text:'The navy trains in England and buys a giant fish.'},
    {text:'Runs the fish like a submarine and steers to Nineveh.'},
    {text:'Commendation, discharge, kikayon research.'}
  ];
  $('#story-sequence').innerHTML = steps.map(s => `<li${s.extra ? ' class="extra"' : ''}>${esc(s.text)}${s.extra ? '<small>Only in the printed text</small>' : ''}</li>`).join('');
}
function renderEnding(mode){
  setPressed('ending', mode);
  const frame = mode === 'song'
    ? {quote:'<span lang="he" dir="rtl">שָׁם הוּא עוֹשֶׂה מֶחְקָר עַל צִמְחֵי הַקִּיקָיוֹן</span>', label:'The song, last line', text:'A medal and a job. The plant becomes a research subject, and nothing is left open.', people:['Jonah', 'The navy', 'The Technion']}
    : {quote:'<span lang="he" dir="rtl">וַאֲנִי לֹא אָחוּס עַל־נִינְוֵה</span>', label:'Jonah 4:11', text:'God speaks about a city and its animals, in words most readers take as a question. The book stops before Jonah answers.', people:['Jonah', 'God', '120,000 people of Nineveh', 'Many animals']};
  $('#ending-frame').innerHTML = `<div><p class="ending-quote">${frame.quote}</p><p class="frame-label">${esc(frame.label)}</p></div>
    <div><p>${esc(frame.text)}</p><ul class="people">${frame.people.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}

/* ---------- Clicks ---------- */
document.addEventListener('click', event => {
  const closer = event.target.closest('[data-close]');
  if(closer){ closePanel(); return; }
  const b = event.target.closest('button');
  if(!b) return;
  if(b.dataset.passage) openPassage(b.dataset.passage);
  else if(b.dataset.source) openSource(b.dataset.source);
  else if(b.dataset.video) openVideo(b.dataset.video);
  else if(b.dataset.stanza) renderStanza(b.dataset.stanza);
  else if(b.dataset.ending) renderEnding(b.dataset.ending);
});

renderSourceList();
renderStanza('film');
renderEnding('song');

/* ---------- Where am I ---------- */
const stops = $$('[data-stop]');
let activeIndex = -1;
function updateEra(){
  const line = innerHeight * 0.4;
  activeIndex = -1;
  stops.forEach((section, i) => { if(section.getBoundingClientRect().top <= line) activeIndex = i; });
  const active = activeIndex >= 0 ? stops[activeIndex].dataset.stop : '';
  $$('[data-era]').forEach(link => {
    const on = link.dataset.era === active;
    link.classList.toggle('active', on);
    if(on) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
}
let scheduled = false;
addEventListener('scroll', () => { if(scheduled) return; scheduled = true; requestAnimationFrame(() => { updateEra(); scheduled = false; }); }, {passive:true});
addEventListener('resize', updateEra);
updateEra();

/* Left and right arrows move between the stops, for presenting. */
document.addEventListener('keydown', event => {
  if(dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if(event.target.closest && event.target.closest('input, textarea, select, iframe')) return;
  if(!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const next = Math.max(0, Math.min(stops.length - 1, activeIndex + (event.key === 'ArrowRight' ? 1 : -1)));
  if(event.key === 'ArrowLeft' && activeIndex <= 0){ event.preventDefault(); scrollTo({top:0, behavior: reducedMotion ? 'auto' : 'smooth'}); return; }
  event.preventDefault();
  stops[next].scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth'});
});

/* ---------- Reveal on scroll ---------- */
if('IntersectionObserver' in window && !reducedMotion){
  document.documentElement.classList.add('js-reveal');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {rootMargin:'0px 0px 80px 0px', threshold:0.02});
  $$('.reveal').forEach(el => observer.observe(el));
  addEventListener('beforeprint', () => $$('.reveal').forEach(el => el.classList.add('visible')));
}

/* ---------- Full screen ---------- */
const full = $('#fullscreen');
if(!document.fullscreenEnabled) full.hidden = true;
full.addEventListener('click', async () => {
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{ full.hidden = true; }
});
document.addEventListener('fullscreenchange', () => full.setAttribute('aria-label', document.fullscreenElement ? 'Leave full screen' : 'Enter full screen'));
