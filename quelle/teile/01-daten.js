/* ==========================================================================
   TEIL 1: DATEN (ohne Browser-Zugriff, wird von bauen.mjs auch in Node geprüft)
   Themenstruktur, Kurzschreibweisen für Aufgaben, Verben.
   ========================================================================== */

/* Reihenfolge nach „Caminos Austria“: Band 1 (Lektionen 1 bis 9), Band 2 (Unidades 1 bis 9 = Nummern 11 bis 19). Alle Texte sind eigene.
   `jahr` ist die Lektionsnummer (11 bis 19 = Band 2, Unidad 1 bis 9). `caminos` ist nur ein Hinweis auf die passende Buchstelle. */
const LERNJAHRE = {
  1: { titel: 'Lektion 1 · El mundo del español', frage: 'Erste Wörter, Aussprache, Fragewörter, Zahlen 0 bis 10, Berufe.' },
  2: { titel: 'Lektion 2 · Encuentros', frage: 'Sich vorstellen, Herkunft, Verben, Zahlen, Familie.' },
  3: { titel: 'Lektion 3 · Ciudades y pueblos', frage: 'Orte beschreiben, hay und estar, nach dem Weg fragen.' },
  4: { titel: 'Lektion 4 · ¡Que aproveche!', frage: 'Essen und Einkaufen, Uhrzeit, Stammwechsel-Verben, lo / la / los / las.' },
  5: { titel: 'Lektion 5 · De compras', frage: 'Kleidung und Farben, Preise, Vergleiche, „Me queda bien“.' },
  6: { titel: 'Lektion 6 · Así es la vida', frage: 'Schulalltag, Tagesablauf, Perfekt, Pläne mit ir a.' },
  7: { titel: 'Lektion 7 · Relaciones personales', frage: 'Familie und Menschen beschreiben.' },
  8: { titel: 'Lektion 8 · Tiempo libre', frage: 'Freizeit, sich verabreden, Gerundio, Karten kaufen, saber und poder.' },
  9: { titel: 'Lektion 9 · De viaje', frage: 'Reisen, Hotel, Wetter, Himmelsrichtungen, Erlebtes erzählen.' },
  11: { titel: 'Unidad 1 · Vivir, antes y hoy', frage: 'Wohnen und Möbel, Wohnungsanzeigen, Präpositionen, früher und heute (Imperfecto und Indefinido).' },
  12: { titel: 'Unidad 2 · Recuerdos de la infancia', frage: 'Kindheitserinnerungen, Märchen und Spiele, „sehr, sehr“ mit -ísimo, desde / hace.' },
  13: { titel: 'Unidad 3 · Estar en forma', frage: 'Körper und Gesundheit, Ratschläge mit dem Imperativ, gesund essen, Verbgruppen wie tener que.' },
  14: { titel: 'Unidad 4 · De fiesta', frage: 'Feste und Einladungen, Glückwünsche, Geschenke, ir / venir, Vorschläge mit dem Condicional.' },
  15: { titel: 'Unidad 5 · ¡No hay problema!', frage: 'Probleme lösen und reklamieren, Sprachreise, Krankheit, verneinter Imperativ, Partizip als Adjektiv.' },
  16: { titel: 'Unidad 6 · ¡Mucho trabajo!', frage: 'Arbeit und Praktikum, Zukunft (Futuro), por und para, Computer und soziale Netzwerke.' },
  17: { titel: 'Unidad 7 · Nuevos horizontes', frage: 'Reisen und Migration, alguien / nadie / algo, das Plusquamperfekt.' },
  18: { titel: 'Unidad 8 · ¡Que lo pases bien!', frage: 'Feste und Bräuche, Wünsche mit dem Subjuntivo, Konnektoren.' },
  19: { titel: 'Unidad 9 · Nos entendemos bien', frage: 'Sprachen und Länder, mismo, Ausrufe, Indikativ oder Subjuntivo, Missverständnisse zwischen Kulturen.' }
};
const T = (id, nr, jahr, titel, kurz, voraus) => ({ id, nr, jahr, titel, kurz, voraus: voraus || [], caminos: '' });
const THEMEN = [
  T('es0', 0, 1, 'Sonidos y letras: Aussprache', 'Das Alphabet, die wichtigsten Regeln zum Aussprechen und die Betonung. Danach kannst du jedes spanische Wort lesen.', []),
  T('es27', 0, 1, 'Primeras palabras: Fragen, Zahlen 0 bis 10, Berufe', 'Nach Wörtern fragen (¿Qué significa?), die Fragewörter, Zahlen von 0 bis 10, Berufe und „se habla español“.', ['es0']),
  T('es1', 1, 2, '¡Hola! Begrüßen und sich vorstellen', 'Begrüßen, verabschieden, den Namen sagen, sagen woher du kommst: ser, llamarse und die wichtigsten Fragewörter.', ['es27']),
  T('es2', 2, 2, 'Los números y mi edad', 'Zahlen von 0 bis 100, das Alter und das Verb tener (haben).', ['es1']),
  T('es3', 3, 2, 'Mi familia: Artikel, Plural, Adjektive', 'Familie und Freunde beschreiben: el/la/un/una, Mehrzahl, mi/tu/su und Adjektive, die sich anpassen.', ['es1', 'es2']),
  T('es5', 4, 2, '¿Qué te gusta? Essen, Hobbys, -er- und -ir-Verben', 'Sagen, was dir gefällt (gustar), Verben auf -er und -ir, vosotros und „weil“ (porque).', ['es3']),
  T('es4', 5, 3, 'En el colegio: Verben auf -ar', 'Schule und Fächer, Verben auf -ar (hablar, estudiar …), hay und die Verneinung mit no.', ['es5']),
  T('es7', 6, 3, 'Mi casa: Zimmer, Möbel, Orte', 'Die Wohnung beschreiben und sagen, wo etwas ist: estar, hay und Ortswörter wie encima de, debajo de, al lado de.', ['es4']),
  T('es12', 7, 3, 'En la ciudad: Orte und Wege', 'Orte in der Stadt, nach dem Weg fragen und ihn erklären: ir a, hay, Richtungen und Ortswörter.', ['es7']),
  T('es28', 0, 4, 'En el mercado: Lebensmittel und Mengen', 'Lebensmittel, Mengen und Verpackungen (un kilo de, una botella de) und das Einkaufsgespräch: Quería …, Deme …, ¿Cuánto es?', ['es27', 'es5']),
  T('es10', 8, 4, 'Verben mit Stammwechsel', 'Verben wie querer, poder, empezar, dormir: Der Vokal im Stamm verändert sich (e → ie, o → ue).', ['es5']),
  T('es6', 9, 4, 'La hora y el calendario', 'Wochentage, Monate, das Datum und die Uhrzeit: ¿Qué hora es? und ¿A qué hora …?', ['es2', 'es5']),
  T('es18', 10, 4, 'Lo, la, le: Objektpronomen', 'Nomen durch kleine Wörter ersetzen: lo, la, los, las, me, te, le, und wo sie im Satz stehen.', ['es10']),
  T('es29', 0, 4, 'En el restaurante: bestellen und pedir', 'Im Restaurant bestellen (Para mí …, Otro …), das Verb pedir (e → i) und ser/estar beim Essen.', ['es28', 'es10']),
  T('es8', 11, 5, 'La ropa y los colores', 'Kleidung und Farben, Adjektive in der Angleichung, llevar und die Frage nach der Größe.', ['es3']),
  T('es13', 12, 5, 'De compras: Preise und este/ese', 'Zahlen ab 100, Preise, im Geschäft einkaufen und zeigen, welches Ding du meinst (este, ese, aquel).', ['es8', 'es2']),
  T('es20', 13, 5, 'Comparar: más que, menos que, el más', 'Vergleichen und das Beste, Größte, Schnellste benennen: más … que, tan … como, el más, mejor, peor.', ['es13']),
  T('es30', 0, 5, 'Me queda bien: Anprobieren und Meinung', 'Sagen, ob etwas passt (Me queda bien / grande), die Pronomen me, te, le, nos, os, les, Größen und Meinung (Me parece …).', ['es8', 'es18']),
  T('es31', 0, 6, 'La vida escolar: Fächer, Stundenplan, Hausarbeit', 'Schulfächer, Stundenplan und Reihenfolge (primero, luego), Prozent, Hausarbeit und die unregelmäßigen Formen pongo, hago, salgo, vengo, digo.', ['es6', 'es4']),
  T('es9', 14, 6, 'Mi día: reflexive Verben', 'Den Tagesablauf erzählen: levantarse, ducharse, acostarse und die kleinen Wörter me, te, se.', ['es6', 'es7']),
  T('es15', 15, 6, 'Lo que he hecho: pretérito perfecto', 'Erzählen, was heute oder gerade passiert ist: haber + Partizip (he hablado, he comido, he escrito).', ['es9', 'es10']),
  T('es19', 16, 6, 'Las vacaciones: ir a + Infinitiv', 'Reisen und Urlaub, Pläne machen: voy a viajar, vamos a comer; Verkehrsmittel und Unterkünfte.', ['es12', 'es15']),
  T('es32', 0, 7, 'Mi familia grande: Verwandte und conocer', 'Verwandte benennen, conocer (conozco), das kleine a vor Personen und nuestro / vuestro.', ['es3']),
  T('es33', 0, 7, 'La familia de hoy: que, donde und Reaktionen', 'Familienformen, das Besitzwort el mío / el tuyo, Relativsätze mit que und donde und Reaktionen wie ¡Qué pena!', ['es32']),
  T('es34', 0, 7, 'Entrar en contacto: Aussehen und Charakter', 'Menschen beschreiben: Aussehen, Charakter, ser / estar + Adjektiv, tener und llevar, und jemanden mit el de … / la de … erkennbar machen.', ['es33']),
  T('es11', 17, 8, 'Quiero, puedo, prefiero: Wünsche und Möglichkeiten', 'Etwas wollen, können und lieber mögen: querer, poder, preferir mit Infinitiv; Vorschläge machen.', ['es10']),
  T('es35', 0, 8, '¿Vienes con nosotros? Verabreden, conmigo, Telefon', 'Sich verabreden (¿Quedamos?), zusagen und absagen, conmigo / contigo und Telefonieren.', ['es11']),
  T('es36', 0, 8, '¿Qué están haciendo? Gerundio und Ordnungszahlen', 'Sagen, was gerade passiert (estoy comiendo), die Bildung des Gerundio und die Ordnungszahlen primero bis décimo.', ['es35']),
  T('es37', 0, 8, 'Buen fin de semana: Freizeit, Karten, saber und poder', 'Freizeitangebote, Karten kaufen und reservieren, saber oder poder, und todos / la mayoría / algunos.', ['es35', 'es36']),
  T('es38', 0, 9, 'La principal es descansar: Reise, Hotel, lo que', 'Urlaub planen, Reise und Hotel buchen, Jahreszeiten und Monate, lo + Adjektiv und lo que.', ['es14']),
  T('es14', 18, 9, 'El tiempo y las estaciones', 'Wetter und Jahreszeiten: hace sol, llueve, nieva; ser, estar und hay richtig einsetzen.', ['es6']),
  T('es39', 0, 9, '¿Qué tiempo hace? Himmelsrichtungen und Urlaubserlebnisse', 'Himmelsrichtungen, Wetterbericht und vom Urlaub erzählen: Zeitmarker für Perfecto und Indefinido.', ['es14', 'es15']),
  T('es16', 19, 9, 'Ayer: pretérito indefinido (regelmäßig)', 'Abgeschlossene Handlungen in der Vergangenheit: hablé, comí, viví und Zeitangaben wie ayer, el año pasado.', ['es15']),
  T('es17', 20, 9, 'Indefinido: ser, ir, hacer und Co.', 'Die wichtigsten unregelmäßigen Formen des Indefinido: fui, hice, tuve, estuve, dije.', ['es16']),
  /* Band 2 */
  T('es40', 0, 11, 'Mi casa y mi barrio: Wohnen, Möbel, Anzeige', 'Wohnungen und Möbel beschreiben, eine Wohnungsanzeige verstehen und schreiben, sich nach einer Wohnung erkundigen.', ['es7']),
  T('es41', 0, 11, 'Preposiciones: a, en, de, desde, hasta, entre', 'Die wichtigsten Präpositionen sicher einsetzen, mit Ort, Zeit und Richtung, und die betonten Possessivwörter (el mío).', ['es40', 'es33']),
  T('es21', 0, 11, 'Cuando era niño: pretérito imperfecto', 'Gewohnheiten und Beschreibungen in der Vergangenheit: hablaba, comía, era, iba.', ['es17']),
  T('es22', 0, 11, 'Indefinido o imperfecto?', 'Zwei Vergangenheitszeiten unterscheiden: Was geschah (Indefinido), wie war es (Imperfecto)?', ['es21']),
  T('es42', 0, 12, 'Cuando éramos pequeños: Märchen, Spiele, Kindheit', 'Von der Kindheit erzählen: Spiele, Märchen und Erinnerungen mit Imperfecto und Indefinido, dazu Erzählwörter wie un día, de repente.', ['es22']),
  T('es43', 0, 12, 'Riquísimo: -ísimo, desde, hace, desde hace', 'Das absolute „sehr“ (grandísimo, riquísimo) und Zeitangaben: Seit wann? Wie lange schon? Vor wie langer Zeit?', ['es42']),
  T('es26', 0, 13, 'Salud y cuerpo', 'Beim Arzt, Körperteile und Beschwerden: me duele, tener que, deber, mejor + Infinitiv.', ['es14']),
  T('es23', 0, 13, 'El imperativo: Befehle und Ratschläge', 'Bitten, Anweisungen und Ratschläge: habla, come, escribe, no hables, haz, ven, pon.', ['es18', 'es26']),
  T('es44', 0, 13, 'Come bien, vive bien: Ernährung und Fitness', 'Gesund essen und sich fit halten: Ernährung, Sport, Gewohnheiten, Adverbien auf -mente und ein Blogeintrag.', ['es28', 'es23']),
  T('es45', 0, 13, 'Tengo que, acabo de: Verbgruppen', 'Verb plus Infinitiv oder Gerundio: tener que, hay que, deber, acabar de, volver a, empezar a, seguir, estar a punto de.', ['es36', 'es44']),
  T('es46', 0, 14, 'De fiesta: Feste, Einladungen, Glückwünsche', 'Feste feiern, einladen, annehmen und absagen, gratulieren, Geschenke überreichen und darauf reagieren.', ['es35']),
  T('es47', 0, 14, '¿Vienes o voy? ir, venir, Fragewörter, Condicional', 'ir und venir unterscheiden, alle Fragewörter, Vorschläge und höfliche Wünsche mit dem Condicional.', ['es46', 'es12']),
  T('es48', 0, 14, 'Se lo doy: Pronomen kombinieren', 'Das direkte und das indirekte Pronomen zusammen: se lo doy, te lo regalo, me lo trae.', ['es18', 'es46']),
  T('es49', 0, 15, 'Hay un problema: Probleme und Beschwerden', 'Probleme beschreiben, sich beschweren und darauf reagieren, Sprachreise und Ferien mit Pannen.', ['es46']),
  T('es50', 0, 15, 'No te preocupes: Krankheit, verneinter Imperativ', 'Beschwerden beschreiben, Medikamente und Ratschläge, der verneinte Imperativ (no comas, no te levantes).', ['es23', 'es26']),
  T('es51', 0, 15, 'Está roto, está cerrado: Partizip als Adjektiv', 'Das Partizip als Eigenschaftswort (abierto, roto, cansado) und Zustände beschreiben: estar + Partizip.', ['es15', 'es49']),
  T('es52', 0, 16, 'Mucho trabajo: Beruf, Praktikum, Bewerbung', 'Stellenanzeige, Praktikum, Lebenslauf und Bewerbungsschreiben in einfachen Worten.', ['es27', 'es51']),
  T('es24', 0, 16, 'El futuro y el condicional', 'Das Futuro (hablaré) für Pläne und Vermutungen, das Condicional (hablaría) für höfliche Bitten und Wünsche.', ['es19', 'es47']),
  T('es53', 0, 16, 'Por o para? Zwei kleine Wörter', 'por und para unterscheiden: Grund, Zweck, Zeit, Weg, Empfänger.', ['es52']),
  T('es54', 0, 16, 'Internet y redes: Computer, Netzwerke, Neuigkeiten', 'Computer, Internet und soziale Netzwerke: Wortschatz, sicher im Netz, Ratschläge und Meinung.', ['es52', 'es24']),
  T('es55', 0, 17, 'Nuevos horizontes: Reisen und Migration', 'Reisen, Pilgern, Migration und Gründe, ein Land zu verlassen oder zu besuchen, Erfahrungen in der Fremde.', ['es38', 'es17']),
  T('es56', 0, 17, 'Alguien, nadie, algo, nada: Indefinitpronomen', 'Unbestimmte Wörter: alguien, nadie, algo, nada, alguno, ninguno, todo, cada, otro.', ['es55']),
  T('es57', 0, 17, 'Ya había salido: Plusquamperfekt', 'Das Plusquamperfekt (había + Partizip): etwas, das schon vorher passiert war.', ['es15', 'es22']),
  T('es25', 0, 18, 'El subjuntivo: ein erster Einblick', 'Wünsche, Gefühle und Zweifel mit que + Subjuntivo: quiero que vengas, espero que sí, es posible que.', ['es23', 'es24']),
  T('es58', 0, 18, '¡Que lo pases bien! Wünsche mit dem Subjuntivo', 'Gute Wünsche und Grüße: ¡Que lo pases bien!, ¡Ojalá!, Wünsche zu Festen und für andere.', ['es25', 'es46']),
  T('es59', 0, 18, 'Sin embargo, por eso: Konnektoren', 'Sätze verbinden: pero, sin embargo, por eso, además, aunque, así que, porque, cuando, mientras.', ['es22', 'es25']),
  T('es60', 0, 18, 'Fiestas y tradiciones: Año Nuevo, Reyes, Navidad', 'Feste und Bräuche in Spanien und Lateinamerika vergleichen und kurz davon erzählen.', ['es58', 'es59']),
  T('es61', 0, 19, 'Hablamos español: Sprachen, Länder, Nationalitäten', 'Länder, Nationalitäten und Sprachen der spanischsprachigen Welt, Sprachen lernen, Spanglish.', ['es60']),
  T('es62', 0, 19, '¡Vaya! ¡Anda! Ausrufe und mismo', 'Kleine Wörter, die jeder in Spanien sagt: Ausrufe (¡Vaya!, ¡Anda!, ¡Ojalá!) und mismo / mismos.', ['es61']),
  T('es63', 0, 19, 'Creo que o no creo que? Indikativ oder Subjuntivo', 'Meinung und Zweifel: creo que + Indikativ, no creo que + Subjuntivo, und Missverständnisse zwischen Kulturen.', ['es25', 'es62'])
];
/* Hinweis auf die passende Stelle im Buch (nur Lektion bzw. Unidad und Seite) */
const CAMINOS = { es0: 'Lektion 1 A, S. 8', es27: 'Lektion 1 B und C, S. 8', es1: 'Lektion 2 A, S. 22', es2: 'Lektion 2 C, S. 22', es3: 'Lektion 2 und 7, S. 22', es5: 'Lektion 2 C und 3 A', es4: 'Lektion 2 B und 3, S. 40', es7: 'Lektion 3, S. 40', es12: 'Lektion 3 B und C, S. 40',
  es10: 'Lektion 4, S. 62', es6: 'Lektion 4 C und 9, S. 62', es18: 'Lektion 4 A, S. 62', es28: 'Lektion 4 A, S. 62', es31: 'Lektion 6 A, S. 102', es32: 'Lektion 7 A, S. 126', es33: 'Lektion 7 B, S. 126', es34: 'Lektion 7 C, S. 126', es29: 'Lektion 4 B, S. 62', es30: 'Lektion 5 B, S. 84', es8: 'Lektion 5 A, S. 84', es13: 'Lektion 3 B und 5, S. 84', es20: 'Lektion 5 C, S. 84',
  es9: 'Lektion 6 A, S. 102', es15: 'Lektion 6 B, S. 102', es19: 'Lektion 6 C, S. 102', es11: 'Lektion 8 A, S. 148', es35: 'Lektion 8 A, S. 148', es36: 'Lektion 8 B, S. 148', es14: 'Lektion 9 B, S. 166', es37: 'Lektion 8 C, S. 148', es38: 'Lektion 9 A, S. 166', es39: 'Lektion 9 B und C, S. 166', es16: 'Lektion 9 C, S. 166', es17: 'Lektion 9 C, S. 166',
  es40: 'Band 2, Unidad 1', es41: 'Band 2, Unidad 1', es21: 'Band 2, Unidad 1 und 2', es22: 'Band 2, Unidad 1 und 2', es42: 'Band 2, Unidad 2', es43: 'Band 2, Unidad 2', es26: 'Band 2, Unidad 3', es23: 'Band 2, Unidad 3 und 5', es44: 'Band 2, Unidad 3', es45: 'Band 2, Unidad 3',
  es46: 'Band 2, Unidad 4', es47: 'Band 2, Unidad 4', es48: 'Band 2, Unidad 4', es49: 'Band 2, Unidad 5', es50: 'Band 2, Unidad 5', es51: 'Band 2, Unidad 5', es52: 'Band 2, Unidad 6', es24: 'Band 2, Unidad 4 und 6', es53: 'Band 2, Unidad 6', es54: 'Band 2, Unidad 6',
  es55: 'Band 2, Unidad 7', es56: 'Band 2, Unidad 7', es57: 'Band 2, Unidad 7', es25: 'Band 2, Unidad 8', es58: 'Band 2, Unidad 8', es59: 'Band 2, Unidad 8', es60: 'Band 2, Unidad 8', es61: 'Band 2, Unidad 9', es62: 'Band 2, Unidad 9', es63: 'Band 2, Unidad 9' };
THEMEN.forEach((t, i) => { t.nr = i; t.caminos = CAMINOS[t.id] || ''; });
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
const V = (t, sprechen) => `<span lang="es" class="es">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`;
const tab = (kopf, zeilen) => `<div class="tablewrap"><table class="reg"><tr>${kopf.map(k => `<th>${k}</th>`).join('')}</tr>${zeilen.map(z => `<tr>${z.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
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
  /* Plusquamperfekt (Band 2) */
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
