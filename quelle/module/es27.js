/* Kapitel 27 (Lektion 1): Primeras palabras – nach Wörtern fragen, Fragewörter, Zahlen 0 bis 10, Berufe, Länder. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es27'), {
  inhalt: [
    { h: 'Spanisch ist überall', html: `
      <p>Viele Wörter kennst du schon, weil sie fast gleich klingen: ${V('el hotel')}, ${V('el taxi')}, ${V('la música')}, ${V('el chocolate')}, ${V('el restaurante')}, ${V('el teléfono')}, ${V('el fútbol')}, ${V('la pizza')}, ${V('el mapa')}. Aber Vorsicht: Sie werden <b>anders ausgesprochen</b> (zum Beispiel ${E('hotel')} ohne h am Anfang, ${E('chocolate')} mit „tsch“).</p>
      <p>Spanisch wird in <b>über 20 Ländern</b> gesprochen: ${V('España')}, ${V('México')}, ${V('Argentina')}, ${V('Colombia')}, ${V('Chile')}, ${V('Perú')}, ${V('Cuba')} und viele mehr. ${V('En España se habla español.')} (In Spanien spricht man Spanisch.) <b>se habla</b> ist die „man“-Form: ${V('Se habla español en México.')}</p>` },
    { h: 'Nach Wörtern fragen', html: `
      ${tab(['Spanisch', 'Bedeutung'], [
        [V('¿Qué significa “hola”?'), 'Was bedeutet „hola“?'],
        [V('¿Cómo se dice “Danke” en español?'), 'Wie sagt man „Danke“ auf Spanisch?'],
        [V('¿Cómo se pronuncia?'), 'Wie spricht man das aus?'],
        [V('¿Cómo se escribe?'), 'Wie schreibt man das?'],
        [V('Más despacio, por favor.'), 'Langsamer, bitte.'],
        [V('No entiendo.'), 'Ich verstehe nicht.'],
        [V('¿Puedes repetir, por favor?'), 'Kannst du das wiederholen, bitte?']
      ])}
      <p>Das <b>Fragezeichen</b> steht am <b>Anfang</b> (verkehrt: ${E('¿')}) und am Ende (${E('?')}) der Frage. Genauso beim Ausrufezeichen: ${E('¡Hola!')}</p>` },
    { h: 'Fragewörter', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('¿Qué?'), 'was', V('¿Qué es esto?')],
        [V('¿Quién? / ¿Quiénes?'), 'wer (Einzahl / Mehrzahl)', V('¿Quién es? · ¿Quiénes son?')],
        [V('¿Cómo?'), 'wie', V('¿Cómo estás?')],
        [V('¿Dónde?'), 'wo', V('¿Dónde está Madrid?')],
        [V('¿De dónde?'), 'woher', V('¿De dónde eres?')],
        [V('¿Cuántos? / ¿Cuántas?'), 'wie viele', V('¿Cuántos años tienes?')],
        [V('¿Cuándo?'), 'wann', V('¿Cuándo es la clase?')]
      ])}
      <p>Fragewörter haben immer einen <b>Akzent</b> (<i>qué, quién, cómo, dónde</i>). Ohne Akzent haben die Wörter eine andere Bedeutung: ${E('que')} heißt „dass“.</p>` },
    { h: 'Zahlen von 0 bis 10', html: `
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['0', V('cero'), '6', V('seis')], ['1', V('uno'), '7', V('siete')], ['2', V('dos'), '8', V('ocho')],
        ['3', V('tres'), '9', V('nueve')], ['4', V('cuatro'), '10', V('diez')], ['5', V('cinco'), '', '']
      ])}
      <p>Die Zahlen bis 100 lernst du später im Kapitel „Los números y mi edad“.</p>` },
    { h: 'Berufe (las profesiones)', html: `
      <p>Berufe haben oft eine männliche und eine weibliche Form: ${V('el profesor / la profesora')}, ${V('el médico / la médica')}, ${V('el actor / la actriz')}, ${V('el director / la directora')}. Bei Berufen auf <b>-ista</b> und <b>-e</b> sind beide Formen gleich: ${V('el futbolista / la futbolista')}, ${V('el cantante / la cantante')}, ${V('el estudiante / la estudiante')}.</p>
      <p>Fragen und Antworten: ${V('¿Quién es?')} – ${V('Es una cantante.')} · ${V('¿Qué hace?')} – ${V('Es futbolista.')} Bei Berufen steht nach <i>ser</i> <b>kein Artikel</b>: ${V('Soy profesor.')} (nicht <i>soy un profesor</i>, außer mit Zusatz).</p>` }
  ],
  merke: `<ul>
    <li><b>¿Qué significa …?</b> · <b>¿Cómo se dice … en español?</b> · <b>¿Cómo se pronuncia / se escribe?</b></li>
    <li>Fragewörter mit Akzent: <b>qué, quién, cómo, dónde, cuántos, cuándo</b>. ¿ am Anfang, ? am Ende.</li>
    <li>0 cero · 1 uno · 2 dos · 3 tres · 4 cuatro · 5 cinco · 6 seis · 7 siete · 8 ocho · 9 nueve · 10 diez.</li>
    <li>Berufe: <b>-o / -a</b> (profesor / profesora), <b>-ista / -e</b> gleich (futbolista, cantante). Nach <i>ser</i> ohne Artikel: Soy profesor.</li>
    <li><b>Se habla español</b> = man spricht Spanisch.</li></ul>`,
  fehler: `<p>Das Fragezeichen am Anfang wird vergessen: <s>${E('Cómo te llamas?')}</s> → ${E('¿Cómo te llamas?')} Bei <i>quién</i> hilft die Zahl: ${E('¿Quién es?')} (eine Person), ${E('¿Quiénes son?')} (mehrere). Und nach <i>ser</i> kein Artikel beim Beruf: <s>${E('Soy un médico.')}</s> → ${E('Soy médico.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel ist der Einstieg: Mit den Fragewörtern und „¿Qué significa …?“ kann Ihr Kind im Unterricht nachfragen. Üben Sie die Zahlen von 0 bis 10 mit Würfeln oder Hausnummern.</li>
    <li>Wichtig: das <b>umgekehrte Fragezeichen</b> und die <b>Akzente</b> bei den Fragewörtern.</li></ul>`,
  karten: [
    ['¿Qué significa?', 'Was bedeutet das?'], ['¿Cómo se dice?', 'Wie sagt man?'], ['¿Cómo se pronuncia?', 'Wie spricht man das aus?'], ['¿Cómo se escribe?', 'Wie schreibt man das?'], ['No entiendo.', 'Ich verstehe nicht.'], ['Más despacio, por favor.', 'Langsamer, bitte.'],
    ['¿Qué?', 'was'], ['¿Quién?', 'wer'], ['¿Cómo?', 'wie'], ['¿Dónde?', 'wo'], ['¿De dónde?', 'woher'], ['¿Cuántos?', 'wie viele'], ['¿Cuándo?', 'wann'],
    ['cero', 'null'], ['uno', 'eins'], ['dos', 'zwei'], ['tres', 'drei'], ['cuatro', 'vier'], ['cinco', 'fünf'], ['seis', 'sechs'], ['siete', 'sieben'], ['ocho', 'acht'], ['nueve', 'neun'], ['diez', 'zehn'],
    ['el profesor / la profesora', 'der Lehrer / die Lehrerin'], ['el médico / la médica', 'der Arzt / die Ärztin'], ['el futbolista', 'der Fußballspieler'], ['el cantante', 'der Sänger'], ['En España se habla español.', 'In Spanien spricht man Spanisch.']
  ],
  pool: [
    A('Wie fragst du „Was bedeutet das?“', ['¿Qué significa?', '¿Cómo significa?', '¿Quién significa?', '¿Dónde significa?'], 0, 'significar = bedeuten; „was“ = qué.'),
    A('Wie fragst du „Wie schreibt man das?“', ['¿Cómo se escribe?', '¿Qué se escribe?', '¿Dónde se escribe?', '¿Cuándo se escribe?'], 0, 'cómo = wie.'),
    A('Was bedeutet „¿Dónde?“', ['wo', 'wer', 'wie', 'wann'], 0, 'dónde = wo.'),
    A('Welches Fragewort passt? „¿___ años tienes?“', ['Cuántos', 'Quién', 'Dónde', 'Cómo'], 0, 'wie viele Jahre: cuántos.'),
    A('Wie schreibst du die Frage richtig?', ['¿Cómo te llamas?', 'Cómo te llamas?', '¿Como te llamas', 'Cómo te llamas¿'], 0, '¿ am Anfang, ? am Ende, mit Akzent bei cómo.'),
    A('Wie heißt „sieben“?', ['siete', 'sies', 'seis', 'sete'], 0, '7 = siete, 6 = seis.'),
    L('¿___ es? (wer, eine Person)', ['quién'], 'quién = wer (Einzahl).', 'Schreibe das Fragewort.'),
    L('¿___ se dice “Danke” en español? (wie)', ['cómo'], 'cómo = wie.', 'Schreibe das Fragewort.'),
    L('Ocho + dos = ___', ['diez'], '8 + 2 = 10.', 'Schreibe das Ergebnis als Wort.'),
    L('Tres + tres = ___', ['seis'], '3 + 3 = 6.', 'Schreibe das Ergebnis als Wort.'),
    L('Mi madre es ___. (Lehrerin)', ['profesora'], 'weiblich: profesora.', 'Schreibe den Beruf.'),
    L('En España ___ habla español.', ['se'], 'se habla = man spricht.', 'Welches Wort fehlt?'),
    Z('Ordne zu: Fragewort und Bedeutung.', ['wo', 'wer', 'wann', 'wie'], [['dónde', 0], ['quién', 1], ['cuándo', 2], ['cómo', 3]], 'dónde = wo, quién = wer, cuándo = wann, cómo = wie.'),
    Z('Ordne die Zahl zu.', ['2', '5', '8', '10'], [['dos', 0], ['cinco', 1], ['ocho', 2], ['diez', 3]], 'dos = 2, cinco = 5, ocho = 8, diez = 10.'),
    K('Klicke alle Zahlwörter an.', 'tengo *tres* libros y *cinco* lápices y *siete* amigos y un perro', 'tres, cinco und siete sind Zahlen (un ist nur ein Artikel).'),
    K('Klicke alle Berufe an.', 'mi padre es *médico* y mi madre es *profesora* y mi hermano es *futbolista*', 'médico, profesora und futbolista.'),
    S('Ordne die Wörter zu einer Frage.', ['¿Cómo', 'se', 'dice', 'esto', 'en', 'español?'], '¿Cómo se dice esto en español?', true),
    S('Ordne die Zahlen von klein nach groß.', ['uno', 'tres', 'cinco', 'siete', 'nueve'], 'uno (1), tres (3), cinco (5), siete (7), nueve (9).', true),
    H('¿Cómo se pronuncia esta palabra?', 'Du hörst eine Frage. Was wird gefragt?', ['Wie spricht man das aus?', 'Wie schreibt man das?', 'Was bedeutet das?', 'Wo ist das?'], 0, 'se pronuncia = man spricht aus.'),
    H('Tengo siete euros.', 'Du hörst einen Satz. Wie viel Geld hat die Person?', ['7 Euro', '6 Euro', '9 Euro', '10 Euro'], 0, 'siete = 7.'),
    H('Mi madre es médica.', 'Du hörst einen Satz. Was ist die Mutter von Beruf?', ['Ärztin', 'Lehrerin', 'Sängerin', 'Fußballspielerin'], 0, 'médica = Ärztin.'),
    D('¿Cómo se dice esto en español?', ['¿Cómo se dice esto en español?', 'Cómo se dice esto en español'], 'Wie sagt man das auf Spanisch?'),
    D('Tengo cinco euros.', ['Tengo cinco euros.'], 'Ich habe fünf Euro.')
  ]
});
