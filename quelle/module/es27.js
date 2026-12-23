/* es27: Nachfragen können: Fragewörter und Hilfssätze. Alle Beispiele und Aufgaben sind eigene. */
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
        [V('¿Cuándo?'), 'wann', V('¿Cuándo es la clase?')],
        [V('¿Adónde?'), 'wohin', V('¿Adónde vas?')],
        [V('¿Cuál? / ¿Cuáles?'), 'welcher', V('¿Cuál es tu mochila?')],
        [V('¿Por qué?'), 'warum', V('¿Por qué no hablas?')]
      ])}
      <p>Fragewörter haben immer einen <b>Akzent</b> (<i>qué, quién, cómo, dónde</i>). Ohne Akzent haben die Wörter eine andere Bedeutung: ${E('que')} heißt „dass“.</p>` }
  ],
  merke: `<ul>
    <li><b>¿Qué significa …?</b> · <b>¿Cómo se dice … en español?</b> · <b>¿Cómo se pronuncia / se escribe?</b></li>
    <li>Fragewörter mit Akzent: <b>qué, quién, cómo, dónde, cuántos, cuándo</b>. ¿ am Anfang, ? am Ende.</li>
    <li><b>Se habla español</b> = man spricht Spanisch.</li></ul>`,
  fehler: `<p>Das Fragezeichen am Anfang wird vergessen: <s>${E('Cómo te llamas?')}</s> → ${E('¿Cómo te llamas?')} Bei <i>quién</i> hilft die Zahl: ${E('¿Quién es?')} (eine Person), ${E('¿Quiénes son?')} (mehrere).</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel hilft beim Nachfragen: Mit den Fragewörtern und „¿Qué significa …?“ kann Ihr Kind im Unterricht nachfragen.</li>
    <li>Wichtig: das <b>umgekehrte Fragezeichen</b> und die <b>Akzente</b> bei den Fragewörtern.</li></ul>`,
  karten: [
    ['¿Qué significa?', 'Was bedeutet das?'], ['¿Cómo se dice?', 'Wie sagt man?'], ['¿Cómo se pronuncia?', 'Wie spricht man das aus?'], ['¿Cómo se escribe?', 'Wie schreibt man das?'], ['No entiendo.', 'Ich verstehe nicht.'],
    ['Más despacio, por favor.', 'Langsamer, bitte.'], ['¿Qué?', 'was'], ['¿Quién?', 'wer'], ['¿Cómo?', 'wie'], ['¿Dónde?', 'wo'], ['¿De dónde?', 'woher'], ['¿Cuántos?', 'wie viele'], ['¿Cuándo?', 'wann'],
    ['En España se habla español.', 'In Spanien spricht man Spanisch.'], ['¿Adónde vas?', 'Wohin gehst du?'], ['¿Dónde estás?', 'Wo bist du?'], ['¿Cuál?', 'Welcher?']
  ],
  pool: [
    A('Wie fragst du „Was bedeutet das?“', ['¿Qué significa?', '¿Cómo significa?', '¿Quién significa?', '¿Dónde significa?'], 0, 'significar = bedeuten; „was“ = qué.'),
    A('Wie fragst du „Wie schreibt man das?“', ['¿Cómo se escribe?', '¿Qué se escribe?', '¿Dónde se escribe?', '¿Cuándo se escribe?'], 0, 'cómo = wie.'),
    A('Was bedeutet „¿Dónde?“', ['wo', 'wer', 'wie', 'wann'], 0, 'dónde = wo.'),
    A('Welches Fragewort passt? „¿___ años tienes?“', ['Cuántos', 'Quién', 'Dónde', 'Cómo'], 0, 'wie viele Jahre: cuántos.'),
    A('Wie schreibst du die Frage richtig?', ['¿Cómo te llamas?', 'Cómo te llamas?', '¿Como te llamas', 'Cómo te llamas¿'], 0, '¿ am Anfang, ? am Ende, mit Akzent bei cómo.'),
    L('¿___ es? (wer, eine Person)', ['quién'], 'quién = wer (Einzahl).', 'Schreibe das Fragewort.'),
    L('¿___ se dice “Danke” en español? (wie)', ['cómo'], 'cómo = wie.', 'Schreibe das Fragewort.'),
    L('En España ___ habla español.', ['se'], 'se habla = man spricht.', 'Welches Wort fehlt?'),
    Z('Ordne zu: Fragewort und Bedeutung.', ['wo', 'wer', 'wann', 'wie'], [['dónde', 0], ['quién', 1], ['cuándo', 2], ['cómo', 3]], 'dónde = wo, quién = wer, cuándo = wann, cómo = wie.'),
    S('Ordne die Wörter zu einer Frage.', ['¿Cómo', 'se', 'dice', 'esto', 'en', 'español?'], '¿Cómo se dice esto en español?', true),
    H('¿Cómo se pronuncia esta palabra?', 'Du hörst eine Frage. Was wird gefragt?', ['Wie spricht man das aus?', 'Wie schreibt man das?', 'Was bedeutet das?', 'Wo ist das?'], 0, 'se pronuncia = man spricht aus.'),
    D('¿Cómo se dice esto en español?', ['¿Cómo se dice esto en español?', 'Cómo se dice esto en español'], 'Wie sagt man das auf Spanisch?'),
    A('Was bedeutet „¿Adónde vas?“', ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?', 'Wann gehst du?'], 0, 'adónde = wohin.'),
    L('¿___ vas? (wohin)', ['Adónde', 'adónde', 'Adonde', 'adonde'], 'adónde = wohin.', 'Schreibe das Wort.'),
    L('¿___ años tienes? (wie viele)', ['Cuántos', 'cuántos', 'Cuantos', 'cuantos'], 'cuántos.', 'Schreibe das Wort.'),
    Z('Welche Wörter gehören zusammen?', ['Zeit', 'Ort', 'Person'], [['¿Cuándo?', 0], ['¿Dónde?', 1], ['¿Quién?', 2], ['¿Adónde?', 1]], 'cuándo = Zeit, dónde / adónde = Ort, quién = Person.'),
    K('Klicke die Fragewörter an.', 'Quiero saber *cuándo* es la fiesta y *dónde* vive Ana', 'cuándo und dónde sind Fragewörter, auch in der indirekten Frage mit Akzent.'),
    S('Ordne die Wörter zu einer Frage.', ['¿Adónde', 'vas', 'el', 'sábado?'], '¿Adónde vas el sábado?', true),
    D('¿Adónde vas?', ['¿Adónde vas?', 'Adónde vas?', 'Adonde vas?'], 'Wohin gehst du?')
  ]
});
