/* ==========================================================================
   TEIL 1: DATEN (ohne Browser-Zugriff, wird von bauen.mjs auch in Node geprüft)
   Themenstruktur, Kurzschreibweisen für Aufgaben, Verben.
   ========================================================================== */

/* Eigene Gliederung nach Lernzielen und Grammatiksträngen: 14 Etappen (`lernjahr` 1 oder 2). Alle Texte sind eigene.
   Reihenfolge der Kapitel = Reihenfolge in THEMEN; Voraussetzungen (`voraus`) stehen immer davor (prüft bauen.mjs).
   Die ids sind nur Schlüssel für den gespeicherten Fortschritt und sagen nichts über die Reihenfolge. Nie ändern. */
const ETAPPEN = {
  1: { lernjahr: 1, titel: 'Etappe 1 · Klang, Name, Zahl', frage: 'Wie klingt Spanisch? Wer bin ich, was heißt das, wie viel ist das?' },
  2: { lernjahr: 1, titel: 'Etappe 2 · Meine ersten Sätze', frage: 'Artikel, Mehrzahl und regelmäßige Verben: sagen, was du tust, magst und wann es stattfindet.' },
  3: { lernjahr: 1, titel: 'Etappe 3 · Genau hinschauen: beschreiben', frage: 'Adjektive in Aktion: Kleidung, Verwandte und Personen beschreiben, vergleichen und sagen, wem etwas gehört.' },
  4: { lernjahr: 1, titel: 'Etappe 4 · Wo ist was?', frage: 'Mit ser, estar und hay über Wetter, Wohnung und Stadt sprechen, Sätze mit que und donde verbinden.' },
  5: { lernjahr: 1, titel: 'Etappe 5 · Verben mit Eigenleben', frage: 'Stammwechsel, besondere ich-Formen, rückbezügliche Verben und das Gerundio.' },
  6: { lernjahr: 1, titel: 'Etappe 6 · Kleine Wörter sparen Zeit', frage: 'Zeigen, ersetzen, bestellen: este und ese, lo und la, me und le beim Einkaufen und Essen.' },
  7: { lernjahr: 1, titel: 'Etappe 7 · Was ich vorhabe', frage: 'Über Pläne reden: ir a, sich verabreden, Plätze reservieren, saber und poder.' },
  8: { lernjahr: 1, titel: 'Etappe 8 · Was ich erlebt habe', frage: 'Von heute und von gestern erzählen: Perfecto und Indefinido.' },
  9: { lernjahr: 2, titel: 'Etappe 9 · Woher, wohin, wofür?', frage: 'Länder und Sprachen, Präpositionen, por und para, eine Wohnung suchen.' },
  10: { lernjahr: 2, titel: 'Etappe 10 · Geschichten von früher', frage: 'Imperfecto, Indefinido und Plusquamperfekt: Hintergrund, Ereignis und das, was vorher war.' },
  11: { lernjahr: 2, titel: 'Etappe 11 · Wie geht es dir, was rätst du?', frage: 'Zustände und Beschwerden beschreiben, Ratschläge geben, auffordern und abraten.' },
  12: { lernjahr: 2, titel: 'Etappe 12 · Feiner ausdrücken', frage: 'Zeitspannen angeben, Adverbien bilden, unbestimmte Wörter und zwei Pronomen in einem Satz.' },
  13: { lernjahr: 2, titel: 'Etappe 13 · Höflich sein und vorausdenken', frage: 'Condicional und Futuro: bitten, reklamieren, sich bewerben, im Netz unterwegs sein.' },
  14: { lernjahr: 2, titel: 'Etappe 14 · Wünschen, zweifeln, begründen', frage: 'Der Subjuntivo im Alltag, Ausrufe, Bindewörter und Bräuche.' }
};
const T = (id, etappe, titel, kurz, voraus) => ({ id, etappe, titel, kurz, voraus: voraus || [] });
const THEMEN = [
  T('es0', 1, 'So klingt Spanisch: Laute, Alphabet, Betonung', 'Welche Buchstaben klingen anders als im Deutschen, und welche Silbe wird betont? Danach kannst du jedes Wort laut lesen.', []),
  T('es1', 1, 'Wer bist du? Grüßen, Name und Herkunft', 'Jemanden grüßen, deinen Namen nennen und sagen, woher du kommst: mit llamarse und ser.', ['es0']),
  T('es27', 1, 'Nachfragen können: Fragewörter und Hilfssätze', 'Was heißt das? Wie schreibt man das? Mit Fragewörtern und kurzen Sätzen im Unterricht weiterkommen.', ['es1']),
  T('es2', 1, 'Zählen bis 100 und das Alter mit tener', 'Zahlen verstehen und sprechen, einfache Rechnungen und das Alter angeben: tengo doce años.', ['es27']),
  T('es3', 2, 'el, la, los, las: Nomen bei Familie und Beruf', 'Artikel, Mehrzahl, mi / tu / su und passende Adjektive, geübt an Familie, Freunden und Berufen.', ['es2']),
  T('es4', 2, 'Verben auf -ar und das kleine Wort no', 'Regelmäßige Verben auf -ar beugen, Sätze verneinen, hay und estar kennenlernen. Thema: Schule.', ['es3']),
  T('es5', 2, 'Mögen und tun: gustar, Verben auf -er und -ir', 'Sagen, was dir schmeckt und was du gern machst, und es mit porque begründen.', ['es4']),
  T('es6', 2, 'Wann? Uhrzeit, Wochentage, Datum', 'Nach der Uhrzeit fragen, Tage und Monate nennen, einen Termin angeben und den Stundenplan lesen.', ['es5']),
  T('es8', 3, 'Farben und Kleidung: Adjektive passen sich an', 'Beschreiben, was jemand trägt, und die Farbe richtig an das Nomen anpassen.', ['es4']),
  T('es32', 3, 'Verwandte und Besitz: conocer, nuestro, mío', 'Verwandte benennen, conozco sagen, das kleine a vor Personen setzen und sagen, wem etwas gehört.', ['es5']),
  T('es20', 3, 'Vergleichen und steigern: más, el más, -ísimo', 'Unterschiede und Gleiches ausdrücken, den Superlativ bilden und mit -ísimo noch eins draufsetzen.', ['es8']),
  T('es34', 3, 'Personen beschreiben mit ser, estar, tener, llevar', 'Aussehen und Wesen beschreiben und eine Person in einer Gruppe eindeutig bezeichnen.', ['es8', 'es32']),
  T('es14', 4, 'Wetter, Jahreszeiten, Himmelsrichtungen', 'Sagen, wie das Wetter wo ist, einen Wetterbericht verstehen und ser, estar und hay auseinanderhalten.', ['es6']),
  T('es7', 4, 'Wo steht das Sofa? Ortswörter in der Wohnung', 'Zimmer und Möbel benennen und mit encima de, debajo de oder al lado de sagen, wo etwas ist.', ['es4']),
  T('es33', 4, 'Sätze verbinden mit que, donde und lo que', 'Mit einem Nebensatz genauer werden und mit lo que oder lo + Adjektiv zusammenfassen.', ['es32']),
  T('es12', 4, 'Der Weg durch die Stadt, erste bis zehnte Straße', 'Orte finden, Richtungen verstehen, den Weg beschreiben und dabei die Ordnungszahlen verwenden.', ['es7']),
  T('es10', 5, 'Stammwechsel: aus e wird ie, aus o wird ue', 'Verben wie querer oder dormir ändern ihren Stamm. Du lernst, in welchen Formen das geschieht.', ['es5']),
  T('es31', 5, 'pongo, hago, salgo: wer hilft daheim?', 'Unregelmäßige ich-Formen bei der Hausarbeit, dazu die Reihenfolge mit primero, luego und al final.', ['es6']),
  T('es11', 5, 'Wollen, können, lieber mögen', 'querer, poder und preferir mit einem zweiten Verb verwenden und Vorschläge machen.', ['es10']),
  T('es9', 5, 'me, te, se: ein Tag mit rückbezüglichen Verben', 'Vom Aufstehen bis zum Schlafengehen erzählen, mit dem richtigen kleinen Wort vor dem Verb.', ['es6', 'es7', 'es10']),
  T('es36', 5, 'Was passiert gerade? Das Gerundio', 'Mit estar und Gerundio sagen, was im Moment läuft, auch bei rückbezüglichen Verben.', ['es9']),
  T('es13', 6, 'Zeigen und bezahlen: este, ese, aquel', 'Große Zahlen und Preise verstehen und auf nahe und entfernte Dinge zeigen.', ['es8', 'es2']),
  T('es28', 6, 'Wie viel davon? Mengen und Anteile', 'Lebensmittel mit Menge und Verpackung nennen, Anteile wie die Hälfte oder die meisten angeben.', ['es2', 'es5']),
  T('es18', 6, 'Nicht alles wiederholen: lo, la, le', 'Nomen durch kurze Pronomen ersetzen und wissen, wo diese im Satz stehen.', ['es10']),
  T('es30', 6, 'Passt mir das? Meinung mit me, te, le', 'Kleidung anprobieren, sagen, wie sie sitzt, und eine Meinung äußern: me parece, me encanta.', ['es13', 'es18']),
  T('es29', 6, 'Bestellen mit pedir: aus e wird i', 'Einen Tisch, ein Essen, noch ein Getränk: höflich bestellen und über den Geschmack sprechen.', ['es28', 'es10']),
  T('es19', 7, 'ir a + Infinitiv, ir oder venir', 'Sagen, was du bald machen wirst, wohin du fährst und ob jemand geht oder kommt.', ['es12']),
  T('es35', 7, 'Termine ausmachen: conmigo, contigo', 'Ein Treffen vorschlagen, annehmen oder ablehnen und am Telefon zurechtkommen.', ['es11']),
  T('es38', 7, 'Reservieren: Fahrt, Zimmer, Eintrittskarten', 'Fahrkarten, ein Zimmer oder Plätze buchen, Wünsche nennen und nach Preis und Ermäßigung fragen.', ['es19']),
  T('es37', 7, 'saber oder poder? Können in der Freizeit', 'Können ist nicht gleich können: den Unterschied zwischen gelernt und möglich verstehen.', ['es35']),
  T('es15', 8, 'Heute schon erlebt: das Perfecto', 'Mit haber und Partizip erzählen, was heute oder diese Woche geschehen ist.', ['es9', 'es10']),
  T('es16', 8, 'Gestern abgeschlossen: das Indefinido', 'Die regelmäßigen Formen und die Zeitangaben, die dazu gehören.', ['es15']),
  T('es17', 8, 'Unregelmäßig im Indefinido: fui, hice, tuve', 'Verben mit eigenem Stamm und besonderen Endungen, dazu eine kurze Erzählung in der richtigen Reihenfolge.', ['es16']),
  T('es39', 8, 'Reisebericht: Perfecto oder Indefinido?', 'Mit Zeitangaben die passende Vergangenheit wählen und von einer Reise erzählen.', ['es17']),
  T('es61', 9, 'Sprachen, Länder und falsche Freunde', 'Länder, Nationalitäten und Sprachen benennen, über das Sprachenlernen reden und Verwechslungen vermeiden.', ['es1', 'es5']),
  T('es41', 9, 'Präpositionen sicher einsetzen', 'a, en, de, desde, hasta und entre bei Ort, Zeit und Richtung.', ['es12']),
  T('es53', 9, 'por und para auseinanderhalten', 'Grund, Weg und Dauer auf der einen Seite, Ziel, Zweck und Empfänger auf der anderen.', ['es41']),
  T('es40', 9, 'Eine Wohnung suchen', 'Eine Anzeige lesen und selbst verfassen, Räume und Geräte benennen und Fragen an die Vermietung stellen.', ['es7', 'es41']),
  T('es21', 10, 'So war es immer: das Imperfecto', 'Gewohnheiten, Zustände und Beschreibungen aus der Vergangenheit ausdrücken.', ['es17']),
  T('es22', 10, 'Ereignis oder Hintergrund?', 'Imperfecto und Indefinido im selben Text richtig verteilen.', ['es21']),
  T('es57', 10, 'Noch weiter zurück: das Plusquamperfekt', 'Mit había und Partizip sagen, was schon geschehen war, bevor etwas anderes passierte.', ['es15', 'es22']),
  T('es42', 10, 'Selbst eine Geschichte erzählen', 'Von früher und von erfundenen Figuren erzählen, mit Erzählwörtern für Anfang, Wendung und Schluss.', ['es22']),
  T('es55', 10, 'Auswandern und ankommen', 'Vom Leben in einem neuen Land berichten: Gründe, erste Eindrücke und Erfahrungen.', ['es42']),
  T('es51', 11, 'offen, kaputt, müde: Zustände mit estar', 'Das Partizip wie ein Adjektiv verwenden und an das Nomen anpassen.', ['es15']),
  T('es26', 11, 'Was tut dir weh? doler und der Körper', 'Körperteile benennen, Beschwerden schildern und einfache Ratschläge verstehen.', ['es9']),
  T('es45', 11, 'Zwei Verben im Team: müssen, anfangen, aufhören', 'Verbgruppen für Pflicht, Beginn, Wiederholung und Dauer: hay que, empezar a, volver a, seguir.', ['es36']),
  T('es23', 11, 'Tu das! Der Imperativ', 'Auffordern, bitten und anleiten, mit den kurzen unregelmäßigen Formen wie haz, ven und pon.', ['es18']),
  T('es50', 11, 'Lass das lieber! Der verneinte Imperativ', 'Von etwas abraten und jemanden beruhigen, geübt an Krankheit und Apotheke.', ['es23', 'es26']),
  T('es43', 12, 'Seit wann, vor wie langer Zeit? desde und hace', 'Zeitpunkt und Zeitspanne unterscheiden: desde, desde hace und hace.', ['es22']),
  T('es44', 12, 'Wie machst du das? Adverbien auf -mente', 'Aus Adjektiven Adverbien bilden und über Ernährung, Bewegung und Gewohnheiten schreiben.', ['es28', 'es23']),
  T('es56', 12, 'jemand, niemand, derselbe', 'Unbestimmte Wörter und die doppelte Verneinung, dazu mismo in all seinen Bedeutungen.', ['es32']),
  T('es46', 12, 'Einladen, gratulieren, schenken', 'Eine Einladung schreiben, zu- oder absagen, Glück wünschen und sich für ein Geschenk bedanken.', ['es35']),
  T('es48', 12, 'Zwei Pronomen hintereinander: aus le wird se', 'Wem gebe ich was? Beide Pronomen in die richtige Reihenfolge bringen.', ['es18', 'es46']),
  T('es47', 13, 'Höflicher fragen mit dem Condicional', 'Vorschläge, Wünsche und Ratschläge freundlich formulieren: me gustaría, podrías, deberías.', ['es35']),
  T('es49', 13, 'Reklamieren, ohne unhöflich zu sein', 'Sagen, was nicht funktioniert, um Abhilfe bitten und auf eine Beschwerde antworten.', ['es38', 'es47']),
  T('es24', 13, 'Morgen und vielleicht: Futuro und Condicional', 'Voraussagen und Vermutungen mit dem Futuro, Wünsche und Bedingungen mit dem Condicional.', ['es19', 'es47']),
  T('es52', 13, 'Sich um einen Ferialjob bewerben', 'Eine Anzeige verstehen, einen Lebenslauf anlegen und einen kurzen Bewerbungsbrief schreiben.', ['es3', 'es49']),
  T('es54', 13, 'Digital unterwegs und dabei vorsichtig', 'Über Geräte, Internet und soziale Netzwerke reden, Tipps geben und die eigene Meinung sagen.', ['es24', 'es50']),
  T('es25', 14, 'Der Subjuntivo: Bildung und erste Auslöser', 'Wie die Formen entstehen und nach welchen Ausdrücken mit que du sie brauchst.', ['es24', 'es50']),
  T('es63', 14, 'Sicher oder unsicher? creo que, no creo que', 'Wann der Indikativ steht und wann der Subjuntivo: Wissen und Sagen gegen Zweifeln und Wünschen.', ['es25']),
  T('es58', 14, 'Anderen etwas wünschen: ojalá und que', 'Gute Wünsche für Reisen, Prüfungen und Feste mit dem Subjuntivo ausdrücken.', ['es25', 'es46']),
  T('es62', 14, 'Spontan reagieren mit kurzen Ausrufen', 'Überraschung, Mitleid, Freude oder Zustimmung mit einem kurzen Ausruf zeigen.', ['es58']),
  T('es59', 14, 'Aus Sätzen wird ein Text: Bindewörter', 'Gegensatz, Folge, Grund und Zeit mit passenden Bindewörtern ausdrücken.', ['es22', 'es25']),
  T('es60', 14, 'Bräuche und Umgangsformen vergleichen', 'Wie wird in Spanien, Lateinamerika und Österreich gefeiert, wie grüßt man sich? Beschreiben und vergleichen.', ['es46', 'es59'])
];
THEMEN.forEach((t, i) => { t.nr = i; });
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
const verfuegbar = t => !!(t && t.pool && t.pool.length);

