# CLAUDE.md – Podiumquiz 30 jaar GGZ Friesland

Context voor Claude-sessies die aan dit project werken. De gebruikershandleiding staat in README.md.

## Over het project
- Live podiumquiz voor het Nieuwjaarsfeest · 30 jaar GGZ Friesland, **21 januari 2027**. Foppe is quizmaster.
- Twee podiumteams ROOD en GROEN; ~300 mensen in de zaal doen mee via hun telefoon (QR → automatisch ROOD/GROEN).
- Vier rondes: 1 Quiz (ABCD of stellingen, met slides), 2 Tijdlijn, 3 Woorden, 4 Thema's (voice-over uit de boodschappen van de zaal, via de Claude API).
- Hosting: GitHub `foppeveen/ggz-quiz` (privé) → Render Blueprint (`render.yaml`, service "podiumquiz", Starter, schijf op /var/data, 1 instance). **Elke push naar main wordt automatisch live gezet** (herstart; inhoud op de schijf blijft).

## Werkafspraken met Foppe
- Altijd in het Nederlands, compact, opbouwend kritisch; geen wollige zinnen.
- **Niet pushen zonder akkoord.** Committen mag; vraag daarna expliciet of het live mag.
- Na elke wijziging testen (zie hieronder) en kort melden wat er veranderd is en wat het effect is in de zaal.
- Teksten in de app en code-commentaar in het Nederlands.

## Techniek
- Node.js + Express + Socket.IO in één bestand: `server.js`. State in geheugen + JSON-bestanden in `DATA_DIR` (questions, timeline, words, themes, settings, state, messages, summary). Uploads in `DATA_DIR/media`, geserveerd op `/media`.
- Pagina's (alles inline HTML/CSS/JS, geen build-stap):
  - `public/index.html` – telefoon van het publiek
  - `public/screen.html` – groot scherm (`/screen`)
  - `public/host.html` – quizmaster + beheer (`/host`)
  - `public/commissaris.html` – Commissaris (`/commissaris`)
  - `public/brand.css`, `public/fonts/`, `public/brand/` – huisstijl (Baloo + Barlow Semi Condensed, friemels als CSS-mask)
  - `public/audio/` – aftelmuziek.mp3 (slotklap op 20,0 s), goed.mp3, buzzer.mp3
- Env: `ADMIN_PASSWORD`, `COMMISSARIS_PASSWORD` (optioneel), `DATA_DIR`, `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL`.
- Huisstijlkleuren: navy #1c5b7a, blauw #007cb2, geel #fbb81b, rood #e5251e (ROOD), groen #149a3c (GROEN).

## Ronde 1 – belangrijkste logica (server.js)
- Fases: media → answers → countdown → closed → (after) → reveal.
- Slides per vraag: foto, video of tekst-placeholder (`{type:'text', text}`), elk met vlag `after` (ná de antwoorden).
- Antwoorden één voor één: `game.shownAns`; quizmaster heeft vakjes A/B/C/D (actie `showAnswer`).
- Onthullen ABCD in 3 stappen: `game.revealStep` 0 = goede antwoord (+ goed.mp3), 1 = lege pulserende grafieken, 2 = echte stemmen + publieksbonus.
- Aftellen: met standaardmuziek vast 20 s (tot de slotklap); met eigen upload geldt de instelling.
- Overlays op het groot scherm: `showLogo` (z-index 45) en `showScores` (z-index 50, altijd bovenop). De grote knop haalt beide weg.

## Testen (lokaal)
```bash
DATA_DIR=/tmp/pq PORT=3456 ADMIN_PASSWORD=quizmaster node server.js
curl -X POST -H 'x-admin-password: quizmaster' localhost:3456/api/admin/demo   # demo-inhoud laden
node test/loadtest.js http://localhost:3456 300 quizmaster                     # 300 telefoons
```
- UI-tests met Playwright (Chromium). Let op: de quizmaster-bovenbalk is standaard verborgen; zet in tests `localStorage.setItem('pq-bar','1')` om tabbladen te kunnen klikken. De grote knop heeft een klikvergrendeling van 600 ms.

## Open punten
- Ronde 4: hoe verdient het publiek punten? (nog niet gekozen/gebouwd)
- Stellingen: onthullen nog in één keer (ABCD gaat in stappen).
- Buzzer-geluid nog nergens gekoppeld.
- Vóór de show: ANTHROPIC_API_KEY in Render, privacycheck boodschappen, generale repetitie, locatietest, daarna niets meer wijzigen.
