/* Kapitel 44 (Band 2, Unidad 3): Come bien, vive bien – Ernährung, Fitness, Adverbien auf -mente, Blogeintrag. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es44'), {
  inhalt: [
    { h: 'Gesund essen', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la fruta'), 'das Obst', V('la verdura'), 'das Gemüse'],
        [V('el pescado'), 'der Fisch', V('la carne'), 'das Fleisch'],
        [V('las legumbres'), 'die Hülsenfrüchte', V('los cereales'), 'das Getreide / Müsli'],
        [V('el aceite de oliva'), 'das Olivenöl', V('los dulces'), 'die Süßigkeiten'],
        [V('una dieta equilibrada'), 'eine ausgewogene Ernährung', V('saludable'), 'gesund']
      ])}
      <p>${V('Como fruta todos los días.')} · ${V('Los dulces no son muy saludables.')} · ${V('Es importante beber agua.')} · ${V('Una dieta equilibrada tiene de todo un poco.')}</p>` },
    { h: 'Wie oft? Fit bleiben', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('siempre'), 'immer', V('a menudo'), 'oft'],
        [V('a veces'), 'manchmal', V('casi nunca'), 'fast nie'],
        [V('nunca'), 'nie', V('todos los días'), 'jeden Tag'],
        [V('una vez a la semana'), 'einmal pro Woche', V('dos veces al mes'), 'zweimal im Monat']
      ])}
      <p>${V('Hago deporte tres veces a la semana.')} · ${V('Corro por el parque.')} · ${V('Nado en verano.')} · ${V('Duermo ocho horas cada noche.')} · ${V('Cuidarse')} bedeutet <i>auf sich achten</i>: ${V('Me cuido mucho.')}</p>` },
    { h: 'Adverbien auf -mente', html: `
      <p>Aus einem Adjektiv wird ein Adverb (Wie? Auf welche Weise?), indem du <b>-mente</b> an die <b>weibliche Form</b> hängst.</p>
      ${tab(['Adjektiv', 'weiblich', 'Adverb', 'Deutsch'], [
        [V('lento'), 'lenta', V('lentamente'), 'langsam'], [V('rápido'), 'rápida', V('rápidamente'), 'schnell'], [V('claro'), 'clara', V('claramente'), 'deutlich'],
        [V('fácil'), 'fácil', V('fácilmente'), 'leicht'], [V('feliz'), 'feliz', V('felizmente'), 'glücklicherweise'], [V('normal'), 'normal', V('normalmente'), 'normalerweise']
      ])}
      <p>Der Akzent des Adjektivs bleibt: <i>rápido → rápidamente</i>. Stehen zwei Adverbien nebeneinander, hat nur das letzte -mente: ${V('Habla lenta y claramente.')}</p>
      <p>Oft nimmt man auch <b>con + Nomen</b>: ${V('con cuidado')} (vorsichtig), ${V('con calma')} (ruhig).</p>` },
    { h: 'Ein kleiner Blogeintrag', html: `
      <p class="es">${V('Hola a todos. Antes comía muchos dulces, pero ahora como más fruta y verdura. Hago deporte dos veces a la semana y duermo ocho horas. Normalmente me siento mucho mejor. ¡Cuidaos!')}</p>
      <p>Nützlich: ${V('Antes … pero ahora …')} (früher … aber jetzt …), ${V('Normalmente')} (normalerweise), ${V('Me siento mejor')} (ich fühle mich besser).</p>` }
  ],
  merke: `<ul>
    <li>Ernährung: <b>la fruta, la verdura, el pescado, la carne, las legumbres</b>. <b>saludable</b> = gesund.</li>
    <li>Häufigkeit: <b>siempre, a menudo, a veces, casi nunca, nunca</b> · <b>una vez a la semana</b>, <b>dos veces al mes</b>.</li>
    <li>Adverb: <b>weibliche Form + -mente</b>: <i>lenta → lentamente</i>, <i>fácil → fácilmente</i>. Der Akzent bleibt: <i>rápidamente</i>.</li>
    <li>Zwei Adverbien: nur das <b>letzte</b> bekommt -mente: <i>lenta y claramente</i>.</li></ul>`,
  fehler: `<p><s>${E('lentomente')}</s> → ${E('lentamente')}, denn du brauchst die <b>weibliche</b> Form (<i>lenta</i>). Und „pro Woche“ heißt <i>a la semana</i>, nicht <s>por semana</s>: ${E('Hago deporte dos veces a la semana.')}</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Con qué frecuencia haces deporte?</i> – <i>Hago deporte … veces a la semana.</i> Das Kind benutzt <i>una vez / dos veces a la semana</i>.</li>
    <li>Fragen Sie nach dem Frühstück: <i>¿Qué desayunas normalmente?</i></li></ul>`,
  karten: [
    ['la fruta', 'das Obst'], ['la verdura', 'das Gemüse'], ['el pescado', 'der Fisch'], ['la carne', 'das Fleisch'], ['las legumbres', 'die Hülsenfrüchte'], ['los dulces', 'die Süßigkeiten'],
    ['saludable', 'gesund (für die Gesundheit)'], ['una dieta equilibrada', 'eine ausgewogene Ernährung'], ['siempre', 'immer'], ['a menudo', 'oft'], ['a veces', 'manchmal'], ['casi nunca', 'fast nie'],
    ['una vez a la semana', 'einmal pro Woche'], ['hacer deporte', 'Sport treiben'], ['correr', 'laufen'], ['nadar', 'schwimmen'], ['lentamente', 'langsam'], ['rápidamente', 'schnell'],
    ['fácilmente', 'leicht'], ['normalmente', 'normalerweise'], ['cuidarse', 'auf sich achten'], ['Me siento mejor.', 'Ich fühle mich besser.']
  ],
  pool: [
    A('Was bedeutet „a veces“?', ['manchmal', 'oft', 'immer', 'nie'], 0, 'a veces = manchmal.'),
    A('Was bedeutet „casi nunca“?', ['fast nie', 'fast immer', 'manchmal', 'jeden Tag'], 0, 'casi nunca = fast nie.'),
    A('Was bedeutet „una dieta equilibrada“?', ['eine ausgewogene Ernährung', 'eine Diät zum Abnehmen', 'ein Rezept', 'ein Frühstück'], 0, 'equilibrada = ausgewogen.'),
    A('Wie heißt „das Gemüse“?', ['la verdura', 'la fruta', 'la carne', 'el pescado'], 0, 'la verdura = Gemüse.'),
    A('Welches Adverb entsteht aus „rápido“?', ['rápidamente', 'rapidomente', 'rápidomente', 'rapidamente'], 0, 'rápida + mente, Akzent bleibt.'),
    A('Welches Adverb entsteht aus „fácil“?', ['fácilmente', 'facilamente', 'fácilomente', 'fácil-mente'], 0, 'fácil bleibt, + mente.'),
    A('Was bedeutet „dos veces a la semana“?', ['zweimal pro Woche', 'jede zweite Woche', 'zwei Wochen lang', 'seit zwei Wochen'], 0, 'a la semana = pro Woche.'),
    A('Wie sagst du „Ich treibe Sport“?', ['Hago deporte.', 'Soy deporte.', 'Tengo deporte.', 'Voy deporte.'], 0, 'hacer deporte.'),
    L('Hago deporte ___ veces a la semana. (zwei)', ['dos'], 'dos veces.', 'Schreibe das Wort.'),
    L('Hablo ___ . (langsam, lento)', ['lentamente'], 'lenta + mente.', 'Schreibe das Wort.'),
    L('___ como fruta. (immer)', ['siempre'], 'siempre = immer.', 'Schreibe das Wort.'),
    L('Los dulces no son muy ___ . (gesund)', ['saludables'], 'Mehrzahl: saludables.', 'Schreibe das Wort.'),
    L('Duermo ocho horas ___ noche. (jede)', ['cada'], 'cada noche.', 'Welches Wort fehlt?'),
    L('Antes comía dulces, pero ___ como fruta. (jetzt)', ['ahora'], 'ahora = jetzt.', 'Schreibe das Wort.'),
    Z('Wie oft? Ordne zu.', ['immer / oft', 'selten / nie'], [['siempre', 0], ['a menudo', 0], ['casi nunca', 1], ['nunca', 1]], 'siempre und a menudo = oft, casi nunca und nunca = selten.'),
    Z('Gesund oder weniger gesund?', ['gesund', 'weniger gesund'], [['la fruta', 0], ['las legumbres', 0], ['los dulces', 1], ['las patatas fritas', 1]], 'Obst und Hülsenfrüchte sind gesund, Süßes und Pommes weniger.'),
    K('Klicke die Adverbien auf -mente an.', 'Ella habla *lentamente* y camina *rápidamente* por el parque', 'lentamente und rápidamente.'),
    K('Klicke die Sportarten an.', 'Los fines de semana *corro* por el parque y en verano *nado* en el lago', 'corro und nado.'),
    S('Ordne die Wörter zu einem Satz.', ['Hago', 'deporte', 'tres', 'veces', 'a', 'la', 'semana'], 'Hago deporte tres veces a la semana.', true),
    S('Ordne die Wörter zu einem Satz.', ['Normalmente', 'desayuno', 'fruta', 'y', 'pan'], 'Normalmente desayuno fruta y pan.', true),
    H('Como fruta todos los días y bebo mucha agua.', 'Du hörst einen Satz. Was macht die Person?', ['Sie isst Obst und trinkt viel Wasser.', 'Sie isst nur Fleisch.', 'Sie trinkt keinen Saft.', 'Sie isst nie Obst.'], 0, 'fruta, agua.'),
    H('Hago deporte dos veces a la semana.', 'Du hörst einen Satz. Wie oft treibt die Person Sport?', ['zweimal pro Woche', 'jeden Tag', 'einmal im Monat', 'nie'], 0, 'dos veces a la semana.'),
    H('Habla lenta y claramente.', 'Du hörst einen Satz. Wie spricht die Person?', ['langsam und deutlich', 'schnell und laut', 'leise und kurz', 'ruhig und freundlich'], 0, 'lentamente, claramente.'),
    D('Hago deporte todos los días.', ['Hago deporte todos los días.', 'Hago deporte todos los dias.'], 'Ich treibe jeden Tag Sport.'),
    D('Como fruta y verdura.', ['Como fruta y verdura.'], 'Ich esse Obst und Gemüse.')
  ]
});
