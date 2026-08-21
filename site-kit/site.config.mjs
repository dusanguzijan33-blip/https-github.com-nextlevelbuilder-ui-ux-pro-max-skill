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
  // No fal.ai key was available for the last build — hero + middle were Ken
  // Burns pushes rendered from the brand's real studio photography (not
  // stock, not AI) via gen_hero_frames.py / gen_middle_frames.py.
  //
  // The prompts below are written for a REAL bespoke Seedance render: the
  // still (hero.prompt) is the CLOSED capsule (this becomes the video's
  // start frame), and hero.motion describes it opening (the end state). Do
  // not describe the open/pouring capsule in `prompt` — that would make
  // frame 0 already-open, defeating the state-change. The motion prompt
  // repeats the exact colors/material mid-sentence on purpose: Seedance can
  // drift the object's look partway through a transform, and restating
  // "same black and cream, same gloss" is what the render laws mean by
  // keeping START and END the same object.
  render: {
    hero:   { prompt: 'A single two-tone pharmaceutical capsule, fully closed and sealed, matte obsidian-black half and pale cream half meeting at a thin gold foil ring exactly in the middle, floating upright at a slight diagonal angle, centered on a seamless pale grey studio backdrop, soft even directional light from the upper left, soft contact shadow beneath it, no powder visible, ultra-detailed macro product photography, sharp focus, 3:2',
              motion: 'the capsule slowly separates into its two halves along its long axis, pulling apart at the gold seam with no rotation and no change in overall position; partway through, fine beige powder begins to spill from both open ends and falls in two converging streams that meet below the capsule; the two halves keep the exact same matte black and pale cream colors and the same glossy material the entire time; camera locked completely still on the seam, constant linear separation speed, no motion blur, no camera movement, no zoom' },
    middle: { prompt: 'A matte black supplement bottle with a cream label and gold border on a light studio backdrop, silver cap, sitting on a pale surface, soft directional light, ultra-detailed product photography, 16:9',
              motion: 'gentle breathing zoom toward the label and back, locked camera, seamless loop, motion blur off', loop: true },
    images: [
      'A matte amber-glass supplement bottle with a cream label, silver cap, light studio backdrop, ultra-detailed product photography, vertical',
      'Macro of a cream capsule half with a gold foil rim, fine powder spilling out, light studio backdrop, ultra-detailed, vertical',
      'A matte black capsule half with fine powder cascading out, gold foil rim, light studio backdrop, ultra-detailed product photography, wide',
    ],
  },
};
