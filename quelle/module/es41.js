/* Kapitel 41 (Band 2, Unidad 1): Preposiciones – a, en, de, desde, hasta, entre, con, sin, sobre; betonte Possessivwörter. Alle Beispiele und Aufgaben sind eigene. */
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
      ])}` },
    { h: 'Betonte Possessivwörter: mío, tuyo, suyo …', html: `
      <p>Neben <i>mi, tu, su</i> gibt es die langen Formen, die <b>nach</b> dem Nomen oder nach <i>ser</i> stehen. Sie richten sich in Geschlecht und Zahl nach dem Nomen.</p>
      ${tab(['Person', 'männlich', 'weiblich', 'Mehrzahl'], [
        ['mein', V('mío'), V('mía'), V('míos / mías')], ['dein', V('tuyo'), V('tuya'), V('tuyos / tuyas')], ['sein / ihr / Ihr', V('suyo'), V('suya'), V('suyos / suyas')],
        ['unser', V('nuestro'), V('nuestra'), V('nuestros / nuestras')], ['euer', V('vuestro'), V('vuestra'), V('vuestros / vuestras')]
      ])}
      <p>${V('Este libro es mío.')} · ${V('¿Es tuya esta mochila?')} · ${V('Un amigo mío vive en Sevilla.')} · ${V('Una prima suya trabaja aquí.')}</p>
      <p>Mit Artikel ersetzt das Wort ein Nomen: ${V('Mi casa es pequeña, la tuya es grande.')} (<i>meine … deine</i>)</p>` }
  ],
  merke: `<ul>
    <li><b>a</b> + el = <b>al</b>, <b>de</b> + el = <b>del</b>. Vor einer bekannten Person steht <b>a</b>: <i>Veo a Marta</i>.</li>
    <li><b>desde</b> (seit) und <b>hasta</b> (bis) für Zeit und Ort. <b>entre</b> = zwischen, <b>sin</b> = ohne, <b>sobre</b> = auf / über.</li>
    <li>Lange Possessiva: <b>mío/a, tuyo/a, suyo/a, nuestro/a, vuestro/a</b>. Sie stehen <b>nach</b> dem Nomen oder nach <i>ser</i>.</li>
    <li><b>un amigo mío</b> = einer meiner Freunde. <b>el mío / la mía</b> = der / die meine (ohne Nomen).</li></ul>`,
  fehler: `<p><s>${E('Es mi.')}</s> → ${E('Es mío.')} Nach <i>ser</i> brauchst du die lange Form. Und <s>${E('un mi amigo')}</s> → ${E('un amigo mío')} oder ${E('mi amigo')}. Beachte auch: <i>suyo</i> kann „sein“, „ihr“ oder „Ihr“ heißen; klar wird es oft nur im Zusammenhang.</p>`,
  eltern: `<ul>
    <li>Zeigen Sie auf Dinge im Raum und fragen Sie: <i>¿Es tuyo?</i> – <i>Sí, es mío. / No, es de papá.</i></li>
    <li>Fragen Sie nach dem Weg im Zimmer: <i>¿Dónde está el libro?</i> – <i>Está sobre la mesa / entre … / al lado de …</i></li></ul>`,
  karten: [
    ['desde', 'seit / von … an'], ['hasta', 'bis'], ['entre', 'zwischen'], ['con', 'mit'], ['sin', 'ohne'], ['sobre', 'auf / über'], ['hacia', 'in Richtung'], ['durante', 'während'], ['según', 'laut / nach'],
    ['al', 'zum (a + el)'], ['del', 'vom (de + el)'], ['mío', 'mein (nachgestellt)'], ['tuyo', 'dein (nachgestellt)'], ['suyo', 'sein / ihr / Ihr (nachgestellt)'], ['nuestro', 'unser'], ['vuestro', 'euer'],
    ['Es mío.', 'Es gehört mir.'], ['Es tuya.', 'Es gehört dir. (weiblich)'], ['un amigo mío', 'ein Freund von mir'], ['la tuya', 'die deine'], ['Veo a Marta.', 'Ich sehe Marta.']
  ],
  pool: [
    A('Welche Präposition passt? „Voy ___ Madrid.“', ['a', 'en', 'de', 'con'], 0, 'Richtung → a.'),
    A('Welche Präposition passt? „Estoy ___ casa.“', ['en', 'a', 'de', 'hasta'], 0, 'Ort → en.'),
    A('Welche Präposition passt? „Soy ___ Viena.“', ['de', 'a', 'en', 'sin'], 0, 'Herkunft → de.'),
    A('Was bedeutet „hasta las cinco“?', ['bis fünf Uhr', 'ab fünf Uhr', 'um fünf Uhr', 'vor fünf Uhr'], 0, 'hasta = bis.'),
    A('Was bedeutet „sin azúcar“?', ['ohne Zucker', 'mit Zucker', 'viel Zucker', 'wenig Zucker'], 0, 'sin = ohne.'),
    A('Welche Form stimmt? „Esa mochila es ___.“ (meine)', ['mía', 'mío', 'mi', 'míos'], 0, 'mochila ist weiblich: mía.'),
    A('Welche Form stimmt? „Estos libros son ___.“ (deine)', ['tuyos', 'tuyo', 'tuya', 'tu'], 0, 'libros: männlich Mehrzahl → tuyos.'),
    A('Was heißt „un amigo mío“?', ['ein Freund von mir', 'mein einziger Freund', 'mein Freund Mío', 'meine Freunde'], 0, 'un amigo mío = einer meiner Freunde.'),
    A('Ich gehe zum Bahnhof. „Voy ___ estación.“', ['a la', 'en la', 'de la', 'sin la'], 0, 'a la estación (Richtung).'),
    L('Voy ___ colegio. (zum, a + el)', ['al'], 'a + el = al.', 'Welches Wort fehlt?'),
    L('El libro es ___ mi hermana. (von)', ['de'], 'de = von (Besitz).', 'Welches Wort fehlt?'),
    L('Vivo aquí ___ 2021. (seit)', ['desde'], 'desde = seit.', 'Welches Wort fehlt?'),
    L('Este bolígrafo es ___ . (meiner)', ['mío', 'mio'], 'bolígrafo ist männlich: mío.', 'Schreibe das Wort.'),
    L('Mi casa es pequeña, la ___ es grande. (deine)', ['tuya'], 'la casa → la tuya.', 'Schreibe das Wort.'),
    Z('a, en oder de?', ['a', 'en', 'de'], [['Voy ___ Granada.', 0], ['Vivo ___ Granada.', 1], ['Soy ___ Granada.', 2], ['Estoy ___ casa.', 1]], 'Richtung a, Ort en, Herkunft de.'),
    Z('Welche Form passt zum Nomen?', ['mío', 'mía', 'míos', 'mías'], [['el libro', 0], ['la mochila', 1], ['los zapatos', 2], ['las llaves', 3]], 'Die lange Form richtet sich nach dem Nomen.'),
    K('Klicke alle Präpositionen an.', 'Vivo *en* un piso *entre* el parque y el colegio', 'en und entre.'),
    K('Klicke die langen Possessivwörter an.', 'La mochila *tuya* es azul y la *mía* es verde', 'tuya und mía.'),
    S('Ordne die Wörter zu einem Satz.', ['Esta', 'mochila', 'es', 'mía'], 'Esta mochila es mía.', true),
    S('Ordne die Wörter zu einem Satz.', ['Estudio', 'desde', 'octubre', 'hasta', 'junio'], 'Estudio desde octubre hasta junio.', true),
    H('Este libro es mío.', 'Du hörst einen Satz. Wem gehört das Buch?', ['mir', 'dir', 'ihr', 'uns'], 0, 'mío = mein.'),
    H('El parque está entre mi casa y el colegio.', 'Du hörst einen Satz. Wo liegt der Park?', ['zwischen Haus und Schule', 'hinter der Schule', 'vor dem Haus', 'neben dem Haus'], 0, 'entre = zwischen.'),
    H('¿Es tuya esta mochila?', 'Du hörst eine Frage. Was will die Person wissen?', ['ob der Rucksack dir gehört', 'wie viel er kostet', 'wo der Rucksack ist', 'von wem du ihn hast'], 0, 'tuya = dein.'),
    D('Voy al colegio en bicicleta.', ['Voy al colegio en bicicleta.'], 'Ich fahre mit dem Fahrrad zur Schule.'),
    D('Este libro es mío.', ['Este libro es mío.', 'Este libro es mio.'], 'Dieses Buch gehört mir.')
  ]
});