/* Kurzschreibweisen für Aufgaben ------------------------------------------ */
/* A = Auswahl (opt[ok] ist richtig), L = Lücke (Eingabe), Z = Zuordnen, K = Wörter anklicken, S = Sortieren.
   H = Hören und wählen (Spanisch wird vorgelesen), D = Diktat (hören und tippen).                              */
const A = (frage, opt, ok, erkl) => ({ t: 'auswahl', frage, opt, ok, erkl });
const L = (satz, ok, erkl, frage, cs) => ({ t: 'luecke', frage: frage || 'Ergänze die Lücke.', satz, ok: [].concat(ok), erkl, cs });
const Z = (frage, kat, items, erkl) => ({ t: 'zuordnen', frage, kat, items, erkl });
/* Wörter durch Leerzeichen getrennt; richtige Wörter mit *Sternen* markieren */
const K = (frage, satz, erkl) => ({ t: 'anklicken', frage, erkl,
  items: satz.split(' ').map(w => w[0] === '*' ? { x: w.slice(1, -1), ok: true } : { x: w, ok: false }) });
/* Teile in der richtigen Reihenfolge; inline = Teile nebeneinander (Wörter), sonst untereinander */
const S = (frage, items, erkl, inline) => ({ t: 'sortieren', frage, items, erkl, inline: inline !== false });
/* H: Spanisch wird vorgelesen (audio), du wählst die richtige Antwort. */
const H = (audio, frage, opt, ok, erkl) => Object.assign(A(frage, opt, ok, erkl), { audio });
/* D: Diktat. Du hörst das Spanische (audio) und tippst es. ok = Schreibweise(n), die gelten. */
const D = (audio, ok, erkl, frage) => Object.assign(L('___', ok || audio, erkl, frage || 'Hör zu und schreibe, was du hörst.', false), { audio, diktat: true });

