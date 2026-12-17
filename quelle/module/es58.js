/* Kapitel 58 (Band 2, Unidad 8): ¡Que lo pases bien! – gute Wünsche mit dem Subjuntivo, ojalá. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es58'), {
  inhalt: [
    { h: 'Gute Wünsche: Que + Subjuntivo', html: `
      <p>Wünsche beginnen oft mit <b>que</b> und stehen im <b>Subjuntivo</b>. Dahinter versteckt sich ein „Ich wünsche, dass …“ (<i>Deseo que…</i>), das man einfach weglässt.</p>
      ${tab(['Spanisch', 'Deutsch', 'Anlass'], [
        [V('¡Que lo pases bien!'), 'Viel Spaß! (Mach es dir schön!)', 'bei einer Party, einer Reise'], [V('¡Que tengas un buen día!'), 'Schönen Tag!', 'zum Abschied'],
        [V('¡Que te mejores!'), 'Gute Besserung!', 'bei Krankheit'], [V('¡Que descanses!'), 'Schlaf gut!', 'am Abend'],
        [V('¡Que tengas suerte!'), 'Viel Glück!', 'vor einer Prüfung'], [V('¡Que disfrutes!'), 'Genieß es!', 'beim Essen, im Urlaub'],
        [V('¡Que cumplas muchos más!'), 'Noch viele Geburtstage!', 'zum Geburtstag'], [V('¡Que aproveche!'), 'Guten Appetit!', 'beim Essen']
      ])}
      <p>Mit <b>usted</b> (höflich): <i>¡Que lo pase bien! ¡Que tenga un buen día!</i> Mit <b>vosotros</b>: <i>¡Que lo paséis bien! ¡Que tengáis un buen día!</i></p>` },
    { h: 'Ojalá: hoffentlich', html: `
      <p><b>Ojalá</b> + Subjuntivo drückt einen <b>Wunsch oder eine Hoffnung</b> aus: „Hoffentlich …“</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Ojalá haga buen tiempo.'), 'Hoffentlich ist das Wetter schön.'], [V('Ojalá vengas a mi fiesta.'), 'Hoffentlich kommst du zu meiner Party.'],
        [V('Ojalá apruebe el examen.'), 'Hoffentlich bestehe ich die Prüfung.'], [V('Ojalá sea verdad.'), 'Hoffentlich stimmt es.']
      ])}
      <p>Ohne Subjuntivo gibt es auch kurze Wünsche: ${V('¡Feliz cumpleaños!')} · ${V('¡Felices fiestas!')} · ${V('¡Buen viaje!')} · ${V('¡Buena suerte!')}</p>` },
    { h: 'Wünsche aussprechen: deseo, espero, quiero que', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Deseo que seas muy feliz.'), 'Ich wünsche dir, dass du sehr glücklich bist.'], [V('Espero que te guste el regalo.'), 'Ich hoffe, dass dir das Geschenk gefällt.'],
        [V('Quiero que lo pases genial.'), 'Ich möchte, dass du es toll hast.'], [V('Me alegro de que vengas.'), 'Ich freue mich, dass du kommst.']
      ])}
      <p>Subjuntivo-Formen (Präsens), die du brauchst: <b>-ar → -e</b> (<i>pases</i>), <b>-er / -ir → -a</b> (<i>tengas, vengas</i>). Unregelmäßig: <i>sea, vaya, haga, esté, tenga, venga</i>.</p>` }
  ],
  merke: `<ul>
    <li>Wünsche: <b>¡Que + Subjuntivo!</b>: <i>¡Que lo pases bien! ¡Que te mejores! ¡Que descanses!</i></li>
    <li><b>Ojalá + Subjuntivo</b> = hoffentlich: <i>Ojalá vengas.</i></li>
    <li>Bildung (tú): <b>-ar → -es</b> (pases), <b>-er / -ir → -as</b> (tengas). usted: -e / -a. vosotros: -éis / -áis.</li>
    <li>Unregelmäßig: <b>sea, vaya, haga, esté, tenga, venga</b>.</li></ul>`,
  fehler: `<p><s>${E('¡Que pasas bien!')}</s> → ${E('¡Que lo pases bien!')} Nach <i>que</i> steht beim Wunsch der <b>Subjuntivo</b> (<i>pases</i>), nicht der normale Indikativ (<i>pasas</i>). Nach <i>ojalá</i> ebenso: <s>${E('Ojalá vienes.')}</s> → ${E('Ojalá vengas.')}</p>`,
  eltern: `<ul>
    <li>Wünschen Sie dem Kind auf Spanisch alles Gute in alltäglichen Momenten: <i>¡Que tengas un buen día!</i> (zur Schule), <i>¡Que descanses!</i> (gute Nacht), <i>¡Que aproveche!</i> (Essen).</li>
    <li>Das Kind antwortet <i>Igualmente</i> („Gleichfalls“) oder <i>Gracias, igualmente.</i></li></ul>`,
  karten: [
    ['¡Que lo pases bien!', 'Viel Spaß!'], ['¡Que tengas un buen día!', 'Schönen Tag!'], ['¡Que te mejores!', 'Gute Besserung!'], ['¡Que descanses!', 'Schlaf gut!'], ['¡Que tengas suerte!', 'Viel Glück!'],
    ['¡Que disfrutes!', 'Genieß es!'], ['¡Que aproveche!', 'Guten Appetit!'], ['Ojalá', 'hoffentlich'], ['Ojalá vengas.', 'Hoffentlich kommst du.'], ['Espero que sí.', 'Ich hoffe es.'], ['igualmente', 'gleichfalls'],
    ['pases', 'du verbringst (Subjuntivo)'], ['tengas', 'du hast (Subjuntivo)'], ['vengas', 'du kommst (Subjuntivo)'], ['sea', 'sei (Subjuntivo)'], ['vaya', 'gehe (Subjuntivo)'], ['haga', 'mache (Subjuntivo)'], ['¡Buen viaje!', 'Gute Reise!'], ['¡Buena suerte!', 'Viel Glück!']
  ],
  pool: [
    A('Was sagst du zu jemandem, der in den Urlaub fährt?', ['¡Que lo pases bien!', '¡Que te mejores!', '¡Que aproveche!', '¡Que descanses!'], 0, 'lo pases bien = viel Spaß.'),
    A('Was sagst du zu einem kranken Freund?', ['¡Que te mejores!', '¡Que aproveche!', '¡Que disfrutes!', '¡Feliz Navidad!'], 0, 'mejorarse = besser werden.'),
    A('Was sagst du, bevor jemand schlafen geht?', ['¡Que descanses!', '¡Que aproveche!', '¡Que te mejores!', '¡Buen viaje!'], 0, 'descansar = ausruhen.'),
    A('Was bedeutet „Ojalá“?', ['hoffentlich', 'vielleicht', 'bitte', 'danke'], 0, 'ojalá = hoffentlich.'),
    A('Welche Form stimmt? „Ojalá ___ a mi fiesta.“ (du kommst)', ['vengas', 'vienes', 'venir', 'vendrás'], 0, 'Subjuntivo von venir: vengas.'),
    A('Welche Form stimmt? „¡Que tú ___ buena suerte!“ (haben)', ['tengas', 'tienes', 'tengo', 'tener'], 0, 'tener → tengas.'),
    A('Was antwortest du auf „¡Que lo pases bien!“?', ['Gracias, igualmente.', 'Lo siento.', 'No hacía falta.', 'Me encuentro mal.'], 0, 'igualmente = gleichfalls.'),
    A('Was bedeutet „Espero que sí“?', ['Ich hoffe es.', 'Ich weiß es.', 'Ich glaube nicht.', 'Ich bin dagegen.'], 0, 'esperar = hoffen.'),
    L('¡Que lo ___ bien! (pasar, tú, Subjuntivo)', ['pases'], '-ar → -es.', 'Setze die Verbform ein.'),
    L('¡Que ___ un buen día! (tener, tú, Subjuntivo)', ['tengas'], 'tener → tengas.', 'Setze die Verbform ein.'),
    L('¡Que ___ ! (descansar, tú)', ['descanses'], '-ar → -es.', 'Setze die Verbform ein.'),
    L('Ojalá ___ buen tiempo. (hacer, Subjuntivo)', ['haga'], 'hacer → haga.', 'Setze die Verbform ein.'),
    L('Ojalá ___ verdad. (ser, Subjuntivo)', ['sea'], 'ser → sea.', 'Setze die Verbform ein.'),
    L('Gracias, ___ . (gleichfalls)', ['igualmente'], 'igualmente.', 'Schreibe das Wort.'),
    Z('Anlass und Wunsch', ['Prüfung', 'Krankheit', 'Essen'], [['¡Que tengas suerte!', 0], ['¡Que te mejores!', 1], ['¡Que aproveche!', 2], ['¡Mucha suerte!', 0]], 'Suerte = Prüfung, mejorarse = Krankheit, aproveche = Essen.'),
    Z('Indikativ oder Subjuntivo?', ['Indikativ', 'Subjuntivo'], [['pasas', 0], ['pases', 1], ['tienes', 0], ['tengas', 1]], 'pases und tengas stehen im Subjuntivo.'),
    K('Klicke die Subjuntivo-Formen an.', '¡Que *pases* un buen día y *tengas* mucha suerte hoy', 'pases und tengas.'),
    K('Klicke die Wunschwörter an.', '*Ojalá* vengas a mi fiesta y *espero* que te guste', 'ojalá und espero.'),
    S('Ordne die Wörter zu einem Satz.', ['Que', 'lo', 'pases', 'bien'], 'Que lo pases bien.', true),
    S('Ordne die Wörter zu einem Satz.', ['Ojalá', 'vengas', 'a', 'mi', 'fiesta'], 'Ojalá vengas a mi fiesta.', true),
    H('¡Que tengas un buen día!', 'Du hörst einen Wunsch. Was wird gewünscht?', ['ein schöner Tag', 'gute Besserung', 'viel Glück', 'gute Reise'], 0, 'buen día = schöner Tag.'),
    H('¡Que te mejores pronto!', 'Du hörst einen Wunsch. Wann wird er gesagt?', ['wenn jemand krank ist', 'zum Geburtstag', 'vor dem Essen', 'bei der Abreise'], 0, 'mejorarse = gesund werden.'),
    H('Ojalá haga buen tiempo mañana.', 'Du hörst einen Satz. Was hofft die Person?', ['dass das Wetter schön wird', 'dass es regnet', 'dass es schneit', 'dass die Schule ausfällt'], 0, 'haga buen tiempo = schönes Wetter.'),
    D('¡Que lo pases bien!', ['¡Que lo pases bien!', 'Que lo pases bien!', 'Que lo pases bien'], 'Viel Spaß!'),
    D('Ojalá vengas.', ['Ojalá vengas.', 'Ojala vengas.'], 'Hoffentlich kommst du.')
  ]
});
