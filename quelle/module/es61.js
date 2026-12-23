/* es61: Sprachen, Länder und falsche Freunde. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es61'), {
  inhalt: [
    { h: 'Länder und Nationalitäten', html: `
      ${tab(['Land', 'Nationalität (m. / w.)', 'Deutsch'], [
        [V('España'), V('español / española'), 'Spanier / Spanierin'], [V('México'), V('mexicano / mexicana'), 'Mexikaner / Mexikanerin'], [V('Argentina'), V('argentino / argentina'), 'Argentinier / Argentinierin'],
        [V('Colombia'), V('colombiano / colombiana'), 'Kolumbianer / Kolumbianerin'], [V('Chile'), V('chileno / chilena'), 'Chilene / Chilenin'], [V('Perú'), V('peruano / peruana'), 'Peruaner / Peruanerin'],
        [V('Austria'), V('austriaco / austriaca (oder austríaco)'), 'Österreicher / Österreicherin'], [V('Alemania'), V('alemán / alemana'), 'Deutscher / Deutsche'], [V('Suiza'), V('suizo / suiza'), 'Schweizer / Schweizerin']
      ])}
      <p>Nationalitäten und Sprachen schreibt man auf Spanisch <b>klein</b>: ${V('Soy austriaco y hablo alemán.')} · ${V('Mi amiga es mexicana.')}</p>` },
    { h: 'Sprachen in der spanischsprachigen Welt', html: `
      <p>Spanisch (${V('el español')} oder ${V('el castellano')}) wird in über 20 Ländern gesprochen, in Europa, Amerika und Afrika (Äquatorialguinea). In Spanien gibt es weitere Sprachen:</p>
      ${tab(['Spanisch', 'Deutsch', 'Wo'], [
        [V('el catalán'), 'Katalanisch', 'Katalonien, Valencia, Balearen'], [V('el gallego'), 'Galicisch', 'Galicien'], [V('el euskera / el vasco'), 'Baskisch', 'Baskenland, Navarra']
      ])}
      <p>In Lateinamerika leben auch viele indigene Sprachen, zum Beispiel ${V('el quechua')} und ${V('el guaraní')}. In den USA sprechen viele Menschen ${V('Spanglish')}: eine Mischung aus Spanisch und Englisch (<i>Voy a parquear el carro</i> statt <i>aparcar el coche</i>).</p>` },
    { h: 'Über Sprachen sprechen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¿Qué idiomas hablas?'), 'Welche Sprachen sprichst du?'], [V('Hablo alemán, inglés y un poco de español.'), 'Ich spreche Deutsch, Englisch und ein bisschen Spanisch.'],
        [V('Mi lengua materna es el alemán.'), 'Meine Muttersprache ist Deutsch.'], [V('Estoy aprendiendo español desde hace un año.'), 'Ich lerne seit einem Jahr Spanisch.'],
        [V('Lo entiendo, pero no lo hablo bien.'), 'Ich verstehe es, aber ich spreche es nicht gut.'], [V('¿Puede hablar más despacio?'), 'Können Sie langsamer sprechen?'],
        [V('¿Cómo se dice … en español?'), 'Wie sagt man … auf Spanisch?'], [V('No entiendo. ¿Puede repetir?'), 'Ich verstehe nicht. Können Sie wiederholen?']
      ])}` },
    { h: 'Sprachkurs im Ausland', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el curso de idiomas'), 'der Sprachkurs', V('la familia de acogida'), 'die Gastfamilie'],
        [V('el nivel'), 'das Niveau', V('la excursión'), 'der Ausflug']
      ])}
      <p>${V('Hago un curso de idiomas en un pueblo de Asturias.')} · ${V('Mi familia de acogida tiene tres ovejas y un burro.')} · ${V('Por la mañana estudio y por la tarde ayudo en el jardín.')}</p>` },
    { h: 'Falsche Freunde und Missverständnisse', html: `
      <p>Manche Wörter sehen deutschen oder englischen Wörtern ähnlich, bedeuten aber etwas anderes:</p>
      ${tab(['Spanisch', 'Bedeutung', 'Nicht verwechseln mit'], [
        [V('la librería'), 'die Buchhandlung', 'nicht „Bibliothek“ (das ist la biblioteca)'], [V('actual'), 'aktuell', 'nicht „tatsächlich“ (das ist real / de verdad)'],
        [V('estar embarazada'), 'schwanger sein', 'nicht „verlegen“ (das ist estar avergonzado)'], [V('estar constipado'), 'verkühlt sein', 'nicht „verstopft“'],
        [V('la carta'), 'der Brief / die Speisekarte', 'nicht „Karte“ im Sinne von Landkarte (el mapa)'], [V('el rato'), 'ein Weilchen', 'nicht „Ratte“ (la rata)']
      ])}` }
  ],
  merke: `<ul>
    <li>Nationalitäten: <b>español/a, mexicano/a, argentino/a, alemán / alemana, austriaco/a, suizo/a</b>. Klein geschrieben.</li>
    <li>Sprachen: <b>el español (= el castellano), el catalán, el gallego, el euskera</b>; <b>el alemán, el inglés</b>.</li>
    <li>Fragen: <b>¿Qué idiomas hablas? ¿Cómo se dice…? ¿Puede repetir? ¿Puede hablar más despacio?</b></li>
    <li><b>aprender</b> (lernen) · <b>entender</b> (verstehen) · <b>hablar</b> (sprechen) · <b>la lengua materna</b> = Muttersprache.</li>
    <li>Falsche Freunde: <b>la librería</b> = Buchhandlung, <b>la biblioteca</b> = Bibliothek, <b>actual</b> = aktuell.</li></ul>`,
  fehler: `<p>Nationalitäten werden <b>klein</b> geschrieben: <s>${E('Soy Austriaco.')}</s> → ${E('Soy austriaco.')} Und <i>alemán</i> bekommt in der Mehrzahl keinen Akzent mehr (<i>alemanes</i>), in der weiblichen Form auch nicht (<i>alemana</i>). Bei <i>español</i> ist die Sprache männlich: <i>el español</i>.</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Qué idiomas hablas?</i> und <i>¿Cómo se dice „Danke“ en español?</i></li>
    <li>Suchen Sie im Atlas ein spanischsprachiges Land und lassen Sie das Kind die Nationalität sagen: <i>Colombia → colombiano.</i></li></ul>`,
  karten: [
    ['español', 'spanisch / Spanier'], ['mexicano', 'mexikanisch'], ['argentino', 'argentinisch'], ['colombiano', 'kolumbianisch'], ['chileno', 'chilenisch'], ['peruano', 'peruanisch'], ['alemán', 'deutsch'], ['suizo', 'schweizerisch'],
    ['austriaco', 'österreichisch'], ['el castellano', 'das Spanische (Kastilisch)'], ['el catalán', 'das Katalanische'], ['el gallego', 'das Galicische'], ['el euskera', 'das Baskische'], ['la lengua materna', 'die Muttersprache'],
    ['¿Qué idiomas hablas?', 'Welche Sprachen sprichst du?'], ['¿Cómo se dice…?', 'Wie sagt man …?'], ['¿Puede repetir?', 'Können Sie wiederholen?'], ['más despacio', 'langsamer'], ['entender', 'verstehen'],
    ['Spanglish', 'Mischung Spanisch–Englisch'], ['el curso de idiomas', 'der Sprachkurs'], ['la familia de acogida', 'die Gastfamilie'], ['la excursión', 'der Ausflug'], ['la librería', 'die Buchhandlung'],
    ['la biblioteca', 'die Bibliothek'], ['la carpeta', 'der Ordner'], ['actual', 'aktuell'], ['el rato', 'das Weilchen'], ['la carta', 'der Brief / die Speisekarte']
  ],
  pool: [
    A('Was ist die Nationalität zu „México“?', ['mexicano', 'mexicanés', 'mexicaño', 'méxico'], 0, 'mexicano / mexicana.'),
    A('Was ist die Nationalität zu „Argentina“?', ['argentino', 'argentiano', 'argentés', 'argentinoso'], 0, 'argentino / argentina.'),
    A('Wie heißt „deutsch“ (weiblich)?', ['alemana', 'alemán', 'alemanda', 'germana'], 0, 'alemán → alemana.'),
    A('Wie schreibst du richtig?', ['Soy austriaco.', 'Soy Austriaco.', 'Soy austriacó.', 'Soy Austria.'], 0, 'Nationalitäten klein.'),
    A('Was bedeutet „la lengua materna“?', ['die Muttersprache', 'die Fremdsprache', 'die Mutter', 'die Sprache der Mutter'], 0, 'lengua = Sprache, materna = Mutter-.'),
    A('Was sagst du, wenn du jemanden nicht verstehst?', ['No entiendo. ¿Puede repetir?', 'No lo sé.', 'No tengo tiempo, lo siento.', 'Hasta luego.'], 0, 'repetir = wiederholen.'),
    A('Was ist Spanglish?', ['eine Mischung aus Spanisch und Englisch', 'eine sehr alte Sprache aus dem Süden', 'ein Kurs', 'ein Land'], 0, 'Spanglish = Spanisch + English.'),
    A('Wo spricht man Katalanisch?', ['in Katalonien', 'in Galicien', 'im Baskenland', 'in Mexiko'], 0, 'Cataluña.'),
    L('Soy ___ y hablo alemán. (österreichisch)', ['austriaco', 'austríaco'], 'austriaco.', 'Schreibe das Wort.'),
    L('Mi amiga es ___ . (mexikanisch, weiblich)', ['mexicana'], 'mexicana.', 'Schreibe das Wort.'),
    L('¿Qué ___ hablas? (Sprachen)', ['idiomas'], 'los idiomas.', 'Schreibe das Wort.'),
    L('¿Cómo se ___ „danke“ en español? (sagen)', ['dice'], 'decir: se dice.', 'Setze die Verbform ein.'),
    L('Hablo ___ y un poco de español. (Englisch)', ['inglés', 'ingles'], 'el inglés.', 'Schreibe das Wort.'),
    L('¿Puede hablar más ___ ? (langsamer)', ['despacio'], 'más despacio.', 'Schreibe das Wort.'),
    Z('Land und Nationalität', ['mexicano', 'chileno', 'peruano', 'colombiano'], [['México', 0], ['Chile', 1], ['Perú', 2], ['Colombia', 3]], 'Jedes Land hat seine Nationalität.'),
    Z('Sprache und Region', ['Katalonien', 'Galicien', 'Baskenland'], [['el catalán', 0], ['el gallego', 1], ['el euskera', 2], ['el vasco', 2]], 'catalán – Katalonien, gallego – Galicien, euskera / vasco – Baskenland.'),
    K('Klicke die Nationalitäten an.', 'Mi amiga es *chilena* y mi profesor es *español* y yo soy *austriaco*', 'chilena, español, austriaco.'),
    K('Klicke die Sprachen an.', 'Hablo *alemán* y *inglés* pero estudio *español*', 'alemán, inglés, español.'),
    S('Ordne die Wörter zu einer Frage.', ['¿Qué', 'idiomas', 'hablas', 'tú?'], '¿Qué idiomas hablas tú?', true),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'lengua', 'materna', 'es', 'el', 'alemán'], 'Mi lengua materna es el alemán.', true),
    H('Hablo alemán, inglés y un poco de español.', 'Du hörst einen Satz. Welche Sprachen spricht die Person?', ['Deutsch, Englisch und etwas Spanisch', 'Deutsch und Französisch', 'Spanisch, Katalanisch und etwas Englisch', 'nur Englisch'], 0, 'un poco de español.'),
    H('Mi madre es mexicana y mi padre es argentino.', 'Du hörst einen Satz. Woher kommt der Vater?', ['aus Argentinien', 'aus Mexiko', 'aus Chile', 'aus Spanien'], 0, 'argentino.'),
    H('¿Puede hablar más despacio, por favor?', 'Du hörst eine Bitte. Was wünscht die Person?', ['langsamer sprechen', 'lauter sprechen', 'lauter schreiben', 'weitergehen'], 0, 'más despacio = langsamer.'),
    D('¿Qué idiomas hablas?', ['¿Qué idiomas hablas?', 'Qué idiomas hablas?', 'Que idiomas hablas?'], 'Welche Sprachen sprichst du?'),
    D('Mi amiga es chilena.', ['Mi amiga es chilena.'], 'Meine Freundin ist Chilenin.'),
    A('Was bedeutet „la familia de acogida“?', ['die Gastfamilie', 'die große Familie', 'die Familie im Hotel', 'die Familie des Lehrers'], 0, 'acogida = Aufnahme.'),
    A('Was bedeutet „la librería“?', ['die Buchhandlung', 'die Bibliothek', 'die Schule', 'das Regal'], 0, 'librería = Buchhandlung.'),
    A('Wie heißt „die Bibliothek“?', ['la biblioteca', 'la librería', 'la carpeta', 'el archivo'], 0, 'la biblioteca.'),
    A('Was bedeutet „actual“?', ['aktuell', 'tatsächlich', 'aktiv', 'gestern'], 0, 'actual = aktuell.'),
    Z('Welches Wort ist ein falscher Freund?', ['wirklich dasselbe', 'falscher Freund'], [['la biblioteca = Bibliothek', 0], ['la librería = Bibliothek', 1], ['actual = tatsächlich', 1], ['la carpeta = Ordner', 0]], 'librería ist Buchhandlung, actual heißt aktuell.')
  ]
});
