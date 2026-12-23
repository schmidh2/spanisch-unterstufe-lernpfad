/* es2: Zählen bis 100 und das Alter mit tener. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es2'), {
  inhalt: [
    { h: 'Die Zahlen von 0 bis 20', html: `
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['0', V('cero'), '7', V('siete'), '14', V('catorce')],
        ['1', V('uno'), '8', V('ocho'), '15', V('quince')],
        ['2', V('dos'), '9', V('nueve'), '16', V('dieciséis')],
        ['3', V('tres'), '10', V('diez'), '17', V('diecisiete')],
        ['4', V('cuatro'), '11', V('once'), '18', V('dieciocho')],
        ['5', V('cinco'), '12', V('doce'), '19', V('diecinueve')],
        ['6', V('seis'), '13', V('trece'), '20', V('veinte')]
      ])}
      <p>Von 16 bis 19 schreibt man die Zahl in <b>einem</b> Wort: <i>diez + y + seis</i> wurde zu ${E('dieciséis')}.</p>` },
    { h: 'Die Zahlen von 21 bis 100', html: `
      <p>Auch 21 bis 29 sind <b>ein</b> Wort: ${V('veintiuno')}, ${V('veintidós')}, ${V('veintitrés')}, ${V('veinticuatro')}, ${V('veinticinco')}, ${V('veintiséis')}, ${V('veintisiete')}, ${V('veintiocho')}, ${V('veintinueve')}. Achte auf die Akzente bei 22, 23 und 26.</p>
      <p>Ab 30 werden Zehner und Einer mit <b>y</b> (und) verbunden, und zwar in <b>drei Wörtern</b>: ${V('treinta y uno')} (31), ${V('cuarenta y cinco')} (45), ${V('noventa y nueve')} (99).</p>
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['30', V('treinta'), '70', V('setenta')], ['40', V('cuarenta'), '80', V('ochenta')],
        ['50', V('cincuenta'), '90', V('noventa')], ['60', V('sesenta'), '100', V('cien')]
      ])}
      <p>Vor einem männlichen Nomen wird ${E('uno')} zu ${E('un')}: ${V('un año')}, ${V('veintiún años')}.</p>` },
    { h: 'tener: haben', html: `
      <p>${E('tener')} ist unregelmäßig:</p>
      ${tab(['Person', 'tener', 'Beispiel'], [
        [E('yo'), V('tengo'), V('Tengo un hermano.')], [E('tú'), V('tienes'), V('¿Tienes un lápiz?')], [E('él / ella / usted'), V('tiene'), V('Ella tiene un gato.')],
        [E('nosotros / nosotras'), V('tenemos'), V('Tenemos clase.')], [E('vosotros / vosotras'), V('tenéis'), V('¿Tenéis hambre?')], [E('ellos / ellas / ustedes'), V('tienen'), V('Ellos tienen un perro.')]
      ])}
      <p>Beachte: In der 1. Person (${E('tengo')}) steckt ein <b>g</b>, bei tú, él und ellos wird das <b>e</b> zu <b>ie</b>. Bei nosotros und vosotros bleibt es beim <b>e</b>.</p>` },
    { h: 'Das Alter', html: `
      <p>Auf Spanisch <b>hat</b> man ein Alter, man „ist“ nicht so alt: ${V('Tengo doce años.')} (= Ich habe zwölf Jahre.)</p>
      <p>${V('¿Cuántos años tienes?')} = Wie alt bist du? Antworte mit ${V('Tengo trece años.')} Von anderen sagst du ${V('Mi hermano tiene nueve años.')}</p>` },
    { h: 'Rechnen auf Spanisch', html: `
      <p>${V('más')} = plus, ${V('menos')} = minus, ${V('por')} = mal. Das Ergebnis leitest du mit ${E('son')} ein: ${V('Dos más tres son cinco.')} · ${V('Diez menos cuatro son seis.')}</p>` }
  ],
  merke: `<ul>
    <li><b>16 bis 19</b> und <b>21 bis 29</b> sind ein Wort (dieciséis, veintidós). Ab <b>30</b>: Zehner + y + Einer in drei Wörtern (treinta y uno).</li>
    <li>Akzente: dieciséis, veintidós, veintitrés, veintiséis.</li>
    <li><b>tener</b>: tengo, tienes, tiene, tenemos, tenéis, tienen.</li>
    <li>Alter: <b>tener + años</b>: Tengo doce años. (nicht „ser“)</li></ul>`,
  fehler: `<p>Auf Deutsch „bin“ man zwölf, auf Spanisch <b>hat</b> man zwölf Jahre. <s>${E('Soy doce años.')}</s> ist falsch, richtig ist ${E('Tengo doce años.')} Auch häufig: <s>${E('treinta-uno')}</s> oder <s>${E('treintayuno')}</s>. Ab 31 schreibt man ${E('treinta y uno')} in drei Wörtern.</p>`,
  eltern: `<ul>
    <li>Ihr Kind lernt die Zahlen bis 100, das Verb <i>tener</i> (haben) und dass man das Alter mit „haben“ sagt.</li>
    <li>Gut zum Üben im Alltag: Autokennzeichen, Hausnummern, Telefonnummern oder Preise auf Spanisch sagen lassen. Die Diktat-Aufgaben trainieren, die Zahlen zu hören und richtig zu schreiben.</li>
    <li>Fehlende Akzente (veintidós, dieciséis) zeigt die Seite als „fast richtig“ an.</li></ul>`,
  karten: [
    ['dos', 'zwei'], ['cinco', 'fünf'], ['siete', 'sieben'], ['diez', 'zehn'], ['doce', 'zwölf'], ['quince', 'fünfzehn'], ['dieciséis', 'sechzehn'], ['veinte', 'zwanzig'], ['veintiuno', 'einundzwanzig'],
    ['treinta y cinco', 'fünfunddreißig'], ['cuarenta', 'vierzig'], ['cincuenta', 'fünfzig'], ['cien', 'hundert'], ['¿Cuántos años tienes?', 'Wie alt bist du?'], ['Tengo doce años.', 'Ich bin zwölf Jahre alt.'], ['tener', 'haben'],
    ['más', 'plus'], ['menos', 'minus'], ['cero', 'null'], ['uno', 'eins'], ['tres', 'drei'], ['cuatro', 'vier'], ['seis', 'sechs'], ['ocho', 'acht'], ['nueve', 'neun']
  ],
  pool: [
    A('Wie sagst du „Ich bin zwölf Jahre alt“?', ['Tengo doce años.', 'Soy doce años.', 'Estoy doce años.', 'Tiene doce años.'], 0, 'Das Alter sagt man mit tener: Tengo doce años.'),
    A('Wie heißt 15 auf Spanisch?', ['quince', 'cinco', 'cincuenta', 'catorce'], 0, '15 = quince. cinco ist 5, cincuenta ist 50, catorce ist 14.'),
    A('Welche Zahl ist „cuarenta“?', ['40', '14', '4', '50'], 0, 'cuarenta = 40.'),
    A('Welche Form von tener gehört zu „vosotros“?', ['tenéis', 'tenemos', 'tienen', 'tienes'], 0, 'vosotros tenéis = ihr habt (in Spanien).'),
    A('Was bedeutet „¿Cuántos años tienes?“', ['Wie alt bist du?', 'Wie heißt du?', 'Wie viele Geschwister hast du?', 'Woher kommst du?'], 0, '¿Cuántos años tienes? = Wie alt bist du?'),
    A('Dos más tres son …', ['cinco', 'seis', 'cuatro', 'siete'], 0, '2 + 3 = 5: dos más tres son cinco.'),
    L('Yo ___ doce años.', ['tengo'], 'yo tengo: 1. Person von tener.', 'Setze die richtige Form von tener ein.'),
    L('Mi hermano ___ nueve años.', ['tiene'], 'él tiene: aus e wird ie.', 'Setze die richtige Form von tener ein.'),
    L('Nosotros ___ dos gatos.', ['tenemos'], 'nosotros tenemos: hier bleibt das e.', 'Setze die richtige Form von tener ein.'),
    L('Ellos ___ quince años.', ['tienen'], 'ellos tienen: aus e wird ie.', 'Setze die richtige Form von tener ein.'),
    L('13 = ___', ['trece'], '13 = trece.', 'Schreibe die Zahl als Wort.'),
    L('16 = ___', ['dieciséis'], '16 = dieciséis (ein Wort, mit Akzent).', 'Schreibe die Zahl als Wort.'),
    L('32 = treinta y ___', ['dos'], 'Ab 30: Zehner + y + Einer. 32 = treinta y dos.', 'Welches Wort fehlt?'),
    Z('Ordne jede Zahl dem richtigen Bereich zu.', ['1 bis 10', '11 bis 20', '21 bis 30'], [['siete', 0], ['catorce', 1], ['veintiocho', 2], ['tres', 0], ['dieciocho', 1], ['veinticinco', 2]], 'siete und tres ≤ 10; catorce und dieciocho zwischen 11 und 20; veintiocho und veinticinco zwischen 21 und 30.'),
    Z('Welche Zehnerzahl ist das?', ['30', '40', '50', '60'], [['treinta', 0], ['cuarenta', 1], ['cincuenta', 2], ['sesenta', 3]], 'treinta 30, cuarenta 40, cincuenta 50, sesenta 60.'),
    K('Klicke alle Zahlen an, die größer als zehn sind.', 'siete *once* tres *quince* cinco *veinte* ocho', 'once (11), quince (15) und veinte (20) sind größer als zehn.'),
    K('Klicke alle Formen von tener an.', 'Yo *tengo* un gato y tú *tienes* un perro y ella *tiene* un pez', 'tengo, tienes und tiene sind Formen von tener.'),
    S('Ordne die Zahlen von der kleinsten zur größten.', ['dos', 'cinco', 'nueve', 'trece', 'veinte'], '2, 5, 9, 13, 20.', true),
    S('Ordne die Wörter zu einem Satz.', ['Tengo', 'doce', 'años'], 'Tengo doce años. = Ich bin zwölf Jahre alt.', true),
    H('quince', 'Du hörst eine Zahl. Welche ist es?', ['15', '50', '14', '5'], 0, 'quince = 15.'),
    H('treinta y siete', 'Du hörst eine Zahl. Welche ist es?', ['37', '73', '47', '36'], 0, 'treinta y siete = 30 + 7 = 37.'),
    H('Tengo trece años.', 'Du hörst einen Satz. Wie alt ist die Person?', ['13', '30', '12', '14'], 0, 'trece = 13.'),
    D('dieciséis', ['dieciséis'], 'dieciséis = 16, ein Wort mit Akzent auf dem é.'),
    D('Tengo once años.', ['Tengo once años.'], 'Tengo once años. = Ich bin elf Jahre alt.'),
    A('Wie heißt „sieben“?', ['siete', 'sies', 'seis', 'sete'], 0, '7 = siete, 6 = seis.'),
    L('Ocho + dos = ___', ['diez'], '8 + 2 = 10.', 'Schreibe das Ergebnis als Wort.'),
    L('Tres + tres = ___', ['seis'], '3 + 3 = 6.', 'Schreibe das Ergebnis als Wort.'),
    Z('Ordne die Zahl zu.', ['2', '5', '8', '10'], [['dos', 0], ['cinco', 1], ['ocho', 2], ['diez', 3]], 'dos = 2, cinco = 5, ocho = 8, diez = 10.'),
    K('Klicke alle Zahlwörter an.', 'tengo *tres* libros y *cinco* lápices y *siete* amigos y un perro', 'tres, cinco und siete sind Zahlen (un ist nur ein Artikel).'),
    S('Ordne die Zahlen von klein nach groß.', ['uno', 'tres', 'cinco', 'siete', 'nueve'], 'uno (1), tres (3), cinco (5), siete (7), nueve (9).', true),
    H('Tengo siete euros.', 'Du hörst einen Satz. Wie viel Geld hat die Person?', ['7 Euro', '6 Euro', '9 Euro', '10 Euro'], 0, 'siete = 7.'),
    D('Tengo cinco euros.', ['Tengo cinco euros.'], 'Ich habe fünf Euro.')
  ]
});
