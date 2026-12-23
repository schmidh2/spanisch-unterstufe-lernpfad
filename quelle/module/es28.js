/* es28: Wie viel davon? Mengen und Anteile. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es28'), {
  inhalt: [
    { h: 'Lebensmittel (los alimentos)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el pan'), 'Brot', V('la leche'), 'Milch'],
        [V('el queso'), 'Käse', V('los huevos'), 'Eier'],
        [V('la carne'), 'Fleisch', V('el pescado'), 'Fisch'],
        [V('las verduras'), 'Gemüse', V('la fruta'), 'Obst'],
        [V('el arroz'), 'Reis', V('la pasta'), 'Nudeln'],
        [V('el aceite'), 'Öl', V('la sal'), 'Salz'],
        [V('el agua'), 'Wasser (weiblich!)', V('el zumo'), 'Saft'],
        [V('las patatas'), 'Kartoffeln', V('los tomates'), 'Tomaten']
      ])}
      <p>${V('el agua')} ist weiblich, hat aber im Singular <b>el</b>: ${V('el agua fría')}, aber ${V('las aguas')}.</p>` },
    { h: 'Mengen und Verpackungen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('un kilo de manzanas'), 'ein Kilo Äpfel'], [V('medio kilo de queso'), 'ein halbes Kilo Käse'], [V('doscientos gramos de jamón'), '200 Gramm Schinken'],
        [V('un litro de leche'), 'ein Liter Milch'], [V('una botella de agua'), 'eine Flasche Wasser'], [V('un paquete de pasta'), 'ein Packerl Nudeln'],
        [V('una lata de tomates'), 'eine Dose Tomaten'], [V('una docena de huevos'), 'ein Dutzend Eier'], [V('una barra de pan'), 'ein Brot (Stange)']
      ])}
      <p>Das Muster ist immer <b>Menge + de + Ware</b>, ohne Artikel nach <i>de</i>: ${E('un litro de leche')} (nicht ${E('de la leche')}).</p>` },
    { h: 'Im Geschäft', html: `
      ${tab(['Verkäufer:in sagt', 'Du sagst'], [
        [V('¿Qué desea?') + ' / ' + V('Dígame.'), V('Quería medio kilo de queso, por favor.')],
        [V('¿Algo más?'), V('Deme también una barra de pan.') + ' / ' + V('Nada más, gracias.')],
        [V('Aquí tiene.'), V('Gracias. ¿Cuánto es?')],
        [V('Son cinco euros con veinte.'), V('Aquí tiene.') + ' ' + V('Gracias, adiós.')]
      ])}
      <p>Mit ${V('querer')} (e → ie) sagst du, was du möchtest: ${V('Quiero una naranja.')} Höflicher ist ${V('Quería …')} (ich hätte gern) oder der Imperativ ${V('Deme …')} (geben Sie mir). Nach dem Preis: ${V('¿Cuánto cuesta?')} (Einzahl) · ${V('¿Cuánto cuestan?')} (Mehrzahl) · ${V('¿Cuánto es?')} (alles zusammen).</p>` },
    { h: 'todos, la mayoría, algunos, ninguno', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('todos / todas'), 'alle', V('Todos mis amigos juegan al fútbol.')],
        [V('la mayoría'), 'die meisten', V('La mayoría de la clase tiene móvil.')],
        [V('algunos / algunas'), 'einige', V('Algunos alumnos tocan un instrumento.')],
        [V('pocos / pocas'), 'wenige', V('Pocos chicos hacen ballet.')],
        [V('ninguno / ninguna'), 'keiner / keine', V('Ninguno de mis amigos vive aquí.')]
      ])}
      <p>${V('la mayoría de')} steht mit dem Verb meist in der <b>Einzahl</b> oder Mehrzahl: ${V('La mayoría juega / juegan al fútbol.')}</p>` },
    { h: 'Prozent und Mengen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('el cincuenta por ciento'), '50 Prozent'], [V('la mitad'), 'die Hälfte'], [V('un cuarto'), 'ein Viertel'], [V('la mayoría'), 'die Mehrheit'], [V('muchos / pocos'), 'viele / wenige'],
        [V('El veinte por ciento de la clase tiene mascota.'), '20 Prozent der Klasse haben ein Haustier.']
      ])}` }
  ],
  merke: `<ul>
    <li>Menge + <b>de</b> + Ware (ohne Artikel): <b>un kilo de manzanas</b>, <b>una botella de agua</b>.</li>
    <li>Einkaufsgespräch: <b>Quería …</b> · <b>Deme …</b> · <b>¿Algo más?</b> · <b>Nada más, gracias.</b> · <b>¿Cuánto es?</b></li>
    <li>Preis: <b>cuesta</b> (Einzahl), <b>cuestan</b> (Mehrzahl).</li>
    <li><b>el agua</b> ist weiblich (el agua fría, las aguas).</li>
    <li>Anteile: <b>la mitad</b> (die Hälfte), <b>la mayoría de</b> (die meisten), <b>el veinte por ciento</b> (20 Prozent), <b>algunos, pocos, ninguno</b>.</li></ul>`,
  fehler: `<p>Nach <i>de</i> steht <b>kein Artikel</b>: <s>${E('un litro de la leche')}</s> → ${E('un litro de leche')}. Und mit <i>querer</i> wird nicht noch einmal gebeugt: <s>${E('Quiero compro pan.')}</s> → ${E('Quiero comprar pan.')} ${E('el agua')} ist weiblich: ${E('el agua fría')} (nicht <s>${E('el agua frío')}</s>).</p>`,
  eltern: `<ul>
    <li>Rollenspiel „im Geschäft“: Sie sind Verkäufer:in (Deutsch), Ihr Kind bestellt auf Spanisch („Ein Kilo Äpfel und eine Flasche Wasser, bitte“). Typische Fehler: Artikel nach <i>de</i>.</li>
    <li>Die Lebensmittel lassen sich gut mit dem Einkaufszettel abfragen.</li></ul>`,
  karten: [
    ['el pan', 'das Brot'], ['la leche', 'die Milch'], ['el queso', 'der Käse'], ['los huevos', 'die Eier'], ['la carne', 'das Fleisch'], ['el pescado', 'der Fisch'], ['las verduras', 'das Gemüse'], ['la fruta', 'das Obst'],
    ['el arroz', 'der Reis'], ['las patatas', 'die Kartoffeln'], ['un kilo de', 'ein Kilo'], ['medio kilo de', 'ein halbes Kilo'], ['un litro de', 'ein Liter'], ['una botella de', 'eine Flasche'], ['un paquete de', 'ein Packerl'],
    ['una lata de', 'eine Dose'], ['Quería …', 'Ich hätte gern …'], ['Deme …', 'Geben Sie mir …'], ['¿Algo más?', 'Sonst noch etwas?'], ['Nada más, gracias.', 'Sonst nichts, danke.'], ['¿Cuánto es?', 'Was macht das?'], ['todos', 'alle'],
    ['la mayoría', 'die meisten'], ['algunos', 'einige'], ['pocos', 'wenige'], ['ninguno', 'keiner'], ['la mitad', 'die Hälfte']
  ],
  pool: [
    A('Wie sagst du „ein Liter Milch“?', ['un litro de leche', 'un litro de la leche', 'un litro leche de', 'una litro de leche'], 0, 'Menge + de + Ware, ohne Artikel.'),
    A('Wie sagst du „eine Flasche Wasser“?', ['una botella de agua', 'una botella de el agua', 'un botella de agua', 'una botella agua'], 0, 'una botella de agua.'),
    A('Wie fragst du, was alles zusammen kostet?', ['¿Cuánto es?', '¿Qué es?', '¿Cuántos son?', '¿Cómo es?'], 0, '¿Cuánto es? = Was macht das?'),
    A('Was fragt die Verkäuferin mit „¿Algo más?“', ['Sonst noch etwas?', 'Was kostet das?', 'Haben Sie Geld?', 'Wie viel möchten Sie?'], 0, 'algo más = sonst noch etwas.'),
    A('Welcher Satz ist richtig?', ['Quería medio kilo de queso.', 'Quería medio kilo del queso.', 'Quiero comprar medio kilo queso de.', 'Quería de medio kilo queso.'], 0, 'Menge + de + Ware.'),
    A('Wie heißt „das Gemüse“?', ['las verduras', 'la fruta', 'los huevos', 'la carne'], 0, 'verduras = Gemüse.'),
    L('Quería un kilo ___ manzanas.', ['de'], 'Menge + de + Ware.', 'Welches Wort fehlt?'),
    L('Una botella de ___. (Wasser)', ['agua'], 'agua = Wasser.', 'Schreibe das Wort.'),
    L('___ cuesta el queso? (Wie viel)', ['cuánto'], 'cuánto cuesta.', 'Schreibe das Fragewort.'),
    L('Las patatas ___ dos euros. (kosten)', ['cuestan'], 'Mehrzahl: cuestan.', 'Setze die Verbform ein.'),
    L('Nada ___, gracias. (mehr)', ['más', 'mas'], 'nada más = sonst nichts.', 'Welches Wort fehlt?'),
    Z('Welche Menge passt zu welcher Ware?', ['un litro de', 'una barra de', 'una docena de', 'un paquete de'], [['leche', 0], ['pan', 1], ['huevos', 2], ['pasta', 3]], 'leche: litro, pan: barra, huevos: docena, pasta: paquete.'),
    Z('Fleisch, Obst oder Getränk?', ['Fleisch/Fisch', 'Obst/Gemüse', 'Getränk'], [['la carne', 0], ['el pescado', 0], ['las manzanas', 1], ['los tomates', 1], ['el zumo', 2], ['el agua', 2]], 'carne, pescado = Fleisch/Fisch; manzanas, tomates = Obst/Gemüse; zumo, agua = Getränke.'),
    K('Klicke alle Lebensmittel an.', 'quiero *pan* y *queso* y una camiseta y *leche*', 'pan, queso und leche.'),
    K('Klicke alle Mengenangaben an.', 'quería un *kilo* de manzanas y una *botella* de agua y un *litro* de leche', 'kilo, botella und litro.'),
    S('Ordne die Wörter zu einem Satz.', ['Quería', 'medio', 'kilo', 'de', 'queso'], 'Quería medio kilo de queso.', true),
    S('Ordne das Gespräch im Geschäft.', ['¿Qué desea?', 'Quería un kilo de manzanas.', '¿Algo más?', 'Nada más, gracias.', '¿Cuánto es?'], 'Erst die Frage, dann der Wunsch, dann „sonst noch etwas?“, dann „nichts“, dann der Preis.', false),
    H('Deme una botella de agua, por favor.', 'Du hörst einen Satz. Was möchte die Person?', ['eine Flasche Wasser', 'ein Glas Milch', 'eine Dose Tomaten', 'ein Kilo Äpfel'], 0, 'botella = Flasche.'),
    H('Son cuatro euros con cincuenta.', 'Du hörst einen Preis. Wie viel ist es?', ['4,50 Euro', '4,15 Euro', '5,40 Euro', '14,50 Euro'], 0, 'cuatro euros con cincuenta = 4,50 €.'),
    H('¿Algo más? – No, nada más, gracias.', 'Du hörst ein kurzes Gespräch. Was will die Person noch?', ['nichts mehr', 'noch Brot', 'noch Käse', 'noch Milch'], 0, 'nada más = nichts mehr.'),
    D('Quería un kilo de manzanas.', ['Quería un kilo de manzanas.'], 'Ich hätte gern ein Kilo Äpfel.'),
    D('¿Cuánto cuesta el queso?', ['¿Cuánto cuesta el queso?', 'Cuánto cuesta el queso'], 'Wie viel kostet der Käse?'),
    A('Wie sagst du „die meisten Schüler“?', ['la mayoría de los alumnos', 'la mayoría los alumnos', 'mayoría de alumnos los', 'la más de los alumnos'], 0, 'la mayoría de + Nomen.'),
    L('La mayoría ___ los alumnos tiene móvil.', ['de'], 'la mayoría de + Nomen.', 'Welches Wort fehlt?'),
    Z('Ordne die Menge zu.', ['alle', 'die meisten', 'wenige', 'keiner'], [['todos', 0], ['la mayoría', 1], ['pocos', 2], ['ninguno', 3]], 'todos = alle, la mayoría = die meisten, pocos = wenige, ninguno = keiner.'),
    S('Ordne die Wörter zu einem Satz.', ['La', 'mayoría', 'de', 'la', 'clase', 'tiene', 'móvil'], 'La mayoría de la clase tiene móvil.', true),
    A('Was bedeutet „la mayoría“?', ['die Mehrheit', 'die Hälfte', 'ein Viertel', 'die Minderheit'], 0, 'la mayoría = die Mehrheit.'),
    H('La mitad de la clase tiene un perro.', 'Du hörst einen Satz. Wie viele haben einen Hund?', ['die Hälfte', 'alle', 'niemand', 'ein Viertel'], 0, 'la mitad = die Hälfte.')
  ]
});
