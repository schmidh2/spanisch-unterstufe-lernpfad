/* es43: Seit wann, vor wie langer Zeit? desde und hace. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es43'), {
  inhalt: [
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
    <li><b>desde</b> + Zeitpunkt (seit 2020, seit Montag). <b>desde hace</b> + Zeitspanne (seit zwei Jahren).</li>
    <li><b>hace</b> + Zeitspanne + Vergangenheit = vor … : <i>Llegué hace dos días.</i></li></ul>`,
  fehler: `<p><s>${E('Vivo aquí hace dos años.')}</s> → ${E('Vivo aquí desde hace dos años.')} (oder ${E('Hace dos años que vivo aquí.')}). Vor einem Zeitpunkt steht nur <i>desde</i>: <s>${E('desde hace 2020')}</s> → ${E('desde 2020')}.</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Desde cuándo estudias español?</i> – <i>Estudio español desde septiembre.</i> Oder: <i>¿Desde hace cuánto tiempo?</i> – <i>Desde hace tres meses.</i></li></ul>`,
  karten: [
    ['desde', 'seit (Zeitpunkt)'], ['desde hace', 'seit (Zeitspanne)'], ['hace dos días', 'vor zwei Tagen'], ['Hace tres años que vivo aquí.', 'Ich wohne seit drei Jahren hier.'],
    ['Llegué hace una hora.', 'Ich bin vor einer Stunde angekommen.'], ['¿Desde cuándo?', 'Seit wann?'], ['desde el lunes', 'seit Montag'], ['desde hace un mes', 'seit einem Monat'], ['hace un rato', 'vor einer Weile'],
    ['hace mucho tiempo', 'vor langer Zeit'], ['¿Cuándo llegaste?', 'Wann bist du angekommen?']
  ],
  pool: [
    A('Was passt? „Vivo aquí ___ 2019.“', ['desde', 'hace', 'durante', 'hasta'], 0, 'Zeitpunkt → desde.'),
    A('Was passt? „Vivo aquí ___ hace tres años.“', ['desde', 'en', 'a', 'por'], 0, 'desde hace = seit (Zeitspanne).'),
    A('Was bedeutet „Llegué hace dos días“?', ['Ich bin vor zwei Tagen angekommen.', 'Ich bin seit zwei Tagen hier.', 'Ich komme in zwei Tagen.', 'Ich bleibe zwei Tage.'], 0, 'hace + Zeit + Vergangenheit = vor.'),
    L('Estudio español ___ septiembre. (seit)', ['desde'], 'desde + Zeitpunkt.', 'Welches Wort fehlt?'),
    L('Vivo aquí desde ___ cinco años. (seit)', ['hace'], 'desde hace.', 'Welches Wort fehlt?'),
    L('___ tres años que vivo aquí. (Es sind)', ['hace'], 'Hace tres años que vivo aquí.', 'Welches Wort fehlt?'),
    Z('desde oder desde hace?', ['desde', 'desde hace'], [['enero', 0], ['dos meses', 1], ['2019', 0], ['una semana', 1]], 'Zeitpunkt: desde, Zeitspanne: desde hace.'),
    K('Klicke alle Wörter an, die „vor / seit“ ausdrücken.', 'Vivo aquí *desde* hace dos años y llegué *hace* tres días', 'desde und hace.'),
    S('Ordne die Wörter zu einem Satz.', ['Llegué', 'a', 'casa', 'hace', 'una', 'hora'], 'Llegué a casa hace una hora.', true),
    H('Vivo aquí desde hace tres años.', 'Du hörst einen Satz. Wie lange wohnt die Person dort?', ['seit drei Jahren', 'seit drei Monaten', 'seit drei Wochen', 'seit 2003'], 0, 'desde hace tres años = seit drei Jahren.'),
    H('Llegué hace dos días.', 'Du hörst einen Satz. Wann kam die Person an?', ['vor zwei Tagen', 'in zwei Tagen', 'vor zwei Stunden', 'vor zwei Wochen'], 0, 'hace dos días = vor zwei Tagen.'),
    D('Vivo aquí desde hace dos años.', ['Vivo aquí desde hace dos años.', 'Vivo aqui desde hace dos años.', 'Vivo aquí desde hace dos anos.'], 'Ich wohne seit zwei Jahren hier.'),
    A('Was bedeutet „¿Desde cuándo tocas la guitarra?“', ['Seit wann spielst du Gitarre?', 'Wann spielst du Gitarre?', 'Wie oft spielst du Gitarre?', 'Warum spielst du Gitarre?'], 0, '¿Desde cuándo? = Seit wann?'),
    A('Welcher Satz heißt „Ich habe vor einer Woche angefangen“?', ['Empecé hace una semana.', 'Empecé desde una semana.', 'Empiezo desde hace una semana.', 'Empecé en una semana.'], 0, 'hace + Zeitspanne mit dem Indefinido = vor.'),
    L('Compré esta bici ___ un año. (vor)', ['hace'], 'hace + Zeitspanne = vor.', 'Welches Wort fehlt?'),
    L('Nieva ___ el martes. (seit)', ['desde'], 'el martes ist ein Zeitpunkt: desde.', 'Welches Wort fehlt?'),
    Z('Heißt es auf Deutsch „vor“ oder „seit“?', ['vor', 'seit'], [['Te llamé hace tres días.', 0], ['Nado desde hace un mes.', 1], ['El tren salió hace una hora.', 0], ['Estamos aquí desde el lunes.', 1]], 'hace mit Vergangenheit = vor; desde und desde hace = seit.'),
    S('Ordne die Wörter zu einem Satz.', ['Nado', 'en', 'un', 'club', 'desde', 'hace', 'dos', 'meses'], 'Nado en un club desde hace dos meses.', true),
    D('Empecé hace una semana.', ['Empecé hace una semana.'], 'Ich habe vor einer Woche angefangen.')
  ]
});
