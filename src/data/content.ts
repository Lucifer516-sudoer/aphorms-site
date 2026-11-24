/**
 * Structured sample content for the Aphorm landing page.
 * All copy is transcribed verbatim from Figma node 1:3.
 * One-off strings live beside their components; repeated collections live here.
 */

export type Tenet = {
  numeral: string
  eyebrow: string
  title: string
  body: string
  footer: string
}

export const TENETS: Tenet[] = [
  {
    numeral: 'I',
    eyebrow: 'Zero Noise',
    title: 'Authenticity',
    body: 'No artificial engagement loops, follower tallies, or vanity algorithmic metrics. Here, contemplation exists for the pure savoring of insight, not public validation.',
    footer: 'Tenet 01 • Canon Core',
  },
  {
    numeral: 'II',
    eyebrow: 'Typographic Grace',
    title: 'Elegance',
    body: 'Refinement born from deep restraint, generous white margins, and carefully calibrated classical proportions. Every phrase is gifted breathing room to resonate.',
    footer: 'Tenet 02 • Aesthetics',
  },
  {
    numeral: 'III',
    eyebrow: 'Archival Permanence',
    title: 'Understated Regality',
    body: 'Dignified and enduring, inspired by historical royal book-vaults and private illuminated folios. Free from tacky gilded luxury, anchored in timeless gravitas.',
    footer: 'Tenet 03 • Heritage',
  },
  {
    numeral: 'IV',
    eyebrow: 'Sovereign Vault',
    title: 'Freedom',
    body: 'Private by strict default. You hold sovereign dominion over how your intellect is partitioned, catalogued, and when—if ever—an aphorism is offered to the salon.',
    footer: 'Tenet 04 • Privacy',
  },
]

export const PEACE_TENET = {
  numeral: 'V',
  eyebrow: 'Sanctuary State',
  title: 'Peace',
  body: 'An unyielding haven against digital fragmentation. An environment constructed for the slow simmer of wisdom, where wandering contemplation finally discovers its home.',
  footer: 'Tenet 05 • Consummation',
  seal: 'Royal Seal of Integrity',
}

export type Pillar = {
  chamber: string
  title: string
  body: string
}

/* A fixed 4-tuple, not an array: Pillars.tsx destructures exactly four entries,
   and a bare Pillar[] would let a dropped card become `undefined` at runtime. */
export const PILLARS: readonly [Pillar, Pillar, Pillar, Pillar] = [
  {
    chamber: 'Chamber I',
    title: 'The Private Thought Plate',
    body: 'The fundamental unit of Aphorm. Spontaneous ideas captured without friction, automatically arranged with delicate typographic margins, provenance stamps, and reader annotations.',
  },
  {
    chamber: 'Chamber II',
    title: 'Living Bookshelves',
    body: 'Assemble thematic folios—from personal confessions to ephemera, literature notes, and metaphysical treatises. Organized by personal relevance, not algorithmic trends.',
  },
  {
    chamber: 'Chamber III',
    title: 'The Distraction-Free Quill',
    body: 'An immaculate composition canvas where menus and chrome evaporate completely upon your first keystroke. Only your words and the gentle texture of parchment remain.',
  },
  {
    chamber: 'Chamber IV',
    title: 'The Public Salon',
    body: 'A deliberative, slow-motion salon for published thought plates. Share single aphorisms with the world without endless comment feeds, spam, or performative hot takes.',
  },
]

export type AnatomyFeature = {
  index: string
  title: string
  body: string
}

export const ANATOMY_FEATURES: AnatomyFeature[] = [
  {
    index: '1',
    title: 'Parchment Calibrated Contrast',
    body: 'The canvas uses authentic ivory and linen hex tones formulated to match antique rag paper, easing ophthalmic fatigue during late-night contemplation.',
  },
  {
    index: '2',
    title: 'Cryptographic Vault Seals',
    body: "Every thought card carries client-side encryption. The 'Seal Intact' stamp verifies zero telemetry and guaranteed local cryptographic sovereignty.",
  },
  {
    index: '3',
    title: 'Marginalia Layer',
    body: 'Thoughts evolve over years. Add recursive commentary, footnotes, and dated revisions to your own plates as your philosophy matures over time.',
  },
]

export const SALON_QUOTES = [
  {
    initial: 'C',
    name: 'Curator Aurelius',
    quote: '“We do not remember days; we remember tiny shifts in tone.”',
  },
  {
    initial: 'E',
    name: 'Scribe Eleanor',
    quote: '“The hardest revision is deleting an exquisite sentence that says nothing.”',
  },
]
