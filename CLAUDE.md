# Spanisch-Lernpfad Unterstufe – Projektnotizen

Selbstlern-Seite für Schüler:innen der Spanisch-Unterstufe (1. und 2. Lernjahr, 4 Wochenstunden, Lehrbuch „Caminos Austria“ Band 1 und Band 2), erstellt von Mag. Harald Schmidt (Gymnasium Sacré Coeur Pressbaum, privates, nichtkommerzielles Angebot). Eltern ohne Spanischkenntnisse sollen beim Üben und Abfragen helfen können (Eltern-Modus). Das Projekt ist **völlig getrennt** von den Projekten Deutsch-Lernpfad, Digitale Grundbildung und Textsortenatlas (nichts dort ändern, nichts gemeinsam bauen).

## Wichtig vorab
- **Fachliche Prüfung:** Alle Inhalte (Erklärungen, Beispiele, Übungen, Aussprachehinweise, Verbformen) sind von Claude erstellt und **müssen vor dem Einsatz von einer Spanisch-Lehrkraft fachlich geprüft werden** (Kolleg:innen, die Spanisch unterrichten). Prüfpunkte, bei denen ich mir besonders eine Rückmeldung wünsche: siehe „Prüfliste für die Spanisch-Lehrkraft“.
- **Urheberrecht:** Keine Buchtexte, Dialoge, Bilder oder vollständigen Vokabellisten aus „Caminos“. Alle Texte, Sätze, Dialoge und Aufgaben sind eigene, erfundene Beispiele. Wörter sind übliche Grundwortschatz-Wörter in kurzen eigenen Listen je Kapitel (`karten`), keine Abschrift der Buchlisten. Die Vokabeln aus dem Buch tippt das Kind selbst ein (Vokabeltrainer, nur `localStorage`).
- **Spanien-Spanisch** mit vosotros (zusammen mit ustedes für die höfliche Mehrzahl). Aussprache: c vor e/i und z wie englisches „th“. Wenn das Buch es anders hält, anpassen.
- **Reihenfolge:** (älterer Hinweis, jetzt erledigt: die Reihenfolge folgt dem Buch.)  Das Inhaltsverzeichnis des Buchs lag beim Bau noch nicht vor (die Lehrkraft schickt ein Foto). Die sechs Kapitel (Aussprache, Begrüßen/ser/llamarse, Zahlen/tener, Familie/Artikel/Plural/Adjektive, Schule/-ar-Verben/hay/estar, gustar/-er-/-ir-Verben/ir/hacer) folgen einem gängigen Aufbau des ersten Lernjahrs. Nach dem Foto: Reihenfolge, Titel und `caminos`-Feld (Hinweis auf die Buchlektion) in `quelle/teile/01-daten.js` anpassen, fehlende Themen als neue Kapitel ergänzen.

## Festlegungen der Lehrkraft (Dezember 2026)
- Band 1 (1. Lernjahr) und Band 2 (2. Lernjahr) von „Caminos Austria“; Lernen am **iPad und am Computer**.
- **Öffentlich** über GitHub Pages, **ohne Passwort**. Deshalb gibt es hier **keine Verschlüsselung und keine Freigabe-Codes** (anders als beim Deutsch-Lernpfad). Die Kapitel stehen im Klartext in `index.html`.
- Ein GitHub-Repo wird **erst nach Rückfrage** angelegt und die Seite **erst nach Rückfrage** veröffentlicht. Bis dahin nur lokales Git.

