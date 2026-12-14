/**
 * Structural configuration for The Periscope Deck v2 (/afterlives/).
 *
 * Zero-dependency ESM module mapping the verbatim DOM inside `index.html`
 * and chapter assets from `/` (`../cinematic/*.webp`) without duplicating
 * article prose.
 */

/** @typedef {'tv' | 'record' | 'book' | 'today'} StopId */
/** @typedef {'overview' | 'song' | 'moment' | 'matrix' | 'questions' | 'method' | 'sources'} DeckView */
/** @typedef {'moment' | 'version' | 'beside' | 'unpack'} MomentLens */

/**
 * Shared relative sub-selectors inside every `.beside-card` article.
 * @type {Readonly<{heading: string, bible: string, song: string, israel: string, reading: string}>}
 */
const BESIDE_PARTS = Object.freeze({
  heading: 'h4',
  bible: '.beside-cols > div:nth-child(1)',
  song: '.beside-cols > div:nth-child(2)',
  israel: '.beside-cols > div.then',
  reading: '.beside-reading'
});

/**
 * Shared relative sub-selectors inside `.pairing` blocks (`#record`, `#book`).
 * @type {Readonly<{bible: string, song: string, readWith: string}>}
 */
const PAIRING_PARTS = Object.freeze({
  bible: '.card:nth-of-type(1)',
  song: '.card:nth-of-type(2)',
  readWith: '.card:nth-of-type(3)'
});

/**
 * Canonical 7-chapter metadata and asset paths from the animated story (`/`).
 * @type {Readonly<Record<string, {chapter: string, title: string, hash: string, thumb: string, poster: string, alt: string}>>}
 */
export const CHAPTERS = Object.freeze({
  enlist: Object.freeze({
    chapter: 'enlist',
    title: 'A prophet puts on a naval uniform',
    hash: '../#enlist',
    thumb: '../cinematic/enlist-hull.webp',
    poster: '../cinematic/poster-enlist.webp',
    alt: 'Artwork from Chapter 1: A prophet puts on a naval uniform'
  }),
  storm: Object.freeze({
    chapter: 'storm',
    title: 'Jonah sleeps; the sea rises',
    hash: '../#storm',
    thumb: '../cinematic/storm-deck.webp',
    poster: '../cinematic/poster-storm.webp',
    alt: 'Artwork from Chapter 2: Jonah sleeps; the sea rises'
  }),
  transfer: Object.freeze({
    chapter: 'transfer',
    title: 'A transfer, then a torpedo boat',
    hash: '../#transfer',
    thumb: '../cinematic/transfer-boat.webp',
    poster: '../cinematic/poster-transfer.webp',
    alt: 'Artwork from Chapter 3: A transfer, then a torpedo boat'
  }),
  england: Object.freeze({
    chapter: 'england',
    title: 'England delivers a giant fish',
    hash: '../#england',
    thumb: '../cinematic/england-fish.webp',
    poster: '../cinematic/poster-england.webp',
    alt: 'Artwork from Chapter 4: England delivers a giant fish'
  }),
  machine: Object.freeze({
    chapter: 'machine',
    title: 'The fish’s body becomes machinery',
    hash: '../#machine',
    thumb: '../cinematic/machine-v2-room.webp',
    poster: '../cinematic/poster-machine.webp',
    alt: 'Artwork from Chapter 5: The fish’s body becomes machinery'
  }),
  periscope: Object.freeze({
    chapter: 'periscope',
    title: 'Nineveh comes into view',
    hash: '../#periscope',
    thumb: '../cinematic/periscope-harbor.webp',
    poster: '../cinematic/poster-periscope.webp',
    alt: 'Artwork from Chapter 6: Nineveh comes into view'
  }),
  lab: Object.freeze({
    chapter: 'lab',
    title: 'The prophet becomes a researcher',
    hash: '../#lab',
    thumb: '../cinematic/lab-leaf.webp',
    poster: '../cinematic/poster-lab.webp',
    alt: 'Artwork from Chapter 7: The prophet becomes a researcher'
  })
});

/**
 * Mapping from `.beside-card` headings, Across Time station IDs, and chapter IDs
 * to `/`’s chapter assets (`../cinematic/*.webp` and `../#<chapter>` hashes).
 * @type {Readonly<Record<string, {chapter: string, title: string, hash: string, thumb: string, poster: string, alt: string}>>}
 */
export const CHAPTER_THUMBNAILS = Object.freeze({
  // Exact `.beside-card` headings in `index.html`
  'Bought in England': CHAPTERS.england,
  'In the Bible, the monsters are Egypt': Object.freeze({
    ...CHAPTERS.england,
    thumb: '../cinematic/england-dock.webp'
  }),
  'Not Rahav, not Tanin, again': Object.freeze({
    ...CHAPTERS.england,
    thumb: '../cinematic/england-dock.webp'
  }),
  'Not Rahav, not Tanin': Object.freeze({
    ...CHAPTERS.england,
    thumb: '../cinematic/england-dock.webp'
  }),
  'Number-one diver': CHAPTERS.periscope,
  'The commendation year': CHAPTERS.periscope,
  'Asleep on Jonah’s day': CHAPTERS.storm,
  'Asleep in a corner': CHAPTERS.storm,
  'Steering with confidence': CHAPTERS.periscope,
  'To the port of Nineveh': CHAPTERS.periscope,
  'I’ll volunteer': CHAPTERS.transfer,
  'Research at the Technion': CHAPTERS.lab,
  // Station IDs
  volunteer: CHAPTERS.transfer,
  asleep: CHAPTERS.storm,
  england: CHAPTERS.england,
  monsters: Object.freeze({
    ...CHAPTERS.england,
    thumb: '../cinematic/england-dock.webp'
  }),
  nineveh: CHAPTERS.periscope,
  commendation: CHAPTERS.periscope,
  prophet: CHAPTERS.enlist,
  technion: CHAPTERS.lab,
  // Direct chapter IDs
  enlist: CHAPTERS.enlist,
  storm: CHAPTERS.storm,
  transfer: CHAPTERS.transfer,
  machine: CHAPTERS.machine,
  periscope: CHAPTERS.periscope,
  lab: CHAPTERS.lab
});

