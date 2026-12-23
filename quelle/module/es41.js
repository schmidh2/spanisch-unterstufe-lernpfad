/* es41: Präpositionen sicher einsetzen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es41'), {
  inhalt: [
    { h: 'a, en, de: die drei wichtigsten', html: `
      ${tab(['Präposition', 'Bedeutung', 'Beispiel'], [
        [V('a'), 'Richtung, Uhrzeit, Person als Objekt', V('Voy a Madrid. · A las ocho. · Veo a Marta.')],
        [V('en'), 'Ort (in, an, auf), Verkehrsmittel, Monat', V('Estoy en casa. · Voy en tren. · En mayo.')],
        [V('de'), 'Herkunft, Besitz, Material, Thema', V('Soy de Viena. · El libro de Ana. · Una mesa de madera.')]
      ])}
      <p>Merkhilfe: <b>a</b> = hin zu, <b>en</b> = drinnen / daran, <b>de</b> = von … her. Mit dem Artikel el werden daraus <b>al</b> und <b>del</b>.</p>` },
    { h: 'Mehr Präpositionen', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('desde'), 'seit, von … an', V('Vivo aquí desde 2020.')],
        [V('hasta'), 'bis', V('Trabajo hasta las cinco.')],
        [V('entre'), 'zwischen, unter', V('Mi casa está entre el parque y el colegio.')],
        [V('con / sin'), 'mit / ohne', V('Café con leche, sin azúcar.')],
        [V('sobre'), 'auf, über', V('El libro está sobre la mesa. · Un libro sobre España.')],
        [V('hacia'), 'in Richtung', V('Voy hacia el centro.')],
        [V('durante'), 'während', V('Durante el verano viajo mucho.')],
        [V('según'), 'laut, nach', V('Según mi hermana, es un buen piso.')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>a</b> + el = <b>al</b>, <b>de</b> + el = <b>del</b>. Vor einer bekannten Person steht <b>a</b>: <i>Veo a Marta</i>.</li>
    <li><b>desde</b> (seit) und <b>hasta</b> (bis) für Zeit und Ort. <b>entre</b> = zwischen, <b>sin</b> = ohne, <b>sobre</b> = auf / über.</li></ul>`,
  fehler: `<p>Mit dem Artikel <i>el</i> verschmelzen nur <b>a</b> und <b>de</b>: <s>${E('Voy a el parque.')}</s> → ${E('Voy al parque.')} · <s>${E('la puerta de el garaje')}</s> → ${E('la puerta del garaje')}. Bei Verkehrsmitteln steht <b>en</b>, nicht <i>con</i>: ${E('Voy en tren.')}</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach dem Weg im Zimmer: <i>¿Dónde está el libro?</i> – <i>Está sobre la mesa / entre … / al lado de …</i></li>
    <li>Wegstrecke im Alltag beschreiben lassen: <i>Voy desde casa hasta el colegio en autobús.</i></li></ul>`,
  karten: [
    ['desde', 'seit / von … an'], ['hasta', 'bis'], ['entre', 'zwischen'], ['con', 'mit'], ['sin', 'ohne'], ['sobre', 'auf / über'], ['hacia', 'in Richtung'], ['durante', 'während'], ['según', 'laut / nach'], ['al', 'zum (a + el)'],
    ['del', 'vom (de + el)'], ['Veo a Marta.', 'Ich sehe Marta.'], ['desde … hasta …', 'von … bis …']
  ],
  pool: [
    A('Welche Präposition passt? „Voy ___ Madrid.“', ['a', 'en', 'de', 'con'], 0, 'Richtung → a.'),
    A('Welche Präposition passt? „Estoy ___ casa.“', ['en', 'a', 'de', 'hasta'], 0, 'Ort → en.'),
    A('Welche Präposition passt? „Soy ___ Viena.“', ['de', 'a', 'en', 'sin'], 0, 'Herkunft → de.'),
    A('Was bedeutet „hasta las cinco“?', ['bis fünf Uhr', 'ab fünf Uhr', 'um fünf Uhr', 'vor fünf Uhr'], 0, 'hasta = bis.'),
    A('Was bedeutet „sin azúcar“?', ['ohne Zucker', 'mit Zucker', 'viel Zucker', 'wenig Zucker'], 0, 'sin = ohne.'),
    A('Ich gehe zum Bahnhof. „Voy ___ estación.“', ['a la', 'en la', 'de la', 'sin la'], 0, 'a la estación (Richtung).'),
    L('Voy ___ colegio. (zum, a + el)', ['al'], 'a + el = al.', 'Welches Wort fehlt?'),
    L('El libro es ___ mi hermana. (von)', ['de'], 'de = von (Besitz).', 'Welches Wort fehlt?'),
    L('Vivo aquí ___ 2021. (seit)', ['desde'], 'desde = seit.', 'Welches Wort fehlt?'),
    Z('a, en oder de?', ['a', 'en', 'de'], [['Voy ___ Graz.', 0], ['Vivo ___ Graz.', 1], ['Soy ___ Graz.', 2], ['Estoy ___ casa.', 1]], 'Richtung a, Ort en, Herkunft de.'),
    K('Klicke alle Präpositionen an.', 'Vivo *en* un piso *entre* el parque y el colegio', 'en und entre.'),
    S('Ordne die Wörter zu einem Satz.', ['Estudio', 'desde', 'octubre', 'hasta', 'junio'], 'Estudio desde octubre hasta junio.', true),
    H('El parque está entre mi casa y el colegio.', 'Du hörst einen Satz. Wo liegt der Park?', ['zwischen Haus und Schule', 'hinter der alten Schule', 'vor dem Haus', 'neben dem Haus'], 0, 'entre = zwischen.'),
    D('Voy al colegio en bicicleta.', ['Voy al colegio en bicicleta.'], 'Ich fahre mit dem Fahrrad zur Schule.'),
    A('Was passt? „Té ___ limón, por favor.“ (mit)', ['con', 'sin', 'entre', 'hasta'], 0, 'con = mit.'),
    L('Leo un libro ___ los volcanes. (über)', ['sobre'], 'sobre = über (Thema).', 'Welches Wort fehlt?'),
    K('Klicke alle Präpositionen an.', 'Trabajo *desde* las ocho *hasta* las dos *sin* pausa', 'desde, hasta und sin.'),
    S('Ordne die Wörter zu einem Satz.', ['El', 'gato', 'duerme', 'entre', 'dos', 'cojines'], 'El gato duerme entre dos cojines.', true),
    H('Tomo el té sin azúcar.', 'Du hörst einen Satz. Wie trinkt die Person den Tee?', ['ohne Zucker', 'mit Zucker', 'mit Milch', 'ohne Milch'], 0, 'sin = ohne.')
  ]
});