## Aufbau
- `quelle/app.template.html` – Gerüst (Kopfzeile, Fußtext, Platzhalter `/*SCHRIFTEN*/`, `/*STIL*/`, `/*TEILE-A*/`, `/*MODULE-DATEN*/`, `/*TEILE-B*/`), mit Content-Security-Policy (`default-src 'none'`, `connect-src 'none'`, Schriften nur `data:`): technisch keine externen Anfragen.
- `quelle/schriften.css` – Fira Sans und Ubuntu als `data:`-URLs (aus dem Deutsch-Lernpfad übernommen; enthalten á é í ó ú ü ñ ¿ ¡).
- `quelle/stil.css` – Gestaltung (blau wie die Schulhomepage, Kontrast geprüft, `prefers-reduced-motion`).
- `quelle/teile/01-daten.js` – `THEMEN` (Kapitel), Aufgaben-Kurzschreibweisen, `VERBEN` (Präsens mit Beispielsätzen). `02-text.js` – tolerante Prüfung (`pruefeAntwort`), Normalisierung. Beide laufen auch in Node.
- `quelle/module/<id>.js` – je Kapitel eine Datei. `quelle/teile/04…11` – Browser-Teile: Kern (Speicher, Vorlesen, Sonderzeichenleiste), Aufgaben-Engine, Avatar, Seiten, Vokabeln, Konjugieren, Eltern-Modus, Router.
- `bauen.mjs` – prüft Daten, Module und Prüfregeln in Node (`--pruefen`), setzt alles zu **`index.html`** im Projektordner zusammen (die gebaute Datei ist eingecheckt, damit GitHub Pages direkt aus dem Hauptordner arbeiten kann). Scheitert bei externen Adressen außer den Links der Datenschutzseite (GitHub, Datenschutzbehörde, Claude).
- Lokal testen: **nur aus einem Scratch-Ordner** (macOS-Python darf den Ordner „Dokumente“ nicht lesen): `index.html` dorthin kopieren, dort `python3 -m http.server`.

## Kapitel hinzufügen
1. Eintrag in `THEMEN` (`id`, `nr`, `titel`, `kurz`, `voraus`, `caminos`).
2. Datei `quelle/module/<id>.js` mit `Object.assign(THEMEN.find(...), { inhalt, merke, fehler, eltern, karten, pool })`. Pflicht (prüft `bauen.mjs`): mindestens 15 Aufgaben, alle Typen (Auswahl, Lücke, Zuordnen, Anklicken, Sortieren, Hören `H`, Diktat `D`), mindestens 8 Abfragekarten, `merke`, `fehler`, `eltern`.
3. `node bauen.mjs`, danach im Browser prüfen.
- Kurzschreibweisen: `A` Auswahl, `L` Lücke (Eingabe), `Z` Zuordnen, `K` Wörter anklicken (richtige mit `*Sternen*`, Wörter ohne Satzzeichen vor dem Stern), `S` Sortieren (`inline` für Wörter, `false` für ganze Sätze), `H` Hören und wählen, `D` Diktat. Bausteine für Texte: `E()` (Spanisch mit `lang="es"`), `V()` (Spanisch mit Lautsprecher-Knopf, optional anderer Sprechtext), `tab()`, `ul()`.
- Nicht `V()`/`E()`-Strings als Kind von `h()` übergeben (das wären Textknoten): in `{ html: … }` packen.
- Fortschritt: `localStorage`-Schlüssel `esp.v1` (Kapitel, Vokabelkarten, Konjugation, Eltern-Modus, Einstellungen, Avatar).

