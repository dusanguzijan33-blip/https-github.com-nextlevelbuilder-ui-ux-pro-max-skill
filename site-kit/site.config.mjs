// site.config.mjs — THE ONLY FILE YOU CUSTOMIZE.
export default {
  slug: 'solene',
  wm: 'SOLENE',
  concept: 'Magnesium Bisglycinat',
  style: 'E',                     // exploded: the capsule opens, the dose is the point

  // ---- design (OKLCH; never #000/#fff; one committed accent) ----
  // Dark, not light. The first pass used a pale paper background to match the
  // pale studio photography, and the result read as washed out: no contrast,
  // no weight, and the hero captions sat invisibly on top of a light subject.
  // Solene's own React build already proved the dark ink sections carry far
  // more presence, so the site now commits to that: near-black warm ink
  // ground, cream text, one gold accent. Every rendered asset is art-directed
  // to the same charcoal backdrop so page and imagery share one environment
  // instead of fighting each other.
  font: 'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400;1,6..72,500&family=Hanken+Grotesk:wght@300;400;500',
  disp: "'Newsreader',serif", sans: "'Hanken Grotesk',sans-serif", dispW: 500, italic: true,
  bg: 'oklch(0.17 0.008 60)', ink: 'oklch(0.93 0.012 70)', muted: 'oklch(0.63 0.018 65)', accent: 'oklch(0.72 0.12 75)',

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
  //
  // Rewritten after the first real fal render came back looking like generic
  // AI stock. Three specific failures drove every change below.
  //
  // 1. TEXT. The model invented brand names on the product ("NATURE'S
  //    ESSENCE / DAILY WELLNESS CAPSULES", "PREMIUM HERBAL SUPPLEMENTS").
  //    Image models cannot be trusted to render a real brand's lettering, so
  //    now NOTHING generated carries text: every prompt ends with an explicit
  //    no-text clause, the bottle is rendered with a BLANK label, and the
  //    real Solene mark is composited on afterwards by
  //    custom/brand_bottle.py where it can be pixel-exact.
  //
  // 2. INCONSISTENCY. The five assets came back in different lighting and on
  //    different backdrops, so side by side they read as five unrelated stock
  //    photos rather than one product. Every prompt now shares one locked art
  //    direction (AD below): same charcoal backdrop, same key light, same
  //    warm gold rim, same palette. custom/grade.py then pushes all five
  //    through one grade so nothing drifts.
  //
  // 3. OBJECT DRIFT. In the hero the capsule changed colour (grey -> black),
  //    changed material, and briefly duplicated into two capsules mid-clip.
  //    hero.motion now restates the exact colours and the "one single
  //    capsule, it never becomes two" constraint inside the motion prompt,
  //    which is where Seedance actually reads it.
  //
  // Also note the middle video no longer shows the bottle at all. A moving
  // label cannot be brand-corrected the way a still can, so the bottle now
  // appears only as a still (g1), and the middle beat is a powder macro —
  // same world, no text risk.
  //
  // AD (shared by every prompt): deep charcoal seamless backdrop, one soft
  // directional key from the upper left, warm gold rim light, deep shadows,
  // no text anywhere.
  render: {
    hero:   { prompt: 'A single two-tone pharmaceutical capsule, fully closed and sealed, matte obsidian-black half and pale cream half meeting at a thin gold foil ring exactly in the middle, floating upright at a slight diagonal angle, centered on a deep charcoal seamless backdrop, one soft directional key light from the upper left, warm gold rim light along the edge, deep shadows, no powder visible, ultra-detailed macro product photography, sharp focus, no text, no lettering, no label, no writing of any kind, 3:2',
              motion: 'the single capsule slowly separates into its two halves along its long axis, pulling apart at the gold seam with no rotation and no change in position; partway through, fine pale beige powder begins to spill from both open ends and falls in two converging streams; it remains ONE capsule split into exactly two halves and never becomes two separate capsules; both halves keep the exact same matte obsidian-black and pale cream colours, the same glossy material and the same thin gold rim for the entire clip; the charcoal backdrop and the lighting never change; camera locked completely still on the seam, constant linear separation speed, no motion blur, no camera movement, no zoom, no text anywhere' },
    middle: { prompt: 'Extreme macro of a small mound of fine pale beige supplement powder on a deep charcoal seamless surface, one soft directional key light from the upper left, warm gold rim light catching the top edge of the grains, deep shadows, shallow depth of field, ultra-detailed, no text, no lettering, no packaging, no label, 16:9',
              motion: 'the finest grains on the surface drift and lift almost imperceptibly, as if in still air, then settle back exactly as they began; the powder colour and the charcoal background never change; camera locked completely still, constant speed, seamless loop, no motion blur, no zoom, no text anywhere', loop: true },
    images: [
      // g1 — the bottle. Label is deliberately BLANK: custom/brand_bottle.py
      // composites the real Solene seal and wordmark onto it afterwards.
      'A matte obsidian-black supplement bottle with a brushed silver cap and a completely blank cream label with a thin gold border and no text on it, standing on a deep charcoal seamless surface, one soft directional key light from the upper left, warm gold rim light down one edge, deep shadows, ultra-detailed product photography, no text, no lettering, no writing, no logo, blank empty label, vertical',
      'Extreme macro of one pale cream capsule half lying on its side with a thin gold foil rim and fine pale beige powder spilling from its open end, on a deep charcoal seamless surface, one soft directional key light from the upper left, warm gold rim light, deep shadows, shallow depth of field, ultra-detailed, no text, no lettering, no label, vertical',
      'Extreme macro of one matte obsidian-black capsule half with a thin gold foil rim and fine pale beige powder cascading out of it, on a deep charcoal seamless surface, one soft directional key light from the upper left, warm gold rim light, deep shadows, ultra-detailed product photography, no text, no lettering, no label, vertical',
    ],
  },
};