/**
 * Look up the animated-story chapter asset record for a `.beside-card` heading,
 * station ID, or chapter ID.
 *
 * @param {string | null | undefined} key Heading text, station ID, or chapter ID.
 * @returns {{chapter: string, title: string, hash: string, thumb: string, poster: string, alt: string} | null}
 */
export function getChapterThumbnail(key) {
  if (!key) return null;
  const trimmed = String(key).trim();
  if (Object.hasOwn(CHAPTER_THUMBNAILS, trimmed)) return CHAPTER_THUMBNAILS[trimmed];
  const lower = trimmed.toLowerCase();
  for (const [k, value] of Object.entries(CHAPTER_THUMBNAILS)) {
    if (k.toLowerCase() === lower) return value;
  }
  return null;
}

/**
 * All 9 Across Time Stations for the Periscope Matrix.
 * Each station maps `tv` (1970), `record` (1975), `book` (2012), and `today` (2026)
 * to exact DOM nodes in `index.html` so `app.js` pulls verbatim text without
 * duplicating any prose.
 *
 * @type {ReadonlyArray<{
 *   number: number,
 *   id: string,
 *   title: string,
 *   shortTitle: string,
 *   motif: string,
 *   stanzas: number[],
 *   includesRefrain?: boolean,
 *   passageId: string | null,
 *   chapterId: string | null,
 *   questionIds: string[],
 *   eras: Record<StopId, {
 *     kind: 'beside' | 'pairing' | 'moment-tie' | 'critic' | 'version' | 'two-rooms' | 'unpack' | 'gap',
 *     selector: string,
 *     listSelector: string,
 *     index: number,
 *     parts?: typeof BESIDE_PARTS | typeof PAIRING_PARTS,
 *     tieSelector?: string,
 *     headSelector?: string,
 *     noteSelector?: string,
 *     extraSelectors?: string[],
 *     note?: string,
 *     jump: { view: 'moment', stop: StopId, lens: MomentLens, index: number }
 *   }>
 * }>}
 */
