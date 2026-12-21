# Podiumquiz

Live quiz: twee teams op het podium (ROOD en GROEN). Het publiek speelt mee via de telefoon en is ook ingedeeld bij ROOD of GROEN. De punten lopen door over alle rondes.

| Pagina | Adres | Voor wie |
|---|---|---|
| Telefoon | `/` | Publiek (via de QR-code) |
| Groot scherm | `/screen` | Beamer/LED-wand. **Eén keer klikken** bij openen (zet geluid aan + schermvullend) |
| Quizmaster | `/host` | Jij: bediening, rondes wisselen, vragen/gebeurtenissen invoeren, instellingen |
| Commissaris | `/commissaris` | Scheidsrechter (telefoon of tablet): plaatsingen invoeren en punten toekennen |

Bovenin het Spel-tabblad wissel je tussen **Ronde 1 · Quiz**, **Ronde 2 · Tijdlijn** en **Ronde 3 · Woorden**. De grote knop (of **spatie**) zet steeds de volgende stap.

## Huisstijl

Alle pagina's gebruiken de huisstijl van het Nieuwjaarsfeest · 30 jaar GGZ Friesland (`public/brand.css`).

- **Kleuren:**
  - donkerblauw #1C5B7A;
  - blauw #007CB2;
  - geel #FBB81B;
  - groen #149A3C (team GROEN);
  - rood #E5251E (team ROOD).
- **Lettertypes:** Baloo voor koppen en grote cijfers, Barlow Semi Condensed voor tekst. Beide staan lokaal in `public/fonts`, dus er is geen internet nodig voor de letters. Beide hebben de SIL Open Font License.
- **Beeld:** het logo en de "friemels" staan in `public/brand`. Het friemelpatroon is één masker, en de kleur komt uit CSS (`.friemels` met `--f-kleur`).

## Vóór de show · boodschap voor de collega van de toekomst

Wie de QR-code scant, krijgt eerst een vraag: *Wat wil jij meegeven aan een GGZ collega die over 30 jaar bij ons komt werken?* De tekst pas je aan bij Instellingen.

- Na **OK** wordt de boodschap bewaard (maximaal 600 tekens), en pas dan krijgt iemand een team.
- **Overslaan** kan, tenzij je dat bij Instellingen uitzet. Bij Instellingen kun je de vraag ook helemaal uitzetten.
- Het groot scherm telt mee in de lobby: "💛 142 boodschappen voor de collega van 2057".

**Voice-over** (tab "Voice-over" bij de quizmaster):
- Zodra je ronde 1 start, schrijft de Claude API van Anthropic er automatisch een emotionele voice-overtekst van, van zo'n 150 tot 230 woorden: de stem van de zaal ("wij"), gericht aan de collega van straks ("jij").
- Namen en ongepaste boodschappen laat de AI weg, maar **lees de tekst altijd zelf na**.
- Je kunt boodschappen verwijderen en de tekst opnieuw laten schrijven. Je ziet ook hoeveel boodschappen er nieuw zijn sinds de laatste versie.
- **Leesmodus** toont de tekst groot en schermvullend op je tablet, met A−/A+ om de lettergrootte te kiezen.

**Nodig:** de omgevingsvariabele `ANTHROPIC_API_KEY` (een API-sleutel van console.anthropic.com).
- Het model is standaard `claude-sonnet-5-5`. Je kiest een ander model met `ANTHROPIC_MODEL`.
- Zonder sleutel werkt alles, behalve het schrijven van de voice-over.

**Privacy:** de boodschappen gaan naar de Claude API van Anthropic, buiten de organisatie. Leg dit vooraf voor aan de privacyfunctionaris. Op de telefoon staat dat boodschappen anoniem zijn en dat mensen geen namen van collega's of cliënten moeten noemen. Na de generale repetitie: "Alle boodschappen wissen".

## Ronde 1 · Quiz

