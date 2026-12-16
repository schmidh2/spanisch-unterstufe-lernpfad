/* Kapitel 29 (Lektion 4): En el restaurante – bestellen, pedir (e → i), ser/estar beim Essen, otro. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es29'), {
  inhalt: [
    { h: 'Im Restaurant bestellen', html: `
      ${tab(['Kellner:in sagt', 'Du sagst'], [
        [V('¿Qué van a tomar?'), V('Para mí, una ensalada, por favor.')],
        [V('¿Y para beber?'), V('Un zumo de naranja y un agua sin gas.')],
        [V('¿Algo de postre?'), V('Sí, un helado de chocolate.')],
        [V('Aquí tiene.'), V('Gracias. ¿Me trae otra servilleta?')],
        [V('Enseguida.'), V('La cuenta, por favor.')]
      ])}
      <p><b>Para mí …</b> heißt „für mich …“. Mit <b>otro/otra</b> bestellst du noch etwas nach: ${V('Otro café, por favor.')} ${V('Otra botella de agua, por favor.')} Vor dem Nomen steht <b>kein</b> un/una: ${E('otro café')} (nicht ${E('un otro café')}).</p>` },
    { h: 'Speisekarte (la carta)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el primer plato'), 'Vorspeise', V('la sopa'), 'Suppe'],
        [V('el segundo plato'), 'Hauptspeise', V('la ensalada'), 'Salat'],
        [V('el postre'), 'Nachspeise', V('el bocadillo'), 'belegtes Brot'],
        [V('la bebida'), 'Getränk', V('el helado'), 'Eis'],
        [V('el menú del día'), 'Tagesmenü', V('la tortilla'), 'Omelett'],
        [V('la cuenta'), 'Rechnung', V('la propina'), 'Trinkgeld'],
        [V('con gas / sin gas'), 'mit / ohne Kohlensäure', V('el camarero / la camarera'), 'Kellner:in']
      ])}` },
    { h: 'pedir: bestellen (e → i)', html: `
      <p>Wie <i>querer</i> und <i>poder</i> verändert <b>pedir</b> den Stammvokal, aber hier wird aus <b>e → i</b>. Das gilt in allen Formen außer bei <i>nosotros</i> und <i>vosotros</i>:</p>
      ${tab(['Person', 'pedir'], [
        ['yo', V('pido')], ['tú', V('pides')], ['él / ella / usted', V('pide')], ['nosotros/-as', V('pedimos')], ['vosotros/-as', V('pedís')], ['ellos / ellas / ustedes', V('piden')]
      ])}
      <p>Genauso: ${V('servir')} (servieren, nützen) → ${V('sirvo, sirves, sirve …')} Mehr zum Üben im Konjugationstrainer.</p>` },
    { h: 'ser oder estar beim Essen?', html: `
      <p>Mit <b>ser</b> sagst du, <b>wie etwas grundsätzlich ist</b>: ${V('El pescado es fresco.')} · ${V('La sopa es de verduras.')} Mit <b>estar</b> sagst du, <b>wie etwas gerade schmeckt oder in diesem Moment ist</b>: ${V('La sopa está caliente.')} · ${V('El café está frío.')} · ${V('La pizza está muy buena.')}</p>
      ${tab(['Frage', 'Antwort'], [
        [V('¿Qué tal el pescado?'), V('Está muy rico.')],
        [V('¿Está caliente o fría la sopa?'), V('Está caliente.')],
        [V('¿Lleva ajo?'), V('No, no lleva ajo.')],
        [V('¿Cómo está la tortilla?'), V('Está un poco salada.')]
      ])}
      <p>${V('llevar')} bedeutet hier „enthalten“: ${V('¿Lleva carne?')} (Ist Fleisch drin?)</p>` }
  ],
  merke: `<ul>
    <li>Bestellen: <b>Para mí …</b> · <b>Quería …</b> · <b>Otro/Otra …</b> · <b>La cuenta, por favor.</b></li>
    <li><b>pedir</b>: pido, pides, pide, pedimos, pedís, piden (e → i, nicht bei nosotros/vosotros).</li>
    <li><b>ser</b> = Eigenschaft (El pescado es fresco), <b>estar</b> = Zustand jetzt / Geschmack (La sopa está caliente).</li>
    <li><b>otro/otra</b> ohne un/una: otro café, otra botella.</li>
    <li><b>¿Lleva …?</b> = Ist … drin?</li></ul>`,
  fehler: `<p>Bei <i>pedir</i> wird oft das <i>e</i> behalten: <s>${E('yo pedo')}</s> → ${E('yo pido')} (Achtung, <i>pedo</i> hat eine ganz andere Bedeutung!). Bei <i>nosotros</i> bleibt es ${E('pedimos')}. Und <i>otro</i> braucht keinen Artikel: <s>${E('un otro helado')}</s> → ${E('otro helado')}.</p>`,
  eltern: `<ul>
    <li>Rollenspiel „im Restaurant“: Sie sind Kellner:in (auf Deutsch), Ihr Kind bestellt auf Spanisch (<i>Para mí …, Otro …, La cuenta, por favor</i>).</li>
    <li>Beim Verb <b>pedir</b> auf <b>pido</b> (nicht <i>pedo</i>) achten.</li></ul>`,
  karten: [
    ['¿Qué van a tomar?', 'Was möchten Sie nehmen?'], ['Para mí …', 'Für mich …'], ['la carta', 'die Speisekarte'], ['el primer plato', 'die Vorspeise'], ['el segundo plato', 'die Hauptspeise'], ['el postre', 'die Nachspeise'], ['la bebida', 'das Getränk'], ['la cuenta', 'die Rechnung'], ['la propina', 'das Trinkgeld'], ['el camarero', 'der Kellner'],
    ['con gas', 'mit Kohlensäure'], ['sin gas', 'ohne Kohlensäure'], ['otro / otra', 'noch ein / noch eine'], ['pedir', 'bestellen, bitten'], ['pido', 'ich bestelle'], ['piden', 'sie bestellen'], ['está caliente', 'es ist heiß'], ['está frío', 'es ist kalt'], ['¿Lleva ajo?', 'Ist Knoblauch drin?'], ['Está muy rico.', 'Es schmeckt sehr gut.']
  ],
  pool: [
    A('Wie bestellst du „Für mich eine Suppe“?', ['Para mí, una sopa.', 'Para yo, una sopa.', 'Por mí una sopa.', 'Para me una sopa.'], 0, 'para mí = für mich.'),
    A('Wie bittest du um die Rechnung?', ['La cuenta, por favor.', 'La carta, por favor.', 'La propina, por favor.', 'El postre, por favor.'], 0, 'la cuenta = die Rechnung, la carta = Speisekarte.'),
    A('Welche Form ist richtig? „Yo ___ una ensalada.“', ['pido', 'pedo', 'pedó', 'pidé'], 0, 'pedir: yo pido (e → i).'),
    A('Welche Form ist richtig? „Ellos ___ agua.“', ['piden', 'peden', 'pedimos', 'pides'], 0, 'ellos piden.'),
    A('Welche Form ist richtig? „Nosotros ___ el menú del día.“', ['pedimos', 'pidimos', 'pedemos', 'pidemos'], 0, 'Bei nosotros bleibt das e: pedimos.'),
    A('Wie sagst du „noch ein Wasser“?', ['otra agua', 'un otro agua', 'otro agua', 'otra aguas'], 0, 'agua ist weiblich, darum otra. Ohne un/una davor.'),
    A('Welcher Satz sagt, dass die Suppe gerade heiß ist?', ['La sopa está caliente.', 'La sopa es caliente.', 'La sopa hay caliente.', 'La sopa tiene caliente.'], 0, 'Zustand jetzt: estar.'),
    L('Yo ___ un zumo. (pedir)', ['pido'], 'pedir: yo pido.', 'Setze die Verbform ein.'),
    L('Tú ___ una pizza. (pedir)', ['pides'], 'tú pides.', 'Setze die Verbform ein.'),
    L('Vosotros ___ el postre. (pedir)', ['pedís', 'pedis'], 'vosotros pedís (Akzent auf der letzten Silbe).', 'Setze die Verbform ein.'),
    L('___ mí, una tortilla.', ['para'], 'para mí = für mich.', 'Welches Wort fehlt?'),
    L('La sopa ___ muy caliente. (estar)', ['está', 'esta'], 'Zustand: está.', 'Setze die Verbform ein.'),
    Z('Wer sagt das: Kellner:in oder Gast?', ['Kellner:in', 'Gast'], [['¿Qué van a tomar?', 0], ['Enseguida.', 0], ['La cuenta, por favor.', 1], ['Para mí, una sopa.', 1]], 'Die Kellnerin fragt und kündigt an, der Gast bestellt und zahlt.'),
    Z('Ordne die Speise zu.', ['Vorspeise', 'Hauptspeise', 'Nachspeise', 'Getränk'], [['la sopa', 0], ['el pescado', 1], ['el helado', 2], ['el zumo', 3]], 'sopa: Vorspeise, pescado: Hauptspeise, helado: Nachspeise, zumo: Getränk.'),
    K('Klicke alle Formen von pedir an.', 'yo *pido* una sopa y tú *pides* un helado y ellos *piden* agua', 'pido, pides, piden.'),
    K('Klicke alle Wörter an, die zum Essen gehören.', 'el *postre* y la *sopa* y la mesa y el *helado*', 'postre, sopa und helado.'),
    S('Ordne die Wörter zu einem Satz.', ['Para', 'mí', 'una', 'ensalada', 'por', 'favor'], 'Para mí una ensalada, por favor.', true),
    S('Ordne das Gespräch im Restaurant.', ['¿Qué van a tomar?', 'Para mí, una sopa.', '¿Y para beber?', 'Un agua sin gas.', 'La cuenta, por favor.'], 'Erst die Frage, dann die Bestellung, dann das Getränk, dann die Rechnung.', false),
    H('Para mí, un helado de chocolate, por favor.', 'Du hörst eine Bestellung. Was bestellt die Person?', ['ein Schokoladeneis', 'eine Suppe', 'einen Salat', 'ein Wasser'], 0, 'helado de chocolate = Schokoladeneis.'),
    H('La sopa está muy caliente.', 'Du hörst einen Satz. Wie ist die Suppe?', ['sehr heiß', 'sehr kalt', 'sehr salzig', 'sehr gut'], 0, 'caliente = heiß.'),
    H('¿Lleva ajo? – No, no lleva ajo.', 'Du hörst ein kurzes Gespräch. Was wird gefragt?', ['Ob Knoblauch drin ist', 'Ob es teuer ist', 'Ob es kalt ist', 'Ob es Fleisch gibt'], 0, 'ajo = Knoblauch.'),
    D('La cuenta, por favor.', ['La cuenta, por favor.', 'La cuenta por favor'], 'Die Rechnung, bitte.'),
    D('Yo pido un zumo de naranja.', ['Yo pido un zumo de naranja.', 'Pido un zumo de naranja.'], 'Ich bestelle einen Orangensaft.')
  ]
});