## Spanisch-Besonderheiten
- **Sonderzeichenleiste** (á é í ó ú ü ñ ¿ ¡ plus ⇧ für Großbuchstaben) unter jedem Eingabefeld (`sonderleiste`, `esFeld` in `04-kern.js`). Die Knöpfe nehmen dem Feld den Fokus nicht weg (`pointerdown`/`mousedown` mit `preventDefault`), sonst klappt am iPad die Tastatur zu.
- **Tolerante Prüfung:** `pruefeAntwort(eingabe, loesungen, cs, streng)`: Satzzeichen (auch ¿ ¡) und Groß-/Kleinschreibung zählen nicht. Fehlt nur ein Akzent (oder ist einer falsch gesetzt): „fast richtig“ = 0,5 Punkte; fehlt nur das ñ: ebenfalls „fast“. Bei deutschen Antworten (Vokabeltrainer) `streng = true`, dort zählen ü/ö/ä.
- **Vorlesen:** `speechSynthesis` mit lokalen spanischen Stimmen (`localService === true`), es-ES zuerst, normale Systemstimmen (z. B. „Mónica“) vor Spaß-Stimmen („Eddy (Spanisch (Spanien))“). Online-Stimmen (manche Browser) werden **bewusst nicht** benutzt (Datenschutz). Tempo normal 0,9, langsam 0,55 (`TEMPO_*`); 🐢-Knopf an jeder Aufgabe und Schalter „Immer langsam“ unter `#/vorlesen`. Fehlt eine Stimme, werden Hör-Aufgaben aus der Runde genommen und ein Hinweis zeigt, wie man eine installiert. **Keine Spracherkennung, kein Mikrofon** (die Aufnahme würde am iPad an Apple gehen).
- **Vokabeltrainer** (`#/vokabeln`): Karten `{ es, de, lekt, box, faellig, ok, fa }` in `prog.vokabeln`. Leitner-Fächer mit Abständen 0/1/3/7/14/30 Tage (`INTERVALL`). Richtig → Fach hoch; fast richtig → morgen wieder, Fach bleibt; falsch → Fach 0 und noch einmal am Ende der Runde. Antworten mit und ohne Artikel gelten, mehrere Bedeutungen mit `/ ; ,` trennen. Mehrfach-Eingabe („spanisch = deutsch“), Sicherung als Text `ESPV1:…` zum Mitnehmen auf ein anderes Gerät (kein Abgleich über das Internet).
- **Konjugationstrainer** (`#/konjugieren`): 65 Verbtabellen im Präsens und in weiteren Zeiten (`VERBEN`, gruppiert nach `zeit`), Tabelle mit hervorgehobener Endung, Vorlesen, Training mit Wiederholung je Verb und Person (`prog.konj`).
- **Eltern-Modus** (`#/eltern`): Abfragekarten aus den Kapiteln (`karten`) und den eigenen Vokabeln; „Ich lese Deutsch vor, mein Kind sagt es auf Spanisch“, „Ich spiele Spanisch ab, mein Kind übersetzt“ oder gemischt. Mit „Lösung zeigen“ erscheinen Spanisch, deutsche Übersetzung und Vorlesen; „Gewusst“/„Nochmal“, nicht Gewusstes kommt am Ende nochmal und wird für „nur schwierige Karten“ gemerkt (`prog.eltern.schwer`). Dazu Aussprache-Spickzettel (`#/eltern/aussprache`) und je Kapitel ein Elterntext (`eltern`).
- Avatar und Sterne wie im Deutsch-Lernpfad (★ ab 90 %, ★★ bei 100 %; **Reihenfolge der Optionen in `AV_FELDER` nie ändern**, nur hinten anhängen). Die Spiele („Zusatzlevel“) wurden nicht übernommen.

## Pflichtpunkte (Datenschutz und Barrierefreiheit)
Eingebettete Schriften · Kontrast mindestens 4,5 : 1 (Gelbtöne als Text `#6F4A00`) · ✓/✗/≈-Rückmeldung nicht nur über Farbe · Sprunglink „Zum Inhalt springen“ · Name nur freiwillig beim Avatar (kein Namensfeld sonst) · Seite `#/datenschutz` mit Offenlegung „Mag. Harald Schmidt, Pressbaum“ (`OFFENLEGUNG_ORT`) · Hinweis „mit Unterstützung von Claude“ im Fußtext · keine externen Anfragen (CSP, `bauen.mjs` prüft die Adressen).

## Prüfliste für die Spanisch-Lehrkraft
- Aussprache-Vereinfachungen (ll „ähnlich wie j“, s „immer scharf“, v wie b) und die Regel zu Betonung/Akzent.
- Begrüßungen: Tageszeiten für buenos días/buenas tardes (Grenze ungefähr Mittag bis Abend), `chao`, `encantado/-a`, `mucho gusto`.
- Zahlen: Schreibung 16–29 in einem Wort, ab 31 mit „y“; `uno` → `un` (`veintiún años`).
- `tener` beim Alter; `hay` gegenüber `estar` (vereinfachte Darstellung); `el agua` als Ausnahme.
- `mi/tu/su` ohne nuestro/vuestro (bewusst weggelassen), Adjektiv-Angleichung, Mehrzahlregeln.
- `gustar`: nur me/te/le (nos/os/les fehlen noch), `me encanta`.
- Wortschatz-Auswahl (Schule, Essen, Familie): passt er zu dem, was die Klasse tatsächlich hatte? Lehrbuchbegriffe im Buch weichen ggf. ab (z. B. „el boli“, „la mochila“).
- Alle Beispielsätze, Hör- und Diktat-Texte sowie die Konjugationstabellen (Formen und Beispielsätze in `VERBEN`).

