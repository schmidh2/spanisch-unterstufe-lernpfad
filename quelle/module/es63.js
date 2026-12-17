/* Kapitel 63 (Band 2, Unidad 9): ¿Creo que o no creo que? – Indikativ oder Subjuntivo, Meinung und Zweifel, falsche Freunde und Missverständnisse. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es63'), {
  inhalt: [
    { h: 'Indikativ: ich bin sicher, ich sage, was ist', html: `
      <p>Nach Ausdrücken, die etwas als <b>wahr oder sicher</b> hinstellen, steht der <b>Indikativ</b>:</p>
      ${tab(['Ausdruck', 'Beispiel', 'Deutsch'], [
        [V('creo que'), V('Creo que viene.'), 'Ich glaube, er kommt.'], [V('pienso que'), V('Pienso que es buena idea.'), 'Ich denke, das ist eine gute Idee.'],
        [V('sé que'), V('Sé que tienes razón.'), 'Ich weiß, dass du recht hast.'], [V('es verdad que'), V('Es verdad que hace frío.'), 'Es stimmt, dass es kalt ist.'],
        [V('está claro que'), V('Está claro que sabe mucho.'), 'Es ist klar, dass er viel weiß.'], [V('es seguro que'), V('Es seguro que llega.'), 'Es ist sicher, dass er ankommt.']
      ])}` },
    { h: 'Subjuntivo: Zweifel, Wunsch, Gefühl', html: `
      <p>Nach Ausdrücken, die <b>Zweifel, Verneinung, Wunsch, Gefühl oder Wertung</b> zeigen, steht der <b>Subjuntivo</b>:</p>
      ${tab(['Ausdruck', 'Beispiel', 'Deutsch'], [
        [V('no creo que'), V('No creo que venga.'), 'Ich glaube nicht, dass er kommt.'], [V('dudo que'), V('Dudo que tenga razón.'), 'Ich bezweifle, dass er recht hat.'],
        [V('es posible que'), V('Es posible que llueva.'), 'Es kann sein, dass es regnet.'], [V('es probable que'), V('Es probable que llegue tarde.'), 'Er kommt wahrscheinlich zu spät.'],
        [V('quiero que'), V('Quiero que vengas.'), 'Ich möchte, dass du kommst.'], [V('espero que'), V('Espero que te guste.'), 'Ich hoffe, es gefällt dir.'],
        [V('me alegro de que'), V('Me alegro de que estés aquí.'), 'Ich freue mich, dass du hier bist.'], [V('es una pena que'), V('Es una pena que no puedas ir.'), 'Es ist schade, dass du nicht gehen kannst.']
      ])}
      <p><b>Merkhilfe:</b> <b>Wissen und Sagen</b> → <b>Indikativ</b> („das ist so“). <b>Wollen, Fühlen, Zweifeln</b> → <b>Subjuntivo</b> („das ist vielleicht so“).</p>` },
    { h: 'Falsche Freunde und Missverständnisse', html: `
      <p>Manche Wörter sehen deutschen oder englischen Wörtern ähnlich, bedeuten aber etwas anderes:</p>
      ${tab(['Spanisch', 'Bedeutung', 'Nicht verwechseln mit'], [
        [V('la librería'), 'die Buchhandlung', 'nicht „Bibliothek“ (das ist la biblioteca)'], [V('actual'), 'aktuell', 'nicht „tatsächlich“ (das ist real / de verdad)'],
        [V('estar embarazada'), 'schwanger sein', 'nicht „verlegen“ (das ist estar avergonzado)'], [V('estar constipado'), 'verkühlt sein', 'nicht „verstopft“'],
        [V('la carta'), 'der Brief / die Speisekarte', 'nicht „Karte“ im Sinne von Landkarte (el mapa)'], [V('el rato'), 'ein Weilchen', 'nicht „Ratte“ (la rata)']
      ])}` }
  ],
  merke: `<ul>
    <li><b>Indikativ</b> nach: <b>creo que, pienso que, sé que, es verdad que, está claro que, es seguro que</b>.</li>
    <li><b>Subjuntivo</b> nach: <b>no creo que, dudo que, es posible que, es probable que, quiero que, espero que, me alegro de que, es una pena que</b>.</li>
    <li>Merkhilfe: <b>Wissen / Sagen → Indikativ</b> · <b>Wollen / Fühlen / Zweifeln → Subjuntivo</b>.</li>
    <li>Falsche Freunde: <b>la librería</b> = Buchhandlung, <b>la biblioteca</b> = Bibliothek · <b>actual</b> = aktuell.</li></ul>`,
  fehler: `<p><s>${E('No creo que viene.')}</s> → ${E('No creo que venga.')} Nach <i>no creo que</i> brauchst du den Subjuntivo. Dagegen: ${E('Creo que viene.')} (bejaht, Indikativ). Und: <i>librería</i> ist <b>nicht</b> die Bibliothek, das ist <i>biblioteca</i>.</p>`,
  eltern: `<ul>
    <li>Fragen Sie das Kind nach seiner Meinung: <i>¿Crees que hace frío hoy?</i> – <i>Creo que hace frío. / No creo que haga frío.</i> Es genügt, wenn das Kind die Gegenüberstellung <i>creo que + Indikativ</i> / <i>no creo que + Subjuntivo</i> übt.</li>
    <li>Erklären Sie die Kurzformel: <b>Sicher → Indikativ, unsicher → Subjuntivo.</b></li></ul>`,
  karten: [
    ['creo que', 'ich glaube, dass'], ['no creo que', 'ich glaube nicht, dass'], ['pienso que', 'ich denke, dass'], ['sé que', 'ich weiß, dass'], ['dudo que', 'ich bezweifle, dass'], ['es posible que', 'es ist möglich, dass'],
    ['es probable que', 'es ist wahrscheinlich, dass'], ['espero que', 'ich hoffe, dass'], ['quiero que', 'ich möchte, dass'], ['me alegro de que', 'ich freue mich, dass'], ['es una pena que', 'es ist schade, dass'], ['es verdad que', 'es stimmt, dass'],
    ['está claro que', 'es ist klar, dass'], ['la librería', 'die Buchhandlung'], ['la biblioteca', 'die Bibliothek'], ['la carpeta', 'der Ordner'], ['actual', 'aktuell'], ['el rato', 'das Weilchen'], ['la carta', 'der Brief / die Speisekarte']
  ],
  pool: [
    A('Was bedeutet „la librería“?', ['die Buchhandlung', 'die Bibliothek', 'die Schule', 'das Regal'], 0, 'librería = Buchhandlung.'),
    A('Wie heißt „die Bibliothek“?', ['la biblioteca', 'la librería', 'la carpeta', 'el archivo'], 0, 'la biblioteca.'),
    A('Was bedeutet „actual“?', ['aktuell', 'tatsächlich', 'aktiv', 'gestern'], 0, 'actual = aktuell.'),
    A('Welcher Modus nach „creo que“ (bejaht)?', ['Indikativ', 'Subjuntivo', 'Imperativ', 'Infinitiv'], 0, 'creo que + Indikativ.'),
    A('Welcher Modus nach „no creo que“?', ['Subjuntivo', 'Indikativ', 'Imperativ', 'Gerundio'], 0, 'no creo que + Subjuntivo.'),
    A('Welcher Satz ist richtig?', ['No creo que venga.', 'No creo que viene.', 'No creo que vendrá.', 'No creo que vino.'], 0, 'Subjuntivo: venga.'),
    A('Welcher Satz ist richtig?', ['Creo que es verdad.', 'Creo que sea verdad.', 'Creo que fuera verdad.', 'Creo que ser verdad.'], 0, 'Indikativ: es.'),
    A('Welcher Satz ist richtig?', ['Es posible que llueva.', 'Es posible que llueve.', 'Es posible que lloverá.', 'Es posible llueve.'], 0, 'es posible que + Subjuntivo.'),
    L('Creo que ___ razón. (tener, él)', ['tiene'], 'Indikativ: tiene.', 'Setze die Verbform ein.'),
    L('No creo que ___ razón. (tener, él)', ['tenga'], 'Subjuntivo: tenga.', 'Setze die Verbform ein.'),
    L('Espero que te ___ el regalo. (gustar)', ['guste'], 'Subjuntivo: guste.', 'Setze die Verbform ein.'),
    L('Me alegro de que ___ aquí. (estar, tú)', ['estés', 'estes'], 'Subjuntivo: estés.', 'Setze die Verbform ein.'),
    L('Sé que ___ buena idea. (ser)', ['es'], 'sé que + Indikativ.', 'Setze die Verbform ein.'),
    L('Es una pena que no ___ venir. (poder, tú)', ['puedas'], 'Subjuntivo: puedas.', 'Setze die Verbform ein.'),
    Z('Indikativ oder Subjuntivo?', ['Indikativ', 'Subjuntivo'], [['creo que', 0], ['sé que', 0], ['dudo que', 1], ['quiero que', 1]], 'Wissen: Indikativ; Zweifel und Wunsch: Subjuntivo.'),
    Z('Welches Wort ist ein falscher Freund?', ['wirklich dasselbe', 'falscher Freund'], [['la biblioteca = Bibliothek', 0], ['la librería = Bibliothek', 1], ['actual = tatsächlich', 1], ['la carpeta = Ordner', 0]], 'librería ist Buchhandlung, actual heißt aktuell.'),
    K('Klicke die Subjuntivo-Formen an.', 'No creo que *venga* pero espero que *llueva* mañana', 'venga und llueva.'),
    K('Klicke die Ausdrücke an, nach denen der Subjuntivo steht.', 'Es *posible* que venga pero *creo* que no llega hoy', 'es posible que (gemeint ist posible).'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'creo', 'que', 'venga', 'hoy'], 'No creo que venga hoy.', true),
    S('Ordne die Wörter zu einem Satz.', ['Creo', 'que', 'tienes', 'razón'], 'Creo que tienes razón.', true),
    H('No creo que venga a la fiesta.', 'Du hörst einen Satz. Was denkt die Person?', ['Sie glaubt nicht, dass er kommt.', 'Sie weiß, dass er kommt.', 'Sie lädt ihn ein.', 'Sie war schon bei der Party.'], 0, 'no creo que = ich glaube nicht, dass.'),
    H('Creo que es una buena idea.', 'Du hörst einen Satz. Was denkt die Person?', ['Sie hält es für eine gute Idee.', 'Sie hält es für eine schlechte Idee.', 'Sie hat keine Meinung.', 'Sie ist müde.'], 0, 'buena idea.'),
    H('Espero que te guste el regalo.', 'Du hörst einen Satz. Was hofft die Person?', ['dass dir das Geschenk gefällt', 'dass du kommst', 'dass es regnet', 'dass du zahlst'], 0, 'espero que = ich hoffe, dass.'),
    D('No creo que venga.', ['No creo que venga.'], 'Ich glaube nicht, dass er kommt.'),
    D('Creo que tienes razón.', ['Creo que tienes razón.', 'Creo que tienes razon.'], 'Ich glaube, du hast recht.')
  ]
});
