/* Kapitel 59 (Band 2, Unidad 8): Sin embargo, por eso – Konnektoren (Bindewörter) für Texte und Erzählungen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es59'), {
  inhalt: [
    { h: 'Gegensatz und Folge', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('pero'), 'aber', V('Quiero ir, pero no puedo.')],
        [V('sin embargo'), 'trotzdem, jedoch', V('Estoy cansado. Sin embargo, voy a la fiesta.')],
        [V('aunque'), 'obwohl, auch wenn', V('Salgo aunque llueve.')],
        [V('por eso'), 'deshalb', V('Llueve; por eso me quedo en casa.')],
        [V('así que'), 'also, deshalb', V('No tengo dinero, así que no compro nada.')],
        [V('entonces'), 'dann, also', V('Estás enfermo; entonces, descansa.')]
      ])}` },
    { h: 'Grund, Ergänzung und Zeit', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('porque'), 'weil', V('No voy porque estoy enfermo.')],
        [V('ya que'), 'da', V('Ya que llueve, nos quedamos.')],
        [V('además'), 'außerdem', V('Es barato y, además, es bonito.')],
        [V('también / tampoco'), 'auch / auch nicht', V('Yo también. · Yo tampoco.')],
        [V('cuando'), 'wenn, als', V('Cuando llego, ceno.')],
        [V('mientras'), 'während', V('Estudio mientras escucho música.')],
        [V('antes de / después de'), 'vor / nach', V('Después de comer, descanso.')],
        [V('luego / más tarde'), 'danach / später', V('Primero estudio y luego juego.')],
        [V('por último'), 'zuletzt', V('Por último, cierro el libro.')]
      ])}
      <p>Nach <i>antes de</i> und <i>después de</i> steht der <b>Infinitiv</b>: ${V('antes de salir')}, ${V('después de comer')}.</p>` },
    { h: 'Einen kleinen Text verbinden', html: `
      <p class="es">${V('Ayer quería ir a la playa, pero hacía mal tiempo. Por eso me quedé en casa. Primero leí un libro y luego vi una película. Además, cociné pasta para toda la familia. Aunque no salí, fue un día muy bonito.')}</p>
      <p>Vorsicht: <b>aunque</b> steht mit dem <b>Indikativ</b>, wenn die Tatsache sicher ist (<i>aunque llueve</i> = obwohl es regnet), und mit dem Subjuntivo, wenn sie nur möglich ist (<i>aunque llueva</i> = selbst wenn es regnet).</p>` }
  ],
  merke: `<ul>
    <li>Gegensatz: <b>pero, sin embargo, aunque</b>. Folge: <b>por eso, así que, entonces</b>.</li>
    <li>Grund: <b>porque, ya que</b>. Ergänzung: <b>además, también, tampoco</b>.</li>
    <li>Zeit: <b>cuando, mientras, antes de + Infinitiv, después de + Infinitiv, luego</b>.</li>
    <li><b>aunque</b> + Indikativ = obwohl (sicher). + Subjuntivo = selbst wenn (möglich).</li></ul>`,
  fehler: `<p><s>${E('antes de que salgo')}</s> → ${E('antes de salir')}. Wenn Subjekt gleich bleibt, nimm <i>antes de</i> / <i>después de</i> + Infinitiv. Und <i>porque</i> (weil) schreibt man <b>zusammen</b>, <i>¿por qué?</i> getrennt und <i>por eso</i> (deshalb) ebenfalls getrennt.</p>`,
  eltern: `<ul>
    <li>Das Kind erzählt den vergangenen Tag in drei Sätzen und benutzt dabei <i>primero, luego, además, por eso</i>.</li>
    <li>Spiel „Warum?“: Sie fragen <i>¿Por qué no sales?</i> – <i>No salgo porque llueve.</i> Danach: <i>Llueve, por eso no salgo.</i></li></ul>`,
  karten: [
    ['pero', 'aber'], ['sin embargo', 'trotzdem / jedoch'], ['aunque', 'obwohl'], ['por eso', 'deshalb'], ['así que', 'also'], ['entonces', 'dann'], ['porque', 'weil'], ['ya que', 'da'],
    ['además', 'außerdem'], ['también', 'auch'], ['tampoco', 'auch nicht'], ['cuando', 'wenn / als'], ['mientras', 'während'], ['antes de', 'vor'], ['después de', 'nach'], ['luego', 'danach'],
    ['primero', 'zuerst'], ['por último', 'zuletzt']
  ],
  pool: [
    A('Was bedeutet „sin embargo“?', ['trotzdem', 'deshalb', 'weil', 'außerdem'], 0, 'sin embargo = trotzdem.'),
    A('Was bedeutet „por eso“?', ['deshalb', 'trotzdem', 'weil', 'obwohl'], 0, 'por eso = deshalb.'),
    A('Was bedeutet „además“?', ['außerdem', 'weniger', 'danach', 'dagegen'], 0, 'además = außerdem.'),
    A('Was bedeutet „mientras“?', ['während', 'nachdem', 'bevor', 'weil'], 0, 'mientras = während.'),
    A('Welches Wort passt? „Estoy enfermo, ___ no voy a clase.“', ['así que', 'aunque', 'mientras', 'además'], 0, 'así que = also.'),
    A('Welches Wort passt? „Quiero ir, ___ no puedo.“', ['pero', 'por eso', 'porque', 'luego'], 0, 'pero = aber.'),
    A('Was ist richtig?', ['Después de comer, descanso.', 'Después de como, descanso.', 'Después comer, descanso.', 'Después de comiendo, descanso.'], 0, 'después de + Infinitiv.'),
    A('Wie sagst du „Ich auch nicht“?', ['Yo tampoco.', 'Yo también.', 'Yo tan poco.', 'Yo tampoco no.'], 0, 'tampoco = auch nicht.'),
    L('No salgo ___ llueve. (weil)', ['porque'], 'porque = weil.', 'Schreibe das Wort.'),
    L('Estudio ___ escucho música. (während)', ['mientras'], 'mientras.', 'Schreibe das Wort.'),
    L('___ de comer me lavo las manos. (Vor)', ['Antes', 'antes'], 'antes de + Infinitiv.', 'Schreibe das Wort.'),
    L('Llueve; ___ eso me quedo en casa. (deshalb)', ['por'], 'por eso.', 'Welches Wort fehlt?'),
    L('Es barato y, ___ , es bonito. (außerdem)', ['además', 'ademas'], 'además.', 'Schreibe das Wort.'),
    L('Primero estudio y ___ juego. (danach)', ['luego'], 'luego = danach.', 'Schreibe das Wort.'),
    Z('Gegensatz oder Folge?', ['Gegensatz', 'Folge'], [['pero', 0], ['sin embargo', 0], ['por eso', 1], ['así que', 1]], 'pero, sin embargo = Gegensatz; por eso, así que = Folge.'),
    Z('Zeit oder Grund?', ['Zeit', 'Grund'], [['cuando', 0], ['mientras', 0], ['porque', 1], ['ya que', 1]], 'cuando und mientras = Zeit; porque und ya que = Grund.'),
    K('Klicke die Konnektoren an.', 'Estoy cansado *pero* voy a la fiesta y *además* llevo un regalo', 'pero und además.'),
    K('Klicke die Wörter an, die eine Reihenfolge zeigen.', '*Primero* leo un libro y *luego* veo una película', 'primero und luego.'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'salgo', 'porque', 'llueve'], 'No salgo porque llueve.', true),
    S('Ordne die Sätze zu einem kleinen Text.', ['Ayer quería ir a la playa.', 'Pero hacía mal tiempo.', 'Por eso me quedé en casa.', 'Luego vi una película.'], 'Wunsch, Gegensatz, Folge, danach.', false),
    H('Llueve, por eso me quedo en casa.', 'Du hörst einen Satz. Was macht die Person?', ['Sie bleibt zu Hause.', 'Sie geht spazieren.', 'Sie fährt weg.', 'Sie geht schwimmen.'], 0, 'por eso = deshalb.'),
    H('Estudio mientras escucho música.', 'Du hörst einen Satz. Was tut die Person gleichzeitig?', ['lernen und Musik hören', 'kochen und schlafen', 'lesen und essen', 'tanzen und singen'], 0, 'mientras = während.'),
    H('Aunque estoy cansado, voy a la fiesta.', 'Du hörst einen Satz. Was tut die Person?', ['Sie geht trotzdem zur Party.', 'Sie bleibt zu Hause.', 'Sie schläft.', 'Sie ruft an.'], 0, 'aunque = obwohl.'),
    D('Primero estudio y luego juego.', ['Primero estudio y luego juego.'], 'Zuerst lerne ich, dann spiele ich.'),
    D('No voy porque estoy enfermo.', ['No voy porque estoy enfermo.'], 'Ich gehe nicht, weil ich krank bin.')
  ]
});
