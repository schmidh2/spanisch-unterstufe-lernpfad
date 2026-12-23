/* es18: Nicht alles wiederholen: lo, la, le. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es18'), {
  inhalt: [
    { h: 'Direktes Objekt: lo, la, los, las', html: `
      <p>Ein Nomen, das du nicht noch einmal sagen willst, ersetzt du durch ein kleines Wort. Fürs <b>direkte Objekt</b> (wen oder was?) passt es sich an Geschlecht und Zahl an:</p>
      ${tab(['Nomen', 'Pronomen', 'Beispiel'], [
        ['el libro (m. Sg.)', V('lo'), V('Compro el libro.') + ' → ' + V('Lo compro.')],
        ['la camiseta (w. Sg.)', V('la'), V('Veo la camiseta.') + ' → ' + V('La veo.')],
        ['los zapatos (m. Pl.)', V('los'), V('Quiero los zapatos.') + ' → ' + V('Los quiero.')],
        ['las manzanas (w. Pl.)', V('las'), V('Como las manzanas.') + ' → ' + V('Las como.')]
      ])}
      <p>Das kleine Wort steht <b>direkt vor der gebeugten Verbform</b>: ${V('Lo compro.')} Nicht ${E('Compro lo.')}</p>` },
    { h: 'Mit mir, mit dir: me, te, nos, os', html: `
      ${tab(['Person', 'Pronomen', 'Beispiel'], [
        ['mich', V('me'), V('Mi madre me llama.')], ['dich', V('te'), V('Te veo mañana.')], ['uns', V('nos'), V('Nos esperan en casa.')], ['euch', V('os'), V('Os llamo luego.')]
      ])}
      <p>Für „ihn, sie, es“ nimmt man <b>lo / la</b>, für „sie“ (Mehrzahl) <b>los / las</b>.</p>` },
    { h: 'Indirektes Objekt: le und les', html: `
      <p>Das <b>indirekte Objekt</b> (wem?) ist <b>me, te, le, nos, os, les</b>. Du kennst es schon von ${E('gustar')}: ${V('Me gusta el chocolate.')} (mir). Typische Verben: ${V('dar')} (geben), ${V('decir')} (sagen), ${V('escribir')} (schreiben), ${V('regalar')} (schenken), ${V('preguntar')} (fragen), ${V('enseñar')} (zeigen).</p>
      ${tab(['Beispiel', 'Bedeutung'], [
        [V('Le doy el libro a Ana.'), 'Ich gebe Ana das Buch.'],
        [V('Les escribo una carta.'), 'Ich schreibe ihnen einen Brief.'],
        [V('Te regalo una camiseta.'), 'Ich schenke dir ein T-Shirt.']
      ])}
      <p>Beide gemeinsam: ${V('Se lo doy.')} (Ich gebe es ihm.) Hier wird <b>le + lo</b> zu <b>se lo</b>. Das ist eine Besonderheit und kommt erst später ganz dran.</p>` },
    { h: 'Wo steht das Pronomen?', html: `
      <p>Meist <b>vor</b> dem gebeugten Verb: ${V('Lo veo.')} · ${V('No lo veo.')} Mit einem <b>Infinitiv</b> darfst du es auch hinten anhängen: ${V('Quiero verlo.')} oder ${V('Lo quiero ver.')} Das <b>Verneinungswort</b> steht davor: ${V('No lo quiero ver.')}</p>` }
  ],
  merke: `<ul>
    <li>Direktes Objekt: <b>lo, la, los, las</b> (passen sich an das ersetzte Nomen an).</li>
    <li>me, te, nos, os gelten für direkt und indirekt. Indirekt: <b>le, les</b> (wem?).</li>
    <li>Stellung: <b>vor</b> dem gebeugten Verb (Lo compro) oder am Infinitiv (Quiero comprarlo).</li>
    <li>le + lo → <b>se lo</b>: Se lo doy.</li></ul>`,
  fehler: `<p>Auf Deutsch steht das Pronomen hinten („Ich kaufe es“), auf Spanisch <b>davor</b>: <s>${E('Compro lo.')}</s> → ${E('Lo compro.')} Und ein anderer Klassiker: <s>${E('Le veo a ellos.')}</s> → ${E('Los veo.')} Beim Pronomen für Sachen immer auf das Geschlecht achten: <i>la camiseta</i> → ${E('la')}, <i>el jersey</i> → ${E('lo')}.</p>`,
  eltern: `<ul>
    <li>Eine zentrale Regel: Das Pronomen steht <b>vor</b> dem Verb. Üben Sie Umformungen: „Ich esse den Apfel.“ → <i>Como la manzana</i> → <i>La como.</i>.</li>
    <li>Hilfreich: Immer erst fragen „Wen oder was?“ (direkt, lo/la) und „Wem?“ (indirekt, le).</li></ul>`,
  karten: [
    ['lo', 'ihn, es'], ['la', 'sie (Sing.)'], ['los', 'sie (m. Pl.)'], ['las', 'sie (w. Pl.)'], ['me', 'mich, mir'], ['te', 'dich, dir'], ['le', 'ihm, ihr, Ihnen'], ['les', 'ihnen'], ['Lo compro.', 'Ich kaufe es.'],
    ['La veo.', 'Ich sehe sie.'], ['Te llamo.', 'Ich rufe dich an.'], ['Le doy el libro.', 'Ich gebe ihm das Buch.'], ['Quiero verlo.', 'Ich will es sehen.'], ['regalar', 'schenken'], ['enseñar', 'zeigen, lehren'],
    ['preguntar', 'fragen'], ['dar', 'geben']
  ],
  pool: [
    A('Wie ersetzt du „el libro“ in „Compro el libro“?', ['Lo compro.', 'La compro.', 'Compro lo.', 'Los compro.'], 0, 'el libro = lo.'),
    A('Wie ersetzt du „la camiseta“ in „Veo la camiseta“?', ['La veo.', 'Lo veo.', 'Veo la.', 'Las veo.'], 0, 'la camiseta = la.'),
    A('Wie ersetzt du „los zapatos“ in „Quiero los zapatos“?', ['Los quiero.', 'Las quiero.', 'Lo quiero.', 'Quiero los.'], 0, 'los zapatos = los.'),
    A('Wie sagst du „Ich rufe dich an“?', ['Te llamo.', 'Me llamo.', 'Le llamo.', 'Llamo te.'], 0, 'te = dich.'),
    A('Wie sagst du „Ich gebe ihr das Buch“ (a Ana)?', ['Le doy el libro.', 'La doy el libro.', 'Lo doy el libro.', 'Doy le el libro.'], 0, 'Indirektes Objekt (wem?): le.'),
    A('Wo darf das Pronomen stehen?', ['Lo quiero ver. / Quiero verlo.', 'Quiero lo ver.', 'Quiero ver lo.', 'Lo quiero lo ver, por favor.'], 0, 'Vor dem gebeugten Verb oder am Infinitiv.'),
    L('Compro el pan. → ___ compro.', ['lo'], 'el pan → lo.', 'Setze das Pronomen ein.'),
    L('Como las manzanas. → ___ como.', ['las'], 'las manzanas → las.', 'Setze das Pronomen ein.'),
    L('Veo a Ana. → ___ veo.', ['la'], 'Ana (w.) → la.', 'Setze das Pronomen ein.'),
    L('Mi madre ___ llama. (mich)', ['me'], 'me = mich.', 'Setze das Pronomen ein.'),
    L('Yo ___ doy un regalo a mi amigo. (ihm)', ['le'], 'indirekt: le.', 'Setze das Pronomen ein.'),
    L('Quiero ver la película. → Quiero ___ . (sie sehen)', ['verla'], 'am Infinitiv: verla.', 'Schreibe die Form mit Pronomen.'),
    Z('Welches Pronomen ersetzt das Nomen?', ['lo', 'la', 'los', 'las'], [['el libro', 0], ['la casa', 1], ['los zapatos', 2], ['las llaves', 3]], 'el libro: lo, la casa: la, los zapatos: los, las llaves: las.'),
    Z('Wen oder was? Wem?', ['direkt (wen/was)', 'indirekt (wem)'], [['lo', 0], ['la', 0], ['le', 1], ['les', 1]], 'lo/la: direkt, le/les: indirekt.'),
    K('Klicke alle Objektpronomen an.', 'yo *la* veo y tú *me* llamas y mi madre *le* escribe', 'la, me und le sind Objektpronomen.'),
    K('Klicke alle Verben an.', 'lo *compro* y la *veo* y le *doy* un libro', 'compro, veo und doy sind Verben (die Pronomen davor sind nicht gemeint).'),
    S('Ordne die Wörter zu einem Satz.', ['Lo', 'compro', 'en', 'el', 'mercado'], 'Lo compro en el mercado.', true),
    S('Ordne die Wörter zu einem Satz.', ['Le', 'doy', 'el', 'libro', 'a', 'Ana'], 'Le doy el libro a Ana.', true),
    H('La veo todos los días.', 'Du hörst einen Satz. Was heißt er?', ['Ich sehe sie jeden Tag.', 'Ich rufe sie jeden Tag an.', 'Ich kaufe sie jeden Tag.', 'Ich esse sie jeden Tag.'], 0, 'la veo = ich sehe sie.'),
    H('Le regalo una camiseta a mi hermano.', 'Du hörst einen Satz. Wem wird etwas geschenkt?', ['dem Bruder', 'der Schwester', 'der Mutter', 'dem Freund'], 0, 'a mi hermano = dem Bruder.'),
    H('Te llamo mañana.', 'Du hörst einen Satz. Was heißt er?', ['Ich rufe dich morgen an.', 'Ich besuche dich morgen.', 'Ich sehe dich morgen.', 'Ich rufe ihn morgen an.'], 0, 'te llamo = ich rufe dich an.'),
    D('Lo compro hoy.', ['Lo compro hoy.'], 'Ich kaufe es heute.'),
    D('Te llamo mañana.', ['Te llamo mañana.'], 'Ich rufe dich morgen an.'),
    L('¿Quiere pan? – Sí, ___ quiero.', ['lo'], 'el pan → lo.', 'Setze das Pronomen ein.')
  ]
});