/* Hilfen für die Kapiteltexte (HTML-Text) -------------------------------------- */
const E = t => `<span lang="es" class="es">${t}</span>`;
/* Spanisches Wort mit Lautsprecher-Knopf (liest lokal am Gerät vor) */
const V = (t, sprechen) => { const x = `<span lang="es" class="es">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`; return t.length <= 2 ? `<span class="kurz">${x}</span>` : x; };
/* Tabelle. Stehen zwei oder drei gleich aufgebaute Blöcke nebeneinander und wäre das fürs Handy zu breit, gibt es zusätzlich
   eine schmale Fassung, in der die Blöcke untereinander stehen (Umschaltung im CSS: .t-breit / .t-schmal). */
const tab = (kopf, zeilen) => {
  const eine = (k, z, art) => `<div class="tablewrap${art}"><table class="reg${k.length >= 4 ? ' viel' : ''}"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${z.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const n = kopf.length;
  const p = [2, 3].find(p => n >= 2 * p && n % p === 0 && kopf.every((x, i) => i % p !== p - 1 || x === kopf[p - 1]) && (p === 2 || kopf.every((x, i) => x === kopf[i % p])));
  if (!p) return eine(kopf, zeilen, '');
  /* geschätzte Mindestbreite: je Spalte das längste Wort, mindestens der Lautsprecher-Knopf */
  const breite = kopf.reduce((s, x, i) => s + 11 + [x, ...zeilen.map(r => r[i] || '')].reduce((m, c) => {
    const wort = String(c).replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]*>/g, '').split(/\s+/).reduce((a, w) => Math.max(a, w.length), 0);
    return Math.max(m, wort * 8.5, String(c).includes('<button') ? 40 : 0);
  }, 0), 0);
  if (breite <= 290) return eine(kopf, zeilen, '');
  const bloecke = [];
  for (let g = 0; g < n; g += p) bloecke.push({ k: kopf.slice(g, g + p), z: zeilen.map(r => r.slice(g, g + p)).filter(r => r.some(c => c !== '' && c !== undefined)) });
  const gleich = bloecke.every(b => b.k.join('|') === bloecke[0].k.join('|'));
  const schmal = gleich ? eine(bloecke[0].k, bloecke.flatMap(b => b.z), ' t-schmal') : bloecke.map(b => eine(b.k, b.z, ' t-schmal')).join('');
  return eine(kopf, zeilen, ' t-breit') + schmal;
};
const ul = liste => `<ul>${liste.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* Personen für die Verbformen */
const PERSONEN = ['yo', 'tú', 'él / ella / usted', 'nosotros / nosotras', 'vosotros / vosotras', 'ellos / ellas / ustedes'];
const PERS_KURZ = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
const PERS_DE = ['ich', 'du', 'er / sie / Sie (höflich)', 'wir', 'ihr', 'sie / Sie (höflich, Mehrzahl)'];

/* Verben im Präsens (formen = yo, tú, él, nosotros, vosotros, ellos; bei rückbezüglichen Verben mit Pronomen).
   typ: 'ar' | 'er' | 'ir' regelmäßig, sonst Art der Unregelmäßigkeit. ab: erstes Kapitel, in dem das Verb vorkommt. */
const VERBEN = [
  { inf: 'ser', de: 'sein (Wesen, Herkunft, Beruf)', typ: 'unregelmäßig', ab: 'es1', formen: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], bsp: ['Soy de Austria.', 'Eres muy simpático.', 'Ella es mi amiga.', 'Somos de Viena.', '¿Sois hermanos?', 'Ellos son alemanes.'] },
  { inf: 'llamarse', de: 'heißen', typ: 'rückbezüglich', ab: 'es1', formen: ['me llamo', 'te llamas', 'se llama', 'nos llamamos', 'os llamáis', 'se llaman'], bsp: ['Me llamo Pablo.', '¿Cómo te llamas?', 'Se llama Lucía.', 'Nos llamamos Ana y Leo.', '¿Cómo os llamáis?', 'Se llaman Marta y Hugo.'] },
  { inf: 'estar', de: 'sein (Befinden, Ort)', typ: 'unregelmäßig', ab: 'es4', formen: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], bsp: ['Estoy bien.', '¿Cómo estás?', 'Ella está en casa.', 'Estamos en el colegio.', '¿Estáis cansados?', 'Los libros están aquí.'] },
  { inf: 'tener', de: 'haben', typ: 'unregelmäßig', ab: 'es2', formen: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], bsp: ['Tengo doce años.', '¿Tienes hermanos?', 'Ella tiene un gato.', 'Tenemos clase de música.', '¿Tenéis un lápiz?', 'Ellos tienen una casa grande.'] },
  { inf: 'hablar', de: 'sprechen', typ: 'ar', ab: 'es4', formen: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'], bsp: ['Hablo alemán.', '¿Hablas español?', 'Ella habla inglés.', 'Hablamos mucho.', '¿Habláis italiano?', 'Ellos hablan despacio.'] },
  { inf: 'estudiar', de: 'lernen, studieren', typ: 'ar', ab: 'es4', formen: ['estudio', 'estudias', 'estudia', 'estudiamos', 'estudiáis', 'estudian'], bsp: ['Estudio español.', '¿Estudias mucho?', 'Él estudia en casa.', 'Estudiamos juntos.', '¿Estudiáis hoy?', 'Ellas estudian música.'] },
  { inf: 'trabajar', de: 'arbeiten', typ: 'ar', ab: 'es4', formen: ['trabajo', 'trabajas', 'trabaja', 'trabajamos', 'trabajáis', 'trabajan'], bsp: ['Trabajo en casa.', '¿Trabajas hoy?', 'Mi madre trabaja mucho.', 'Trabajamos juntos.', '¿Trabajáis aquí?', 'Ellos trabajan en Viena.'] },
  { inf: 'bailar', de: 'tanzen', typ: 'ar', ab: 'es5', formen: ['bailo', 'bailas', 'baila', 'bailamos', 'bailáis', 'bailan'], bsp: ['Bailo con mi prima.', '¿Bailas bien?', 'Ella baila mucho.', 'Bailamos en la fiesta.', '¿Bailáis hoy?', 'Ellos bailan salsa.'] },
  { inf: 'comer', de: 'essen', typ: 'er', ab: 'es5', formen: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'], bsp: ['Como una manzana.', '¿Comes pan?', 'Él come queso.', 'Comemos a las dos.', '¿Coméis aquí?', 'Ellos comen mucho.'] },
  { inf: 'beber', de: 'trinken', typ: 'er', ab: 'es5', formen: ['bebo', 'bebes', 'bebe', 'bebemos', 'bebéis', 'beben'], bsp: ['Bebo agua.', '¿Bebes leche?', 'Ella bebe zumo.', 'Bebemos té.', '¿Bebéis agua?', 'Ellos beben mucho.'] },
  { inf: 'aprender', de: 'lernen', typ: 'er', ab: 'es5', formen: ['aprendo', 'aprendes', 'aprende', 'aprendemos', 'aprendéis', 'aprenden'], bsp: ['Aprendo palabras nuevas.', '¿Aprendes rápido?', 'Él aprende español.', 'Aprendemos mucho.', '¿Aprendéis música?', 'Ellos aprenden inglés.'] },
  { inf: 'leer', de: 'lesen', typ: 'er', ab: 'es5', formen: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'], bsp: ['Leo un libro.', '¿Lees mucho?', 'Ella lee un cómic.', 'Leemos juntos.', '¿Leéis hoy?', 'Ellos leen en casa.'] },
  { inf: 'vivir', de: 'wohnen, leben', typ: 'ir', ab: 'es5', formen: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], bsp: ['Vivo en Pressbaum.', '¿Dónde vives?', 'Ella vive en Madrid.', 'Vivimos en una casa.', '¿Vivís aquí?', 'Ellos viven en Viena.'] },
  { inf: 'escribir', de: 'schreiben', typ: 'ir', ab: 'es5', formen: ['escribo', 'escribes', 'escribe', 'escribimos', 'escribís', 'escriben'], bsp: ['Escribo una carta.', '¿Escribes mucho?', 'Él escribe un mensaje.', 'Escribimos en el cuaderno.', '¿Escribís ahora?', 'Ellos escriben una nota.'] },
  { inf: 'abrir', de: 'öffnen', typ: 'ir', ab: 'es5', formen: ['abro', 'abres', 'abre', 'abrimos', 'abrís', 'abren'], bsp: ['Abro la mochila.', '¿Abres la ventana?', 'Ella abre el libro.', 'Abrimos la puerta.', '¿Abrís el cuaderno?', 'Ellos abren la caja.'] },
  { inf: 'ir', de: 'gehen, fahren', typ: 'unregelmäßig', ab: 'es5', formen: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], bsp: ['Voy al colegio.', '¿Vas a casa?', 'Ella va a la playa.', 'Vamos al cine.', '¿Vais al parque?', 'Ellos van a Madrid.'] },
  { inf: 'hacer', de: 'machen, tun', typ: 'unregelmäßig', ab: 'es5', formen: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], bsp: ['Hago los deberes.', '¿Qué haces?', 'Él hace un pastel.', 'Hacemos deporte.', '¿Qué hacéis?', 'Ellos hacen una fiesta.'] },
  { inf: 'llevar', de: 'tragen, mitnehmen', typ: 'ar', ab: 'es8', formen: ['llevo', 'llevas', 'lleva', 'llevamos', 'lleváis', 'llevan'], bsp: ['Llevo una camiseta azul.', '¿Llevas gorra?', 'Ella lleva un vestido.', 'Llevamos la comida.', '¿Lleváis zapatillas?', 'Ellos llevan chaqueta.'] },
  { inf: 'levantarse', de: 'aufstehen', typ: 'rückbezüglich', ab: 'es9', formen: ['me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan'], bsp: ['Me levanto a las siete.', '¿A qué hora te levantas?', 'Mi padre se levanta temprano.', 'Nos levantamos tarde los domingos.', '¿Os levantáis ya?', 'Ellos se levantan a las seis.'] },
  { inf: 'ducharse', de: 'duschen', typ: 'rückbezüglich', ab: 'es9', formen: ['me ducho', 'te duchas', 'se ducha', 'nos duchamos', 'os ducháis', 'se duchan'], bsp: ['Me ducho por la mañana.', '¿Te duchas ahora?', 'Ella se ducha rápido.', 'Nos duchamos después del deporte.', '¿Os ducháis aquí?', 'Ellos se duchan en casa.'] },
  { inf: 'acostarse', de: 'ins Bett gehen', typ: 'Stammwechsel o → ue, rückbezüglich', ab: 'es9', formen: ['me acuesto', 'te acuestas', 'se acuesta', 'nos acostamos', 'os acostáis', 'se acuestan'], bsp: ['Me acuesto a las diez.', '¿A qué hora te acuestas?', 'Mi hermano se acuesta tarde.', 'Nos acostamos temprano.', '¿Os acostáis ya?', 'Ellos se acuestan pronto.'] },
  { inf: 'querer', de: 'wollen, mögen', typ: 'Stammwechsel e → ie', ab: 'es10', formen: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'], bsp: ['Quiero un helado.', '¿Quieres jugar?', 'Ella quiere ir al cine.', 'Queremos comer pizza.', '¿Queréis venir?', 'Ellos quieren agua.'] },
  { inf: 'poder', de: 'können, dürfen', typ: 'Stammwechsel o → ue', ab: 'es10', formen: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'], bsp: ['Puedo ayudarte.', '¿Puedes venir?', 'Ella puede cantar.', 'Podemos jugar aquí.', '¿Podéis esperar?', 'Ellos pueden salir.'] },
  { inf: 'preferir', de: 'lieber mögen, vorziehen', typ: 'Stammwechsel e → ie', ab: 'es11', formen: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'], bsp: ['Prefiero el té.', '¿Prefieres el verde?', 'Él prefiere el fútbol.', 'Preferimos el parque.', '¿Preferís ir en tren?', 'Ellos prefieren la playa.'] },
  { inf: 'empezar', de: 'beginnen', typ: 'Stammwechsel e → ie', ab: 'es10', formen: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'], bsp: ['Empiezo a las ocho.', '¿Cuándo empiezas?', 'La clase empieza ahora.', 'Empezamos a leer.', '¿Empezáis hoy?', 'Las clases empiezan en septiembre.'] },
  { inf: 'dormir', de: 'schlafen', typ: 'Stammwechsel o → ue', ab: 'es10', formen: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'], bsp: ['Duermo ocho horas.', '¿Duermes bien?', 'El gato duerme mucho.', 'Dormimos en el salón.', '¿Dormís hasta tarde?', 'Ellos duermen poco.'] },
  { inf: 'salir', de: 'hinausgehen, ausgehen', typ: 'unregelmäßig', ab: 'es12', formen: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'], bsp: ['Salgo de casa a las ocho.', '¿Sales hoy?', 'Ella sale del colegio.', 'Salimos por la puerta.', '¿Salís juntos?', 'Ellos salen del cine.'] },
  { inf: 'venir', de: 'kommen', typ: 'unregelmäßig', ab: 'es11', formen: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'], bsp: ['Vengo de Viena.', '¿Vienes conmigo?', 'Él viene en tren.', 'Venimos a pie.', '¿Venís hoy?', 'Ellos vienen mañana.'] },
  { inf: 'ver', de: 'sehen', typ: 'unregelmäßig', ab: 'es12', formen: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], bsp: ['Veo una casa.', '¿Ves el parque?', 'Ella ve la tele.', 'Vemos una película.', '¿Veis algo?', 'Ellos ven el mar.'] },
  { inf: 'poner', de: 'stellen, legen, setzen', typ: 'unregelmäßig', ab: 'es13', formen: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'], bsp: ['Pongo el libro en la mesa.', '¿Pones la mesa?', 'Ella pone la música.', 'Ponemos la comida.', '¿Ponéis la tele?', 'Ellos ponen las sillas.'] },
  /* Weitere Zeiten: Perfecto, Indefinido, Imperfecto, Futuro, Condicional, Subjuntivo (Präsens) */
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he hablado", "has hablado", "ha hablado", "hemos hablado", "habéis hablado", "han hablado"], bsp: ["Hoy yo he hablado con mi profesora.", "Hoy tú has hablado con mi profesora.", "Hoy ella ha hablado con mi profesora.", "Hoy nosotros hemos hablado con mi profesora.", "Hoy vosotros habéis hablado con mi profesora.", "Hoy ellos han hablado con mi profesora."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he comido", "has comido", "ha comido", "hemos comido", "habéis comido", "han comido"], bsp: ["Hoy yo he comido pizza.", "Hoy tú has comido pizza.", "Hoy ella ha comido pizza.", "Hoy nosotros hemos comido pizza.", "Hoy vosotros habéis comido pizza.", "Hoy ellos han comido pizza."] },
  { inf: "vivir", de: "wohnen", typ: "regelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he vivido", "has vivido", "ha vivido", "hemos vivido", "habéis vivido", "han vivido"], bsp: ["Hoy yo he vivido en Madrid.", "Hoy tú has vivido en Madrid.", "Hoy ella ha vivido en Madrid.", "Hoy nosotros hemos vivido en Madrid.", "Hoy vosotros habéis vivido en Madrid.", "Hoy ellos han vivido en Madrid."] },
  { inf: "hacer", de: "machen", typ: "unregelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he hecho", "has hecho", "ha hecho", "hemos hecho", "habéis hecho", "han hecho"], bsp: ["Hoy yo he hecho los deberes.", "Hoy tú has hecho los deberes.", "Hoy ella ha hecho los deberes.", "Hoy nosotros hemos hecho los deberes.", "Hoy vosotros habéis hecho los deberes.", "Hoy ellos han hecho los deberes."] },
  { inf: "escribir", de: "schreiben", typ: "unregelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he escrito", "has escrito", "ha escrito", "hemos escrito", "habéis escrito", "han escrito"], bsp: ["Hoy yo he escrito una carta.", "Hoy tú has escrito una carta.", "Hoy ella ha escrito una carta.", "Hoy nosotros hemos escrito una carta.", "Hoy vosotros habéis escrito una carta.", "Hoy ellos han escrito una carta."] },
  { inf: "ver", de: "sehen", typ: "unregelmäßig", zeit: "Perfecto", ab: "es15", formen: ["he visto", "has visto", "ha visto", "hemos visto", "habéis visto", "han visto"], bsp: ["Hoy yo he visto una película.", "Hoy tú has visto una película.", "Hoy ella ha visto una película.", "Hoy nosotros hemos visto una película.", "Hoy vosotros habéis visto una película.", "Hoy ellos han visto una película."] },
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Indefinido", ab: "es16", formen: ["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"], bsp: ["Ayer yo hablé con mi abuela.", "Ayer tú hablaste con mi abuela.", "Ayer ella habló con mi abuela.", "Ayer nosotros hablamos con mi abuela.", "Ayer vosotros hablasteis con mi abuela.", "Ayer ellos hablaron con mi abuela."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Indefinido", ab: "es16", formen: ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"], bsp: ["Ayer yo comí pizza.", "Ayer tú comiste pizza.", "Ayer ella comió pizza.", "Ayer nosotros comimos pizza.", "Ayer vosotros comisteis pizza.", "Ayer ellos comieron pizza."] },
  { inf: "vivir", de: "wohnen", typ: "regelmäßig", zeit: "Indefinido", ab: "es16", formen: ["viví", "viviste", "vivió", "vivimos", "vivisteis", "vivieron"], bsp: ["El año pasado yo viví en Madrid.", "El año pasado tú viviste en Madrid.", "El año pasado ella vivió en Madrid.", "El año pasado nosotros vivimos en Madrid.", "El año pasado vosotros vivisteis en Madrid.", "El año pasado ellos vivieron en Madrid."] },
  { inf: "ser / ir", de: "sein / gehen", typ: "unregelmäßig", zeit: "Indefinido", ab: "es17", formen: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], bsp: ["Ayer yo fui al cine.", "Ayer tú fuiste al cine.", "Ayer ella fue al cine.", "Ayer nosotros fuimos al cine.", "Ayer vosotros fuisteis al cine.", "Ayer ellos fueron al cine."] },
  { inf: "tener", de: "haben", typ: "unregelmäßig", zeit: "Indefinido", ab: "es17", formen: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"], bsp: ["Ayer yo tuve mucho trabajo.", "Ayer tú tuviste mucho trabajo.", "Ayer ella tuvo mucho trabajo.", "Ayer nosotros tuvimos mucho trabajo.", "Ayer vosotros tuvisteis mucho trabajo.", "Ayer ellos tuvieron mucho trabajo."] },
  { inf: "hacer", de: "machen", typ: "unregelmäßig", zeit: "Indefinido", ab: "es17", formen: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"], bsp: ["Ayer yo hice los deberes.", "Ayer tú hiciste los deberes.", "Ayer ella hizo los deberes.", "Ayer nosotros hicimos los deberes.", "Ayer vosotros hicisteis los deberes.", "Ayer ellos hicieron los deberes."] },
  { inf: "estar", de: "sein (Ort)", typ: "unregelmäßig", zeit: "Indefinido", ab: "es17", formen: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"], bsp: ["El verano pasado yo estuve en la playa.", "El verano pasado tú estuviste en la playa.", "El verano pasado ella estuvo en la playa.", "El verano pasado nosotros estuvimos en la playa.", "El verano pasado vosotros estuvisteis en la playa.", "El verano pasado ellos estuvieron en la playa."] },
  { inf: "decir", de: "sagen", typ: "unregelmäßig", zeit: "Indefinido", ab: "es17", formen: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"], bsp: ["Ayer yo dije la verdad.", "Ayer tú dijiste la verdad.", "Ayer ella dijo la verdad.", "Ayer nosotros dijimos la verdad.", "Ayer vosotros dijisteis la verdad.", "Ayer ellos dijeron la verdad."] },
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["hablaba", "hablabas", "hablaba", "hablábamos", "hablabais", "hablaban"], bsp: ["De niño yo hablaba mucho.", "De niño tú hablabas mucho.", "De niño ella hablaba mucho.", "De niño nosotros hablábamos mucho.", "De niño vosotros hablabais mucho.", "De niño ellos hablaban mucho."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["comía", "comías", "comía", "comíamos", "comíais", "comían"], bsp: ["De niño yo comía pan con queso.", "De niño tú comías pan con queso.", "De niño ella comía pan con queso.", "De niño nosotros comíamos pan con queso.", "De niño vosotros comíais pan con queso.", "De niño ellos comían pan con queso."] },
  { inf: "vivir", de: "wohnen", typ: "regelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["vivía", "vivías", "vivía", "vivíamos", "vivíais", "vivían"], bsp: ["Antes yo vivía en un pueblo.", "Antes tú vivías en un pueblo.", "Antes ella vivía en un pueblo.", "Antes nosotros vivíamos en un pueblo.", "Antes vosotros vivíais en un pueblo.", "Antes ellos vivían en un pueblo."] },
  { inf: "ser", de: "sein", typ: "unregelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["era", "eras", "era", "éramos", "erais", "eran"], bsp: ["De niño yo era muy tranquilo.", "De niño tú eras muy tranquilo.", "De niño ella era muy tranquilo.", "De niño nosotros éramos muy tranquilo.", "De niño vosotros erais muy tranquilo.", "De niño ellos eran muy tranquilo."] },
  { inf: "ir", de: "gehen", typ: "unregelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], bsp: ["Cada verano yo iba a la playa.", "Cada verano tú ibas a la playa.", "Cada verano ella iba a la playa.", "Cada verano nosotros íbamos a la playa.", "Cada verano vosotros ibais a la playa.", "Cada verano ellos iban a la playa."] },
  { inf: "ver", de: "sehen", typ: "unregelmäßig", zeit: "Imperfecto", ab: "es21", formen: ["veía", "veías", "veía", "veíamos", "veíais", "veían"], bsp: ["Por la noche yo veía la tele.", "Por la noche tú veías la tele.", "Por la noche ella veía la tele.", "Por la noche nosotros veíamos la tele.", "Por la noche vosotros veíais la tele.", "Por la noche ellos veían la tele."] },
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Futuro", ab: "es24", formen: ["hablaré", "hablarás", "hablará", "hablaremos", "hablaréis", "hablarán"], bsp: ["Mañana yo hablaré con mi profesora.", "Mañana tú hablarás con mi profesora.", "Mañana ella hablará con mi profesora.", "Mañana nosotros hablaremos con mi profesora.", "Mañana vosotros hablaréis con mi profesora.", "Mañana ellos hablarán con mi profesora."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Futuro", ab: "es24", formen: ["comeré", "comerás", "comerá", "comeremos", "comeréis", "comerán"], bsp: ["Mañana yo comeré en casa.", "Mañana tú comerás en casa.", "Mañana ella comerá en casa.", "Mañana nosotros comeremos en casa.", "Mañana vosotros comeréis en casa.", "Mañana ellos comerán en casa."] },
  { inf: "tener", de: "haben", typ: "unregelmäßig", zeit: "Futuro", ab: "es24", formen: ["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"], bsp: ["El próximo año yo tendré más tiempo.", "El próximo año tú tendrás más tiempo.", "El próximo año ella tendrá más tiempo.", "El próximo año nosotros tendremos más tiempo.", "El próximo año vosotros tendréis más tiempo.", "El próximo año ellos tendrán más tiempo."] },
  { inf: "hacer", de: "machen", typ: "unregelmäßig", zeit: "Futuro", ab: "es24", formen: ["haré", "harás", "hará", "haremos", "haréis", "harán"], bsp: ["Mañana yo haré los deberes.", "Mañana tú harás los deberes.", "Mañana ella hará los deberes.", "Mañana nosotros haremos los deberes.", "Mañana vosotros haréis los deberes.", "Mañana ellos harán los deberes."] },
  { inf: "poder", de: "können", typ: "unregelmäßig", zeit: "Futuro", ab: "es24", formen: ["podré", "podrás", "podrá", "podremos", "podréis", "podrán"], bsp: ["La semana que viene yo podré venir.", "La semana que viene tú podrás venir.", "La semana que viene ella podrá venir.", "La semana que viene nosotros podremos venir.", "La semana que viene vosotros podréis venir.", "La semana que viene ellos podrán venir."] },
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Condicional", ab: "es24", formen: ["hablaría", "hablarías", "hablaría", "hablaríamos", "hablaríais", "hablarían"], bsp: ["Yo hablaría con ella.", "Tú hablarías con ella.", "Ella hablaría con ella.", "Nosotros hablaríamos con ella.", "Vosotros hablaríais con ella.", "Ellos hablarían con ella."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Condicional", ab: "es24", formen: ["comería", "comerías", "comería", "comeríamos", "comeríais", "comerían"], bsp: ["Yo comería una pizza.", "Tú comerías una pizza.", "Ella comería una pizza.", "Nosotros comeríamos una pizza.", "Vosotros comeríais una pizza.", "Ellos comerían una pizza."] },
  { inf: "ir", de: "gehen", typ: "regelmäßig", zeit: "Condicional", ab: "es24", formen: ["iría", "irías", "iría", "iríamos", "iríais", "irían"], bsp: ["Yo iría al cine.", "Tú irías al cine.", "Ella iría al cine.", "Nosotros iríamos al cine.", "Vosotros iríais al cine.", "Ellos irían al cine."] },
  { inf: "poder", de: "können", typ: "unregelmäßig", zeit: "Condicional", ab: "es24", formen: ["podría", "podrías", "podría", "podríamos", "podríais", "podrían"], bsp: ["Yo podría ayudarte.", "Tú podrías ayudarte.", "Ella podría ayudarte.", "Nosotros podríamos ayudarte.", "Vosotros podríais ayudarte.", "Ellos podrían ayudarte."] },
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["hable", "hables", "hable", "hablemos", "habléis", "hablen"], bsp: ["Es posible que yo hable con ella.", "Es posible que tú hables con ella.", "Es posible que ella hable con ella.", "Es posible que nosotros hablemos con ella.", "Es posible que vosotros habléis con ella.", "Es posible que ellos hablen con ella."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["coma", "comas", "coma", "comamos", "comáis", "coman"], bsp: ["Quiero que yo coma más verdura.", "Quiero que tú comas más verdura.", "Quiero que ella coma más verdura.", "Quiero que nosotros comamos más verdura.", "Quiero que vosotros comáis más verdura.", "Quiero que ellos coman más verdura."] },
  { inf: "tener", de: "haben", typ: "unregelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"], bsp: ["Espero que yo tenga un buen día.", "Espero que tú tengas un buen día.", "Espero que ella tenga un buen día.", "Espero que nosotros tengamos un buen día.", "Espero que vosotros tengáis un buen día.", "Espero que ellos tengan un buen día."] },
  { inf: "ser", de: "sein", typ: "unregelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["sea", "seas", "sea", "seamos", "seáis", "sean"], bsp: ["Es importante que yo sea amable.", "Es importante que tú seas amable.", "Es importante que ella sea amable.", "Es importante que nosotros seamos amable.", "Es importante que vosotros seáis amable.", "Es importante que ellos sean amable."] },
  { inf: "ir", de: "gehen", typ: "unregelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"], bsp: ["Quiero que yo vaya al médico.", "Quiero que tú vayas al médico.", "Quiero que ella vaya al médico.", "Quiero que nosotros vayamos al médico.", "Quiero que vosotros vayáis al médico.", "Quiero que ellos vayan al médico."] },
  { inf: "estar", de: "sein (Ort, Befinden)", typ: "unregelmäßig", zeit: "Subjuntivo", ab: "es25", formen: ["esté", "estés", "esté", "estemos", "estéis", "estén"], bsp: ["Espero que yo esté bien.", "Espero que tú estés bien.", "Espero que ella esté bien.", "Espero que nosotros estemos bien.", "Espero que vosotros estéis bien.", "Espero que ellos estén bien."] },
  /* Plusquamperfekt */
  { inf: "hablar", de: "sprechen", typ: "regelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había hablado", "habías hablado", "había hablado", "habíamos hablado", "habíais hablado", "habían hablado"], bsp: ["Antes de la clase yo había hablado con mi profesora.", "Antes de la clase tú habías hablado con mi profesora.", "Antes de la clase ella había hablado con mi profesora.", "Antes de la clase nosotros habíamos hablado con mi profesora.", "Antes de la clase vosotros habíais hablado con mi profesora.", "Antes de la clase ellos habían hablado con mi profesora."] },
  { inf: "comer", de: "essen", typ: "regelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había comido", "habías comido", "había comido", "habíamos comido", "habíais comido", "habían comido"], bsp: ["Antes de la fiesta yo había comido pizza.", "Antes de la fiesta tú habías comido pizza.", "Antes de la fiesta ella había comido pizza.", "Antes de la fiesta nosotros habíamos comido pizza.", "Antes de la fiesta vosotros habíais comido pizza.", "Antes de la fiesta ellos habían comido pizza."] },
  { inf: "vivir", de: "wohnen", typ: "regelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había vivido", "habías vivido", "había vivido", "habíamos vivido", "habíais vivido", "habían vivido"], bsp: ["Antes de 2020 yo había vivido en Sevilla.", "Antes de 2020 tú habías vivido en Sevilla.", "Antes de 2020 ella había vivido en Sevilla.", "Antes de 2020 nosotros habíamos vivido en Sevilla.", "Antes de 2020 vosotros habíais vivido en Sevilla.", "Antes de 2020 ellos habían vivido en Sevilla."] },
  { inf: "hacer", de: "machen", typ: "unregelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había hecho", "habías hecho", "había hecho", "habíamos hecho", "habíais hecho", "habían hecho"], bsp: ["Antes de cenar yo había hecho los deberes.", "Antes de cenar tú habías hecho los deberes.", "Antes de cenar ella había hecho los deberes.", "Antes de cenar nosotros habíamos hecho los deberes.", "Antes de cenar vosotros habíais hecho los deberes.", "Antes de cenar ellos habían hecho los deberes."] },
  { inf: "ver", de: "sehen", typ: "unregelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había visto", "habías visto", "había visto", "habíamos visto", "habíais visto", "habían visto"], bsp: ["Antes del sábado yo había visto esa película.", "Antes del sábado tú habías visto esa película.", "Antes del sábado ella había visto esa película.", "Antes del sábado nosotros habíamos visto esa película.", "Antes del sábado vosotros habíais visto esa película.", "Antes del sábado ellos habían visto esa película."] },
  { inf: "escribir", de: "schreiben", typ: "unregelmäßig", zeit: "Plusquamperfekt", ab: "es57", formen: ["había escrito", "habías escrito", "había escrito", "habíamos escrito", "habíais escrito", "habían escrito"], bsp: ["Antes de llamar yo había escrito una carta.", "Antes de llamar tú habías escrito una carta.", "Antes de llamar ella había escrito una carta.", "Antes de llamar nosotros habíamos escrito una carta.", "Antes de llamar vosotros habíais escrito una carta.", "Antes de llamar ellos habían escrito una carta."] }
];
/* Deutsche Entsprechung der Verbformen (für die Spalte „Deutsch“ in den Verbtabellen).
   pres = Präsens ohne Pronomen, prat = Präteritum, part = Partizip II, aux = haben / sein, inf = Infinitiv (für „werde sprechen“). */
