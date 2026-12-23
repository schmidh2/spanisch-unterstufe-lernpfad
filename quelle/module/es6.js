/* es6: Wann? Uhrzeit, Wochentage, Datum. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es6'), {
  inhalt: [
    { h: 'Die Wochentage (los días de la semana)', html: `
      <p>Die Woche beginnt auf Spanisch mit dem <b>Montag</b>. Wochentage schreibt man <b>klein</b> und sie sind männlich.</p>
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('lunes'), 'Montag', V('viernes'), 'Freitag'], [V('martes'), 'Dienstag', V('sábado'), 'Samstag'],
        [V('miércoles'), 'Mittwoch', V('domingo'), 'Sonntag'], [V('jueves'), 'Donnerstag', '', '']
      ])}
      <p>„Am Montag“ heißt ${V('el lunes')}, ohne „en“. „Montags“ (jeden Montag) heißt ${V('los lunes')}. Von Montag bis Freitag bleibt die Mehrzahl gleich (${E('los lunes')}), bei ${E('sábado')} und ${E('domingo')} kommt ein <b>s</b> dazu: ${V('los sábados')}.</p>
      <p>${V('¿Qué día es hoy?')} – ${V('Hoy es martes.')} · ${V('Mañana es miércoles.')}</p>` },
    { h: 'Die Monate (los meses)', html: `
      <p>Auch Monate schreibt man klein: ${V('enero')}, ${V('febrero')}, ${V('marzo')}, ${V('abril')}, ${V('mayo')}, ${V('junio')}, ${V('julio')}, ${V('agosto')}, ${V('septiembre')}, ${V('octubre')}, ${V('noviembre')}, ${V('diciembre')}.</p>
      <p>„Im Mai“ heißt ${V('en mayo')}.</p>` },
    { h: 'Das Datum', html: `
      <p>Das Datum sagst du so: <b>el + Zahl + de + Monat</b>. ${V('Es el cinco de mayo.')} (Es ist der 5. Mai.) Den ersten des Monats nennt man oft ${V('el uno de mayo')} oder ${V('el primero de mayo')}.</p>
      <p>${V('¿Cuál es la fecha de hoy?')} oder ${V('¿A qué fecha estamos?')} (Welches Datum ist heute?) · ${V('¿Cuándo es tu cumpleaños?')} – ${V('Mi cumpleaños es el doce de marzo.')}</p>` },
    { h: 'Die Uhrzeit', html: `
      <p>${V('¿Qué hora es?')} fragt nach der Uhrzeit. Bei <b>ein Uhr</b> sagst du ${V('Es la una.')} (Einzahl), bei allen anderen Stunden ${V('Son las dos.')} · ${V('Son las diez.')} (Mehrzahl, mit <b>las</b>).</p>
      ${tab(['Uhrzeit', 'Spanisch'], [
        ['1:00', V('Es la una.')], ['3:00', V('Son las tres.')], ['3:05', V('Son las tres y cinco.')], ['3:15', V('Son las tres y cuarto.')],
        ['3:30', V('Son las tres y media.')], ['3:45', V('Son las cuatro menos cuarto.')], ['3:50', V('Son las cuatro menos diez.')], ['12:00', V('Es mediodía.') + ' / ' + V('Son las doce.')]
      ])}
      <p>Bis zur halben Stunde sagst du <b>y</b> (und) plus die Minuten, danach <b>menos</b> (minus) plus die Minuten bis zur nächsten Stunde.</p>
      <p>${V('¿A qué hora …?')} fragt nach dem Zeitpunkt: ${V('¿A qué hora empieza la clase?')} – ${V('A las ocho.')} (um acht), ${V('A la una.')} (um eins).</p>
      <p>Tageszeiten: ${V('de la mañana')} (morgens, bis Mittag), ${V('de la tarde')} (nachmittags), ${V('de la noche')} (abends, nachts): ${V('las cinco de la tarde')} = 17 Uhr.</p>` },
    { h: 'Stundenplan und Zeit', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('el horario'), 'der Stundenplan'], [V('la clase'), 'die Unterrichtsstunde'], [V('la hora'), 'die Stunde'], [V('los deberes'), 'die Hausübung'],
        [V('El lunes tengo matemáticas.'), 'Am Montag habe ich Mathematik.'], [V('Tengo clase de inglés a las nueve.'), 'Ich habe um neun Englisch.'],
        [V('Las clases empiezan a las ocho.'), 'Der Unterricht beginnt um acht.'], [V('Termino a la una y media.'), 'Ich bin um halb zwei fertig.']
      ])}` }
  ],
  merke: `<ul>
    <li>Wochentage und Monate werden klein geschrieben. <b>el lunes</b> = am Montag, <b>los lunes</b> = montags.</li>
    <li>Datum: <b>el cinco de mayo</b>.</li>
    <li>Uhrzeit: <b>Es la una</b>, aber <b>Son las dos, las tres …</b></li>
    <li><b>y</b> + Minuten (bis halb), <b>menos</b> + Minuten (danach), <b>y cuarto</b>, <b>y media</b>, <b>menos cuarto</b>.</li>
    <li>Zeitpunkt mit <b>a las</b>: ¿A qué hora …? – A las ocho.</li></ul>`,
  fehler: `<p>Statt <s>${E('Es las tres.')}</s> heißt es ${E('Son las tres.')} Nur bei eins steht die Einzahl: ${E('Es la una.')} Und „am Montag“ wird <b>nicht</b> mit „en“ übersetzt: <s>${E('en lunes')}</s>, richtig ist ${E('el lunes')}. Außerdem werden Wochentage und Monate klein geschrieben, nicht <s>${E('Lunes')}</s>.</p>`,
  eltern: `<ul>
    <li>Wochentage, Monate, Datum und Uhrzeit sind Pflichtstoff. Die Uhrzeit ist die schwierigste Stelle: <i>Es la una</i> (Einzahl) gegen <i>Son las …</i> (Mehrzahl) und das „menos“ vor der vollen Stunde.</li>
    <li>Gut für den Alltag: Fragen Sie nach der Uhrzeit auf der Küchenuhr oder nach dem Datum von Familiengeburtstagen („Wann hat Oma Geburtstag?“).</li>
    <li>Der Eltern-Modus enthält Karten mit Wochentagen, Monaten und Uhrzeiten zum Abfragen.</li></ul>`,
  karten: [
    ['lunes', 'Montag'], ['martes', 'Dienstag'], ['miércoles', 'Mittwoch'], ['jueves', 'Donnerstag'], ['viernes', 'Freitag'], ['sábado', 'Samstag'], ['domingo', 'Sonntag'], ['enero', 'Jänner, Januar'], ['marzo', 'März'], ['mayo', 'Mai'],
    ['julio', 'Juli'], ['septiembre', 'September'], ['diciembre', 'Dezember'], ['¿Qué hora es?', 'Wie spät ist es?'], ['Es la una.', 'Es ist ein Uhr.'], ['Son las tres y media.', 'Es ist halb vier. (3:30)'],
    ['Son las cuatro menos cuarto.', 'Es ist Viertel vor vier. (3:45)'], ['¿A qué hora empieza la clase?', 'Um wie viel Uhr beginnt der Unterricht?'], ['por la mañana', 'am Vormittag, morgens'], ['por la tarde', 'am Nachmittag'],
    ['por la noche', 'am Abend, in der Nacht'], ['el horario', 'der Stundenplan'], ['el recreo', 'die große Pause'], ['los deberes', 'die Hausübung']
  ],
  pool: [
    A('Wie sagst du „Am Montag“?', ['el lunes', 'en lunes', 'en el lunes', 'a lunes'], 0, 'Am Montag = el lunes, ohne „en“.'),
    A('Wie sagst du „Es ist ein Uhr“?', ['Es la una.', 'Son la una.', 'Es las una.', 'Son las una.'], 0, 'Bei eins gilt die Einzahl: Es la una.'),
    A('Wie sagst du „Es ist drei Uhr“?', ['Son las tres.', 'Es las tres.', 'Es la tres.', 'Son la tres.'], 0, 'Ab zwei Uhr gilt die Mehrzahl: Son las tres.'),
    A('Was bedeutet „Son las cuatro menos cuarto“?', ['Es ist Viertel vor vier (3:45).', 'Es ist Viertel nach vier (4:15).', 'Es ist halb vier (3:30).', 'Es ist vier Uhr.'], 0, 'menos cuarto = ein Viertel vor der vollen Stunde.'),
    A('Welche Schreibung ist richtig?', ['Mi cumpleaños es en mayo.', 'Mi cumpleaños es en Mayo.', 'Mi cumpleaños es el Mayo.'], 0, 'Monate schreibt man klein, und „im Mai“ heißt en mayo.'),
    A('Wie heißt der erste Tag der spanischen Woche?', ['lunes', 'domingo', 'martes', 'sábado'], 0, 'Die Woche beginnt mit lunes (Montag).'),
    L('Hoy es ___. (Freitag)', ['viernes'], 'Freitag = viernes, klein geschrieben.', 'Schreibe den Wochentag.'),
    L('Mi cumpleaños es en ___. (Juli)', ['julio'], 'Juli = julio.', 'Schreibe den Monat.'),
    L('Es el diez ___ abril.', ['de'], 'Datum: el + Zahl + de + Monat.', 'Welches Wort fehlt?'),
    L('Son las tres ___ media.', ['y'], 'y media = halb (nach drei).', 'Welches Wort fehlt?'),
    L('Son las cinco ___ cuarto. (4:45)', ['menos'], 'Viertel vor fünf = las cinco menos cuarto.', 'Welches Wort fehlt?'),
    L('¿A ___ hora empieza la clase?', ['qué'], 'a qué hora = um wie viel Uhr.', 'Welches Wort fehlt?'),
    Z('In welchem Abschnitt des Jahres liegt der Monat?', ['Januar bis März', 'April bis Juni', 'Juli bis September'], [['enero', 0], ['marzo', 0], ['abril', 1], ['junio', 1], ['julio', 2], ['septiembre', 2]], 'enero und marzo liegen im ersten Abschnitt, abril und junio im zweiten, julio und septiembre im dritten.'),
    Z('Ordne die Uhrzeit der Zahl zu.', ['3:00', '3:15', '3:30', '3:45'], [['Son las tres.', 0], ['Son las tres y cuarto.', 1], ['Son las tres y media.', 2], ['Son las cuatro menos cuarto.', 3]], 'y cuarto = 15, y media = 30, menos cuarto = 45 (vor der nächsten Stunde).'),
    K('Klicke alle Wochentage an.', 'hoy es *martes* y mañana es *miércoles* y yo como *pan*', 'martes und miércoles sind Wochentage.'),
    K('Klicke alle Monate an.', 'en *enero* hace frío y en *agosto* hace calor y yo bebo *zumo*', 'enero und agosto sind Monate.'),
    S('Ordne die Wochentage von Montag bis Donnerstag.', ['lunes', 'martes', 'miércoles', 'jueves'], 'lunes, martes, miércoles, jueves.', true),
    S('Ordne die Wörter zu einem Satz.', ['Son', 'las', 'ocho', 'y', 'media'], 'Son las ocho y media. = Es ist halb neun.', true),
    H('Son las cinco y media.', 'Du hörst eine Uhrzeit. Welche ist es?', ['5:30', '4:30', '5:15', '6:30'], 0, 'las cinco y media = 5:30.'),
    H('Es el catorce de febrero.', 'Du hörst ein Datum. Welches ist es?', ['14. Februar', '4. Februar', '14. Jänner', '14. Dezember'], 0, 'catorce = 14, febrero = Februar.'),
    H('Mi cumpleaños es el veinte de mayo.', 'Du hörst einen Satz. Wann hat die Person Geburtstag?', ['am 20. Mai', 'am 12. Mai', 'am 20. März', 'am 2. Mai'], 0, 'veinte = 20, mayo = Mai.'),
    D('Hoy es lunes.', ['Hoy es lunes.'], 'Hoy es lunes. = Heute ist Montag. Wochentage schreibt man klein.'),
    D('Son las tres menos cuarto.', ['Son las tres menos cuarto.'], 'Son las tres menos cuarto. = Es ist Viertel vor drei (2:45).'),
    A('Wie schreibst du richtig?', ['en julio', 'en Julio', 'En julio', 'en JULIO'], 0, 'Monate klein.'),
    L('Mi cumpleaños es en ___ . (März)', ['marzo'], 'marzo.', 'Schreibe das Wort.'),
    A('Wie heißt „Stundenplan“?', ['el horario', 'la hora', 'el recreo', 'la clase'], 0, 'el horario = Stundenplan.'),
    H('El lunes tengo clase de matemáticas a las nueve.', 'Du hörst einen Satz. Wann ist Mathematik?', ['Montag, 9 Uhr', 'Montag, 8 Uhr', 'Dienstag, 9 Uhr', 'Mittwoch, 9 Uhr'], 0, 'lunes, nueve.')
  ]
});
