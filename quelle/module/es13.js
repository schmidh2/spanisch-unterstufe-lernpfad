/* Kapitel 13: De compras – Preise, Zahlen ab 100, este/ese/aquel. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es13'), {
  inhalt: [
    { h: 'Zahlen ab 100', html: `
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['100', V('cien'), '500', V('quinientos')], ['101', V('ciento uno'), '600', V('seiscientos')],
        ['200', V('doscientos'), '700', V('setecientos')], ['300', V('trescientos'), '800', V('ochocientos')],
        ['400', V('cuatrocientos'), '900', V('novecientos')], ['1000', V('mil'), '2000', V('dos mil')]
      ])}
      <p><b>cien</b> steht allein oder vor einem Nomen (${V('cien euros')}), ab 101 heißt es <b>ciento</b> (${V('ciento diez')}). Die Hunderter von 200 bis 900 passen sich an: ${V('doscientas casas')}, ${V('trescientos libros')}. Achtung: <b>500</b> = ${E('quinientos')}, <b>700</b> = ${E('setecientos')}, <b>900</b> = ${E('novecientos')} (nicht ${E('cincocientos')}).</p>
      <p>Beim Zusammensetzen gibt es kein „und“ nach den Hundertern: ${V('ciento veinte')} (120), ${V('doscientos cincuenta y cuatro')} (254).</p>` },
    { h: 'Preise und Einkaufen', html: `
      ${tab(['Frage / Satz', 'Bedeutung'], [
        [V('¿Cuánto cuesta?') + ' / ' + V('¿Cuánto es?'), 'Wie viel kostet es? / Wie viel macht es?'],
        [V('Cuesta diez euros.'), 'Es kostet zehn Euro.'],
        [V('Cuestan veinte euros.'), 'Sie kosten zwanzig Euro.'],
        [V('¿Qué desea?') + ' / ' + V('¿En qué puedo ayudarle?'), 'Was darf es sein?'],
        [V('Quería una camiseta.'), 'Ich hätte gern ein T-Shirt.'],
        [V('Es muy caro.') + ' / ' + V('Es barato.'), 'Es ist sehr teuer. / Es ist günstig.'],
        [V('Me lo llevo.'), 'Ich nehme es.'],
        [V('¿Puedo pagar con tarjeta?'), 'Kann ich mit Karte zahlen?']
      ])}
      <p>Beim Bezahlen: ${V('en efectivo')} (bar), ${V('con tarjeta')} (mit Karte), ${V('el euro')}, ${V('el céntimo')}.</p>` },
    { h: 'este, ese, aquel: auf etwas zeigen', html: `
      <p>Damit sagst du „dieses“, „dieses da“ und „jenes dort“. Das Wort passt sich in Geschlecht und Zahl an:</p>
      ${tab(['Entfernung', 'm. Sg.', 'w. Sg.', 'm. Pl.', 'w. Pl.'], [
        ['nah bei mir', V('este'), V('esta'), V('estos'), V('estas')],
        ['nah bei dir', V('ese'), V('esa'), V('esos'), V('esas')],
        ['weit weg', V('aquel'), V('aquella'), V('aquellos'), V('aquellas')]
      ])}
      <p>${V('Este jersey es bonito.')} · ${V('Me gusta esa camiseta.')} · ${V('¿Cuánto cuestan aquellos zapatos?')}</p>` }
  ],
  merke: `<ul>
    <li>100 = <b>cien</b>, aber 101 = <b>ciento</b> uno. 500 = <b>quinientos</b>, 700 = <b>setecientos</b>, 900 = <b>novecientos</b>.</li>
    <li>Preis: <b>¿Cuánto cuesta?</b> (Einzahl) · <b>¿Cuánto cuestan?</b> (Mehrzahl).</li>
    <li><b>este / esta</b> (nah), <b>ese / esa</b> (bei dir), <b>aquel / aquella</b> (weit). Mehrzahl auf -os / -as.</li></ul>`,
  fehler: `<p>Zahlen: <s>${E('cincocientos')}</s> → ${E('quinientos')}, <s>${E('sietecientos')}</s> → ${E('setecientos')}, <s>${E('nuevecientos')}</s> → ${E('novecientos')}. Und beim Preis in der Mehrzahl: <s>${E('¿Cuánto cuesta los zapatos?')}</s> → ${E('¿Cuánto cuestan los zapatos?')} Bei <i>este / ese</i> muss das Geschlecht passen: <s>${E('esta jersey')}</s> → ${E('este jersey')}.</p>`,
  eltern: `<ul>
    <li>Die Zahlen von 100 bis 1000 haben unregelmäßige Hunderter (500, 700, 900). Gut zum Abfragen: „Wie viel kostet das auf Spanisch?“ mit Preisen aus dem Prospekt.</li>
    <li>Nützlich: Rollenspiel „im Geschäft“ mit <i>¿Cuánto cuesta?</i>, <i>Es muy caro</i>, <i>Me lo llevo</i>.</li></ul>`,
  karten: [
    ['cien', 'hundert'], ['doscientos', 'zweihundert'], ['quinientos', 'fünfhundert'], ['setecientos', 'siebenhundert'], ['novecientos', 'neunhundert'], ['mil', 'tausend'],
    ['¿Cuánto cuesta?', 'Wie viel kostet es?'], ['¿Cuánto cuestan?', 'Wie viel kosten sie?'], ['caro', 'teuer'], ['barato', 'günstig'], ['Me lo llevo.', 'Ich nehme es.'],
    ['en efectivo', 'bar'], ['con tarjeta', 'mit Karte'], ['este', 'dieser (nah)'], ['esa', 'diese (bei dir)'], ['aquellos', 'jene (weit weg)'], ['¿Qué desea?', 'Was darf es sein?']
  ],
  pool: [
    A('Wie heißt 500?', ['quinientos', 'cincocientos', 'quincientos', 'cinquientos'], 0, '500 = quinientos.'),
    A('Wie heißt 900?', ['novecientos', 'nuevecientos', 'noventientos', 'nueveciento'], 0, '900 = novecientos.'),
    A('Wie heißt 101?', ['ciento uno', 'cien uno', 'cien y uno', 'ciento y uno'], 0, 'Ab 101 heißt es ciento.'),
    A('Wie fragst du nach dem Preis der Schuhe?', ['¿Cuánto cuestan los zapatos?', '¿Cuánto cuesta los zapatos?', '¿Cuánto son los zapatos cuesta?', '¿Qué cuestan los zapatos?'], 0, 'Mehrzahl: cuestan.'),
    A('Welches Wort passt? „___ camiseta es bonita.“ (diese, nah)', ['Esta', 'Este', 'Estos', 'Ese'], 0, 'camiseta ist weiblich: esta.'),
    A('Was bedeutet „Es muy caro“?', ['Es ist sehr teuer.', 'Es ist sehr günstig.', 'Es ist sehr hübsch.', 'Es ist sehr groß.'], 0, 'caro = teuer.'),
    L('Cuesta ___ euros. (hundert)', ['cien'], '100 = cien.', 'Schreibe die Zahl als Wort.'),
    L('Los zapatos cuestan trescientos ___. (Euro)', ['euros'], 'Mehrzahl: euros.', 'Welches Wort fehlt?'),
    L('Me gusta ___ jersey. (dieser, nah)', ['este'], 'jersey ist männlich: este.', 'Setze este / esta ein.'),
    L('¿Cuánto ___ la camiseta?', ['cuesta'], 'Einzahl: cuesta.', 'Setze die Verbform ein.'),
    L('Quiero pagar ___ tarjeta.', ['con'], 'con tarjeta = mit Karte.', 'Welches Wort fehlt?'),
    L('Setecientos + doscientos = ___', ['novecientos'], '700 + 200 = 900.', 'Schreibe das Ergebnis als Wort.'),
    Z('Ordne zu.', ['100', '500', '700', '900'], [['cien', 0], ['quinientos', 1], ['setecientos', 2], ['novecientos', 3]], 'cien = 100, quinientos = 500, setecientos = 700, novecientos = 900.'),
    Z('Welches Wort passt zu welchem Nomen?', ['este', 'esta', 'estos', 'estas'], [['jersey', 0], ['camiseta', 1], ['zapatos', 2], ['faldas', 3]], 'jersey männl. Einzahl: este. camiseta weibl. Einzahl: esta. zapatos: estos. faldas: estas.'),
    K('Klicke alle Wörter an, die zum Preis gehören.', '¿*cuánto* *cuesta* la camiseta? *cuesta* *diez* *euros*', 'cuánto, cuesta, diez und euros gehören zum Preis.'),
    K('Klicke alle Zahlwörter an.', 'quiero *doscientos* gramos y *cien* gramos de queso y un pan', 'doscientos und cien sind Zahlwörter.'),
    S('Ordne die Wörter zu einem Satz.', ['¿Cuánto', 'cuesta', 'esta', 'camiseta?'], '¿Cuánto cuesta esta camiseta?', true),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'lo', 'llevo'], 'Me lo llevo.', true),
    H('Cuestan quinientos euros.', 'Du hörst einen Preis. Wie viel kosten sie?', ['500 Euro', '50 Euro', '5000 Euro', '15 Euro'], 0, 'quinientos = 500.'),
    H('Esta camiseta es barata.', 'Du hörst einen Satz. Was ist über das T-Shirt gesagt?', ['Es ist günstig.', 'Es ist teuer.', 'Es ist alt.', 'Es ist zu klein.'], 0, 'barata = günstig.'),
    H('¿Puedo pagar con tarjeta?', 'Du hörst eine Frage. Was möchte die Person wissen?', ['ob sie mit Karte zahlen kann', 'wie viel es kostet', 'wo der Laden ist', 'ob es bar geht'], 0, 'tarjeta = Karte.'),
    D('Cuesta doscientos euros.', ['Cuesta doscientos euros.'], 'Es kostet 200 Euro.'),
    D('Me gusta aquella chaqueta.', ['Me gusta aquella chaqueta.'], 'Mir gefällt jene Jacke dort.')
  ]
});