const PRON_DE = ['ich', 'du', 'er / sie / Sie', 'wir', 'ihr', 'sie / Sie'];
const AUX_DE = { haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] };
const AUX_PLUSQ = { haben: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], sein: ['war', 'warst', 'war', 'waren', 'wart', 'waren'] };
const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];
const DE_VERB = {
  ser: { pres: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], prat: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], inf: 'sein' },
  estar: { pres: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], prat: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], inf: 'sein' },
  llamarse: { pres: ['heiße', 'heißt', 'heißt', 'heißen', 'heißt', 'heißen'] },
  tener: { pres: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], prat: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], inf: 'haben' },
  hablar: { pres: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'], prat: ['sprach', 'sprachst', 'sprach', 'sprachen', 'spracht', 'sprachen'], part: 'gesprochen', aux: 'haben', inf: 'sprechen' },
  estudiar: { pres: ['studiere', 'studierst', 'studiert', 'studieren', 'studiert', 'studieren'] },
  trabajar: { pres: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'] },
  bailar: { pres: ['tanze', 'tanzt', 'tanzt', 'tanzen', 'tanzt', 'tanzen'] },
  comer: { pres: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'], prat: ['aß', 'aßt', 'aß', 'aßen', 'aßt', 'aßen'], part: 'gegessen', aux: 'haben', inf: 'essen' },
  beber: { pres: ['trinke', 'trinkst', 'trinkt', 'trinken', 'trinkt', 'trinken'] },
  aprender: { pres: ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'] },
  leer: { pres: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'] },
  vivir: { pres: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'], prat: ['wohnte', 'wohntest', 'wohnte', 'wohnten', 'wohntet', 'wohnten'], part: 'gewohnt', aux: 'haben', inf: 'wohnen' },
  escribir: { pres: ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben'], part: 'geschrieben', aux: 'haben', inf: 'schreiben' },
  abrir: { pres: ['öffne', 'öffnest', 'öffnet', 'öffnen', 'öffnet', 'öffnen'] },
  ir: { pres: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'], prat: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'], part: 'gegangen', aux: 'sein', inf: 'gehen' },
  hacer: { pres: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'], prat: ['machte', 'machtest', 'machte', 'machten', 'machtet', 'machten'], part: 'gemacht', aux: 'haben', inf: 'machen' },
  llevar: { pres: ['trage', 'trägst', 'trägt', 'tragen', 'tragt', 'tragen'] },
  levantarse: { pres: ['stehe auf', 'stehst auf', 'steht auf', 'stehen auf', 'steht auf', 'stehen auf'] },
  ducharse: { pres: ['dusche mich', 'duschst dich', 'duscht sich', 'duschen uns', 'duscht euch', 'duschen sich'] },
  acostarse: { pres: ['gehe ins Bett', 'gehst ins Bett', 'geht ins Bett', 'gehen ins Bett', 'geht ins Bett', 'gehen ins Bett'] },
  querer: { pres: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
  poder: { pres: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], inf: 'können' },
  preferir: { pres: ['mag lieber', 'magst lieber', 'mag lieber', 'mögen lieber', 'mögt lieber', 'mögen lieber'] },
  empezar: { pres: ['beginne', 'beginnst', 'beginnt', 'beginnen', 'beginnt', 'beginnen'] },
  dormir: { pres: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'] },
  salir: { pres: ['gehe aus', 'gehst aus', 'geht aus', 'gehen aus', 'geht aus', 'gehen aus'] },
  venir: { pres: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'] },
  ver: { pres: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], prat: ['sah', 'sahst', 'sah', 'sahen', 'saht', 'sahen'], part: 'gesehen', aux: 'haben', inf: 'sehen' },
  poner: { pres: ['stelle', 'stellst', 'stellt', 'stellen', 'stellt', 'stellen'] },
  decir: { pres: ['sage', 'sagst', 'sagt', 'sagen', 'sagt', 'sagen'], prat: ['sagte', 'sagtest', 'sagte', 'sagten', 'sagtet', 'sagten'] },
  'ser / ir': { pres: ['bin / gehe', 'bist / gehst', 'ist / geht', 'sind / gehen', 'seid / geht', 'sind / gehen'], prat: ['war / ging', 'warst / gingst', 'war / ging', 'waren / gingen', 'wart / gingt', 'waren / gingen'] }
};
/* Liefert sechs deutsche Formen mit Pronomen („ich spreche“) oder null, wenn die Daten fehlen. */
function deutscheFormen(v) {
  const d = DE_VERB[v.inf]; if (!d) return null;
  const mit = (i, t) => PRON_DE[i] + ' ' + t;
  const alle = f => { const r = [0, 1, 2, 3, 4, 5].map(f); return r.every(x => x && !/undefined/.test(x)) ? r : null; };
  switch (v.zeit) {
    case 'Presente': return alle(i => d.pres && mit(i, d.pres[i]));
    case 'Perfecto': return alle(i => d.part && d.aux && mit(i, AUX_DE[d.aux][i] + ' ' + d.part));
    case 'Plusquamperfekt': return alle(i => d.part && d.aux && mit(i, AUX_PLUSQ[d.aux][i] + ' ' + d.part));
    case 'Indefinido': case 'Imperfecto': return alle(i => d.prat && mit(i, d.prat[i]));
    case 'Futuro': return alle(i => d.inf && mit(i, WERDEN[i] + ' ' + d.inf));
    case 'Condicional': return alle(i => d.inf && mit(i, WUERDE[i] + ' ' + d.inf));
    case 'Subjuntivo': return alle(i => d.pres && 'dass ' + mit(i, d.pres[i]));
  }
  return null;
}
/* id: eindeutiger Schlüssel (Präsens = Infinitiv, damit gespeicherter Fortschritt gültig bleibt) */
const ZEITEN = ['Presente', 'Perfecto', 'Indefinido', 'Imperfecto', 'Plusquamperfekt', 'Futuro', 'Condicional', 'Subjuntivo'];
VERBEN.forEach(v => { v.zeit = v.zeit || 'Presente'; v.id = v.zeit === 'Presente' ? v.inf : v.inf + '|' + v.zeit; });
const VERB_BY = Object.fromEntries(VERBEN.map(v => [v.id, v]));
