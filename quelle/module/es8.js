/* es8: Farben und Kleidung: Adjektive passen sich an. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es8'), {
  inhalt: [
    { h: 'Kleidung (la ropa)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la camiseta'), 'T-Shirt', V('los pantalones'), 'Hose'],
        [V('la camisa'), 'Hemd, Bluse', V('la falda'), 'Rock'],
        [V('el jersey'), 'Pullover', V('el vestido'), 'Kleid'],
        [V('la chaqueta'), 'Jacke', V('los zapatos'), 'Schuhe'],
        [V('las zapatillas'), 'Turnschuhe, Hausschuhe', V('los calcetines'), 'Socken'],
        [V('el abrigo'), 'Mantel', V('la gorra'), 'Kappe']
      ])}
      <p><b>Achtung:</b> ${E('los pantalones')} und ${E('los zapatos')} stehen im Spanischen fast immer in der Mehrzahl, weil man zwei Beine und zwei Füße hat. „Eine Hose“ heißt also ${V('unos pantalones')}.</p>` },
    { h: 'Farben (los colores)', html: `
      <p>${V('rojo')} (rot), ${V('azul')} (blau), ${V('verde')} (grün), ${V('amarillo')} (gelb), ${V('blanco')} (weiß), ${V('negro')} (schwarz), ${V('gris')} (grau), ${V('marrón')} (braun), ${V('naranja')} (orange), ${V('rosa')} (rosa), ${V('morado')} (lila).</p>
      <p>Farben sind <b>Adjektive</b> und stehen <b>nach</b> dem Nomen: ${V('una camiseta roja')}, ${V('un jersey negro')}. Sie passen sich an:</p>
      ${tab(['Endung', 'männlich', 'weiblich', 'Mehrzahl'], [
        ['-o / -a', V('rojo'), V('roja'), V('rojos / rojas')],
        ['-e', V('verde'), V('verde'), V('verdes')],
        ['Konsonant', V('gris'), V('gris'), V('grises')],
        ['immer gleich', V('naranja'), V('naranja'), V('naranja / rosa')]
      ])}
      <p>${E('azul')} bekommt in der Mehrzahl ein <b>-es</b> (${V('azules')}). ${E('naranja')} und ${E('rosa')} sind als Farbwörter oft gleich, auch in der Mehrzahl (${V('dos faldas rosa')}).</p>` },
    { h: 'llevar und die Frage nach Größe und Preis', html: `
      <p>${V('llevar')} heißt „tragen“ (ein Kleidungsstück anhaben): ${V('Llevo una camiseta azul.')} · ${V('Mi hermana lleva un vestido blanco.')} Es ist ein regelmäßiges Verb auf <b>-ar</b> (llevo, llevas, lleva, llevamos, lleváis, llevan).</p>
      <p>Im Geschäft: ${V('¿Qué talla usas?')} (Welche Größe hast du?) · ${V('Uso la talla M.')} · ${V('¿Cuánto cuesta?')} (Wie viel kostet es?) · ${V('Me gusta mucho.')} · ${V('No me queda bien.')} (Es passt mir nicht.)</p>
      <p>Auch hier hilft ${E('gustar')}: ${V('Me gusta la camiseta.')} (Einzahl), aber ${V('Me gustan los pantalones.')} (Mehrzahl).</p>` }
  ],
  merke: `<ul>
    <li>Farben stehen <b>nach</b> dem Nomen und passen sich an: <b>una falda roja</b>, <b>dos faldas rojas</b>.</li>
    <li>Farben auf -e und Konsonant haben keine eigene weibliche Form: <b>verde</b>, <b>gris</b>.</li>
    <li><b>los pantalones</b>, <b>los zapatos</b>: meist Mehrzahl.</li>
    <li><b>llevar</b> = tragen (-ar-Verb). <b>me gusta</b> + Einzahl, <b>me gustan</b> + Mehrzahl.</li></ul>`,
  fehler: `<p>Auf Deutsch steht die Farbe vor dem Nomen („eine rote Jacke“), auf Spanisch danach: <s>${E('una roja chaqueta')}</s> ist falsch, richtig ist ${E('una chaqueta roja')}. Und die Endung muss passen: <s>${E('una camiseta rojo')}</s> → ${E('una camiseta roja')}. Bei der Mehrzahl denke an <b>gustan</b>: <s>${E('Me gusta los zapatos.')}</s> → ${E('Me gustan los zapatos.')}</p>`,
  eltern: `<ul>
    <li>Wichtigste Regel: Die Farbe steht <b>hinter</b> dem Nomen und passt sich an Geschlecht und Zahl an. Ein Test: „Beschreibe, was ich heute anhabe“.</li>
    <li>Kleidung und Farben lassen sich gut im Alltag abfragen, etwa beim Anziehen oder Wäscheaufhängen („¿De qué color es …?“).</li></ul>`,
  karten: [
    ['la camiseta', 'das T-Shirt'], ['los pantalones', 'die Hose'], ['la falda', 'der Rock'], ['el jersey', 'der Pullover'], ['la chaqueta', 'die Jacke'], ['los zapatos', 'die Schuhe'], ['los calcetines', 'die Socken'],
    ['rojo', 'rot'], ['azul', 'blau'], ['verde', 'grün'], ['amarillo', 'gelb'], ['negro', 'schwarz'], ['blanco', 'weiß'], ['gris', 'grau'],
    ['llevar', 'tragen (Kleidung)'], ['¿Qué talla usas?', 'Welche Größe hast du?'], ['¿Cuánto cuesta?', 'Wie viel kostet es?'], ['No me queda bien.', 'Es passt mir nicht.']
  ],
  pool: [
    A('Wie heißt „eine rote Jacke“?', ['una chaqueta roja', 'una roja chaqueta', 'una chaqueta rojo', 'un chaqueta rojo'], 0, 'Die Farbe steht nach dem Nomen und passt sich an: chaqueta ist weiblich, also roja.'),
    A('Wie heißt „ein schwarzer Pullover“?', ['un jersey negro', 'un jersey negra', 'un negro jersey', 'una jersey negro'], 0, 'jersey ist männlich: negro.'),
    A('Welche Form ist richtig?', ['dos camisetas verdes', 'dos camisetas verde', 'dos camisetas verdas', 'dos verdes camisetas'], 0, 'Mehrzahl von verde: verdes.'),
    A('Was bedeutet „llevar“ in „Llevo una camiseta azul“?', ['anhaben, tragen', 'kaufen', 'waschen', 'überall suchen'], 0, 'llevar = anhaben, tragen.'),
    A('Welcher Satz ist richtig?', ['Me gustan los zapatos.', 'Me gusta los zapatos.', 'Me gustas los zapatos.'], 0, 'Mehrzahl: me gustan.'),
    A('Wie fragst du nach dem Preis?', ['¿Cuánto cuesta?', '¿Cuánto es la talla?', '¿Qué cuesta?', '¿Cómo cuesta?'], 0, '¿Cuánto cuesta? = Wie viel kostet es?'),
    L('Mi hermana lleva un vestido ___. (weiß)', ['blanco'], 'vestido ist männlich: blanco.', 'Passe die Farbe an.'),
    L('Me gustan las zapatillas ___. (rot, weiblich Mehrzahl)', ['rojas'], 'las zapatillas: rojas.', 'Passe die Farbe an.'),
    L('Hoy ___ una camiseta verde. (ich trage)', ['llevo'], 'llevar, ich: llevo.', 'Setze die Verbform ein.'),
    L('Mis calcetines son ___. (grau)', ['grises', 'gris'], 'Mehrzahl von gris: grises.', 'Setze die Mehrzahl ein.'),
    L('¿Qué ___ usas? (Größe)', ['talla'], 'la talla = die Größe.', 'Welches Wort fehlt?'),
    Z('Wie heißen die Farben?', ['rot', 'blau', 'gelb', 'schwarz'], [['rojo', 0], ['azul', 1], ['amarillo', 2], ['negro', 3]], 'rojo = rot, azul = blau, amarillo = gelb, negro = schwarz.'),
    Z('Was passt zusammen?', ['T-Shirt', 'Hose', 'Rock', 'Schuhe'], [['la camiseta', 0], ['los pantalones', 1], ['la falda', 2], ['los zapatos', 3]], 'camiseta = T-Shirt, pantalones = Hose, falda = Rock, zapatos = Schuhe.'),
    K('Klicke alle Farben an.', 'tengo una camiseta *roja* y unos pantalones *azules* y una chaqueta *negra*', 'roja, azules und negra sind Farben.'),
    K('Klicke alle Kleidungsstücke an.', 'llevo una *camiseta* y una *chaqueta* y me gusta el pan', 'camiseta und chaqueta sind Kleidungsstücke.'),
    S('Ordne die Wörter zu einem Satz.', ['Llevo', 'una', 'camiseta', 'roja'], 'Llevo una camiseta roja.', true),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'gustan', 'los', 'zapatos', 'negros'], 'Me gustan los zapatos negros.', true),
    H('Mi hermano lleva unos pantalones azules.', 'Du hörst einen Satz. Welche Farbe hat die Hose?', ['blau', 'rot', 'grün', 'schwarz'], 0, 'azules = blau.'),
    H('Me gusta la falda verde.', 'Du hörst einen Satz. Was gefällt der Person?', ['der grüne Rock', 'die grüne Jacke', 'der rote Rock', 'das grüne Kleid'], 0, 'falda = Rock, verde = grün.'),
    H('¿Cuánto cuesta la chaqueta?', 'Du hörst eine Frage. Wonach wird gefragt?', ['nach dem Preis der Jacke', 'nach der Größe der Jacke', 'nach der Farbe der Jacke', 'nach dem Geschäft'], 0, 'cuesta = kostet.'),
    D('Llevo una camiseta blanca.', ['Llevo una camiseta blanca.'], 'Ich trage ein weißes T-Shirt.'),
    D('Me gustan los zapatos negros.', ['Me gustan los zapatos negros.'], 'Die schwarzen Schuhe gefallen mir.')
  ]
});
