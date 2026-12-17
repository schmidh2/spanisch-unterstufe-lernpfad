/* Kapitel 43 (Band 2, Unidad 2): Riquísimo – absoluter Superlativ auf -ísimo; desde, hace, desde hace. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es43'), {
  inhalt: [
    { h: 'Sehr, sehr: die Endung -ísimo', html: `
      <p>Mit <b>muy</b> sagst du „sehr“ (<i>muy grande</i>). Spanisch kann das auch am Wort selbst zeigen: Du hängst <b>-ísimo</b> an. Das heißt „riesig, wunderbar, extrem“.</p>
      ${tab(['Grundwort', '-ísimo', 'Deutsch'], [
        [V('grande'), V('grandísimo'), 'riesig'], [V('bueno'), V('buenísimo'), 'hervorragend'], [V('malo'), V('malísimo'), 'sehr schlecht'],
        [V('alto'), V('altísimo'), 'sehr hoch / sehr groß'], [V('guapo'), V('guapísimo'), 'sehr hübsch'], [V('fácil'), V('facilísimo'), 'kinderleicht'],
        [V('difícil'), V('dificilísimo'), 'extrem schwer'], [V('mucho'), V('muchísimo'), 'sehr viel']
      ])}
      <p>Regeln: <b>Endvokal weg</b> (<i>grande → grand-ísimo</i>), nach einem Konsonanten wird einfach angehängt (<i>fácil → facilísimo</i>). Das Wort richtet sich nach dem Nomen: <i>una casa grandísima, unos libros buenísimos</i>.</p>` },
    { h: 'Rechtschreibung bei -ísimo', html: `
      <p>Damit die Aussprache gleich bleibt, ändert sich manchmal der Buchstabe:</p>
      ${tab(['Grundwort', 'Änderung', 'Ergebnis'], [
        [V('rico'), 'c → qu', V('riquísimo')], [V('largo'), 'g → gu', V('larguísimo')], [V('poco'), 'c → qu', V('poquísimo')], [V('feliz'), 'z → c', V('felicísimo')]
      ])}
      <p>${V('La tarta está riquísima.')} · ${V('Tengo muchísimo sueño.')} · ${V('Mi abuelo es simpatiquísimo.')}</p>` },
    { h: 'desde, hace, desde hace', html: `
      ${tab(['Spanisch', 'Frage', 'Beispiel'], [
        [V('desde + Zeitpunkt'), '¿Desde cuándo? (seit wann)', V('Vivo aquí desde 2020. · Estudio desde enero.')],
        [V('desde hace + Zeitspanne'), '¿Desde hace cuánto? (seit wie langer Zeit)', V('Vivo aquí desde hace cuatro años.')],
        [V('hace + Zeitspanne'), '¿Cuándo? / vor wie langer Zeit', V('Llegué hace dos días.')],
        [V('hace + Zeit + que + Präsens'), 'seit … (Dauer betont)', V('Hace tres años que vivo aquí.')]
      ])}
      <p>Merke: <b>hace + Zeit</b> mit einem Verb in der Vergangenheit heißt <b>vor</b>: <i>Llegué hace dos días.</i> (Ich bin vor zwei Tagen angekommen.) Mit <b>desde hace</b> im Präsens heißt es <b>seit</b>: <i>Vivo aquí desde hace dos años.</i></p>` }
  ],
  merke: `<ul>
    <li><b>-ísimo/-a/-os/-as</b> = „sehr, sehr“: <i>grandísimo, buenísimo, facilísimo</i>. Endvokal weg, dann anhängen.</li>
    <li>Rechtschreibung: <i>rico → riquísimo, largo → larguísimo, feliz → felicísimo</i>. <i>mucho → muchísimo</i>.</li>
    <li><b>desde</b> + Zeitpunkt (seit 2020, seit Montag). <b>desde hace</b> + Zeitspanne (seit zwei Jahren).</li>
    <li><b>hace</b> + Zeitspanne + Vergangenheit = vor … : <i>Llegué hace dos días.</i></li></ul>`,
  fehler: `<p>Nicht <s>${E('muy riquísimo')}</s>, denn <i>-ísimo</i> heißt schon „sehr“. Sag <i>riquísimo</i> oder <i>muy rico</i>. Und <s>${E('Vivo aquí hace dos años.')}</s> → ${E('Vivo aquí desde hace dos años.')} (oder <i>Hace dos años que vivo aquí</i>).</p>`,
  eltern: `<ul>
    <li>Lassen Sie das Kind Lieblingsdinge übertreiben: <i>El helado está riquísimo. La película es buenísima.</i></li>
    <li>Fragen Sie: <i>¿Desde cuándo estudias español?</i> – <i>Estudio español desde septiembre.</i> Oder: <i>¿Desde hace cuánto tiempo?</i> – <i>Desde hace tres meses.</i></li></ul>`,
  karten: [
    ['grandísimo', 'riesig'], ['buenísimo', 'hervorragend'], ['malísimo', 'sehr schlecht'], ['altísimo', 'sehr hoch'], ['guapísimo', 'sehr hübsch'], ['facilísimo', 'kinderleicht'], ['dificilísimo', 'extrem schwer'],
    ['muchísimo', 'sehr viel'], ['riquísimo', 'sehr lecker'], ['larguísimo', 'sehr lang'], ['poquísimo', 'sehr wenig'], ['felicísimo', 'überglücklich'], ['desde', 'seit (Zeitpunkt)'], ['desde hace', 'seit (Zeitspanne)'],
    ['hace dos días', 'vor zwei Tagen'], ['Desde cuándo?', 'Seit wann?'], ['Hace tres años que vivo aquí.', 'Ich wohne seit drei Jahren hier.'], ['Llegué hace una hora.', 'Ich bin vor einer Stunde angekommen.']
  ],
  pool: [
    A('Was bedeutet „riquísimo“?', ['sehr lecker', 'sehr reich', 'sehr teuer', 'ein bisschen lecker'], 0, 'rico → riquísimo.'),
    A('Wie heißt „sehr gut“ mit -ísimo?', ['buenísimo', 'bueníssimo', 'bonísimo', 'buenosísimo'], 0, 'bueno → buenísimo.'),
    A('Wie heißt „extrem schwer“?', ['dificilísimo', 'difícilísimo', 'dificilimo', 'difíciso'], 0, 'difícil → dificilísimo (Akzent fällt weg).'),
    A('Wie heißt „sehr lang“?', ['larguísimo', 'largísimo', 'largisimo', 'largoísimo'], 0, 'g → gu: larguísimo.'),
    A('Wie heißt „sehr wenig“?', ['poquísimo', 'pocísimo', 'poquisimo', 'pocoísimo'], 0, 'c → qu: poquísimo.'),
    A('Was passt? „Vivo aquí ___ 2019.“', ['desde', 'hace', 'durante', 'hasta'], 0, 'Zeitpunkt → desde.'),
    A('Was passt? „Vivo aquí ___ hace tres años.“', ['desde', 'en', 'a', 'por'], 0, 'desde hace = seit (Zeitspanne).'),
    A('Was bedeutet „Llegué hace dos días“?', ['Ich bin vor zwei Tagen angekommen.', 'Ich bin seit zwei Tagen hier.', 'Ich komme in zwei Tagen.', 'Ich bleibe zwei Tage.'], 0, 'hace + Zeit + Vergangenheit = vor.'),
    L('La tarta está ___ . (sehr lecker, rica)', ['riquísima', 'riquisima'], 'rica → riquísima.', 'Schreibe das Wort.'),
    L('Tengo ___ sueño. (sehr viel)', ['muchísimo', 'muchisimo'], 'mucho → muchísimo.', 'Schreibe das Wort.'),
    L('Esta casa es ___ . (sehr groß, grande, weiblich)', ['grandísima', 'grandisima'], 'grande → grandísima.', 'Schreibe das Wort.'),
    L('Estudio español ___ septiembre. (seit)', ['desde'], 'desde + Zeitpunkt.', 'Welches Wort fehlt?'),
    L('Vivo aquí desde ___ cinco años. (seit)', ['hace'], 'desde hace.', 'Welches Wort fehlt?'),
    L('___ tres años que vivo aquí. (Es sind)', ['hace'], 'Hace tres años que vivo aquí.', 'Welches Wort fehlt?'),
    Z('desde oder desde hace?', ['desde', 'desde hace'], [['enero', 0], ['dos meses', 1], ['2019', 0], ['una semana', 1]], 'Zeitpunkt: desde, Zeitspanne: desde hace.'),
    Z('Welche Rechtschreibänderung gehört dazu?', ['c → qu', 'g → gu', 'z → c'], [['rico', 0], ['poco', 0], ['largo', 1], ['feliz', 2]], 'rico → riquísimo, poco → poquísimo, largo → larguísimo, feliz → felicísimo.'),
    K('Klicke die -ísimo-Wörter an.', 'El helado está *riquísimo* y la película es *buenísima* pero el cine es muy pequeño', 'riquísimo und buenísima.'),
    K('Klicke alle Wörter an, die „vor / seit“ ausdrücken.', 'Vivo aquí *desde* hace dos años y llegué *hace* tres días', 'desde und hace.'),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'abuelo', 'es', 'simpatiquísimo'], 'Mi abuelo es simpatiquísimo.', true),
    S('Ordne die Wörter zu einem Satz.', ['Llegué', 'a', 'casa', 'hace', 'una', 'hora'], 'Llegué a casa hace una hora.', true),
    H('Esta tarta está riquísima.', 'Du hörst einen Satz. Was sagt die Person?', ['Die Torte ist sehr lecker.', 'Die Torte ist sehr groß.', 'Die Torte ist alt.', 'Die Torte ist teuer.'], 0, 'riquísima = sehr lecker.'),
    H('Vivo aquí desde hace tres años.', 'Du hörst einen Satz. Wie lange wohnt die Person dort?', ['seit drei Jahren', 'seit drei Monaten', 'seit drei Wochen', 'seit 2003'], 0, 'desde hace tres años = seit drei Jahren.'),
    H('Llegué hace dos días.', 'Du hörst einen Satz. Wann kam die Person an?', ['vor zwei Tagen', 'in zwei Tagen', 'vor zwei Stunden', 'vor zwei Wochen'], 0, 'hace dos días = vor zwei Tagen.'),
    D('La película es buenísima.', ['La película es buenísima.', 'La pelicula es buenisima.'], 'Der Film ist hervorragend.'),
    D('Vivo aquí desde hace dos años.', ['Vivo aquí desde hace dos años.', 'Vivo aqui desde hace dos años.', 'Vivo aquí desde hace dos anos.'], 'Ich wohne seit zwei Jahren hier.')
  ]
});
