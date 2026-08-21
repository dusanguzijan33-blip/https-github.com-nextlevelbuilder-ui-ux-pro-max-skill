// site.config.mjs — THE ONLY FILE YOU CUSTOMIZE.
export default {
  slug: 'solene',
  wm: 'SOLENE',
  concept: 'Magnesium Bisglycinat',
  style: 'E',                     // exploded: the capsule opens, the dose is the point

  // ---- design (OKLCH; never #000/#fff; one committed accent) ----
  // Solene's existing brand: warm paper background, dark ink text, gold accent.
  // Light/clinical, not moody-dark — matches a transparency-first supplement brand
  // better than the kit's default nocturnal palette, and matches the source photography
  // (shot on a clean studio backdrop, not staged for a dark scene).
  font: 'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&family=Hanken+Grotesk:wght@300;400;500',
  disp: "'Newsreader',serif", sans: "'Hanken Grotesk',sans-serif", dispW: 500, italic: true,
  bg: 'oklch(0.97 0.004 75)', ink: 'oklch(0.22 0.01 50)', muted: 'oklch(0.55 0.02 60)', accent: 'oklch(0.68 0.13 75)',

  // ---- copy ----
  eye: 'Sieben Formeln · EU-GMP-zertifiziert',
  lede: 'Magnesium Bisglycinat, dosiert auf 320mg: die Menge, die Studien tatsächlich zeigen, nicht das gesetzliche Minimum.',
  thesis: 'Die meisten Etiketten schätzen die Dosis. Wir <em>kalibrieren</em> sie.',
  lab: 'Die Formel',
  cap1: { k: 'Kalibriert', h: '320mg,<br>nicht <em>geschätzt.</em>' },
  cap2: { k: 'Aufgelöst', h: 'Die Dosis,<br>sichtbar <em>gemacht.</em>' },
  cap3: { k: 'Makro', h: 'Näher betrachtet,<br>bleibt sie <em>klar.</em>' },
  f1: { k: 'Herkunft', h: 'Rückverfolgbar,<br>bis zum Lieferanten', p: 'Jeder Rohstoff wird vor der Verarbeitung geprüft und bis zur Quelle dokumentiert. <b>EU-GMP-zertifizierte Produktion</b>, auditiert statt behauptet.' },
  f2: { k: 'Transparenz', h: 'Volle Dosis,<br>auf dem Etikett', p: 'Keine proprietäre Mischung, keine Sammelangabe. <b>Jede Menge einzeln genannt</b>, damit Sie wissen, was Sie einnehmen.' },
  band: 'Sieben Formeln, alle nach demselben Prinzip dosiert.',
  rows: [
    { n: 'Dosis', h: '320mg Bisglycinat', p: 'Chelatiert für bessere Aufnahme, kombiniert mit Taurin und B6.' },
    { n: 'Herstellung', h: 'EU-GMP-zertifiziert', p: 'Produziert und geprüft in zertifizierten Anlagen in der EU.' },
    { n: 'Versand', h: 'Innerhalb 24 Stunden', p: 'Bestellungen werktags bis 15 Uhr verlassen noch am selben Tag unser Lager.' },
  ],
  reserve: { k: 'EU-GMP-zertifiziert · dosiert nach Forschung', h: 'Kalibrieren Sie.', cta: 'Bestellen — €23' },

  // ---- assets: the render prompts the pipeline turns into 2 videos + 3 images ----
  // No fal.ai key available for this build — hero + middle are Ken Burns pushes
  // rendered from the brand's real studio photography (not stock, not AI) via
  // gen_hero_frames.py / gen_middle_frames.py. These prompts are kept so a real
  // bespoke render can replace them later without changing anything else.
  render: {
    hero:   { prompt: 'A two-tone capsule (matte black half, cream half) open at the seam, fine beige powder pouring from both halves and meeting mid-air, on a clean light studio backdrop, gold foil rim at the seam, macro product photography, ultra-detailed, 3:2',
              motion: 'slow constant push-in toward the point where the two powder streams meet, locked camera axis, no rotation, motion blur off' },
    middle: { prompt: 'A matte black supplement bottle with a cream label and gold border on a light studio backdrop, silver cap, sitting on a pale surface, soft directional light, ultra-detailed product photography, 16:9',
              motion: 'gentle breathing zoom toward the label and back, locked camera, seamless loop, motion blur off', loop: true },
    images: [
      'A matte amber-glass supplement bottle with a cream label, silver cap, light studio backdrop, ultra-detailed product photography, vertical',
      'Macro of a cream capsule half with a gold foil rim, fine powder spilling out, light studio backdrop, ultra-detailed, vertical',
      'A matte black capsule half with fine powder cascading out, gold foil rim, light studio backdrop, ultra-detailed product photography, wide',
    ],
  },
};