1. **Foto/video**: verschijnt op het scherm. Telefoons zeggen "kijk naar het scherm".
2. **Antwoorden**: één per klik. Met de vier vakjes A/B/C/D onder de grote knop zet je elk antwoord los in beeld, in elke volgorde (nog een keer klikken haalt het weg). De grote knop toont steeds het eerstvolgende verborgen antwoord. Eerst A, dan B, C en D, op het scherm en de telefoons, nog niet klikbaar. Met "Toon alle antwoorden" komen ze in één keer. Dit werkt hetzelfde voor stellingen.
3. **Aftellen + muziek**: het publiek stemt en kan wisselen tot de tijd om is.
4. **Stemmen dicht**: gong en "Borden omhoog!". De podiumteams tonen hun letter.
5. **Onthullen** gaat in drie klikken: (1) het goede antwoord licht op tussen de antwoorden; (2) per team verschijnen lege grafieken met grijze, pulserende staven; (3) de staven schuiven naar hun echte hoogte, daarna verschijnen de percentages en de publieksbonus. De telefoons tonen de bonus pas na stap 3. Stellingen onthullen nog in één keer.
6. **Podiumpunten**: ROOD goed / GROEN goed (+1). Klik jij of de Commissaris.

**Meerdere foto's of video's per vraag (slides):** in het beheer voeg je per vraag één of meer foto's of video's toe. Je kunt meerdere bestanden tegelijk selecteren. Met ↑↓ zet je de slides op volgorde en met ✕ haal je er een weg.

**Tekstslides (placeholders):** met **+ Tekstslide (placeholder)** voeg je een slide met alleen tekst toe, bijvoorbeeld "Hier komt nog een video van Dini". Je typt de tekst direct in het vakje. Op het grote scherm staat die tekst groot op de feestelijke achtergrond. Een tekstslide werkt verder als elke andere slide: verschuiven met ↑↓, vóór/ná de antwoorden, verwijderen met ✕. Later vervang je hem door de echte video.
- Tijdens het spel loopt de grote knop eerst door de slides ("Volgende slide 2/3") en toont daarna pas de antwoorden.
- Met ← → of de knoppen "Vorige/Volgende slide" blader je vrij, ook nog als de antwoorden of het aftellen in beeld zijn.
- Op het grote scherm laten stipjes zien hoeveel slides er zijn.
- **Vóór of ná de antwoorden:** met de knop onder een slide kies je wanneer hij komt. Slides met "Ná de antwoorden" verschijnen nadat het stemmen dicht is en vóór de uitslag. Daar kun je bijvoorbeeld de oplossing laten zien. Volgorde: slides vóór → antwoorden → aftellen → stemmen dicht → slides ná → uitslag.
- Foto's en video's vullen het scherm zo groot mogelijk. Past de verhouding niet, dan zie je ernaast de friemel-achtergrond.
- Tijdens het spel staan er geen vraagnummers en geen totaalstand op het grote scherm. Klik op het rode of groene vak bij Punten (of druk **S**) en de tussenstand komt als laag over het grote scherm. Over de puntenvakken verschijnt dan **Stand verbergen**; één klik daarop haalt hem weer weg. Zolang de stand in beeld is, zijn de −1/+1-knoppen afgedekt. De vraag eronder blijft staan. De grote knop haalt de stand ook automatisch weg.
- **Logo op groot scherm** (grote knop rechts, onder de punten, of de toets **L**): zet in elke ronde een rustig beeld met het logo over het grote scherm. Nog een keer klikken haalt het weg; de grote knop haalt het ook automatisch weg.
- **Bovenbalk** (titel, tabbladen Vragen/Tijdlijn/Woorden/Voice-over/Instellingen en de verbindingsstatus) is standaard verborgen. Met **⚙ Beheer** haal je hem terug, met **✕ Balk verbergen** gaat hij weer weg. De browser onthoudt je keuze. Is het grote scherm of de server niet verbonden, dan staat er een rode melding naast de knop.

