# Solene — Design System

Ovaj fajl govori Claude-u (ili bilo kom modelu) tačno kako Solene izgleda, pre nego što bilo šta generiše — boje, fontove, ton, i šta se nikad ne koristi.

---

## Boje (tačni hex kodovi)

| Ime | Hex | Kada se koristi |
|---|---|---|
| Ink (tamna) | `#1C1917` | Glavna tamna pozadina (Hero, Trust, Bundle, Ingredient Breakdown sekcije) |
| Gold (zlatna) | `#CA8A04` | Akcent boja — dugmad, linije, brojevi, aktivna stanja, logo mark |
| Paper (kremasta pozadina) | `#FAFAF9` | Svetla pozadina (Formula Switcher, FAQ, Social Proof, glavni sadržaj) |
| Text Dark | `#0C0A09` | Glavni tekst na svetloj pozadini |
| Cream | `#F2E9D8` | Tekst na tamnoj pozadini (naslovi) |
| Cream Dim | `#C4B9A2` | Sekundarni tekst na tamnoj pozadini |
| Taupe | `#78716C` | Sekundarni tekst na svetloj pozadini |
| Gold Deep | `#A66F03` | Tamnija varijanta gold-a, retko, za dubinu na hover stanjima |
| Line (na tamnom) | `rgba(242,233,216,0.16)` | Tanke razdvajajuće linije na tamnoj pozadini |
| Line (na svetlom) | `rgba(12,10,9,0.1)` | Tanke razdvajajuće linije na svetloj pozadini |

**Pravilo:** nikad ne mešaj boju elementa sa bojom pozadine sekcije u kojoj se nalazi (npr. ne koristiti `#FAFAF9` element na `#FAFAF9` pozadini — to je stvarna greška koja se već dogodila u ovom projektu i pravila element nevidljivim).

---

## Fontovi

| Font | Uloga | Kada se koristi |
|---|---|---|
| **Bodoni Moda** (italic, weight 500) | Brend glas | Logo/wordmark "Solene", i uvek kad rečenica treba emotivni/brend naglasak (npr. "Wir *kalibrieren* sie") — meša se regular+italic u istoj rečenici |
| **Newsreader** (serif, italic za naglasak) | Naslovi sadržaja | H2/H3 naslovi sekcija, imena proizvoda, aktivna stavka u listama (italic kad je aktivna/otvorena) |
| **Archivo** (bold/black, 700-900) | Dekorativni brojevi | Veliki pozadinski brojevi (01, 02, 03) u Brand Story sekciji, vrlo nisak opacity (~0.045), watermark efekat |
| **IBM Plex Mono** | Podaci i sistem | Cene, doze, %NRV, eyebrow tekst (uppercase, letter-spacing), dugmad, navigacija, sve što je "činjenica" ne "priča" |

**Pravilo:** Bodoni Moda i Newsreader se nikad ne koriste za brojeve/cene/doze — to je uvek IBM Plex Mono, bez izuzetka.

---

## Estetika u 3 reči — i šta to znači u praksi

**"Editorial, klinička, suzdržana."**

- **Editorial** = numerisane sekcije (01, 02, 03...), sideways vertikalne labele uz ivicu ekrana, veliki pozadinski brojevi kao watermark — kao stranica iz print magazina, ne kao standardni e-commerce grid
- **Klinička** = tanke horizontalne linije razdvajaju sadržaj umesto kartica sa senkama; podaci (doza, %NRV, cena) uvek u monospace fontu, poravnati kao tabela, ne ukrašeni
- **Suzdržana** = nema uzvičnika, nema "SUPER PONUDA!!!", nema izmišljenih brojeva/zvezdica dok ne postoje stvarni. Ton je Sie-forma na nemačkom, miran, direktan — brend koji poštuje inteligenciju kupca

---

## Šta se NIKAD ne koristi (no-list)

- ❌ Zaobljene "pilule" (pill-shaped) kao **tab dugmad sa punom pozadinom** kad su aktivna — koristi se numerisana lista sa gold linijom sa strane (naučeno iz stvarne greške u ovom projektu — prvi pokušaj formula switcher-a je izgledao generički dok se nije promenio u ovaj format). *Napomena: pilule kao **badževi na etiketi proizvoda** su dozvoljene i opisane u sekciji "Etiketa proizvoda" — to je drugi kontekst, tanki gold okvir bez pune pozadine.*
- ❌ Šarene dekorativne ikonice (limun, kristal, sunce i sl.) — uklonjene iz Hero-a, zamenjene realnom fotografijom proizvoda
- ❌ Gradijenti van definisanih (samo suptilni radial glow oko proizvoda je dozvoljen, ne "AI ljubičasto-roze" gradijenti)
- ❌ Izmišljene recenzije, zvezdice, brojevi kupaca dok ne postoje stvarni — Social Proof sekcija eksplicitno kaže "recenzije uskoro", ne popunjava se lažnim podacima
- ❌ Zdravstvene tvrdnje van EU Health Claims Regulation (nikad "leči", "sprečava", "zamenjuje lek") — samo odobrene formulacije (npr. "doprinosi normalnoj funkciji mišića")
- ❌ Engleski jezik za korisnički sadržaj — sajt je isključivo na nemačkom (Sie-forma)
- ❌ CSS-crtani "flat" prikazi proizvoda kad postoji mogućnost prave fotografije — proizvodi (bočica, kapsula) koriste fotorealistične asset-e, ne vektorske aproksimacije
- ❌ Uzvičnici u bilo kom korisničkom tekstu

---

## Etiketa proizvoda

Redosled odozgo nadole:
1. Seal logo mark (gold, tačan SVG iz koda)
2. **Dve male "pilule" (zaobljeni okviri, tanka gold linija) sa ključnim podacima:** naziv sastojka (npr. MAGNESIUM) i broj kapsula (npr. 60 Kapseln) — IBM Plex Mono, uppercase, sitno. Ovo omogućava kupcu da za sekundu vidi šta je i koliko ima.
3. SOLENE wordmark (Bodoni Moda, italic)
4. Tanka gold horizontalna linija
5. Puni naziv formule (Newsreader)
6. Doza i %NRV (IBM Plex Mono)

**Grundpreis (cena po kg/L) je zakonska obaveza u Nemačkoj** i mora stajati uz cenu svuda gde se proizvod prodaje — na sajtu, u katalogu, na TikTok Shop-u. Kupci u ovoj kategoriji aktivno porede cenu po kapsuli.

---

## Logo mark

Krug sa 4 kratke crtice (na 12/3/6/9 sati) i tačkom blago pomerenom udesno od centra (asimetrična, "kalibraciona" oznaka) — u gold boji. Postoji kao tačan SVG u kodu (`Seal` komponenta); svaka nova upotreba (npr. na etiketi proizvoda) treba da koristi taj isti SVG, ne AI-generisanu aproksimaciju.