export const STATIONS = Object.freeze([
  Object.freeze({
    number: 1,
    id: 'volunteer',
    title: '1. I’ll volunteer / Enlistment',
    shortTitle: 'I’ll volunteer / Enlistment',
    motif: 'I’ll volunteer',
    stanzas: [1, 3],
    passageId: 'call',
    chapterId: 'transfer',
    questionIds: ['q2', 'q10', 'q11'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'moment-tie',
        selector: '#tv .moment-card:nth-of-type(3)',
        listSelector: '#tv .moment-card',
        index: 2,
        tieSelector: '.moment-tie',
        extraSelectors: ['#tv .version > p:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'moment', index: 2 })
      }),
      record: Object.freeze({
        kind: 'moment-tie',
        selector: '#record .moment-card:nth-of-type(4)',
        listSelector: '#record .moment-card',
        index: 3,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'moment', index: 3 })
      }),
      book: Object.freeze({
        kind: 'beside',
        selector: '#book .beside .beside-card:nth-of-type(1)',
        listSelector: '#book .beside .beside-card',
        index: 0,
        parts: BESIDE_PARTS,
        extraSelectors: ['#book .moment-card:nth-of-type(2)', '#book .stanza'],
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'beside', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(3)',
        listSelector: '#today .beside .beside-card',
        index: 2,
        parts: BESIDE_PARTS,
        extraSelectors: ['#today .moment-card:nth-of-type(3)'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 2 })
      })
    })
  }),

  Object.freeze({
    number: 2,
    id: 'asleep',
    title: '2. Asleep in a corner',
    shortTitle: 'Asleep in a corner',
    motif: 'Asleep in a corner',
    stanzas: [2],
    passageId: 'sea',
    chapterId: 'storm',
    questionIds: ['q1', 'q14'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'moment-tie',
        selector: '#tv .moment-card:nth-of-type(2)',
        listSelector: '#tv .moment-card',
        index: 1,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'moment', index: 1 })
      }),
      record: Object.freeze({
        kind: 'beside',
        selector: '#record .beside .beside-card:nth-of-type(1)',
        listSelector: '#record .beside .beside-card',
        index: 0,
        parts: BESIDE_PARTS,
        extraSelectors: ['#record .moment-card:nth-of-type(1)', '#record .moment-card:nth-of-type(2)'],
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'beside', index: 0 })
      }),
      book: Object.freeze({
        kind: 'gap',
        selector: '#book .stanza',
        listSelector: '#book .stanza',
        index: 0,
        note: 'Site note: this page has no separate card for this line in 2012. The 2012 stanza sequence is under “Connected evidence” below.',
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'version', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(1)',
        listSelector: '#today .beside .beside-card',
        index: 0,
        parts: BESIDE_PARTS,
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 0 })
      })
    })
  }),

  Object.freeze({
    number: 3,
    id: 'england',
    title: '3. Bought in England',
    shortTitle: 'Bought in England',
    motif: 'Bought in England',
    stanzas: [4],
    passageId: 'fish',
    chapterId: 'england',
    questionIds: ['q4', 'q5', 'q10'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'beside',
        selector: '#tv .beside .beside-card:nth-of-type(1)',
        listSelector: '#tv .beside .beside-card',
        index: 0,
        parts: BESIDE_PARTS,
        extraSelectors: ['#tv .unpack .block:nth-of-type(2)', '#tv .moment-card:nth-of-type(2)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'beside', index: 0 })
      }),
      record: Object.freeze({
        kind: 'moment-tie',
        selector: '#record .dates li:nth-of-type(7)',
        listSelector: '#record .dates li',
        index: 6,
        extraSelectors: ['#record .moment-card:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'version', index: 6 })
      }),
      book: Object.freeze({
        kind: 'moment-tie',
        selector: '#book .moment-card:nth-of-type(1)',
        listSelector: '#book .moment-card',
        index: 0,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'moment', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(2)',
        listSelector: '#today .beside .beside-card',
        index: 1,
        parts: BESIDE_PARTS,
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 1 })
      })
    })
  }),

  Object.freeze({
    number: 4,
    id: 'monsters',
    title: '4. Not Rahav, not Tanin / Monsters as Egypt',
    shortTitle: 'Not Rahav, not Tanin',
    motif: 'Not Rahav, not Tanin',
    stanzas: [4],
    passageId: 'fish',
    chapterId: 'england',
    questionIds: ['q6'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'beside',
        selector: '#tv .beside .beside-card:nth-of-type(2)',
        listSelector: '#tv .beside .beside-card',
        index: 1,
        parts: BESIDE_PARTS,
        extraSelectors: ['#tv .unpack .block:nth-of-type(3)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'beside', index: 1 })
      }),
      record: Object.freeze({
        kind: 'moment-tie',
        selector: '#record .dates li:nth-of-type(7)',
        listSelector: '#record .dates li',
        index: 6,
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'version', index: 6 })
      }),
      book: Object.freeze({
        kind: 'beside',
        selector: '#book .beside .beside-card:nth-of-type(2)',
        listSelector: '#book .beside .beside-card',
        index: 1,
        parts: BESIDE_PARTS,
        extraSelectors: ['#book .moment-card:nth-of-type(3)'],
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'beside', index: 1 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(6)',
        listSelector: '#today .beside .beside-card',
        index: 5,
        parts: BESIDE_PARTS,
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 5 })
      })
    })
  }),

  Object.freeze({
    number: 5,
    id: 'nineveh',
    title: '5. Steering to the port of Nineveh',
    shortTitle: 'Port of Nineveh',
    motif: 'To the port of Nineveh',
    stanzas: [6],
    passageId: 'city',
    chapterId: 'periscope',
    questionIds: ['q12'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'moment-tie',
        selector: '#tv .moment-card:nth-of-type(1)',
        listSelector: '#tv .moment-card',
        index: 0,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'moment', index: 0 })
      }),
      record: Object.freeze({
        kind: 'beside',
        selector: '#record .beside .beside-card:nth-of-type(2)',
        listSelector: '#record .beside .beside-card',
        index: 1,
        parts: BESIDE_PARTS,
        extraSelectors: ['#record .moment-card:nth-of-type(3)'],
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'beside', index: 1 })
      }),
      book: Object.freeze({
        kind: 'moment-tie',
        selector: '#book .moment-card:nth-of-type(1)',
        listSelector: '#book .moment-card',
        index: 0,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'moment', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(4)',
        listSelector: '#today .beside .beside-card',
        index: 3,
        parts: BESIDE_PARTS,
        extraSelectors: ['#today .moment-card:nth-of-type(2)'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 3 })
      })
    })
  }),

  Object.freeze({
    number: 6,
    id: 'commendation',
    title: '6. Number-one diver / Commendation',
    shortTitle: 'Number-one diver',
    motif: 'Number-one diver',
    stanzas: [6],
    passageId: 'plant',
    chapterId: 'periscope',
    questionIds: ['q9', 'q14'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'beside',
        selector: '#tv .beside .beside-card:nth-of-type(3)',
        listSelector: '#tv .beside .beside-card',
        index: 2,
        parts: BESIDE_PARTS,
        extraSelectors: ['#tv .moment-card:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'beside', index: 2 })
      }),
      record: Object.freeze({
        kind: 'beside',
        selector: '#record .beside .beside-card:nth-of-type(3)',
        listSelector: '#record .beside .beside-card',
        index: 2,
        parts: BESIDE_PARTS,
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'beside', index: 2 })
      }),
      book: Object.freeze({
        kind: 'unpack',
        selector: '#book .unpack .block:nth-of-type(1)',
        listSelector: '#book .unpack .block',
        index: 0,
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'unpack', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(5)',
        listSelector: '#today .beside .beside-card',
        index: 4,
        parts: BESIDE_PARTS,
        extraSelectors: ['#today .moment-card:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 4 })
      })
    })
  }),

  Object.freeze({
    number: 7,
    id: 'prophet',
    title: '7. Jonah the prophet / Refrain',
    shortTitle: 'Jonah the prophet',
    motif: 'Jonah the prophet / Refrain',
    stanzas: [1],
    includesRefrain: true,
    passageId: 'call',
    chapterId: 'enlist',
    questionIds: ['q2', 'q7'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'version',
        selector: '#tv .version > p:nth-of-type(3)',
        listSelector: '#tv .version > p',
        index: 2,
        extraSelectors: ['#tv .version > p:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'version', index: 0 })
      }),
      record: Object.freeze({
        kind: 'pairing',
        selector: '#record .pairing',
        listSelector: '#record .pairing',
        index: 0,
        parts: PAIRING_PARTS,
        extraSelectors: [
          '#record .unpack .block:nth-of-type(1)',
          '#record .unpack .block:nth-of-type(2)',
          '#record .version > p:nth-of-type(2)'
        ],
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'unpack', index: 0 })
      }),
      book: Object.freeze({
        kind: 'version',
        selector: '#book .version > p:nth-of-type(2)',
        listSelector: '#book .version > p',
        index: 1,
        extraSelectors: ['#book .version > p:nth-of-type(3)', '#book .moment-card:nth-of-type(3)'],
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'version', index: 0 })
      }),
      today: Object.freeze({
        kind: 'moment-tie',
        selector: '#today .moment-card:nth-of-type(3)',
        listSelector: '#today .moment-card',
        index: 2,
        tieSelector: '.moment-tie',
        extraSelectors: ['#today .beside .beside-card:nth-of-type(3) .beside-reading'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'moment', index: 2 })
      })
    })
  }),

  Object.freeze({
    number: 8,
    id: 'technion',
    title: '8. Technion & Last Frame',
    shortTitle: 'Technion & Last Frame',
    motif: 'Research at the Technion',
    stanzas: [7],
    passageId: 'plant',
    chapterId: 'lab',
    questionIds: ['q8', 'q12'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'moment-tie',
        selector: '#tv .moment-card:nth-of-type(4)',
        listSelector: '#tv .moment-card',
        index: 3,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'moment', index: 3 })
      }),
      record: Object.freeze({
        kind: 'moment-tie',
        selector: '#record .moment-card:nth-of-type(4)',
        listSelector: '#record .moment-card',
        index: 3,
        tieSelector: '.moment-tie',
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'moment', index: 3 })
      }),
      book: Object.freeze({
        kind: 'pairing',
        selector: '#book .pairing',
        listSelector: '#book .pairing',
        index: 0,
        parts: PAIRING_PARTS,
        extraSelectors: ['#book .unpack .block:nth-of-type(1)', '#book .ending'],
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'unpack', index: 0 })
      }),
      today: Object.freeze({
        kind: 'beside',
        selector: '#today .beside .beside-card:nth-of-type(7)',
        listSelector: '#today .beside .beside-card',
        index: 6,
        parts: BESIDE_PARTS,
        extraSelectors: ['#today .moment-card:nth-of-type(1)', '#ending'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'beside', index: 6 })
      })
    })
  }),

  Object.freeze({
    number: 9,
    id: 'reception',
    title: '9. Reception & The Room',
    shortTitle: 'Reception & The Room',
    motif: 'How it was heard',
    stanzas: [],
    passageId: null,
    chapterId: null,
    questionIds: ['q3', 'q9', 'q13'],
    eras: Object.freeze({
      tv: Object.freeze({
        kind: 'critic',
        selector: '#tv .critic',
        listSelector: '#tv .critic',
        index: 0,
        extraSelectors: ['#tv .moment-card:nth-of-type(5)'],
        jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'version', index: 0 })
      }),
      record: Object.freeze({
        kind: 'critic',
        selector: '#record .critic',
        listSelector: '#record .critic',
        index: 0,
        extraSelectors: ['#record .moment-card:nth-of-type(4)'],
        jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'version', index: 0 })
      }),
      book: Object.freeze({
        kind: 'moment-tie',
        selector: '#book .moment-card:nth-of-type(4)',
        listSelector: '#book .moment-card',
        index: 3,
        extraSelectors: ['#book .version > p:nth-of-type(5)'],
        jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'moment', index: 3 })
      }),
      today: Object.freeze({
        kind: 'two-rooms',
        selector: '#today .two-rooms',
        listSelector: '#today .two-rooms',
        index: 0,
        headSelector: '#today .wrap > .beside-head',
        noteSelector: '#today .two-rooms + .note',
        extraSelectors: ['#today .unpack .block:nth-of-type(1)'],
        jump: Object.freeze({ view: 'moment', stop: 'today', lens: 'version', index: 0 })
      })
    })
  })
]);

