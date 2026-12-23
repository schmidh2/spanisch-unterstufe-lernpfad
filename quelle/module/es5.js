/* es5: Mögen und tun: gustar, Verben auf -er und -ir. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es5'), {
  inhalt: [
    { h: 'Essen und Trinken', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el pan'), 'Brot', V('la leche'), 'Milch'],
        [V('el queso'), 'Käse', V('la manzana'), 'Apfel'],
        [V('el zumo'), 'Saft', V('el helado'), 'Eis'],
        [V('la ensalada'), 'Salat', V('las patatas'), 'Kartoffeln'],
        [V('el agua'), 'Wasser', V('el pollo'), 'Hähnchen']
      ])}
      <p class="small">Eine Ausnahme zum Merken: ${E('agua')} ist weiblich, hat aber im Singular den Artikel ${E('el')}: ${E('el agua fría')} (das kalte Wasser).</p>` },
    { h: 'gustar: etwas mögen', html: `
      <p>Auf Spanisch sagst du nicht „ich mag“, sondern „es gefällt mir“: ${V('Me gusta el chocolate.')} Das Verb ${E('gustar')} richtet sich nach dem, was gefällt, nicht nach dir.</p>
      ${tab(['Was gefällt?', 'Form', 'Beispiel'], [
        ['eine Sache (Einzahl) oder eine Tätigkeit', E('gusta'), V('Me gusta el pan.') + '<br>' + V('Me gusta bailar.')],
        ['mehrere Sachen (Mehrzahl)', E('gustan'), V('Me gustan las manzanas.')]
      ])}
      <p>Wem gefällt es? ${E('me')} (mir), ${E('te')} (dir), ${E('le')} (ihm, ihr, Ihnen): ${V('¿Te gusta el queso?')} · ${V('No me gusta la leche.')} · ${V('A mi hermana le gusta cantar.')}</p>
      <p>Mit ${E('me encanta')} sagst du „ich liebe es“: ${V('Me encanta el helado.')} Zustimmen kannst du mit ${V('A mí también.')} (mir auch).</p>` },
    { h: 'Verben auf -er und -ir', html: `
      <p>Verben auf <b>-er</b> (${V('comer')}, ${V('beber')}, ${V('aprender')}, ${V('leer')}) und auf <b>-ir</b> (${V('vivir')}, ${V('escribir')}, ${V('abrir')}) funktionieren fast wie die auf -ar. Der Unterschied steckt nur bei <b>nosotros</b> und <b>vosotros</b>:</p>
      ${tab(['Person', '-er (comer)', '-ir (vivir)'], [
        [E('yo'), V('como'), V('vivo')], [E('tú'), V('comes'), V('vives')], [E('él / ella / usted'), V('come'), V('vive')],
        [E('nosotros / nosotras'), V('comemos'), V('vivimos')], [E('vosotros / vosotras'), V('coméis'), V('vivís')], [E('ellos / ellas / ustedes'), V('comen'), V('viven')]
      ])}
      <p>Beispiele: ${V('Como un bocadillo.')} · ${V('¿Dónde vives?')} · ${V('Vivo en Pressbaum.')} · ${V('Escribimos en el cuaderno.')}</p>` },
    { h: 'Zwei wichtige Unregelmäßige: ir und hacer', html: `
      ${tab(['Person', 'ir (gehen, fahren)', 'hacer (machen, tun)'], [
        [E('yo'), V('voy'), V('hago')], [E('tú'), V('vas'), V('haces')], [E('él / ella / usted'), V('va'), V('hace')],
        [E('nosotros / nosotras'), V('vamos'), V('hacemos')], [E('vosotros / vosotras'), V('vais'), V('hacéis')], [E('ellos / ellas / ustedes'), V('van'), V('hacen')]
      ])}
      <p>${E('ir')} verbindest du mit <b>a</b>: ${V('Voy a casa.')} Vor ${E('el')} wird daraus ${E('al')}: ${V('Voy al colegio.')} ${E('hacer')} brauchst du für „Hobbys“: ${V('Hago deporte.')} · ${V('Hacemos los deberes.')}</p>` },
    { h: 'Weil, aber, und', html: `
      <p>${V('¿Por qué?')} (zwei Wörter, mit Akzent) fragt „warum?“, ${V('porque')} (ein Wort, ohne Akzent) antwortet „weil“: ${V('¿Por qué estudias español? – Porque me gusta.')}</p>
      <p>Verbinden kannst du mit ${V('y')} (und), ${V('pero')} (aber) und ${V('también')} (auch): ${V('Me gusta el pan, pero no me gusta la leche.')}</p>` }
  ],
  merke: `<ul>
    <li><b>gustar</b>: <b>me gusta</b> + Einzahl oder Tätigkeit, <b>me gustan</b> + Mehrzahl. Dazu der Artikel: Me gusta <b>el</b> chocolate.</li>
    <li>-er: o, es, e, <b>emos, éis</b>, en. -ir: o, es, e, <b>imos, ís</b>, en.</li>
    <li><b>ir</b>: voy, vas, va, vamos, vais, van. <b>hacer</b>: hago, haces, hace, hacemos, hacéis, hacen.</li>
    <li><b>¿por qué?</b> fragt, <b>porque</b> antwortet.</li></ul>`,
  fehler: `<p>Viele sagen <s>${E('Me gusta las manzanas.')}</s>, weil im Deutschen „ich mag“ steht. Weil <b>mehrere</b> Dinge gefallen, braucht das Verb die Mehrzahl: ${E('Me gustan las manzanas.')} Und bei ${E('Me gusta bailar.')} bleibt es bei der Einzahl, weil eine Tätigkeit gefällt.</p>`,
  eltern: `<ul>
    <li>Das Wichtigste und Schwierigste: <i>gustar</i> funktioniert „andersherum“ (es gefällt mir). Wenn Ihr Kind <i>Me gusta</i> und <i>Me gustan</i> unterscheiden kann, hat es die Idee verstanden.</li>
    <li>Neue Verbgruppen: -er und -ir sind fast gleich, nur <i>nosotros</i> und <i>vosotros</i> unterscheiden sich. Dazu kommen die Unregelmäßigen <i>ir</i> und <i>hacer</i>.</li>
    <li>Gutes Familienspiel: Jede Person sagt einen Satz mit <i>Me gusta …</i>, <i>No me gusta …</i> und begründet mit <i>porque</i>. Die Lösungen zeigt der Eltern-Modus.</li></ul>`,
  karten: [
    ['el pan', 'das Brot'], ['la leche', 'die Milch'], ['el queso', 'der Käse'], ['la manzana', 'der Apfel'], ['el zumo', 'der Saft'], ['el helado', 'das Eis'], ['la ensalada', 'der Salat'], ['las patatas', 'die Kartoffeln'],
    ['Me gusta el pan.', 'Ich mag Brot. (Brot gefällt mir.)'], ['No me gustan las patatas.', 'Ich mag keine Kartoffeln.'], ['¿Qué te gusta?', 'Was magst du?'], ['comer', 'essen'], ['beber', 'trinken'], ['vivir', 'wohnen, leben'],
    ['leer', 'lesen'], ['escribir', 'schreiben'], ['bailar', 'tanzen'], ['porque', 'weil'], ['¿Por qué?', 'Warum?'], ['ir', 'gehen, fahren'], ['hacer', 'machen, tun']
  ],
  pool: [
    A('Wie sagst du „Ich mag Äpfel“?', ['Me gustan las manzanas.', 'Me gusta las manzanas.', 'Me gustan manzana.', 'Gusto las manzanas.'], 0, 'Mehrere Dinge gefallen: me gustan.'),
    A('Welcher Satz ist richtig?', ['Me gusta bailar.', 'Me gustan bailar.', 'Yo gusto bailar.'], 0, 'Nach einer Tätigkeit steht gusta (Einzahl).'),
    A('Was bedeutet „¿Qué te gusta?“', ['Was magst du?', 'Was isst du?', 'Wo wohnst du?', 'Wer bist du?'], 0, '¿Qué te gusta? = Was gefällt dir? = Was magst du?'),
    A('Wie heißt „wir essen“?', ['comemos', 'comamos', 'comimos', 'coméis'], 0, 'nosotros: -er → -emos.'),
    A('Wie heißt „ihr wohnt“ (vivir, Spanien)?', ['vivís', 'viven', 'vivimos', 'vives'], 0, 'vosotros: -ir → -ís (mit Akzent).'),
    A('Wie schreibst du die Frage „Warum?“', ['¿Por qué?', '¿Porque?', '¿Porqué?'], 0, 'Die Frage hat zwei Wörter und einen Akzent. Die Antwort „weil“ ist porque, ein Wort.'),
    L('Yo ___ pan. (comer)', ['como'], 'yo: -er → como.', 'Setze die richtige Form von comer ein.'),
    L('Tú ___ agua. (beber)', ['bebes'], 'tú: -es → bebes.', 'Setze die richtige Form von beber ein.'),
    L('Ella ___ en Madrid. (vivir)', ['vive'], 'ella: -e → vive.', 'Setze die richtige Form von vivir ein.'),
    L('Nosotros ___ una carta. (escribir)', ['escribimos'], 'nosotros: -ir → escribimos.', 'Setze die richtige Form von escribir ein.'),
    L('Vosotros ___ mucho. (leer)', ['leéis'], 'vosotros: -er → leéis, mit Akzent.', 'Setze die richtige Form von leer ein.'),
    L('Me ___ el chocolate.', ['gusta'], 'Eine Sache (Einzahl): gusta.', 'Setze gusta oder gustan ein.'),
    L('Me ___ las patatas.', ['gustan'], 'Mehrzahl: gustan.', 'Setze gusta oder gustan ein.'),
    L('Yo ___ al colegio. (ir)', ['voy'], 'yo voy. ir ist unregelmäßig.', 'Setze die richtige Form von ir ein.'),
    L('Ellos ___ deporte. (hacer)', ['hacen'], 'ellos hacen.', 'Setze die richtige Form von hacer ein.'),
    Z('Zu welcher Verbgruppe gehört das Verb?', ['-ar', '-er', '-ir'], [['hablar', 0], ['comer', 1], ['vivir', 2], ['beber', 1], ['escribir', 2], ['estudiar', 0]], 'Entscheidend ist die Endung des Infinitivs.'),
    Z('Essen oder Trinken?', ['comer (essen)', 'beber (trinken)'], [['el pan', 0], ['la leche', 1], ['el queso', 0], ['el zumo', 1], ['la manzana', 0], ['el agua', 1]], 'Pan, queso und manzana isst man. Leche, zumo und agua trinkt man.'),
    K('Klicke alle Verben an, die auf -er oder -ir enden (im Infinitiv).', 'Yo *como* pan y tú *vives* en Viena y ella habla español y nosotros *escribimos*', 'como (comer), vives (vivir) und escribimos (escribir) gehören zu -er oder -ir. habla gehört zu hablar (-ar).'),
    K('Klicke alle Nomen in der Mehrzahl an.', 'las *manzanas* el pan los *gatos* la leche las *patatas* el zumo', 'manzanas, gatos und patatas sind Mehrzahl.'),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'gusta', 'el', 'chocolate'], 'Me gusta el chocolate.', true),
    S('Ordne die Wörter zu einem Satz.', ['No', 'me', 'gustan', 'las', 'patatas'], 'No me gustan las patatas.', true),
    H('Me gusta el helado.', 'Du hörst einen Satz. Was mag die Person?', ['Eis', 'Käse', 'Brot', 'Salat'], 0, 'el helado = das Eis.'),
    H('No me gustan las manzanas.', 'Du hörst einen Satz. Was bedeutet er?', ['Ich mag keine Äpfel.', 'Ich mag Äpfel sehr.', 'Ich mag keine Kartoffeln.', 'Ich esse gern Äpfel.'], 0, 'no me gustan = ich mag nicht. las manzanas = die Äpfel.'),
    H('Mi hermano vive en Madrid y come mucho.', 'Du hörst einen Satz. Wo wohnt der Bruder?', ['in Madrid', 'in Viena', 'in Roma', 'in Berlín'], 0, 'vive en Madrid = er wohnt in Madrid.'),
    D('Me gusta bailar.', ['Me gusta bailar.'], 'Me gusta bailar. = Ich tanze gern.'),
    D('Bebo leche y como pan.', ['Bebo leche y como pan.'], 'Bebo leche y como pan. = Ich trinke Milch und esse Brot.'),
    A('Welches Fragewort fragt nach dem Grund?', ['¿Por qué?', '¿Cómo?', '¿Cuál?', '¿Cuándo?'], 0, 'por qué = warum.'),
    A('Was ist die Antwort auf „¿Por qué?“', ['Porque…', 'Por qué…', 'Porqué…', 'Por que…'], 0, 'Antwort: porque (zusammen, kein Akzent).'),
    L('No voy ___ tengo clase. (weil)', ['porque'], 'porque = weil.', 'Schreibe das Wort.'),
    Z('Frage oder Antwort?', ['Frage (por qué)', 'Antwort (porque)'], [['¿___ no vienes?', 0], ['___ tengo clase.', 1], ['¿___ llegas tarde?', 0], ['___ estoy cansado.', 1]], 'Frage: por qué, Antwort: porque.')
  ]
});
