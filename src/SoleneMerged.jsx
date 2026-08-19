import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import capsuleDark from "./assets/capsule-cap-dark.jpg";
import capsuleCream from "./assets/capsule-cap-cream.jpg";
import bottleInk from "./assets/solene-bottle-ink.jpg";
import bottleAmber from "./assets/solene-bottle-amber.jpg";

gsap.registerPlugin(ScrollTrigger);

const C = {
  ink: "#1C1917",
  paper: "#FAFAF9",
  textDark: "#0C0A09",
  gold: "#CA8A04",
  goldDeep: "#A66F03",
  cream: "#F2E9D8",
  creamDim: "#C4B9A2",
  taupe: "#78716C",
  line: "rgba(242,233,216,0.16)",
  lineOnPaper: "rgba(12,10,9,0.1)",
};

function Seal({ size = 26, color = C.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="18" stroke={color} strokeWidth="1.1" />
      <line x1="9" y1="20" x2="31" y2="20" stroke={color} strokeWidth="1" />
      <line x1="14" y1="16.5" x2="14" y2="23.5" stroke={color} strokeWidth="1" />
      <line x1="20" y1="16.5" x2="20" y2="23.5" stroke={color} strokeWidth="1" />
      <line x1="26" y1="16.5" x2="26" y2="23.5" stroke={color} strokeWidth="1" />
      <circle cx="26" cy="20" r="3" fill={color} />
    </svg>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const textColor = scrolled ? C.textDark : C.cream;
  const dimColor = scrolled ? C.taupe : C.creamDim;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12"
      style={{
        paddingTop: 20,
        paddingBottom: 20,
        background: scrolled ? "rgba(250,250,249,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        boxShadow: scrolled ? "0 8px 30px rgba(12,10,9,0.08)" : "none",
        borderBottom: scrolled ? `1px solid ${C.lineOnPaper}` : "1px solid transparent",
        transition: "background .4s ease, box-shadow .4s ease, border-color .4s ease",
      }}
    >
      <a href="#top" className="flex items-center gap-3">
        <Seal size={24} color={C.gold} />
        <span
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 21,
            color: textColor,
            transition: "color .4s ease",
          }}
        >
          Solene
        </span>
      </a>

      <div
        className="hidden md:flex items-center gap-10"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {[
          ["Formeln", "#formulas"],
          ["Unsere Methode", "#method"],
          ["Über uns", "#about"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            style={{ color: dimColor, transition: "color .25s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = C.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = dimColor)}
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="#formulas"
        className="uppercase"
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.06em",
          padding: "10px 20px",
          borderRadius: 2,
          background: C.gold,
          color: C.textDark,
          fontWeight: 500,
          transition: "background .25s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#EFBB70")}
        onMouseLeave={(e) => (e.currentTarget.style.background = C.gold)}
      >
        Shop
      </a>
    </nav>
  );
}

function SoleneBottle({ glassType = "ink", productName = "Magnesium", dose = "320mg · 85% NRV" }) {
  const bottleRef = useRef(null);
  const [hoverTilt, setHoverTilt] = useState(0);
  const [scrollTilt, setScrollTilt] = useState(0);

  useEffect(() => {
    function onScroll() {
      const el = bottleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const dist = rect.top + rect.height / 2 - center;
      const norm = Math.max(-1, Math.min(1, dist / (window.innerHeight / 2)));
      setScrollTilt(norm * 4);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const rotateY = 4 + scrollTilt + hoverTilt;
  const rotateX = -scrollTilt * 0.4;
  const photo = glassType === "amber" ? bottleAmber : bottleInk;

  // The label area on the photo is narrow, so long product names/doses
  // (7 real formulas vary a lot in length) scale down to keep fitting.
  const nameSize = Math.min(11, 11 * (22 / Math.max(productName.length, 1)));
  const doseSize = Math.min(9.5, 9.5 * (17 / Math.max(dose.length, 1)));

  return (
    <div
      ref={bottleRef}
      onMouseEnter={() => setHoverTilt(3)}
      onMouseLeave={() => setHoverTilt(0)}
      style={{
        position: "relative",
        width: 230,
        transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
        transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
        transformStyle: "preserve-3d",
        cursor: "pointer",
      }}
    >
      <img src={photo} alt={`Solene ${productName}`} draggable={false} style={{ display: "block", width: "100%", height: "auto", userSelect: "none" }} />

      {/* Overlays sit exactly where the AI-generated logo/name/dose were
          masked out of the photo, so the label reads as one flat surface. */}
      <div style={{ position: "absolute", left: "46.3%", top: "43.7%", transform: "translate(-50%,-50%)" }}>
        <Seal size={44} color={C.gold} />
      </div>

      <div
        style={{
          position: "absolute",
          left: "46%",
          top: "73.7%",
          transform: "translate(-50%,-50%)",
          width: 134,
          textAlign: "center",
          fontFamily: "'Bodoni Moda', serif",
          fontStyle: "normal",
          fontWeight: 400,
          fontSize: nameSize,
          lineHeight: 1.15,
          color: "#1C1917",
          letterSpacing: "0.01em",
        }}
      >
        {productName}
      </div>

      <div
        style={{
          position: "absolute",
          left: "47%",
          top: "79.8%",
          transform: "translate(-50%,-50%)",
          width: 104,
          textAlign: "center",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: doseSize,
          color: "#4a4542",
          letterSpacing: "0.04em",
        }}
      >
        {dose}
      </div>
    </div>
  );
}

function Hero() {
  const [glowPos, setGlowPos] = useState({ x: 50, y: 30 });
  const heroRef = useRef(null);
  const sealRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      // Seal watermark trails behind the foreground text as the Hero scrolls
      // out of view — a classic slow background / fast foreground parallax pair.
      gsap.to(sealRef.current, {
        y: 130,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={heroRef}
      style={{
        background: C.ink,
        position: "relative",
        overflow: "hidden",
        paddingTop: "14vh",
        paddingBottom: "8vh",
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setGlowPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
    >
      <div
        ref={sealRef}
        style={{ position: "absolute", right: "-8%", top: "50%", marginTop: -260, opacity: 0.04, color: C.cream, pointerEvents: "none", willChange: "transform" }}
      >
        <Seal size={520} color={C.cream} />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle 380px at ${glowPos.x}% ${glowPos.y}%, rgba(202,138,4,0.14), transparent 70%)`,
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center" style={{ position: "relative", zIndex: 1 }}>
        <div>
          <div
            className="flex items-center gap-3 mb-7"
            style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: C.gold }}
          >
            <span style={{ width: 24, height: 1, background: C.gold, display: "inline-block" }} />
            Sieben Formeln · Klinisch referenzierte Dosierungen
          </div>

          <h1
            style={{
              fontFamily: "'Bodoni Moda', serif",
              fontWeight: 500,
              fontSize: "clamp(38px,5.5vw,72px)",
              lineHeight: 1.1,
              color: C.cream,
              letterSpacing: "-0.01em",
            }}
          >
            Die meisten Etiketten schätzen die Dosis.
            <br />
            Wir <em style={{ fontStyle: "italic" }}>kalibrieren</em> sie.
          </h1>

          <p style={{ color: C.creamDim, fontSize: 16, lineHeight: 1.7, marginTop: 24, maxWidth: 440 }}>
            Jede Formel ist so dosiert, wie es die Forschung nahelegt — nicht nach dem gesetzlichen Mindestmaß.
          </p>

          <div className="flex items-center gap-6 flex-wrap mt-9">
            <a
              href="#formulas"
              className="uppercase"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                letterSpacing: "0.05em",
                background: C.gold,
                color: C.textDark,
                padding: "15px 28px",
                borderRadius: 2,
                fontWeight: 600,
                transition: "background .25s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#EFBB70")}
              onMouseLeave={(e) => (e.currentTarget.style.background = C.gold)}
            >
              Alle sieben Formeln entdecken
            </a>
            <a
              href="#method"
              style={{ fontSize: 14, color: C.creamDim, borderBottom: `1px solid ${C.line}`, paddingBottom: 3 }}
            >
              Unsere Methode →
            </a>
          </div>
        </div>

        <div style={{ position: "relative", height: 480, display: "flex", alignItems: "center", justifyContent: "center", perspective: "1000px" }}>
          <div
            style={{
              position: "absolute",
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(202,138,4,0.3) 0%, rgba(202,138,4,0.06) 55%, transparent 75%)",
            }}
          />
          <SoleneBottle glassType="ink" productName="Magnesium" dose="320mg · 85% NRV" />
        </div>
      </div>
    </header>
  );
}

const PRODUCTS_DE = [
  { key: "mag", tab: "Magnesium", name: "Magnesium Bisglycinat", dose: "320mg · 85% NRV", glassType: "ink", price: "23",
    desc: "Eine chelatierte, magenschonende Form von Magnesium, kombiniert mit Taurin und B6.",
    stats: [["Magnesium", "320mg · 85% NRV"], ["Taurin", "100mg"], ["Vitamin B6", "1.5mg · 107% NRV"]] },
  { key: "vitc", tab: "Vitamin C", name: "Vitamin C", dose: "1000mg · 1250% NRV", glassType: "ink", price: "15",
    desc: "Eine Kapsel, ein Wirkstoff, der zählt: reine L-Ascorbinsäure in einer Dosis, die die meisten Multivitamine nur andeuten.",
    stats: [["Vitamin C", "1000mg · 1250% NRV"], ["Format", "1 Kapsel / Tag"], ["Hülle", "Pullulan, vegan"]] },
  { key: "d3k2", tab: "D3+K2", name: "Vitamin D3 + K2", dose: "50µg · 75µg", glassType: "ink", price: "17",
    desc: "Die zwei fettlöslichen Vitamine, die sonst getrennt eingenommen werden, in einer Kapsel.",
    stats: [["Vitamin D3", "50µg · 1000% NRV"], ["Vitamin K2 (MK-7)", "75µg · 100% NRV"], ["Format", "1 Kapsel / Tag"]] },
  { key: "omega", tab: "Omega-3+E", name: "Omega-3 + Vitamin E", dose: "540mg EPA · 360mg DHA", glassType: "amber", price: "27",
    desc: "Marines Omega-3 mit dem Vitamin E, das es zur Stabilität braucht. Die einzige Formel der Reihe, die nicht vegan ist — das steht hier, nicht im Kleingedruckten.",
    stats: [["Omega-3 (EPA/DHA)", "540mg / 360mg"], ["Vitamin E", "15mg"], ["Hülle", "Gelatine — nicht vegan"]] },
  { key: "zinc", tab: "Zink", name: "Zink Bisglycinat", dose: "15mg · 150% NRV", glassType: "ink", price: "14",
    desc: "Eine gut resorbierbare, chelatierte Zinkform für Immunsystem und Zellschutz.",
    stats: [["Zink", "15mg · 150% NRV"], ["Format", "1 Kapsel / Tag"], ["Hülle", "Pullulan, vegan"]] },
  { key: "ashwa", tab: "Ashwagandha", name: "Ashwagandha", dose: "600mg Extrakt", glassType: "ink", price: "26",
    desc: "Wurzelextrakt, standardisiert auf Withanolide — für die Tage, an denen der Kopf keine Ruhe findet.",
    stats: [["Wurzelextrakt", "600mg (2 Kapseln)"], ["Withanolide", "30mg"], ["Format", "2 Kapseln / Tag"]] },
  { key: "turmeric", tab: "Kurkuma", name: "Kurkuma + Schwarzer Pfeffer", dose: "175mg · 166mg Curcuminoide", glassType: "ink", price: "25",
    desc: "Kurkuma-Extrakt mit Piperin für die Aufnahme — plus Vitamin C, weil es ohnehin dazugehört.",
    stats: [["Kurkuma-Extrakt", "175mg (166mg Curcuminoide)"], ["Piperin", "9.5mg"], ["Vitamin C", "150mg · 188% NRV"]] },
];

function FormulaSwitcher({ onAddToCart }) {
  const [activeKey, setActiveKey] = useState("mag");
  const active = PRODUCTS_DE.find((p) => p.key === activeKey);

  return (
    <section id="formulas" style={{ background: C.paper, padding: "13vh 24px" }}>
      <div className="max-w-6xl mx-auto">
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: 16 }}>
            Die Formeln
          </div>
          <h2 style={{ fontFamily: "'Newsreader', serif", fontWeight: 500, fontSize: "clamp(28px,3.4vw,42px)", color: C.textDark, lineHeight: 1.2 }}>
            Sieben Formeln. Nichts, das sie verstecken müssen.
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          <div className="md:w-60 flex-shrink-0" style={{ borderTop: `1px solid ${C.lineOnPaper}` }}>
            {PRODUCTS_DE.map((p, i) => {
              const isActive = activeKey === p.key;
              return (
                <button
                  key={p.key}
                  onClick={() => setActiveKey(p.key)}
                  className="block w-full text-left"
                  style={{
                    display: "flex", alignItems: "baseline", gap: 14, padding: "16px 0 16px 16px",
                    borderLeft: `2px solid ${isActive ? C.gold : "transparent"}`,
                    borderBottom: `1px solid ${C.lineOnPaper}`,
                    background: "none", cursor: "pointer",
                    transition: "border-color .25s ease, padding-left .25s ease",
                  }}
                >
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: isActive ? C.gold : C.taupe, transition: "color .25s ease" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontFamily: "'Newsreader', serif", fontStyle: isActive ? "italic" : "normal", fontWeight: isActive ? 500 : 400, fontSize: 16, color: isActive ? C.textDark : C.taupe, transition: "color .25s ease" }}>
                    {p.tab}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-14 items-center flex-1">
            <div style={{ display: "flex", justifyContent: "center", minHeight: 380, minWidth: 0 }}>
              <SoleneBottle glassType={active.glassType} productName={active.name} dose={active.dose} />
            </div>

            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontFamily: "'Newsreader', serif", fontStyle: "italic", fontWeight: 500, fontSize: 30, color: C.textDark, marginBottom: 6, wordBreak: "break-word" }}>
                {active.name}
              </h3>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: C.taupe, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 18, wordBreak: "break-word" }}>
                {active.dose}
              </div>
              <p style={{ fontSize: 15, color: C.taupe, lineHeight: 1.7, marginBottom: 22, maxWidth: 420 }}>{active.desc}</p>

              <div style={{ maxWidth: 420 }}>
                {active.stats.map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12.5, color: C.taupe, borderTop: `1px solid ${C.lineOnPaper}`, padding: "10px 0" }}>
                    <span>{k}</span>
                    <b style={{ color: C.textDark, fontWeight: 500 }}>{v}</b>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6" style={{ maxWidth: 420 }}>
                <span style={{ fontFamily: "'Newsreader', serif", fontSize: 26, color: C.textDark }}>€{active.price}</span>
                <button
                  onClick={() => onAddToCart({ key: active.key, name: active.name, price: Number(active.price) })}
                  className="uppercase"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.05em", background: C.gold, color: C.textDark, padding: "13px 24px", borderRadius: 2, border: "none", fontWeight: 600, cursor: "pointer" }}
                >
                  In den Warenkorb
                </button>
              </div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: C.taupe, marginTop: 10 }}>
                Versand innerhalb von 24 Stunden · EU-GMP-zertifiziert
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BundleSection({ onAddToCart }) {
  const trio = ["mag", "vitc", "d3k2"].map((k) => PRODUCTS_DE.find((p) => p.key === k));
  const trioSum = trio.reduce((s, p) => s + Number(p.price), 0);
  const trioBundle = 47;
  const trioSave = trioSum - trioBundle;
  const trioPct = Math.round((trioSave / trioSum) * 100);

  const stackSum = PRODUCTS_DE.reduce((s, p) => s + Number(p.price), 0);
  const stackBundle = 119;
  const stackSave = stackSum - stackBundle;
  const stackPct = Math.round((stackSave / stackSum) * 100);

  const bundles = [
    { num: "01", name: "Foundational Trio", desc: "Magnesium, Vitamin C und D3+K2 — die drei Formeln, mit denen die meisten anfangen.", items: trio, sum: trioSum, bundle: trioBundle, save: trioSave, pct: trioPct },
    { num: "02", name: "Complete Stack", desc: "Alle sieben Formeln — die vollständige Routine, in einer Bestellung.", items: PRODUCTS_DE, sum: stackSum, bundle: stackBundle, save: stackSave, pct: stackPct },
  ];

  return (
    <section style={{ background: C.ink, padding: "13vh 24px" }}>
      <div className="max-w-6xl mx-auto">
        <div style={{ marginBottom: 52 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: 16 }}>
            Pakete
          </div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: "clamp(28px,3.4vw,42px)", color: C.cream, lineHeight: 1.3 }}>
            Zusammen ergibt es <em style={{ fontStyle: "italic" }}>Sinn</em> — nicht, weil wir mehr verkaufen wollen.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {bundles.map((b) => (
            <div key={b.num} style={{ border: `1px solid ${C.line}`, borderRadius: 6, padding: "36px 32px" }}>
              <div className="flex items-baseline gap-3 mb-4">
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: C.gold }}>{b.num}</span>
                <h3 style={{ fontFamily: "'Newsreader', serif", fontStyle: "italic", fontWeight: 500, fontSize: 26, color: C.cream }}>{b.name}</h3>
              </div>
              <p style={{ fontSize: 14, color: C.creamDim, lineHeight: 1.6, marginBottom: 24 }}>{b.desc}</p>

              <div style={{ borderTop: `1px solid rgba(202,138,4,0.3)` }}>
                {b.items.map((p) => (
                  <div key={p.key} className="flex items-center justify-between" style={{ padding: "12px 0", borderBottom: "1px solid rgba(202,138,4,0.3)", fontSize: 13.5, color: C.creamDim }}>
                    <span>{p.name}</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", color: C.taupe }}>€{p.price}</span>
                  </div>
                ))}
              </div>

              {b.num === "02" && (
                <div style={{ color: C.taupe, fontSize: 12, marginTop: 14 }}>
                  Enthält eine nicht-vegane Formel (Omega-3 + Vitamin E — Gelatinekapsel).
                </div>
              )}

              <div className="flex items-end justify-between mt-6">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span style={{ fontFamily: "'Newsreader', serif", fontSize: 32, color: C.cream }}>€{b.bundle}</span>
                    <span style={{ fontSize: 15, color: C.taupe, textDecoration: "line-through" }}>€{b.sum}</span>
                  </div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: C.gold, textTransform: "uppercase", letterSpacing: "0.04em", marginTop: 6 }}>
                    {b.pct}% Ersparnis · Sie sparen €{b.save}
                  </div>
                </div>
                <button
                  onClick={() => onAddToCart({ key: `bundle-${b.num}`, name: b.name, price: b.bundle })}
                  className="uppercase"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.05em", background: C.gold, color: C.textDark, padding: "13px 22px", borderRadius: 2, border: "none", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
                >
                  In den Warenkorb
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IngredientBreakdown() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const shadowRef = useRef(null);
  const capTopRef = useRef(null);
  const capBottomRef = useRef(null);
  const powderMainRef = useRef(null);
  const powderARef = useRef(null);
  const powderBRef = useRef(null);
  const pourRef = useRef(null);
  const bgGlowRef = useRef(null);
  const bgDustRef = useRef(null);
  const lineRefs = useRef([]);
  const labelRefs = useRef([]);
  lineRefs.current = [];
  labelRefs.current = [];

  const powderGradient = "radial-gradient(ellipse at 35% 30%, #F6EFDD 0%, #E9DCBE 55%, #D9C89E 100%)";

  const ingredients = [
    { name: "Magnesium Bisglycinat", dose: "320mg", dx: -95, dy: 18, rot: -9 },
    { name: "Taurin", dose: "100mg", dx: 95, dy: -28, rot: 8 },
    { name: "Vitamin B6", dose: "1.5mg", dx: 0, dy: 100, rot: 4 },
  ];

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(capTopRef.current, { y: -66, x: -10, rotate: -10 });
        gsap.set(capBottomRef.current, { y: 58, x: 7, rotate: 7 });
        gsap.set(shadowRef.current, { width: 118 });
        gsap.set(pourRef.current, { height: 70 });
        gsap.set([powderMainRef.current, powderARef.current, powderBRef.current], { opacity: 1, scale: 1 });
        gsap.set(powderARef.current, { x: -34, y: 20 });
        gsap.set(powderBRef.current, { x: 32, y: -14 });
        gsap.set(lineRefs.current, { scaleX: 1, opacity: 0.9 });
        gsap.set(labelRefs.current, { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" });
        return;
      }

      gsap.set([capTopRef.current, capBottomRef.current], { transformOrigin: "50% 50%" });

      const triggerCfg = {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2600",
        scrub: 1,
      };

      // Background depth layers drift at different rates than the capsule
      // stage itself — a real (not faked) multi-speed parallax stack.
      gsap.to(bgGlowRef.current, { yPercent: -55, ease: "none", scrollTrigger: { ...triggerCfg } });
      gsap.to(bgDustRef.current, { yPercent: 40, ease: "none", scrollTrigger: { ...triggerCfg } });

      const tl = gsap.timeline({
        scrollTrigger: { ...triggerCfg, pin: stageRef.current, anchorPlacement: "top top" },
      });

      tl
        // anticipation: the seam compresses a beat before it gives way
        .to([capTopRef.current, capBottomRef.current], { scaleY: 0.96, duration: 0.4, ease: "power1.in" }, 0)
        .to(shadowRef.current, { width: 68, duration: 0.4, ease: "power1.in" }, 0)

        // the split — fast, asymmetric, torque-driven arcs rather than a straight pull-apart
        .to(capTopRef.current, { y: -66, x: -10, rotate: -16, scaleY: 1, duration: 1.6, ease: "power4.out" }, 0.4)
        .to(capBottomRef.current, { y: 58, x: 7, rotate: 11, scaleY: 1, duration: 1.6, ease: "power4.out" }, 0.4)
        // inertia settle — each half wobbles back slightly like it's still carrying momentum
        .to(capTopRef.current, { rotate: -10, x: -6, duration: 0.9, ease: "elastic.out(1, 0.55)" }, 2.0)
        .to(capBottomRef.current, { rotate: 7, x: 4, duration: 0.9, ease: "elastic.out(1, 0.55)" }, 2.0)

        .to(shadowRef.current, { width: 118, duration: 1.6, ease: "power2.out" }, 0.4)

        // powder bursts from the seam, each clump on its own trajectory and timing
        .fromTo(powderMainRef.current, { scale: 0.3, opacity: 0 }, { scale: 1.35, opacity: 1, duration: 1.4, ease: "power2.out" }, 0.6)
        .fromTo(powderARef.current, { scale: 0.2, opacity: 0, x: 0, y: 0 }, { scale: 1, opacity: 1, x: -34, y: 20, duration: 1.3, ease: "power2.out" }, 0.75)
        .fromTo(powderBRef.current, { scale: 0.2, opacity: 0, x: 0, y: 0 }, { scale: 1, opacity: 1, x: 32, y: -14, duration: 1.3, ease: "power2.out" }, 0.85)
        .to(pourRef.current, { height: 70, duration: 1.2, ease: "power2.out" }, 0.6)

        // ingredient callouts resolve last, staggered
        .fromTo(lineRefs.current, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 0.9, duration: 0.6, stagger: 0.22, ease: "power2.out" }, 1.1)
        .fromTo(
          labelRefs.current,
          { opacity: 0, y: 10, rotate: (i) => ingredients[i].rot, filter: "blur(4px)" },
          { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)", duration: 0.6, stagger: 0.22, ease: "power3.out" },
          1.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: C.paper, position: "relative" }}>
      <div ref={stageRef} style={{ height: "100vh", overflow: "hidden", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "12vh" }}>
        <div
          ref={bgGlowRef}
          aria-hidden="true"
          style={{ position: "absolute", left: "50%", top: "38%", width: 620, height: 620, transform: "translate(-50%, -50%)", borderRadius: "50%", background: "radial-gradient(circle, rgba(202,138,4,0.10) 0%, rgba(202,138,4,0.03) 55%, transparent 75%)", pointerEvents: "none", zIndex: 0 }}
        />
        <div
          ref={bgDustRef}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, backgroundImage: "radial-gradient(rgba(120,113,108,0.16) 1px, transparent 1px)", backgroundSize: "34px 34px", opacity: 0.5 }}
        />

        <div style={{ textAlign: "center", marginBottom: "6vh", padding: "0 24px", position: "relative", zIndex: 2 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: 14 }}>
            Was wirklich drin ist
          </div>
          <h2 style={{ fontFamily: "'Newsreader', serif", fontWeight: 500, fontSize: "clamp(24px,3.2vw,38px)", color: C.textDark }}>
            Magnesium Bisglycinat, aufgeschlüsselt.
          </h2>
        </div>

        <div style={{ position: "relative", width: 220, height: 240, zIndex: 2 }}>
          <div
            ref={shadowRef}
            style={{ position: "absolute", left: "50%", top: 210, width: 90, height: 14, transform: "translateX(-50%)", background: "radial-gradient(ellipse, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.1) 60%, transparent 80%)", zIndex: 1 }}
          />

          <div
            ref={capTopRef}
            style={{ position: "absolute", left: "50%", marginLeft: -30, top: "calc(50% - 70px)", width: 60, height: 70, backgroundImage: `url(${capsuleDark})`, backgroundSize: "cover", backgroundPosition: "45% 35%", borderRadius: "30px 30px 4px 4px", boxShadow: "0 6px 14px rgba(0,0,0,0.3), inset 0 2px 6px rgba(255,255,255,0.08)", zIndex: 3 }}
          />

          <div
            ref={capBottomRef}
            style={{ position: "absolute", left: "50%", marginLeft: -30, top: "50%", width: 60, height: 70, backgroundImage: `url(${capsuleCream})`, backgroundSize: "cover", backgroundPosition: "55% 65%", borderRadius: "4px 4px 30px 30px", boxShadow: "0 6px 14px rgba(0,0,0,0.18), inset 0 -2px 6px rgba(0,0,0,0.08)", zIndex: 3 }}
          />

          <div
            ref={powderMainRef}
            style={{ position: "absolute", left: "50%", marginLeft: -35, top: "50%", marginTop: -23, width: 70, height: 46, borderRadius: "50%", background: powderGradient, boxShadow: "0 2px 6px rgba(0,0,0,0.12)", opacity: 0, zIndex: 2 }}
          />
          <div
            ref={powderARef}
            style={{ position: "absolute", left: "50%", marginLeft: -15, top: "50%", marginTop: -10, width: 30, height: 20, borderRadius: "50%", background: powderGradient, opacity: 0, zIndex: 2 }}
          />
          <div
            ref={powderBRef}
            style={{ position: "absolute", left: "50%", marginLeft: -13, top: "50%", marginTop: -8.5, width: 26, height: 17, borderRadius: "50%", background: powderGradient, opacity: 0, zIndex: 2 }}
          />

          <div
            ref={pourRef}
            style={{ position: "absolute", left: "50%", top: "50%", width: 46, height: 0, transform: "translate(-50%,-50%)", background: C.gold, opacity: 0.85, borderRadius: 2, zIndex: 2 }}
          />

          {ingredients.map((ing, i) => {
            const lineLength = Math.sqrt(ing.dx * ing.dx + ing.dy * ing.dy);
            const angle = (Math.atan2(ing.dy, ing.dx) * 180) / Math.PI;
            return (
              <div key={ing.name}>
                <div
                  ref={(el) => (lineRefs.current[i] = el)}
                  style={{ position: "absolute", left: "50%", top: "50%", width: lineLength, height: 1, background: C.gold, transformOrigin: "0 0", transform: `rotate(${angle}deg)`, zIndex: 4 }}
                />
                <div
                  style={{ position: "absolute", left: `calc(50% + ${ing.dx}px)`, top: `calc(50% + ${ing.dy}px)`, transform: "translate(-50%, -50%)", zIndex: 5 }}
                >
                  <div
                    ref={(el) => (labelRefs.current[i] = el)}
                    style={{ maxWidth: 140, textAlign: "center", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: C.textDark, background: "#FFFFFF", border: `1px solid ${C.lineOnPaper}`, boxShadow: "0 4px 12px rgba(12,10,9,0.12)", padding: "5px 10px", borderRadius: 2 }}
                  >
                    {ing.name} — <b style={{ color: C.gold }}>{ing.dose}</b>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const STORY_DE = [
  { num: "01", edge: "HERKUNFT", title: (<>Herkunft, die man <em style={{ fontStyle: "italic" }}>nachprüfen</em> kann.</>), body: "GMP-zertifizierte Produktion in der EU ist keine Behauptung auf einem Etikett — es ist ein Standard, der überprüft werden kann. Genau das ist der Unterschied, den wir für wichtig halten." },
  { num: "02", edge: "TRANSPARENZ", title: (<>Keine <em style={{ fontStyle: "italic" }}>geheimen</em> Rezepturen.</>), body: "Eine „proprietäre Mischung“ verrät selten mehr, als dass die Dosis zu niedrig ist, um etwas zu bewirken. Wir drucken jede Menge auf das Etikett — nicht, weil es einfach ist, sondern weil es das Einzige ist, das zählt." },
  { num: "03", edge: "STANDARD", title: (<>Der Standard ist die <em style={{ fontStyle: "italic" }}>Forschung</em> — nicht das Gesetz.</>), body: "Ein gesetzliches Minimum ist ein Minimum, kein Ziel. Solene dosiert nach dem, was Studien tatsächlich zeigen — auch wenn das mehr kostet als der gesetzlich erlaubte Rand." },
];

function BrandStory() {
  return (
    <section style={{ background: C.paper, borderTop: `1px solid ${C.lineOnPaper}` }}>
      {STORY_DE.map((s, i) => {
        const edgeRight = i % 2 === 1;
        return (
          <div key={s.num} style={{ position: "relative", overflow: "hidden", padding: "12vh 6vw", borderTop: i > 0 ? `1px solid ${C.lineOnPaper}` : "none" }}>
            <span aria-hidden="true" style={{ position: "absolute", top: "50%", [edgeRight ? "left" : "right"]: "2%", transform: "translateY(-50%)", fontFamily: "'Archivo', sans-serif", fontWeight: 900, fontSize: "clamp(160px,20vw,300px)", color: C.textDark, opacity: 0.045, lineHeight: 1, pointerEvents: "none" }}>
              {s.num}
            </span>
            <div className="hidden md:flex" style={{ position: "absolute", [edgeRight ? "right" : "left"]: 0, top: 0, bottom: 0, width: 40, alignItems: "center", justifyContent: "center" }}>
              <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: C.taupe, whiteSpace: "nowrap" }}>
                {s.num} — {s.edge}
              </span>
            </div>
            <div className="max-w-2xl mx-auto" style={{ position: "relative", zIndex: 1, padding: "0 24px" }}>
              <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: "clamp(26px,3.2vw,38px)", lineHeight: 1.3, color: C.textDark, marginBottom: 20 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 15.5, color: C.taupe, lineHeight: 1.75, maxWidth: 520 }}>{s.body}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

const FAQ_DE = [
  {
    q: "Sind eure Dosierungen sicher?",
    a: "Jede Formel bewegt sich innerhalb der von der EFSA als unbedenklich eingestuften Höchstmengen — auch dort, wo wir über das gesetzliche Minimum hinausgehen. Nahrungsergänzungsmittel ersetzen keine ausgewogene, abwechslungsreiche Ernährung und keine ärztliche Behandlung. Bei Schwangerschaft, Stillzeit, bestehenden Erkrankungen oder Medikamenteneinnahme sprechen Sie vor der Einnahme mit Ihrer Ärztin oder Ihrem Arzt. Wir machen bewusst keine Aussagen darüber, was eine Formel heilt oder verhindert — das ist weder unsere Kompetenz noch in der EU zulässig. Was wir garantieren, ist Transparenz bei der Dosis selbst.",
  },
  {
    q: "Woher stammen die Inhaltsstoffe, und was bedeutet „EU-GMP-zertifiziert“?",
    a: "Jeder Rohstoff wird bis zum Lieferanten zurückverfolgt und vor der Verarbeitung auf Reinheit geprüft. Produziert wird ausschließlich in Anlagen mit EU-GMP-Zertifizierung (Good Manufacturing Practice) — einem Standard, der Herstellung, Hygiene und Dokumentation nach EU-Recht regelt und regelmäßig extern auditiert wird. Chargenprotokolle sind auf Anfrage einsehbar.",
  },
  {
    q: "Wie schnell wird geliefert?",
    a: "Bestellungen, die werktags bis 15 Uhr eingehen, verlassen unser Lager innerhalb von 24 Stunden. Innerhalb Deutschlands beträgt die Zustellzeit danach in der Regel 1–2 Werktage. Eine Sendungsverfolgung erhalten Sie automatisch per E-Mail.",
  },
  {
    q: "Wie funktioniert die Rückgabe?",
    a: "Ungeöffnete Produkte können innerhalb von 30 Tagen nach Erhalt zurückgesendet werden — die Rücksendung ist kostenlos. Schreiben Sie uns einfach, wir senden Ihnen ein Rücksendeetikett. Die Erstattung erfolgt innerhalb von 5 Werktagen nach Wareneingang auf die ursprüngliche Zahlungsmethode.",
  },
];

function PlusMinus({ open }) {
  return (
    <span style={{ position: "relative", width: 14, height: 14, flexShrink: 0, marginTop: 4 }}>
      <span style={{ position: "absolute", top: "50%", left: 0, width: 14, height: 1, background: C.gold, transform: "translateY(-50%)" }} />
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: 1,
          height: 14,
          background: C.gold,
          transform: `translateX(-50%) rotate(${open ? 90 : 0}deg)`,
          transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
      />
    </span>
  );
}

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div style={{ borderBottom: `1px solid ${C.line}` }}>
      <button
        onClick={onToggle}
        className="flex w-full text-left items-start justify-between"
        style={{ padding: "26px 0", background: "none", border: "none", cursor: "pointer", gap: 24 }}
      >
        <span
          style={{
            fontFamily: "'Newsreader', serif",
            fontStyle: isOpen ? "italic" : "normal",
            fontWeight: 500,
            fontSize: "clamp(16px,2vw,19px)",
            color: C.cream,
          }}
        >
          {item.q}
        </span>
        <PlusMinus open={isOpen} />
      </button>
      <div style={{ display: "grid", gridTemplateRows: isOpen ? "1fr" : "0fr", transition: "grid-template-rows 0.4s cubic-bezier(0.22,1,0.36,1)" }}>
        <div style={{ overflow: "hidden" }}>
          <p style={{ fontSize: 14.5, color: C.creamDim, lineHeight: 1.75, maxWidth: 580, paddingBottom: 28 }}>{item.a}</p>
        </div>
      </div>
    </div>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section style={{ background: C.ink, padding: "13vh 24px" }}>
      <div className="max-w-3xl mx-auto">
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: 16 }}>
            Fragen &amp; Antworten
          </div>
          <h2 style={{ fontFamily: "'Newsreader', serif", fontWeight: 500, fontSize: "clamp(28px,3.4vw,42px)", color: C.cream, lineHeight: 1.2 }}>
            Bevor Sie bestellen.
          </h2>
        </div>

        <div style={{ borderTop: `1px solid ${C.line}` }}>
          {FAQ_DE.map((item, i) => (
            <FAQItem key={item.q} item={item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

const TRUST_FACTS_DE = [
  "EU-GMP-zertifizierte Produktion — auditiert, nicht nur behauptet",
  "Rückverfolgbare Rohstoffe bis zum Lieferanten",
  "Vollständige Dosisangabe auf jedem Etikett — nichts bleibt ungenannt",
  "Chargenprotokolle auf Anfrage einsehbar",
];

function SocialProofSection() {
  return (
    <section style={{ background: C.ink, padding: "13vh 24px", borderTop: `1px solid ${C.line}` }}>
      <div className="max-w-3xl mx-auto">
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: 16 }}>
            Geprüft, nicht bewertet
          </div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: "clamp(28px,3.4vw,42px)", color: C.cream, lineHeight: 1.3 }}>
            Wir haben noch keine Kundenstimmen. Aber alles, was wir behaupten, lässt sich nachprüfen.
          </h2>
        </div>

        <div style={{ borderTop: "1px solid rgba(202,138,4,0.35)" }}>
          {TRUST_FACTS_DE.map((fact) => (
            <div key={fact} style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontSize: 16, color: C.creamDim, lineHeight: 1.5 }}>
              {fact}
            </div>
          ))}
          <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, fontStyle: "italic", color: C.taupe }}>
            Kundenstimmen — folgen, sobald es echte gibt. Keine gekauften Bewertungen, keine Platzhalter-Sterne.
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileStickyCart({ itemCount, total }) {
  const visible = itemCount > 0;
  return (
    <div
      className="flex md:hidden items-center justify-between"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        background: "rgba(28,25,23,0.97)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderTop: `1px solid ${C.line}`,
        padding: "14px 20px",
        paddingBottom: "calc(14px + env(safe-area-inset-bottom))",
        gap: 16,
        transform: visible ? "translateY(0)" : "translateY(110%)",
        transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.05em", color: C.creamDim, textTransform: "uppercase" }}>
          {itemCount} {itemCount === 1 ? "Artikel" : "Artikel"}
        </div>
        <div style={{ fontFamily: "'Newsreader', serif", fontSize: 20, color: C.cream }}>€{total}</div>
      </div>
      <button
        className="uppercase"
        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.05em", background: C.gold, color: C.textDark, padding: "13px 26px", borderRadius: 2, border: "none", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
      >
        Zur Kasse
      </button>
    </div>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer style={{ background: C.ink, borderTop: `1px solid ${C.line}`, padding: "10vh 24px 5vh" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <Seal size={22} color={C.gold} />
              <span style={{ fontFamily: "'Bodoni Moda', serif", fontStyle: "italic", fontWeight: 500, fontSize: 19, color: C.cream }}>
                Solene
              </span>
            </a>
            <p style={{ fontSize: 13, color: C.taupe, lineHeight: 1.6, marginTop: 16, maxWidth: 220 }}>
              Dosierungen, die man nachprüfen kann — nicht das gesetzliche Minimum.
            </p>
          </div>

          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: C.gold, marginBottom: 18 }}>
              Navigation
            </div>
            <div className="flex flex-col gap-3">
              {[
                ["Formeln", "#formulas"],
                ["Unsere Methode", "#method"],
                ["Über uns", "#about"],
              ].map(([label, href]) => (
                <a key={label} href={href} style={{ fontSize: 14, color: C.creamDim }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: C.gold, marginBottom: 18 }}>
              Rechtliches
            </div>
            <div className="flex flex-col gap-3">
              {/*
                TODO: Solene ist noch keine eingetragene Firma — es gibt
                keine echte Anschrift/Handelsregisternummer für ein
                Impressum und keinen finalen Text für die
                Datenschutzerklärung. Absichtlich leere Links statt
                erfundener Rechtstexte, bis das reale Unternehmen steht.
              */}
              <a href="#" style={{ fontSize: 14, color: C.creamDim }}>
                Impressum
              </a>
              <a href="#" style={{ fontSize: 14, color: C.creamDim }}>
                Datenschutz
              </a>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: C.gold, marginBottom: 18 }}>
              Newsletter
            </div>
            <p style={{ fontSize: 13, color: C.taupe, lineHeight: 1.6, marginBottom: 16 }}>
              Neue Formeln, Forschung, ehrliche Updates. Kein Spam.
            </p>
            {subscribed ? (
              <p style={{ fontSize: 13.5, color: C.gold, fontStyle: "italic", fontFamily: "'Newsreader', serif" }}>
                Danke — Sie hören von uns.
              </p>
            ) : (
              // TODO: kein echter Versanddienst angebunden — bei Bestätigung
              // aktuell nur lokaler UI-Zustand, keine E-Mail wird gespeichert.
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="flex"
                style={{ borderBottom: `1px solid ${C.line}` }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ihre@email.de"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    background: "none",
                    border: "none",
                    padding: "10px 0",
                    fontSize: 13.5,
                    color: C.cream,
                    fontFamily: "'IBM Plex Mono', monospace",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  className="uppercase"
                  style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.05em", color: C.gold, background: "none", border: "none", cursor: "pointer", padding: "10px 4px", flexShrink: 0 }}
                >
                  Anmelden
                </button>
              </form>
            )}
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row md:items-center md:justify-between"
          style={{ borderTop: `1px solid ${C.line}`, marginTop: "8vh", paddingTop: 28, gap: 12 }}
        >
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, color: C.taupe }}>
            © {new Date().getFullYear()} Solene
          </span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, color: C.taupe }}>
            EU-GMP-zertifizierte Herstellung
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function SoleneMerged() {
  const [cart, setCart] = useState([]);
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((i) => i.key === item.key);
      if (existing) {
        return prev.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  return (
    <div style={{ minHeight: "100vh" }} id="top">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@1,500&family=Newsreader:ital,wght@0,500;1,500&family=Archivo:wght@700;900&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500&display=swap');
        * { box-sizing: border-box; }
      `}</style>

      <Header />
      <Hero />

      <section style={{ background: C.ink, padding: "13vh 24px" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontStyle: "normal", fontWeight: 500, fontSize: "clamp(28px,3.6vw,44px)", lineHeight: 1.3, color: C.cream, marginBottom: 50 }}>
              Die Dosis, die <em style={{ fontStyle: "italic" }}>belegt</em> ist.
              <br />
              Nicht das Minimum, das <em style={{ fontStyle: "italic" }}>erlaubt</em> ist.
            </h2>
            <div style={{ borderTop: "1px solid rgba(202,138,4,0.35)" }}>
              <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontSize: 16, color: C.creamDim, lineHeight: 1.5 }}>
                Dosierung basiert auf klinischer Forschung, nicht auf dem gesetzlichen Minimum
              </div>
              <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontSize: 16, color: C.creamDim, lineHeight: 1.5 }}>
                Volle Transparenz der Inhaltsstoffe — ohne geheime Rezepturen
              </div>
              <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontSize: 16, color: C.creamDim, lineHeight: 1.5 }}>
                EU-GMP-zertifizierte Herstellung
              </div>
              <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(202,138,4,0.35)", fontSize: 13, fontStyle: "italic", color: C.taupe }}>
                Kundenstimmen — folgen in Kürze
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <SoleneBottle glassType="amber" productName="Sieben Formeln" dose="EU GMP-zertifiziert" />
          </div>
        </div>
      </section>

      <FormulaSwitcher onAddToCart={addToCart} />
      <BundleSection onAddToCart={addToCart} />
      <IngredientBreakdown />
      <BrandStory />
      <FAQSection />
      <SocialProofSection />
      <Footer />

      {/* Mobile-only spacer so the fixed cart bar doesn't cover footer content */}
      {itemCount > 0 && <div className="md:hidden" style={{ height: 78 }} />}
      <MobileStickyCart itemCount={itemCount} total={total} />
    </div>
  );
}