/**
 * Look up an Across Time Station by ID or 1-based station number.
 *
 * @param {string | number} idOrNumber Station ID or 1-based station number.
 * @returns {(typeof STATIONS)[number] | null}
 */
export function getStation(idOrNumber) {
  return STATIONS.find(s => s.id === idOrNumber || s.number === Number(idOrNumber)) || null;
}

/**
 * Refrain structural entry paired with `STANZAS` (no guessed timestamps).
 * @type {Readonly<{
 *   id: 'refrain',
 *   label: string,
 *   he: string,
 *   en: string,
 *   sung1970: boolean,
 *   sung1975: boolean,
 *   printed2012: boolean,
 *   note: string,
 *   stationIds: string[],
 *   questionIds: string[]
 * }>}
 */
export const REFRAIN = Object.freeze({
  id: 'refrain',
  label: 'Refrain',
  he: 'זֶה הַסִּפּוּר עַל יוֹנָה הַנָּבִיא – / … שֶׁהָלַךְ לְהָבִיא',
  en: 'This is the story of Jonah the prophet … who went to bring…',
  sung1970: true,
  sung1975: true,
  printed2012: true,
  note: 'The 1970 film opens with the refrain; the 1975 LP ends with more refrains.',
  stationIds: ['prophet'],
  questionIds: ['q7']
});

