/* Kapitel 16: Ayer – pretérito indefinido, regelmäßige Verben. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es16'), {
  inhalt: [
    { h: 'Wofür braucht man das Indefinido?', html: `
      <p>Das <b>pretérito indefinido</b> (auch <i>pretérito perfecto simple</i> genannt) erzählt von Handlungen, die in der Vergangenheit <b>abgeschlossen</b> sind: ${V('Ayer comí pizza.')} · ${V('El año pasado viajé a Granada.')} · ${V('El lunes hablé con mi profesora.')}</p>
      <p>Signalwörter: ${V('ayer')} (gestern), ${V('anteayer')} (vorgestern), ${V('la semana pasada')} (letzte Woche), ${V('el mes pasado')} (letzten Monat), ${V('el año pasado')} (letztes Jahr), ${V('hace dos días')} (vor zwei Tagen), ${V('en 2020')} (im Jahr 2020).</p>` },
    { h: 'Die regelmäßigen Formen', html: `
      ${tab(['Person', '-ar: hablar', '-er: comer', '-ir: vivir'], [
        ['yo', V('hablé'), V('comí'), V('viví')],
        ['tú', V('hablaste'), V('comiste'), V('viviste')],
        ['él / ella / usted', V('habló'), V('comió'), V('vivió')],
        ['nosotros', V('hablamos'), V('comimos'), V('vivimos')],
        ['vosotros', V('hablasteis'), V('comisteis'), V('vivisteis')],
        ['ellos / ellas / ustedes', V('hablaron'), V('comieron'), V('vivieron')]
      ])}
      <p>Die Verben auf <b>-er</b> und <b>-ir</b> haben im Indefinido die <b>gleichen Endungen</b>. Der <b>Akzent</b> (${E('hablé, habló, comí, comió')}) ist wichtig, er ändert die Bedeutung und die Betonung: ${E('habló')} (er sprach) gegenüber ${E('hablo')} (ich spreche).</p>
      <p>Bei <b>nosotros</b> sind die <b>-ar</b>- und <b>-ir</b>-Formen im Präsens und im Indefinido gleich (${E('hablamos')}, ${E('vivimos')}). Der Zusammenhang zeigt, welche Zeit gemeint ist.</p>` },
    { h: 'Kleine Besonderheiten in der Schreibung', html: `
      <p>Damit die Aussprache gleich bleibt, ändert sich bei <b>yo</b> manchmal ein Buchstabe:</p>
      ${tab(['Infinitiv', 'yo-Form', 'Erklärung'], [
        [V('buscar'), V('busqué'), 'c → qu (damit das k bleibt)'],
        [V('llegar'), V('llegué'), 'g → gu (damit das g hart bleibt)'],
        [V('empezar'), V('empecé'), 'z → c vor e']
      ])}
      <p>Zusätzlich ändert sich bei <b>leer</b>, <b>creer</b> in der 3. Person das <b>i</b> zu <b>y</b>: ${V('leyó')}, ${V('leyeron')} (nicht ${E('leió')}).</p>` }
  ],
  merke: `<ul>
    <li>Indefinido: <b>-é, -aste, -ó, -amos, -asteis, -aron</b> (-ar) und <b>-í, -iste, -ió, -imos, -isteis, -ieron</b> (-er/-ir).</li>
    <li>Signalwörter: ayer, la semana pasada, el año pasado, hace dos días, en 2020.</li>
    <li>Der Akzent bei yo und él ist wichtig: hablé / habló.</li>
    <li>yo bei -car, -gar, -zar: busqué, llegué, empecé.</li></ul>`,
  fehler: `<p>Vergessen wird oft der Akzent: <s>${E('hable')}</s> bedeutet etwas anderes (Konjunktiv) als ${E('hablé')}. Bei <b>-er</b> und <b>-ir</b> sind die Endungen im Indefinido gleich: ${E('comió')} und ${E('vivió')}. Und bei <i>leer</i>: <s>${E('leieron')}</s> → ${E('leyeron')}.</p>`,
  eltern: `<ul>
    <li>Die Endungen müssen sitzen. Üben Sie: „Gestern habe ich gegessen“ → <i>Ayer comí</i>. Auf die Akzente achten.</li>
    <li>Ein gutes Spiel: „Was habe ich gestern gemacht?“, wobei Ihr Kind 3 Sätze mit <i>ayer</i> bildet.</li></ul>`,
  karten: [
    ['ayer', 'gestern'], ['anteayer', 'vorgestern'], ['la semana pasada', 'letzte Woche'], ['el año pasado', 'letztes Jahr'], ['hace dos días', 'vor zwei Tagen'],
    ['hablé', 'ich sprach'], ['hablaste', 'du sprachst'], ['habló', 'er/sie sprach'], ['comimos', 'wir aßen'], ['vivieron', 'sie lebten'],
    ['busqué', 'ich suchte'], ['llegué', 'ich kam an'], ['empecé', 'ich begann'], ['leyó', 'er/sie las'],
    ['Ayer comí pizza.', 'Gestern habe ich Pizza gegessen.'], ['El año pasado viajé a Granada.', 'Letztes Jahr bin ich nach Granada gereist.']
  ],
  pool: [
    A('Wie heißt „ich sprach“?', ['hablé', 'hablo', 'hable', 'habló'], 0, 'yo: hablé.'),
    A('Wie heißt „er aß“?', ['comió', 'comí', 'comiste', 'comio'], 0, 'él: comió.'),
    A('Wie heißt „wir lebten“?', ['vivimos', 'vivamos', 'viviamos', 'vivió'], 0, 'nosotros: vivimos.'),
    A('Wie heißt „sie sprachen“ (ellos)?', ['hablaron', 'hablaran', 'hablan', 'hablaban'], 0, 'ellos: hablaron.'),
    A('Wie heißt „ich suchte“ (buscar)?', ['busqué', 'buscé', 'buscí', 'busqe'], 0, 'c → qu: busqué.'),
    A('Welches Wort verlangt das Indefinido?', ['ayer', 'hoy', 'esta semana', 'todavía'], 0, 'ayer = abgeschlossen.'),
    L('Ayer yo ___ pizza. (comer)', ['comí'], 'yo: comí.', 'Setze die Form ein.'),
    L('La semana pasada tú ___ con mi madre. (hablar)', ['hablaste'], 'tú: hablaste.', 'Setze die Form ein.'),
    L('Mi hermana ___ en Madrid en 2020. (vivir)', ['vivió'], 'ella: vivió.', 'Setze die Form ein.'),
    L('Nosotros ___ a las diez. (llegar)', ['llegamos'], 'nosotros: llegamos.', 'Setze die Form ein.'),
    L('Vosotros ___ mucho. (estudiar)', ['estudiasteis'], 'vosotros: estudiasteis.', 'Setze die Form ein.'),
    L('Ellos ___ el libro. (leer)', ['leyeron'], 'leer: leyeron.', 'Setze die Form ein.'),
    Z('Ordne die Person zu.', ['yo', 'tú', 'él', 'nosotros'], [['comí', 0], ['comiste', 1], ['comió', 2], ['comimos', 3]], 'comí = yo, comiste = tú, comió = él, comimos = nosotros.'),
    Z('Ordne das Signalwort zu.', ['gestern', 'letzte Woche', 'letztes Jahr', 'vor zwei Tagen'], [['ayer', 0], ['la semana pasada', 1], ['el año pasado', 2], ['hace dos días', 3]], 'ayer = gestern, la semana pasada = letzte Woche, el año pasado = letztes Jahr, hace dos días = vor zwei Tagen.'),
    K('Klicke alle Formen im Indefinido an.', 'ayer *comí* con mi familia y *hablé* con mi abuela pero hoy como en casa', 'comí und hablé sind Indefinido.'),
    K('Klicke die Signalwörter an.', '*ayer* comí pizza y *anteayer* comí pasta y hoy como arroz', 'ayer und anteayer sind Signalwörter für das Indefinido.'),
    S('Ordne die Wörter zu einem Satz.', ['Ayer', 'comí', 'una', 'pizza'], 'Ayer comí una pizza.', true),
    S('Ordne die Wörter zu einem Satz.', ['El', 'año', 'pasado', 'viajé', 'a', 'Granada'], 'El año pasado viajé a Granada.', true),
    H('Ayer hablé con mi abuela.', 'Du hörst einen Satz. Mit wem hat die Person gesprochen?', ['mit der Großmutter', 'mit dem Großvater', 'mit der Mutter', 'mit dem Lehrer'], 0, 'abuela = Großmutter.'),
    H('El año pasado vivimos en Madrid.', 'Du hörst einen Satz. Wo wohnten sie letztes Jahr?', ['in Madrid', 'in Barcelona', 'in Wien', 'in Granada'], 0, 'Madrid.'),
    H('Mi hermano llegó a las nueve.', 'Du hörst einen Satz. Wann kam der Bruder an?', ['um neun', 'um acht', 'um zehn', 'um sieben'], 0, 'a las nueve = um neun.'),
    D('Ayer comí pizza.', ['Ayer comí pizza.'], 'Gestern habe ich Pizza gegessen.'),
    D('Mi madre habló con la profesora.', ['Mi madre habló con la profesora.'], 'Meine Mutter sprach mit der Lehrerin.')
  ]
});