**Volgorde slepen:** pak een vraag (of een tijdlijngebeurtenis) bij ⠿ en sleep hem naar zijn nieuwe plek. Dat werkt met muis en met aanraken. Daarna op Opslaan klikken.

Per vraag kies je in het beheer de vorm: **Eén goed antwoord (ABCD)** of **Stellingen (meerdere waar)**.

### Vorm: stellingen

- Je geeft een **onderwerp** op (groot in beeld, optioneel met foto of video) en vier stellingen. Bij elke stelling vink je aan of hij waar is.
- Het publiek tikt op de telefoon **álle** stellingen aan die het waar vindt. Tot de tijd om is kan het nog wisselen.
- **Podiumteam:** +1 voor elke aangewezen ware stelling, −1 voor elke aangewezen onware stelling. Minimaal 0. Een niet-aangewezen stelling telt niet.
  - De Commissaris (of jij) tikt per team de letters aan die omhoog gingen. Dat mag al vóór het onthullen. De punten tellen pas mee na het onthullen, zodat het scorebord niets verraadt.
- **Publiek:** per stemmer telt het systeem goed min fout. Wie daarmee **boven 0** uitkomt, telt mee. Het team met het **hoogste percentage stemmers boven 0** krijgt +1. Een verschil in opkomst tussen de teams speelt zo geen rol.
  - Bij een gelijk percentage krijgen beide teams de punt.
  - Komt niemand boven 0, dan krijgt geen enkel team hem.
  - Het minimum aantal stemmers uit Instellingen geldt ook hier.
- Na het onthullen staat bij elke stelling op het scherm:
  - WAAR of NIET WAAR;
  - 🎤 welk podiumteam de stelling koos;
  - 👥 welk deel van het publiek per team de stelling waar vond.
- **Let op:** als 3 of 4 stellingen waar zijn, loont het om alles aan te vinken. Het beheer waarschuwt daarvoor. Mik op ongeveer 2 waar en 2 niet waar.

## Ronde 2 · Tijdlijn

De tijdlijn begint met alleen het referentiejaar. De gebeurtenissen worden om en om gespeeld: de eerste door het team dat begint (Instellingen), de tweede door het andere team, enzovoort.

1. **Quizmaster: toon gebeurtenis.** De titel verschijnt zonder jaartal. Het publiek kiest op de telefoon een vak op de tijdlijn ("Vóór 2011", "Tussen 2005 en 2011", …).
2. **Commissaris: plaatsing.** Hij tikt het vak aan dat het actieve team kiest. **Op dat moment sluit de stemming van het publiek**, zodat niemand de keuze van het team kan overnemen.
3. **Commissaris: claim of pas.** Het andere team claimt een ander vak, of past.
4. **Quizmaster: toon publiek.** Boven elk vak verschijnt hoe ROOD en GROEN in de zaal stemden.
5. **Quizmaster: onthul jaartal.** Het juiste vak licht op.
6. **Commissaris: punten toekennen.** Het systeem rekent voor, de Commissaris bevestigt. De gebeurtenis krijgt zijn vaste plek op de tijdlijn.

**Puntentelling per gebeurtenis:**
- Team aan de beurt plaatst goed: **+1**.
- Ander team claimt terecht: **+2**. Claimt het onterecht: **−1**. Ook als het team aan de beurt óók fout zat.
- Passen: 0.
- Publieksbonus: zie hieronder.

**Archivaris:** geef een gebeurtenis een naam, een kort verhaal en/of een videofragment mee. De quizmaster opent en sluit dat met de knop 📜 Archivaris, op elk moment tijdens die gebeurtenis, ook nadat de punten zijn toegekend.

**Jaartallen:** twee gebeurtenissen mogen niet in hetzelfde jaar vallen, en geen gebeurtenis in het referentiejaar zelf. Het beheerscherm waarschuwt daarvoor.