/**
 * 7-Stanza Structural Map for the non-blocking Media Dock.
 * Stanzas 1–2 and 4–7 are sung on the 1970 TV film and 1975 LP (exact timestamps
 * intentionally omitted per `#method`: “I haven’t yet checked this by ear”);
 * Stanza 3 appears in the 2012 printed songbook only.
 *
 * @type {ReadonlyArray<{
 *   number: number,
 *   id: string,
 *   label: string,
 *   he: string,
 *   en: string,
 *   summary: string,
 *   sung1970: boolean,
 *   sung1975: boolean,
 *   printed2012: boolean,
 *   printOnly: boolean,
 *   statusLabel: string,
 *   chapterId: string,
 *   passageId: string,
 *   stationIds: string[],
 *   stops: StopId[],
 *   questionIds: string[],
 *   jump: { view: DeckView, stop: StopId, lens: MomentLens, station: string }
 * }>}
 */
export const STANZAS = Object.freeze([
  Object.freeze({
    number: 1,
    id: 'stanza-1',
    label: 'Stanza 1 · Enlistment',
    he: 'יוֹנָה בֶּן־אֲמִתַּי, הַנָּבִיא / בְּיוֹם אֶחָד בָּהִיר הִתְגַּיֵּס לְחֵיל הַיָּם',
    en: 'Jonah son of Amittai, the prophet — one fine day he enlisted in the navy.',
    summary: 'Enlists, takes a seamanship course, boards destroyer INS Tarshish.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'enlist',
    passageId: 'call',
    stationIds: ['prophet', 'volunteer'],
    stops: ['tv', 'record', 'book', 'today'],
    questionIds: ['q3', 'q7', 'q10'],
    jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'moment', station: 'prophet' })
  }),
  Object.freeze({
    number: 2,
    id: 'stanza-2',
    label: 'Stanza 2 · Asleep in a corner',
    he: 'יוֹנָה בֶּן-אֲמִתַּי בַּפִּנָּה שָׁכַב נִרְדַּם',
    en: 'Jonah son of Amittai lay asleep in a corner.',
    summary: 'Storm hits INS Tarshish; a great wave washes the sleeping Jonah into the sea.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'storm',
    passageId: 'sea',
    stationIds: ['asleep'],
    stops: ['record', 'today'],
    questionIds: ['q1', 'q14'],
    jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'beside', station: 'asleep' })
  }),
  Object.freeze({
    number: 3,
    id: 'stanza-3',
    label: 'Stanza 3 · “I’ll volunteer”',
    he: 'בִּקֵּשׁ “הַעֲבָרָה” וְעָלָה לְטַרְפְּדָה … הֶחְלִיט יוֹנָה: “אִם כָּךְ, אֶתְנַדֵּב כְּצוֹלְלָן.”',
    en: 'He asked for a transfer and went aboard a torpedo boat … Jonah decided: “If so, I’ll volunteer as a diver.”',
    summary: 'Can’t swim, transfers to a rolling torpedo boat, and volunteers as a diver.',
    sung1970: false,
    sung1975: false,
    printed2012: true,
    printOnly: true,
    statusLabel: 'Print-only 2012 (not sung 1970/1975)',
    chapterId: 'transfer',
    passageId: 'call',
    stationIds: ['volunteer'],
    stops: ['book', 'today'],
    questionIds: ['q2', 'q10', 'q11'],
    jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'version', station: 'volunteer' })
  }),
  Object.freeze({
    number: 4,
    id: 'stanza-4',
    label: 'Stanza 4 · England, Rahav & Tanin',
    he: 'צוֹלֶלֶת לֹא הָיְתָה אָז, לֹא “רַהַב”, לֹא “תַּנִּין” / לְאַנְגְלִיָה נָסְעוּ וְקָנוּ שָׁם דָּג עֲנָק',
    en: 'There was no submarine then, not Rahav, not Tanin / They went to England and bought a giant fish there.',
    summary: 'With no Rahav or Tanin yet, the navy trains in England and buys a giant fish.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'england',
    passageId: 'fish',
    stationIds: ['england', 'monsters'],
    stops: ['tv', 'book', 'today'],
    questionIds: ['q4', 'q5', 'q6'],
    jump: Object.freeze({ view: 'moment', stop: 'tv', lens: 'beside', station: 'england' })
  }),
  Object.freeze({
    number: 5,
    id: 'stanza-5',
    label: 'Stanza 5 · Inside the fish',
    he: 'בִּפְנִים הָיָה צָפוּף, כְּמוֹ בְּכָל הַצּוֹלְלוֹת / יוֹנָה מָתַח עַרְסָל בֵּין הַטְּחוֹל וְהַכְּלָיוֹת',
    en: 'It was cramped inside, as in every submarine / Jonah stretched a hammock between the spleen and kidneys.',
    summary: 'Hangs hammock, oils liver, cleans gallbladder, pulls large intestine to fire a torpedo.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'machine',
    passageId: 'fish',
    stationIds: ['england', 'nineveh'],
    stops: ['tv', 'today'],
    questionIds: ['q4'],
    jump: Object.freeze({ view: 'song', stop: 'tv', lens: 'unpack', station: 'england' })
  }),
  Object.freeze({
    number: 6,
    id: 'stanza-6',
    label: 'Stanza 6 · Nineveh & Commendation',
    he: 'הֵצִיץ בַּפֶּרִיסְקוֹפּ, בַּצִּנּוֹר שֶׁל הַגָּרוֹן / וְלִנְמַל נִינְוֶה הוּא נִוֵּט בְּבִטָּחוֹן / וְגַם קִבֵּל צָלָ"שׁ: “צוֹלְלָן מִסְפָּר אַחַת”',
    en: 'He peered through the periscope—the tube of the throat / And steered confidently to the port of Nineveh / And won a commendation: “Number-one diver.”',
    summary: 'Uses throat as periscope, steers to Nineveh’s port, wins “Number-one diver”.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'periscope',
    passageId: 'city',
    stationIds: ['nineveh', 'commendation'],
    stops: ['tv', 'record', 'today'],
    questionIds: ['q9', 'q12', 'q14'],
    jump: Object.freeze({ view: 'moment', stop: 'record', lens: 'beside', station: 'nineveh' })
  }),
  Object.freeze({
    number: 7,
    id: 'stanza-7',
    label: 'Stanza 7 · Discharge & Technion',
    he: 'וּכְשֶׁהוּא הִשְׁתַּחְרֵר – הוּא עָבַר לַטֶּכְנִיּוֹן, / שָׁם הוּא עוֹשֶׂה מֶחְקָר עַל צִמְחֵי הַקִּיקָיוֹן',
    en: 'When he was discharged he moved to the Technion, where he does research on kikayon plants.',
    summary: 'Discharged from service, moves to the Technion to research kikayon plants.',
    sung1970: true,
    sung1975: true,
    printed2012: true,
    printOnly: false,
    statusLabel: 'Sung 1970 & 1975 · Printed 2012',
    chapterId: 'lab',
    passageId: 'plant',
    stationIds: ['technion'],
    stops: ['book', 'today'],
    questionIds: ['q8'],
    jump: Object.freeze({ view: 'moment', stop: 'book', lens: 'unpack', station: 'technion' })
  })
]);

