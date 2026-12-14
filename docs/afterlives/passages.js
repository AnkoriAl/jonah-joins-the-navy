import { passages, sources } from './content.js'

const escapeHtml = text => String(text ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

// Isolate Hebrew runs to keep punctuation and the surrounding English in order.
const hebrewRun = /[\u0590-\u05FF](?:[\u0590-\u05FF\u05F3\u05F4\- ]*[\u0590-\u05FF\u05F3\u05F4])?/g
const bilingual = text => escapeHtml(text).replace(hebrewRun, run => `<span lang="he" dir="rtl">${run}</span>`)

const endingFrames = {
  song: {
    quote: 'שָׁם הוּא עוֹשֶׂה מֶחְקָר עַל צִמְחֵי הַקִּיקָיוֹן',
    label: 'The song, last line',
    text: 'A medal and a job. The plant becomes a research subject, and nothing is left open.',
    people: ['Jonah', 'The navy', 'The Technion'],
  },
  bible: {
    quote: 'וַאֲנִי לֹא אָחוּס עַל־נִינְוֵה',
    label: 'Jonah 4:11',
    text: 'God speaks about a city and its animals, in words most readers take as a question. The book stops before Jonah answers.',
    people: ['Jonah', 'God', '120,000 people of Nineveh', 'Many animals'],
  },
}

function compassPanel(id, passage) {
  const links = passage.sources.map(sourceId => {
    const label = sources[sourceId]?.title.split(/[,“]/)[0].trim() || sourceId
    return `<button type="button" class="cite" data-source="${escapeHtml(sourceId)}">${bilingual(label)}</button>`
  })

  return `
    <article class="compass-panel" id="compass-${id}" aria-labelledby="compass-title-${id}" hidden>
      <div class="compass-head">
        <div>
          <span class="eyebrow">The song beside the book · ${escapeHtml(passage.ref)}</span>
          <h3 id="compass-title-${id}">${escapeHtml(passage.name)}</h3>
        </div>
        <div class="reading-links">${links.join('')}</div>
      </div>
      <div class="compass-grid">
        <div class="compass-col">
          <p class="eyebrow">In the book</p>
          <p class="he" lang="he" dir="rtl">${escapeHtml(passage.he)}</p>
          <p class="en">“${escapeHtml(passage.en)}”</p>
          <p>${bilingual(passage.bible)}</p>
        </div>
        <div class="compass-col">
          <p class="eyebrow">In the song</p>
          <p>${bilingual(passage.song)}</p>
        </div>
        <div class="compass-takeaway">
          <p class="eyebrow">What changes</p>
          <p>${bilingual(passage.change)}</p>
          <p class="compare-lens"><b>Read with:</b> ${bilingual(passage.lens)}</p>
          ${passage.limit ? `<p class="note" style="margin-top:.55rem">${bilingual(passage.limit)}</p>` : ''}
        </div>
      </div>
    </article>`
}

function initStanza() {
  const sequence = document.querySelector('#story-sequence')
  const buttons = document.querySelectorAll('button[data-stanza]')
  const extra = document.createElement('li')
  extra.className = 'extra'
  extra.innerHTML = 'Can’t swim, asks for a transfer to a torpedo boat, the rolling never stops, volunteers as a diver.<small>Only in the printed text</small>'
  sequence.firstElementChild.after(extra)
  sequence.insertAdjacentHTML('beforebegin', `
    <div class="stanza-print-head print-only">
      <span>The 1970 film (4 steps)</span>
      <span>The 2012 print (5 steps)</span>
    </div>`)

  // Both versions share the original list. Only the numbering and the extra step differ.
  let filmStep = 0
  Array.from(sequence.children).forEach((step, index) => {
    const content = document.createElement('span')
    content.append(...step.childNodes)
    const filmNumber = step === extra ? '' : ++filmStep
    step.innerHTML = `<span class="stanza-print-number print-only">${filmNumber}</span><span class="stanza-print-number print-only">${index + 1}</span>`
    step.append(content)
  })

  function selectStanza(mode) {
    extra.hidden = mode !== 'print'
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stanza === mode)))
  }

  buttons.forEach(button => {
    button.setAttribute('aria-controls', sequence.id)
    button.addEventListener('click', () => selectStanza(button.dataset.stanza))
  })
  selectStanza('film')
}

function initEnding() {
  const container = document.querySelector('#ending-frame')
  const buttons = document.querySelectorAll('button[data-ending]')
  container.classList.remove('ending-frame')
  container.classList.add('ending-states')
  container.innerHTML = Object.entries(endingFrames).map(([mode, frame]) => `
    <div class="ending-frame" id="ending-frame-${mode}" hidden>
      <div>
        <p class="ending-quote"><span lang="he" dir="rtl">${escapeHtml(frame.quote)}</span></p>
        <p class="frame-label">${escapeHtml(frame.label)}</p>
      </div>
      <div>
        <p>${escapeHtml(frame.text)}</p>
        <ul class="people">${frame.people.map(person => `<li>${escapeHtml(person)}</li>`).join('')}</ul>
      </div>
    </div>`).join('')

  function selectEnding(mode) {
    buttons.forEach(button => {
      const selected = button.dataset.ending === mode
      button.setAttribute('aria-pressed', String(selected))
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected
    })
  }

  buttons.forEach(button => {
    button.setAttribute('aria-controls', `ending-frame-${button.dataset.ending}`)
    button.addEventListener('click', () => selectEnding(button.dataset.ending))
  })
  selectEnding('song')
}

export function initPassages() {
  const compass = document.querySelector('#inline-compass')
  const buttons = document.querySelectorAll('.passage-row button[data-passage]')
  compass.innerHTML = Object.entries(passages).map(([id, passage]) => compassPanel(id, passage)).join('') +
    '<p class="note compass-text-note">Hebrew from the Masoretic text; English and summaries are mine.</p>'
  const panels = compass.querySelectorAll('.compass-panel')

  function selectPassage(id = 'fish') {
    if (!Object.hasOwn(passages, id)) return
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.passage === id)))
    panels.forEach(panel => { panel.hidden = panel.id !== `compass-${id}` })
  }

  buttons.forEach(button => button.setAttribute('aria-controls', `compass-${button.dataset.passage}`))
  selectPassage()
  compass.hidden = false
  initStanza()
  initEnding()
  return selectPassage
}

export function numberCitations(sourceNumbers) {
  document.querySelectorAll('main#top .cite[data-source]').forEach(citation => {
    if (citation.closest('#across-time-stage, .no-print')) return
    const id = citation.dataset.source
    const number = sourceNumbers instanceof Map ? sourceNumbers.get(id) : sourceNumbers[id]
    if (number == null) return

    let badge = citation.querySelector('.print-citation-number')
    if (!badge) {
      badge = document.createElement('span')
      badge.className = 'print-citation-number print-only'
      citation.append(badge)
    }
    badge.textContent = `[${number}]`
  })
}