## Stand und offene Punkte
- **Stand 16.12.2026:** Gerüst und 6 Kapitel (139 Aufgaben, 109 Abfragekarten, 17 Verben) lokal gebaut und im Browser geprüft (Desktop, iPad- und Handybreite, Vorlesen mit lokaler es-ES-Stimme). Nicht am echten iPad getestet.
- Inhaltsverzeichnis von „Caminos“ (Foto) abwarten, Reihenfolge und weitere Lektionen anpassen.
- Fachliche Prüfung durch eine Spanisch-Lehrkraft.
- GitHub-Repo und GitHub Pages: erst nach Rückfrage der Lehrkraft.
- Mögliche Erweiterungen: nos/os/les bei gustar, Uhrzeit, Wochentage und Monate, Wetter, Zusatzspiele, Druckansicht der Abfragekarten.
- Commits enden mit der Zeile `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Stand 16.12.2026 (alle vier Lernjahre fertig)
- **Veröffentlicht:** Repo https://github.com/schmidh2/spanisch-unterstufe-lernpfad (öffentlich), Seite https://schmidh2.github.io/spanisch-unterstufe-lernpfad/ (GitHub Pages, Branch `main`, Ordner `/`). Nach jeder Änderung `node bauen.mjs`, committen, pushen. Commits mit der anonymen GitHub-Adresse (nie die private E-Mail), keine Angaben zu Kindern oder Familie in Repo und Seite. Lizenz für eigene Inhalte noch offen (siehe `THIRD-PARTY-NOTICES.md`).
- **40 Kapitel (es0 bis es39)**, nach den 9 Lektionen von „Caminos Austria“, Band 1 gegliedert (`LERNJAHRE` in `01-daten.js` heißt historisch so, ist aber die Lektionsliste; `jahr` = Lektionsnummer, 10 = „Danach: über Band 1 hinaus“; `CAMINOS` gibt den Buchhinweis je Kapitel). 919 Aufgaben, 744 Abfragekarten, 65 Verbtabellen.
- **Browser geprüft** (Desktop und 375 px Breite, keine Konsolenfehler, kein Überlauf): alle Aufgaben aller Kapitel mit der richtigen Lösung durchgespielt (Punktzahl 1, Akzent-Toleranz 0,5, keine doppelten Optionen oder Sortierteile), Startseite, Konjugationstrainer mit Zeiten. Nicht am echten iPad getestet.
- **Konjugationstrainer mit Zeiten:** `VERBEN` hat `zeit` (Presente, Perfecto, Indefinido, Imperfecto, Futuro, Condicional, Subjuntivo) und `id` (Präsens = Infinitiv, sonst `inf|Zeit`; so bleibt der alte Fortschritt `prog.konj` gültig). Neue Tabellen werden in `01-daten.js` angehängt (`bauen.mjs` prüft, dass jeder Beispielsatz die Form enthält). Der Imperativ ist nicht im Trainer (andere Personen).
- **Buch:** Caminos Austria Band 1 (Digi4School), Inhaltsverzeichnis liegt vor. Die ausführliche Themenübersicht steht **nicht** im Repo (Urheberrecht), sondern nur im Notizordner der Sitzung (`caminos-band1-inhalt.md`). Im Repo stehen nur Lektionsnummer, Titel und Seite.
- **Alle Themen der 9 Lektionen sind abgedeckt** (Stand 16.12.2026). Nachgetragene Kapitel: es27 (L1 Fragewörter, Zahlen 0–10, Berufe), es28 (L4 Lebensmittel und Mengen), es29 (L4 Restaurant, pedir), es30 (L5 Me queda bien), es31 (L6 Schule und Hausarbeit), es32–es34 (L7 Verwandte/conocer, Familie heute/que/donde, Aussehen und Charakter), es35–es37 (L8 Verabreden/conmigo, Gerundio und Ordnungszahlen, Freizeit/saber/poder), es38–es39 (L9 Reise und Hotel/lo que, Himmelsrichtungen/Wetterbericht/Zeitmarker). Die Abdeckung beruht auf dem Inhaltsverzeichnis, nicht auf den Buchseiten: Die Lehrkraft sollte prüfen, ob Wortschatz und Reihenfolge zur Klasse passen. Neue Kapitel: Eintrag in `THEMEN` (Reihenfolge, `jahr`), `CAMINOS`, `voraus`, Modul schreiben.
- Welche Lektion die Klasse gerade durchnimmt, ist noch nicht bekannt. Die Kapitel es27–es39 sind per Skript (Lösungen, Optionen, Zuordnungen, Klick- und Sortieraufgaben) und mit einer Probe auf 375 px Breite geprüft, aber nicht alle Aufgaben einzeln im Browser durchgespielt.

## Prüfliste für die Spanisch-Lehrkraft (Kapitel 6 bis 26 zusätzlich)
- es6: Uhrzeit (`Es la una` / `Son las …`, `menos cuarto`), `de la mañana/tarde/noche` (und im Text `por la mañana`), Datum mit `el + Zahl + de`.
- es7: Ortswörter, `del`, estar gegenüber hay; es8: Farben nach dem Nomen und Angleichung (`naranja`, `rosa` unveränderlich), `llevar`.
- es9–es11: reflexive Verben, Stammwechsel (auch `jugar`, `acostarse`), `quería` als höfliche Form, `quedar`.
- es12–es14: Wegbeschreibung (Imperativ `sigue/gira` schon vor dem Imperativ-Kapitel), Zahlen ab 100, `este/ese/aquel`, Wetter, ser/estar/hay-Tabelle.
- es15–es17: Perfecto (Partizipien), Indefinido (Endungen, Rechtschreibung bei yo, unregelmäßige Stämme, `ser/ir`).
- es18: Objektpronomen (nur Grundregeln, `se lo` nur erwähnt), Stellung am Infinitiv.
- es19–es20: `ir a`, Vergleiche inkl. `mayor/menor`, Superlativ mit `de`.
- es21–es22: Imperfecto, Abgrenzung Indefinido/Imperfecto (Film-Vergleich).
- es23: Imperativ (tú, vosotros auf -d, verneint mit Subjuntivo-Formen, Pronomen), höfliche Form kurz.
- es24–es25: Futuro und Condicional (unregelmäßige Stämme), Subjuntivo nur als „erster Einblick“ (Bildung, Auslöser, feste Wendungen), Si-Satz nur gestreift.
- es26: Körperteile, `doler`, Ratschläge. Ist der Umfang für die jeweilige Klassenstufe passend (Kapitel 15–26 sind eher Mittelstufe)?
- Verbtabellen aller Zeiten und deren Beispielsätze in `VERBEN`.

## Offene Punkte
- Foto des Caminos-Inhaltsverzeichnisses: Reihenfolge, Titel und `caminos`-Feld anpassen, Lernjahre ggf. neu zuordnen; Kapitel, die nicht ins Buch passen, entfernen oder umstellen.
- Fachliche Prüfung durch eine Spanisch-Lehrkraft; Test am echten iPad.
- GitHub-Repo und GitHub Pages: **erst nach Rückfrage** der Lehrkraft.
- Mögliche Erweiterungen: nos/os/les bei gustar, Zusatzspiele, Druckansicht der Abfragekarten, Imperativ im Trainer.

## Stand 17.12.2026: Band 2 (zweites Lernjahr) ergänzt
- **64 Kapitel (es0 bis es63)**, 1517 Aufgaben, 1213 Abfragekarten, 71 Verbtabellen. Band 1 = Lektionen 1 bis 9 (`LERNJAHRE` 1 bis 9), **Band 2 = Unidades 1 bis 9 (`LERNJAHRE` 11 bis 19)**. Die Startseite trennt beides mit den Überschriften „Band 1 · erstes Lernjahr“ und „Band 2 · zweites Lernjahr“ (`.bandtitel`).
- **Quelle der Band-2-Reihenfolge:** Die Unidades und ihre Grammatik- und Wortschatz-Schwerpunkte stammen aus der öffentlich abrufbaren Jahresplanung des Verlags (Vorschlag zu „Caminos Austria 2“, HAK) sowie den Themenkreisen für die mündliche Reifeprüfung. Das **echte Inhaltsverzeichnis von Band 2 und die Buchseiten liegen nicht vor**: Das `caminos`-Feld nennt daher nur „Band 2, Unidad N“, keine Seiten. Wenn die Lehrkraft ein Foto des Inhaltsverzeichnisses schickt: Reihenfolge und Titel prüfen, ggf. Kapitel umstellen.
- **Die „Rincón profesional“-Abschnitte (A, B, C: Büro, Firma, Beschwerdebrief im Beruf) und die „Evalúa tus competencias“-Seiten sind absichtlich nicht nachgebaut**, weil sie berufsbezogen (BHS) sind. Die Themen Arbeit, Bewerbung und Beschwerde stehen aber in es49 und es52.
- Die früheren Kapitel „Danach“ wurden in Band 2 einsortiert: es21 und es22 (Imperfecto) in Unidad 1, es26 und es23 (Körper, Imperativ) in Unidad 3, es24 (Futuro und Condicional) in Unidad 6, es25 (Subjuntivo) in Unidad 8. Neu sind es40 bis es63 (24 Kapitel).
- Neu im Trainer: Plusquamperfekt (`zeit: "Plusquamperfekt"`, 6 Verben). `ZEITEN` in `01-daten.js` enthält die neue Zeit.
- **Geprüft:** `node bauen.mjs` (bestanden), Skript über alle 598 neuen Aufgaben (alle Lücken-Lösungen werden als richtig gewertet, keine doppelten Optionen oder Sortierteile, Zuordnungsindizes gültig, Klick-Wörter ohne Satzzeichen), Startseite und alle Kapitel- und Übungsrouten bei 375 px ohne Überlauf und ohne Konsolenfehler. **Nicht geprüft:** jede Aufgabe einzeln im Browser durchgespielt, Test am echten iPad, fachliche Prüfung durch eine Spanisch-Lehrkraft.
- **Prüfpunkte für die Lehrkraft in Band 2:** Wohnungsanzeige (el piso, el salón, la habitación), Präpositionen und betonte Possessiva (es41), -ísimo und desde / hace / desde hace (es43), Verbgruppen (es45), ir / venir („¡Voy!“), Fragewörter und Condicional (es47), Pronomenkombination und `se lo` (es48), verneinter Imperativ (es50), Partizip als Adjektiv (es51), por / para (es53), Indefinitpronomen (es56), Plusquamperfekt (es57), Wünsche mit Subjuntivo und `ojalá` (es58), Konnektoren und `aunque` (es59), Feste (Fakten zu Nochevieja, Reyes, Fallas, Día de los Muertos in es60), Ausrufe und regionale Unterschiede (¡Vale! in Spanien, es62), falsche Freunde (es63). Der Wortschatz ist eigener Grundwortschatz und deckt sich vermutlich nicht mit dem Buch.
- **Verbtabellen, Spalte „Deutsch“ (17.12.2026):** Sie zeigt jetzt die deutsche Verbform mit Pronomen („ich spreche, du sprichst, er / sie / Sie spricht …“), nicht nur das Pronomen. Die Formen stehen in `DE_VERB` (`01-daten.js`), `deutscheFormen(v)` bildet daraus Presente, Perfecto (Perfekt), Plusquamperfekt, Indefinido und Imperfecto (beide Präteritum, mit Hinweis „nur Orientierung“), Futuro („werde …“), Condicional („würde …“) und Subjuntivo („dass ich …“). `bauen.mjs` meldet einen Fehler, wenn für ein neues Verb in `VERBEN` die deutschen Formen fehlen: dann in `DE_VERB` ergänzen. Auch die Frage im Konjugationstraining zeigt die deutsche Form.
- **Lernspiel (17.12.2026):** Wer in einer Übungsrunde 100 % erreicht, schaltet für dieses Kapitel ein Lernspiel frei (gilt für jedes Kapitel mit mindestens 8 Abfragekarten, also Band 1 und Band 2). Es läuft `SPIEL_MINUTEN` = 4 Minuten ab dem Druck auf „Spiel starten“ und hält nicht an; das Freischalten bleibt 24 Stunden bereit (`SPIEL_FREI_STUNDEN`). Drei Spiele aus den Karten des Kapitels (immer themengleich): Memory, Blitz (Übersetzen hin und zurück), Buchstabensalat (nur Kapitel mit genug einzelnen Wörtern). Code: `quelle/teile/07b-spiel.js`, Route `#/spiel/<id>`, Status in `prog.spiele`, Bestwerte in `prog.spielBest` (localStorage). Die Zeit ist nur eine Spielzeit-Begrenzung im Browser, kein Schutz (Neuladen mit gelöschtem Speicher setzt sie zurück). Browser-Test mit allen drei Spielen in Kapitel es3 bei 375 px; nicht jedes Kapitel einzeln.
- **Fehler „undefined“ beim Vorlesen (behoben 17.12.2026):** Lautsprecher-Knöpfe mit der Klasse `spk` und eigenem `onclick` (Wörtertabellen, Vokabeln, Konjugation, Eltern-Modus) lösten zusätzlich den allgemeinen Klick-Handler aus, der `data-sp` las (dort leer) und „undefined“ sprach. Jetzt reagiert der Handler nur auf Knöpfe mit `data-sp`, und `sprich()` ignoriert leere Texte. Neue Sprechknöpfe: entweder `data-sp` (Knöpfe im Text) oder `onclick`, nicht beides.