/**
 * Topic filter definitions for `#questions`.
 * @type {ReadonlyArray<{id: string, label: string}>}
 */
export const QUESTION_TOPIC_GROUPS = Object.freeze([
  Object.freeze({ id: 'all', label: 'All 14' }),
  Object.freeze({ id: 'book-commentary', label: 'Book & Commentary' }),
  Object.freeze({ id: 'navy-history', label: 'Navy & History' }),
  Object.freeze({ id: 'song-versions', label: 'Song & Versions' }),
  Object.freeze({ id: 'method-today', label: 'Method & Today' })
]);

/**
 * Topic categorization and target jump routes for all 14 Question Cards
 * inside `#questions .answer-grid > article` (0-indexed).
 *
 * @type {ReadonlyArray<{
 *   index: number,
 *   id: string,
 *   title: string,
 *   topic: 'book-commentary' | 'navy-history' | 'song-versions' | 'method-today',
 *   topicLabel: string,
 *   epistemic: Array<'doc' | 'prob' | 'mine'>,
 *   sourceIds: string[],
 *   targets: Array<{
 *     label: string,
 *     view: DeckView,
 *     stop?: StopId,
 *     lens?: MomentLens,
 *     index?: number,
 *     station?: string,
 *     passage?: string,
 *     href: string
 *   }>
 * }>}
 */