**Iets fout ingevoerd?**
- Zolang het jaartal nog niet onthuld is, tikt de Commissaris gewoon het juiste vak aan.
- Daarna kan hij "Deze gebeurtenis opnieuw doen" kiezen, of de stand corrigeren met +1/−1.

## Ronde 3 · Woorden omschrijven

Wie de microfoonbal vangt, omschrijft het woord op het scherm. Beide teams roepen vrij. De klok loopt standaard 5 minuten; dat stel je in bij "Woorden ronde 3".

**Volgorde voor de quizmaster** (grote knop of spatie):
1. Naar ronde 3: het scherm toont de spelregels.
2. **Start klok**: het eerste woord verschijnt.
   - Met dezelfde knop pauzeer je en hervat je de klok, bijvoorbeeld als de bal kwijt is.
   - Tijdens een pauze is het woord verborgen.
3. Na de tijd staat "TIJD!" op het scherm, met een gong.
4. **Toon collage**: alle geraden woorden verschijnen als papieren vellen, terwijl de Archivaris zijn monoloog houdt.
5. **Start slotvideo**: de videomontage speelt schermvullend met geluid.

**Commissaris** (`/commissaris`), met drie grote knoppen:
- **ROOD raadt het** of **GROEN raadt het**: +1, en meteen het volgende woord.
- **Overslaan**: geen punt, het woord komt niet in de collage.
- **↶ Ongedaan**: draait de laatste tik terug, ook nadat de tijd om is.

Een dubbele tik telt maar één keer. Het systeem accepteert alleen een tik voor het woord dat op dat moment op het scherm stond.

**Beheer** (tab "Woorden ronde 3"):
- Je voert één woord per regel in, in speelvolgorde. Het beheer waarschuwt als je te weinig woorden hebt of als een woord dubbel staat.
- Je uploadt hier de slotvideo.
- **Vellen printen** maakt per woord een A4 liggend in groot markerlettertype, genummerd in speelvolgorde. De Archivaris pakt steeds het volgende vel en legt een overgeslagen woord weg.

**Let op:**
- Het woord staat alleen op het grote scherm en op de pagina's van de quizmaster en de Commissaris. Telefoons tonen het niet.
- Zorg dat er geen monitor of terugkijkscherm richting het podium het woord laat zien.
- Houd de tablet van de Commissaris weg van de teams.

## Ronde 4 · Thema's in de stem van de zaal

De teams voorspellen welke thema's in de voice-over zitten. De zaal doet hier niet mee.

**Volgorde voor de quizmaster** (grote knop of spatie):
1. **Toon de thema's.** De tien thema's staan op het scherm. De teams overleggen en kiezen er drie. De Commissaris tikt per team de drie keuzes in (maximaal 3 per team). Het scherm toont de keuzes nog niet.
2. **Keuzes vastleggen en tonen.** De keuzes verschijnen op het scherm. Corrigeren kan nog tot het voorlezen begint.
3. **Start voorlezen.** Het scherm dimt naar "De stem van de zaal". Een voorlezer leest de tekst live voor, vanaf de leesmodus.
   - Jij tikt **Onthul** bij een thema zodra het klinkt. Het thema licht goud op en elk team dat het koos, krijgt **+3**.
   - Een onthulling draai je terug met ↶.
4. **Slotzin.** De slotzin staat groot op het scherm en op alle telefoons ("Lees hardop mee"). De zaal spreekt hem samen uit.
5. Naar de stand.

**Welke thema's zitten erin?** Dat bepaal jij. Na het lezen van de tekst vink je ze aan op het Spel-tabblad.
- De lijst laat bij elk thema zien of het woord letterlijk in de tekst voorkomt (📝).
- In de leesmodus staan de aangevinkte thema's goud gemarkeerd, zodat je weet wanneer je moet onthullen.
- Houd het bij 3 à 4 thema's. Bij meer is het voor de teams bijna niet mis te gokken, en dan waarschuwt het systeem.

