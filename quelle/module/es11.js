/* Kapitel 11: Quiero, puedo, prefiero – Wünsche, Möglichkeiten, Vorschläge. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es11'), {
  inhalt: [
    { h: 'Etwas wollen, können, lieber mögen', html: `
      <p>Mit diesen Verben (alle mit Stammwechsel) kannst du Wünsche und Möglichkeiten ausdrücken. Danach steht ein Nomen oder ein <b>Infinitiv</b>.</p>
      ${tab(['Verb', 'Bedeutung', 'Beispiel'], [
        [V('querer'), 'wollen, mögen', V('Quiero una limonada.') + '<br>' + V('Quiero ir al parque.')],
        [V('poder'), 'können, dürfen', V('¿Puedo salir?') + '<br>' + V('No puedo jugar hoy.')],
        [V('preferir'), 'lieber mögen', V('Prefiero el cine.') + '<br>' + V('Prefiero quedarme en casa.')],
        [V('tener ganas de'), 'Lust haben auf', V('Tengo ganas de bailar.')],
        [V('tener que'), 'müssen', V('Tengo que estudiar.')],
        [V('hay que'), 'man muss', V('Hay que leer el texto.')]
      ])}` },
    { h: 'Höflich fragen und bitten', html: `
      <p>Mit ${V('¿Puedo …?')} bittest du um Erlaubnis, mit ${V('¿Puedes …?')} um einen Gefallen: ${V('¿Puedo beber agua?')} · ${V('¿Puedes ayudarme, por favor?')}</p>
      <p>Im Café oder Restaurant: ${V('Quiero un bocadillo, por favor.')} oder höflicher ${V('Quería un bocadillo, por favor.')} (Ich hätte gern …). Danken und antworten: ${V('Gracias.')} – ${V('De nada.')} · ${V('Vale.')} (Okay.) · ${V('Claro.')} (Klar.)</p>` },
    { h: 'Vorschläge machen und antworten', html: `
      ${tab(['Vorschlag', 'Antwort (ja)', 'Antwort (nein)'], [
        [V('¿Quieres jugar al fútbol?'), V('¡Sí, claro!') + ' ' + V('Vale.'), V('Lo siento, no puedo.')],
        [V('¿Vamos al cine?'), V('¡Buena idea!'), V('Prefiero ir al parque.')],
        [V('¿Quedamos a las cinco?'), V('Sí, perfecto.'), V('No, tengo que estudiar.')]
      ])}
      <p>${V('Vamos a + Infinitiv')} oder einfach ${V('¿Vamos a …?')} ist ein Vorschlag („Gehen wir …?“). ${V('quedar')} heißt „sich treffen“ (${V('quedamos')} = wir treffen uns).</p>` }
  ],
  merke: `<ul>
    <li><b>querer, poder, preferir</b> + Nomen oder Infinitiv: Quiero ir. Puedes venir. Prefiero comer.</li>
    <li><b>tener que</b> + Infinitiv = müssen, <b>hay que</b> = man muss, <b>tener ganas de</b> = Lust haben auf.</li>
    <li>Erlaubnis: <b>¿Puedo …?</b> Gefallen: <b>¿Puedes …?</b></li>
    <li>Vorschlag: <b>¿Vamos al cine?</b> Antworten: ¡Vale! · ¡Claro! · Lo siento, no puedo.</li></ul>`,
  fehler: `<p>Nach <i>tener que</i> steht der Infinitiv, <b>das „que“ darf nicht fehlen</b>: <s>${E('Tengo estudiar.')}</s> → ${E('Tengo que estudiar.')} Und nach <i>querer</i> und <i>poder</i> wird <b>nicht</b> noch einmal gebeugt: <s>${E('Quiero voy al cine.')}</s> → ${E('Quiero ir al cine.')} Auch „ich kann Spanisch“ heißt nicht <s>${E('puedo español')}</s>, sondern ${E('hablo español')}.</p>`,
  eltern: `<ul>
    <li>Zentral: <i>querer / poder / preferir</i> + Infinitiv, plus <i>tener que</i>. Ihr Kind soll Verabredungen auf Spanisch aushandeln können („¿Quieres jugar?“ – „Vale, pero tengo que estudiar“).</li>
    <li>Gutes Rollenspiel: Sie schlagen etwas vor (Deutsch), Ihr Kind antwortet auf Spanisch zusagend oder ablehnend.</li></ul>`,
  karten: [
    ['querer', 'wollen'], ['poder', 'können, dürfen'], ['preferir', 'lieber mögen'], ['tener que', 'müssen'], ['hay que', 'man muss'], ['tener ganas de', 'Lust haben auf'],
    ['¿Puedo salir?', 'Darf ich hinausgehen?'], ['¿Puedes ayudarme?', 'Kannst du mir helfen?'], ['¿Vamos al cine?', 'Gehen wir ins Kino?'], ['¿Quedamos a las cinco?', 'Treffen wir uns um fünf?'],
    ['¡Buena idea!', 'Gute Idee!'], ['Vale.', 'Okay.'], ['Claro.', 'Klar.'], ['Lo siento, no puedo.', 'Es tut mir leid, ich kann nicht.'], ['Tengo que estudiar.', 'Ich muss lernen.'], ['por favor', 'bitte'], ['de nada', 'gern geschehen']
  ],
  pool: [
    A('Wie sagst du „Ich muss lernen“?', ['Tengo que estudiar.', 'Tengo estudiar.', 'Tener que estudio.', 'Quiero que estudiar.'], 0, 'tener que + Infinitiv.'),
    A('Wie bittest du um Erlaubnis? „Darf ich hinausgehen?“', ['¿Puedo salir?', '¿Puedes salir?', '¿Quiero salir?', '¿Voy salir?'], 0, '¿Puedo + Infinitiv?'),
    A('Was bedeutet „Prefiero el cine“?', ['Ich gehe lieber ins Kino.', 'Ich muss ins Kino.', 'Ich will nicht ins Kino.', 'Ich war im Kino.'], 0, 'preferir = lieber mögen.'),
    A('Welche Antwort passt zu „¿Vamos al cine?“', ['¡Buena idea!', 'De nada.', 'Buenos días.', 'No tengo ganas de.'], 0, '¡Buena idea! = Gute Idee!'),
    A('Wie sagst du höflich „Ich hätte gern ein Sandwich“?', ['Quería un bocadillo, por favor.', 'Soy un bocadillo.', 'Tengo un bocadillo.', 'Voy un bocadillo.'], 0, 'quería = ich hätte gern (höflich).'),
    A('Was bedeutet „Hay que leer“?', ['Man muss lesen.', 'Es gibt zu lesen.', 'Ich lese gern.', 'Lies bitte!'], 0, 'hay que = man muss.'),
    L('Yo ___ ir al parque. (will)', ['quiero'], 'querer, yo: quiero.', 'Setze die Verbform ein.'),
    L('Tengo ___ estudiar para el examen.', ['que'], 'tener que + Infinitiv.', 'Welches Wort fehlt?'),
    L('¿___ salir? (Darf ich?)', ['puedo'], 'poder, yo: puedo.', 'Setze die Verbform ein.'),
    L('Mi amigo ___ el helado de fresa. (prefiere)', ['prefiere'], 'preferir, él: prefiere.', 'Setze die Verbform ein.'),
    L('¿___ a las cinco? (Treffen wir uns?)', ['quedamos'], 'quedamos = wir treffen uns.', 'Setze die Verbform ein.'),
    Z('Zusage oder Absage?', ['Zusage', 'Absage'], [['¡Buena idea!', 0], ['Vale.', 0], ['Lo siento, no puedo.', 1], ['No, tengo que estudiar.', 1]], 'Buena idea und Vale sind Zusagen, die anderen beiden Absagen.'),
    Z('Was passt zusammen?', ['wollen', 'können', 'müssen', 'lieber mögen'], [['querer', 0], ['poder', 1], ['tener que', 2], ['preferir', 3]], 'querer = wollen, poder = können, tener que = müssen, preferir = lieber mögen.'),
    K('Klicke alle Verben an, die einen Wunsch oder eine Möglichkeit ausdrücken.', 'yo *quiero* ir y tú *puedes* venir y ella *prefiere* quedarse', 'quiero, puedes und prefiere.'),
    K('Klicke das Wort an, das oft vergessen wird.', 'tengo *que* estudiar hoy', 'tener que braucht das „que“.'),
    S('Ordne die Wörter zu einem Satz.', ['¿Quieres', 'jugar', 'al', 'fútbol?'], '¿Quieres jugar al fútbol?', true),
    S('Ordne die Wörter zu einem Satz.', ['No', 'puedo', 'venir', 'hoy'], 'No puedo venir hoy.', true),
    H('¿Puedes ayudarme, por favor?', 'Du hörst eine Frage. Was möchte die Person?', ['Hilfe', 'Wasser', 'Eine Pause', 'Ein Geschenk'], 0, 'ayudar = helfen.'),
    H('Prefiero ir al parque.', 'Du hörst einen Satz. Wohin möchte die Person lieber?', ['in den Park', 'ins Kino', 'in die Schule', 'nach Hause'], 0, 'parque = Park.'),
    H('Tengo ganas de comer una pizza.', 'Du hörst einen Satz. Worauf hat die Person Lust?', ['auf eine Pizza', 'auf ein Eis', 'auf einen Salat', 'auf einen Kuchen'], 0, 'tener ganas de = Lust haben auf.'),
    D('Tengo que estudiar.', ['Tengo que estudiar.'], 'Ich muss lernen.'),
    D('¿Vamos al cine?', ['¿Vamos al cine?'], 'Gehen wir ins Kino?')
  ]
});