export const QUESTION_TOPICS = Object.freeze([
  Object.freeze({
    index: 0,
    id: 'q1',
    title: 'More historical context',
    topic: 'navy-history',
    topicLabel: 'Navy & History',
    epistemic: ['doc', 'mine'],
    sourceIds: ['golda', 'agranat', 'upi2012'],
    targets: [
      { label: '1970 Moment', view: 'moment', stop: 'tv', lens: 'moment', href: '#tv' },
      { label: '1975 Moment', view: 'moment', stop: 'record', lens: 'moment', href: '#record' },
      { label: '2012 Moment', view: 'moment', stop: 'book', lens: 'moment', href: '#book' },
      { label: 'Today Moment', view: 'moment', stop: 'today', lens: 'moment', href: '#today' }
    ]
  }),
  Object.freeze({
    index: 1,
    id: 'q2',
    title: 'Other versions, and how they differ',
    topic: 'song-versions',
    topicLabel: 'Song & Versions',
    epistemic: ['doc', 'prob'],
    sourceIds: ['priel'],
    targets: [
      { label: '1975 Version', view: 'moment', stop: 'record', lens: 'version', href: '#record' },
      { label: '2012 Stanza Diff', view: 'moment', stop: 'book', lens: 'version', href: '#book' },
      { label: 'Method limits', view: 'method', href: '#method' },
      { label: 'Matrix: Volunteer', view: 'matrix', station: 'volunteer', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 2,
    id: 'q3',
    title: 'Was this an army song?',
    topic: 'song-versions',
    topicLabel: 'Song & Versions',
    epistemic: ['doc', 'mine'],
    sourceIds: ['listing70', 'lp', 'regev'],
    targets: [
      { label: '1970 Pop in uniform', view: 'moment', stop: 'tv', lens: 'moment', index: 2, href: '#tv' },
      { label: '1970 Version', view: 'moment', stop: 'tv', lens: 'version', href: '#tv' },
      { label: 'Matrix: Reception', view: 'matrix', station: 'reception', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 3,
    id: 'q4',
    title: 'Why is a submarine a good metaphor?',
    topic: 'book-commentary',
    topicLabel: 'Book & Commentary',
    epistemic: ['mine'],
    sourceIds: ['priel'],
    targets: [
      { label: '1970 Unpack: Why a submarine?', view: 'moment', stop: 'tv', lens: 'unpack', index: 0, href: '#tv' },
      { label: 'Passage 2:1–11', view: 'song', passage: 'fish', href: '#song' },
      { label: 'Matrix: England', view: 'matrix', station: 'england', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 4,
    id: 'q5',
    title: 'Why “bought in England”?',
    topic: 'navy-history',
    topicLabel: 'Navy & History',
    epistemic: ['doc', 'mine'],
    sourceIds: ['jta1959'],
    targets: [
      { label: '1970 Line: Bought in England', view: 'moment', stop: 'tv', lens: 'beside', index: 0, href: '#tv' },
      { label: '1970 Unpack', view: 'moment', stop: 'tv', lens: 'unpack', index: 1, href: '#tv' },
      { label: 'Matrix: Bought in England', view: 'matrix', station: 'england', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 5,
    id: 'q6',
    title: 'Rahav and Tanin: not in Jonah',
    topic: 'navy-history',
    topicLabel: 'Navy & History',
    epistemic: ['doc', 'prob', 'mine'],
    sourceIds: [],
    targets: [
      { label: '1970 Line: Monsters are Egypt', view: 'moment', stop: 'tv', lens: 'beside', index: 1, href: '#tv' },
      { label: '1970 Unpack: Rahav & Tanin', view: 'moment', stop: 'tv', lens: 'unpack', index: 2, href: '#tv' },
      { label: 'Matrix: Rahav & Tanin', view: 'matrix', station: 'monsters', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 6,
    id: 'q7',
    title: 'Why “the prophet”? Why repeated?',
    topic: 'book-commentary',
    topicLabel: 'Book & Commentary',
    epistemic: ['doc', 'prob'],
    sourceIds: [],
    targets: [
      { label: '1975 Unpack & 2 Kings', view: 'moment', stop: 'record', lens: 'unpack', index: 0, href: '#record' },
      { label: 'Matrix: Jonah the prophet', view: 'matrix', station: 'prophet', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 7,
    id: 'q8',
    title: 'Why the happy ending?',
    topic: 'book-commentary',
    topicLabel: 'Book & Commentary',
    epistemic: ['mine'],
    sourceIds: [],
    targets: [
      { label: '2012 Unpack & Last Frame', view: 'moment', stop: 'book', lens: 'unpack', index: 0, href: '#book' },
      { label: 'Passage 4:6–11', view: 'song', passage: 'plant', href: '#song' },
      { label: 'Matrix: Technion', view: 'matrix', station: 'technion', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 8,
    id: 'q9',
    title: 'Triumph or poking fun?',
    topic: 'song-versions',
    topicLabel: 'Song & Versions',
    epistemic: ['doc', 'mine'],
    sourceIds: ['regev', 'gavriely'],
    targets: [
      { label: '1970 Moment: The mood', view: 'moment', stop: 'tv', lens: 'moment', index: 3, href: '#tv' },
      { label: '1975 Version & Critic', view: 'moment', stop: 'record', lens: 'version', href: '#record' },
      { label: 'Matrix: Reception', view: 'matrix', station: 'reception', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 9,
    id: 'q10',
    title: 'Israeli autonomy, and Jonah’s helplessness',
    topic: 'navy-history',
    topicLabel: 'Navy & History',
    epistemic: ['doc', 'mine'],
    sourceIds: ['jta1958', 'upi2012'],
    targets: [
      { label: '1970 Line: Bought in England', view: 'moment', stop: 'tv', lens: 'beside', index: 0, href: '#tv' },
      { label: '2012 Line: I’ll volunteer', view: 'moment', stop: 'book', lens: 'beside', index: 0, href: '#book' },
      { label: 'Matrix: Volunteer', view: 'matrix', station: 'volunteer', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 10,
    id: 'q11',
    title: 'Ibn Ezra’s death wish and military service',
    topic: 'book-commentary',
    topicLabel: 'Book & Commentary',
    epistemic: ['doc', 'mine'],
    sourceIds: ['bob'],
    targets: [
      { label: '2012 Line: I’ll volunteer', view: 'moment', stop: 'book', lens: 'beside', index: 0, href: '#book' },
      { label: 'Passage 1:4–15', view: 'song', passage: 'sea', href: '#song' },
      { label: 'Matrix: Volunteer', view: 'matrix', station: 'volunteer', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 11,
    id: 'q12',
    title: 'Us and them',
    topic: 'book-commentary',
    topicLabel: 'Book & Commentary',
    epistemic: ['mine'],
    sourceIds: [],
    targets: [
      { label: '2012 Unpack: 4:10–11', view: 'moment', stop: 'book', lens: 'unpack', index: 0, href: '#book' },
      { label: 'Passage 3: Nineveh', view: 'song', passage: 'city', href: '#song' },
      { label: 'Matrix: Nineveh', view: 'matrix', station: 'nineveh', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 12,
    id: 'q13',
    title: 'Why was it so popular?',
    topic: 'method-today',
    topicLabel: 'Method & Today',
    epistemic: ['doc'],
    sourceIds: [],
    targets: [
      { label: 'Method: Circulation vs popularity', view: 'method', href: '#method' },
      { label: 'Matrix: Reception', view: 'matrix', station: 'reception', href: '#across-time-stage' }
    ]
  }),
  Object.freeze({
    index: 13,
    id: 'q14',
    title: 'How would it land today?',
    topic: 'method-today',
    topicLabel: 'Method & Today',
    epistemic: ['mine'],
    sourceIds: [],
    targets: [
      { label: 'Today Lines (7)', view: 'moment', stop: 'today', lens: 'beside', index: 0, href: '#today' },
      { label: 'Today Moment', view: 'moment', stop: 'today', lens: 'moment', href: '#today' },
      { label: 'Matrix: Asleep in a corner', view: 'matrix', station: 'asleep', href: '#across-time-stage' }
    ]
  })
]);

/**
 * 10-step Highlights Tour route spanning Overview, Song, Moments, Matrix,
 * Questions, and Method/Ending.
 *
 * @type {ReadonlyArray<{
 *   step: number,
 *   id: string,
 *   title: string,
 *   caption: string,
 *   view: DeckView,
 *   stop: StopId | null,
 *   lens: MomentLens | null,
 *   besideIndex: number | null,
 *   station: string | null,
 *   passage: string | null,
 *   question: string | null,
 *   highlightSelector: string | null,
 *   mediaKey: 'clip' | 'program' | 'upload' | null,
 *   isFinal?: boolean
 * }>}
 */
export const HIGHLIGHTS_TOUR = Object.freeze([
  Object.freeze({
    step: 1,
    id: 'overview-thesis',
    title: 'Overview · Question & Short Answer',
    caption: 'The core claim: what God appoints in the book, the state takes over in the song—while the surrounding Israel keeps changing.',
    view: 'overview',
    stop: null,
    lens: null,
    besideIndex: null,
    station: null,
    passage: null,
    question: null,
    highlightSelector: '.hero-question',
    mediaKey: null
  }),
  Object.freeze({
    step: 2,
    id: 'song-compass',
    title: 'The Song · Beside the Book (2:1–11)',
    caption: 'Summary of the song and its 5-station biblical compass, starting where God’s appointed fish becomes British-bought equipment.',
    view: 'song',
    stop: null,
    lens: null,
    besideIndex: null,
    station: null,
    passage: 'fish',
    question: null,
    highlightSelector: '#inline-compass',
    mediaKey: null
  }),
  Object.freeze({
    step: 3,
    id: 'moment-1970-ceasefire',
    title: '1970 (TV) · Four Weeks Into a Ceasefire',
    caption: 'September 1970: after Eilat and Dakar, half of Israeli households watch a comic sailor come home safe from a British fish.',
    view: 'moment',
    stop: 'tv',
    lens: 'moment',
    besideIndex: null,
    station: null,
    passage: null,
    question: null,
    highlightSelector: '#tv .moment',
    mediaKey: 'clip'
  }),
  Object.freeze({
    step: 4,
    id: 'moment-1970-england',
    title: '1970 (TV) · Bought in England & Monsters',
    caption: 'Two 1970 line pairings: Tanin and Rahav move from biblical names for Egypt onto Israel’s own submarines.',
    view: 'moment',
    stop: 'tv',
    lens: 'beside',
    besideIndex: 0,
    station: 'england',
    passage: null,
    question: null,
    highlightSelector: '#tv .beside .beside-card:nth-of-type(1)',
    mediaKey: 'clip'
  }),
  Object.freeze({
    step: 5,
    id: 'moment-1975-yom-kippur',
    title: '1975 (LP) · After Jonah’s Afternoon',
    caption: 'Two years after Yom Kippur 1973 sirens interrupted the afternoon of Jonah, the same lyrics return on Arik Lavie’s LP.',
    view: 'moment',
    stop: 'record',
    lens: 'moment',
    besideIndex: null,
    station: 'asleep',
    passage: null,
    question: null,
    highlightSelector: '#record .moment',
    mediaKey: 'upload'
  }),
  Object.freeze({
    step: 6,
    id: 'moment-2012-stanza-3',
    title: '2012 (Book) · The Print-Only Stanza',
    caption: 'Nine days before the High Court struck down the Tal Law, the songbook prints Stanza 3—the only place Jonah says “I’ll volunteer.”',
    view: 'moment',
    stop: 'book',
    lens: 'version',
    besideIndex: null,
    station: 'volunteer',
    passage: null,
    question: null,
    highlightSelector: '#book .stanza',
    mediaKey: null
  }),
  Object.freeze({
    step: 7,
    id: 'moment-today-2026',
    title: 'Today (2026) · If It Came Out Now',
    caption: 'A labeled thought experiment setting seven unchanged lines beside 2023–2026 events: Oct 7 investigations, the submarine probe, and reserve duty.',
    view: 'moment',
    stop: 'today',
    lens: 'beside',
    besideIndex: 0,
    station: 'asleep',
    passage: null,
    question: null,
    highlightSelector: '#today .beside .beside-card:nth-of-type(1)',
    mediaKey: null
  }),
  Object.freeze({
    step: 8,
    id: 'matrix-nineveh',
    title: 'Across Time · Steering to Nineveh',
    caption: 'The Periscope Matrix locks one lyric motif across 1970, 1975, 2012, and 2026—showing identical words against shifting historical skies.',
    view: 'matrix',
    stop: null,
    lens: null,
    besideIndex: null,
    station: 'nineveh',
    passage: 'city',
    question: null,
    highlightSelector: '#across-time-stage',
    mediaKey: null
  }),
  Object.freeze({
    step: 9,
    id: 'questions-ibn-ezra',
    title: '14 Questions · Ibn Ezra & Volunteering',
    caption: 'Inside the 14-question explorer: replacing Jonah’s wish to die (1:12) with military volunteering and a Technion reward.',
    view: 'questions',
    stop: null,
    lens: null,
    besideIndex: null,
    station: 'volunteer',
    passage: 'sea',
    question: 'q11',
    highlightSelector: '#questions .answer-grid',
    mediaKey: null
  }),
  Object.freeze({
    step: 10,
    id: 'method-closing',
    title: 'Method & Closing · Limits, 115 Sources & Last Question',
    caption: 'Circulation vs. popularity, six unsettled historical limits, and the closing question. Explore all 4 full moments, 14 questions, and 115 sources from the top bar.',
    view: 'method',
    stop: null,
    lens: null,
    besideIndex: null,
    station: null,
    passage: null,
    question: null,
    highlightSelector: '#ending',
    mediaKey: null,
    isFinal: true
  })
]);