**Slotzin:** de AI schrijft hem mee met de voice-over. Op het tabblad Voice-over pas je de slotzin en de tekst zelf aan.

**Thema's aanpassen:** op het tabblad Voice-over, in de kaart "Thema's ronde 4".

## Publieksbonus (ronde 1 en 2)

- **+1** voor het team waarvan het publiek het **hoogste percentage goed** had.
- Bij een gelijk percentage krijgen beide teams de bonus.
- Bij 0% goed krijgt niemand hem.
- Een team met minder stemmen dan het minimum (Instellingen, standaard 3) doet niet mee.

## Teams

Nieuwe spelers worden om en om ingedeeld, steeds bij het kleinste team. De telefoon onthoudt het team, ook na herladen of een haperende verbinding.

## Online zetten (GitHub + Render)

1. Zet deze map in een (private) GitHub-repo. `node_modules` en `data` gaan er niet in; zie `.gitignore`.
2. Kies in Render **New → Web Service** en koppel de repo.
   - Build command: `npm install`
   - Start command: `npm start`
   - Instance type: **minimaal Starter**. Het gratis abonnement valt in slaap en houdt 300 verbindingen niet goed vast.
3. Zet bij **Environment** de volgende variabelen:
   - `ADMIN_PASSWORD`: wachtwoord voor de quizmaster.
   - `COMMISSARIS_PASSWORD`: optioneel, een eigen wachtwoord voor de Commissaris. Zonder deze variabele gebruikt de Commissaris het quizmaster-wachtwoord.
   - `DATA_DIR`: `/var/data`
   - `ANTHROPIC_API_KEY`: voor de voice-over (zie hierboven).
4. Voeg bij **Disks** een schijf toe met mount path `/var/data` (1 GB is genoeg).
   **Zonder schijf ben je bij elke herstart je vragen, gebeurtenissen en media kwijt.**
5. Zet het aantal instances op **1**. De spelstatus staat in het geheugen van de server.

Elke push naar GitHub zet Render automatisch live. Dat herstart de server: alle inhoud blijft bewaard, maar een ronde die op dat moment loopt breekt af. **Zet niets live op de avond zelf.**

## Voor de avond

- **Test in de zaal met echte telefoons, op het internet van de zaal.** Dat internet is het grootste risico, niet de server.
- **Belastingstest** tegen de online versie (wist daarna scores en spelers):
  ```
  npm install
  node test/loadtest.js https://jouw-quiz.onrender.com 300 JOUWWACHTWOORD
  ```
- Houd video's klein: 1080p MP4 (H.264), liefst onder 50 MB.
- Aftelmuziek voor ronde 1: standaard speelt de meegeleverde aftelmuziek (public/audio/aftelmuziek.mp3). Het aftellen duurt dan vast 20 seconden, precies tot de slotklap; daarna klinkt de muziek uit, zonder gong. Wil je andere muziek, upload dan een mp3 bij Instellingen (die start dan gewoon bij de start van het aftellen); met Verwijderen ga je terug naar de standaard. Zorg dat je de rechten hebt.
- Geluiden: public/audio/goed.mp3 klinkt op het grote scherm zodra het goede antwoord (ABCD) wordt onthuld. public/audio/buzzer.mp3 staat klaar voor later.
- Na de generale repetitie: **Scores wissen**. Dat maakt ook de tijdlijn leeg. Klik ook **Spelers opnieuw indelen** als er testtelefoons meededen.

## Lokaal draaien

```
npm install
npm start
```
Open daarna http://localhost:3000/host. Telefoons kunnen alleen meedoen als ze op hetzelfde netwerk zitten. Gebruik dan het IP-adres van je laptop en vul dat in bij Instellingen → Adres in de QR-code.
