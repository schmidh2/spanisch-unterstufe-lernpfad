/* Kapitel 40 (Band 2, Unidad 1): Mi casa y mi barrio – Wohnen, Möbel, Wohnungsanzeige. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es40'), {
  inhalt: [
    { h: 'Wohnen: Haus, Wohnung, Nachbarschaft', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el piso'), 'die Wohnung (Spanien)', V('la casa'), 'das Haus'],
        [V('el edificio'), 'das Gebäude', V('la planta'), 'das Stockwerk'],
        [V('el ascensor'), 'der Aufzug', V('la escalera'), 'die Treppe'],
        [V('el balcón'), 'der Balkon', V('la terraza'), 'die Terrasse'],
        [V('el jardín'), 'der Garten', V('el garaje'), 'die Garage'],
        [V('el barrio'), 'das Viertel', V('el vecino / la vecina'), 'der Nachbar / die Nachbarin']
      ])}
      <p>${V('Vivo en un piso en la tercera planta.')} · ${V('Mi barrio es tranquilo.')} · ${V('Hay un parque cerca de mi casa.')}</p>` },
    { h: 'Möbel und Geräte', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el sofá'), 'das Sofa', V('el armario'), 'der Schrank'],
        [V('la estantería'), 'das Regal', V('el escritorio'), 'der Schreibtisch'],
        [V('la lámpara'), 'die Lampe', V('la alfombra'), 'der Teppich'],
        [V('la cortina'), 'der Vorhang', V('el espejo'), 'der Spiegel'],
        [V('el frigorífico'), 'der Kühlschrank', V('la lavadora'), 'die Waschmaschine']
      ])}
      <p>Ist ein Zimmer eingerichtet, sagst du ${V('amueblado')}, ist es leer, ${V('sin amueblar')}.</p>` },
    { h: 'Eine Wohnungsanzeige verstehen', html: `
      <p class="es">${V('Se alquila piso luminoso y tranquilo. 80 metros cuadrados, 3 habitaciones, 2 baños, salón con balcón. Cerca del metro. Amueblado. Alquiler: 750 euros al mes.')}</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('se alquila / se vende'), 'zu vermieten / zu verkaufen'], [V('el alquiler'), 'die Miete'], [V('metros cuadrados (m²)'), 'Quadratmeter'],
        [V('la habitación'), 'das Zimmer (meist: Schlafzimmer)'], [V('el salón'), 'das Wohnzimmer'], [V('luminoso / tranquilo / céntrico'), 'hell / ruhig / zentral'],
        [V('ruidoso'), 'laut'], [V('al mes'), 'pro Monat']
      ])}
      <p><b>Achtung:</b> ${V('la habitación')} heißt in Anzeigen meist <i>Schlafzimmer</i>. Das Wohnzimmer heißt ${V('el salón')} (oder ${V('el cuarto de estar')}).</p>` },
    { h: 'Sich nach einer Wohnung erkundigen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Buenos días, llamo por el anuncio del piso.'), 'Guten Tag, ich rufe wegen der Wohnungsanzeige an.'],
        [V('¿Cuántas habitaciones tiene?'), 'Wie viele Zimmer hat sie?'],
        [V('¿Está amueblado?'), 'Ist sie möbliert?'],
        [V('¿Cuánto es el alquiler?'), 'Wie hoch ist die Miete?'],
        [V('¿Hay ascensor?'), 'Gibt es einen Aufzug?'],
        [V('¿Cuándo puedo ver el piso?'), 'Wann kann ich die Wohnung ansehen?'],
        [V('Está a diez minutos del metro.'), 'Sie ist zehn Minuten von der U-Bahn entfernt.']
      ])}
      <p>${V('alquilar')} bedeutet <b>mieten</b> und auch <b>vermieten</b>. ${V('comprar')} ist kaufen, ${V('vender')} verkaufen.</p>` }
  ],
  merke: `<ul>
    <li>In Spanien: <b>el piso</b> = Wohnung, <b>la casa</b> = Haus, <b>el salón</b> = Wohnzimmer, <b>la habitación</b> = Schlafzimmer / Zimmer.</li>
    <li><b>Se alquila</b> = zu vermieten, <b>se vende</b> = zu verkaufen. <b>el alquiler</b> = die Miete.</li>
    <li><b>amueblado</b> = möbliert. Adjektive richten sich nach dem Nomen: <i>un piso luminoso</i>, <i>una casa luminosa</i>.</li>
    <li>Fragen am Telefon: <b>¿Cuántas habitaciones tiene? ¿Está amueblado? ¿Cuánto es el alquiler? ¿Hay ascensor?</b></li></ul>`,
  fehler: `<p><b>el piso</b> ist <i>die Wohnung</i>, nicht der Fußboden! Der Boden heißt ${V('el suelo')}. Und ${V('la habitación')} ist nicht das Wohnzimmer, sondern ein Zimmer, meist das Schlafzimmer. Das Wohnzimmer ist ${V('el salón')}.</p>`,
  eltern: `<ul>
    <li>Lesen Sie die Anzeige im Kapitel vor und fragen Sie: <i>¿Cuántas habitaciones tiene?</i> Das Kind sucht die Zahl im Text.</li>
    <li>Fragen Sie nach der eigenen Wohnung: <i>¿Vives en un piso o en una casa?</i> – <i>Vivo en…</i></li>
    <li>Aussprache: <i>habitación</i> (das h bleibt stumm), <i>alquiler</i> (qu = k).</li></ul>`,
  karten: [
    ['el piso', 'die Wohnung'], ['la casa', 'das Haus'], ['el edificio', 'das Gebäude'], ['la planta', 'das Stockwerk'], ['el ascensor', 'der Aufzug'], ['la escalera', 'die Treppe'],
    ['el balcón', 'der Balkon'], ['la terraza', 'die Terrasse'], ['el barrio', 'das Viertel'], ['el vecino', 'der Nachbar'], ['el sofá', 'das Sofa'], ['el armario', 'der Schrank'],
    ['la estantería', 'das Regal'], ['la alfombra', 'der Teppich'], ['la cortina', 'der Vorhang'], ['el frigorífico', 'der Kühlschrank'], ['la lavadora', 'die Waschmaschine'],
    ['alquilar', 'mieten / vermieten'], ['el alquiler', 'die Miete'], ['amueblado', 'möbliert'], ['luminoso', 'hell'], ['tranquilo', 'ruhig'], ['el salón', 'das Wohnzimmer'], ['¿Cuántas habitaciones tiene?', 'Wie viele Zimmer hat es?']
  ],
  pool: [
    A('Was ist „el piso“ in Spanien?', ['die Wohnung', 'der Boden', 'das Dach', 'das Zimmer'], 0, 'el piso = die Wohnung. Der Boden ist el suelo.'),
    A('Wie heißt das Wohnzimmer?', ['el salón', 'la cocina', 'el baño', 'la habitación'], 0, 'el salón = Wohnzimmer.'),
    A('Was bedeutet „Se alquila piso“?', ['Wohnung zu vermieten', 'Wohnung zu verkaufen', 'Wohnung gesucht', 'Wohnung verkauft'], 0, 'alquilar = mieten / vermieten.'),
    A('Wie heißt „der Aufzug“?', ['el ascensor', 'la escalera', 'el balcón', 'el garaje'], 0, 'el ascensor = der Aufzug.'),
    A('Was bedeutet „amueblado“?', ['möbliert', 'laut', 'hell', 'billig'], 0, 'amueblado = möbliert (mit Möbeln).'),
    A('Wie fragst du nach der Miete?', ['¿Cuánto es el alquiler?', '¿Cuántas habitaciones tiene?', '¿Hay ascensor?', '¿Está amueblado?'], 0, 'alquiler = Miete.'),
    A('Welches Adjektiv passt? „Es una casa ___.“ (hell)', ['luminosa', 'luminoso', 'luminosos', 'luminosas'], 0, 'casa ist weiblich: luminosa.'),
    A('Was ist das Gegenteil von „tranquilo“?', ['ruidoso', 'luminoso', 'céntrico', 'amueblado'], 0, 'tranquilo = ruhig, ruidoso = laut.'),
    L('Vivo en un ___ en la tercera planta. (Wohnung)', ['piso'], 'el piso.', 'Schreibe das Wort.'),
    L('Mi madre ___ un piso en el centro. (alquilar, sie)', ['alquila'], 'alquilar: ella alquila.', 'Setze die Verbform ein.'),
    L('¿Cuántas ___ tiene el piso? (Zimmer)', ['habitaciones'], 'Mehrzahl: habitaciones.', 'Schreibe das Wort.'),
    L('El ___ es muy alto: 750 euros. (Miete)', ['alquiler'], 'el alquiler.', 'Schreibe das Wort.'),
    L('El piso está a diez minutos ___ metro. (des / vom)', ['del'], 'de + el = del.', 'Welches Wort fehlt?'),
    Z('Wohnung oder Möbel?', ['Wohnung / Haus', 'Möbel'], [['el balcón', 0], ['la escalera', 0], ['el sofá', 1], ['el armario', 1]], 'Balkon und Treppe gehören zum Haus, Sofa und Schrank sind Möbel.'),
    Z('Ordne zu: Fragen an einen Vermieter.', ['Zimmer', 'Preis', 'Ausstattung'], [['¿Cuántas habitaciones tiene?', 0], ['¿Cuánto es el alquiler?', 1], ['¿Está amueblado?', 2], ['¿Hay ascensor?', 2]], 'Zimmer, Preis (alquiler) und Ausstattung (amueblado, ascensor).'),
    K('Klicke alle Möbel an.', 'En mi salón hay un *sofá* y una *estantería* y una gran ventana', 'sofá und estantería sind Möbel.'),
    K('Klicke die Adjektive an, die den Ort loben.', 'El piso es *luminoso* y *tranquilo* pero el garaje es pequeño', 'luminoso und tranquilo.'),
    S('Ordne die Wörter zu einem Satz.', ['Llamo', 'por', 'el', 'anuncio', 'del', 'piso'], 'Llamo por el anuncio del piso.', true),
    S('Ordne die Wörter zu einer Frage.', ['¿Cuánto', 'es', 'el', 'alquiler', 'al', 'mes?'], '¿Cuánto es el alquiler al mes?', true),
    H('El piso tiene tres habitaciones y dos baños.', 'Du hörst einen Satz. Wie viele Zimmer hat die Wohnung?', ['drei', 'zwei', 'vier', 'fünf'], 0, 'tres habitaciones = drei Zimmer.'),
    H('Se alquila piso amueblado cerca del metro.', 'Du hörst eine Anzeige. Was ist besonders?', ['möbliert und nah an der U-Bahn', 'leer und teuer', 'mit Garten', 'zu verkaufen'], 0, 'amueblado = möbliert, cerca del metro.'),
    H('¿Cuándo puedo ver el piso?', 'Du hörst eine Frage. Was will die Person wissen?', ['wann sie die Wohnung ansehen kann', 'wie viel die Miete ist', 'ob es einen Aufzug gibt', 'wo der Bahnhof ist'], 0, 'ver el piso = die Wohnung ansehen.'),
    D('El piso es luminoso y tranquilo.', ['El piso es luminoso y tranquilo.'], 'Die Wohnung ist hell und ruhig.'),
    D('¿Cuánto es el alquiler?', ['¿Cuánto es el alquiler?', 'Cuánto es el alquiler?', 'Cuanto es el alquiler?'], 'Wie hoch ist die Miete?')
  ]
});
