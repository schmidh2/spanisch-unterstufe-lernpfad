/* es12: Der Weg durch die Stadt, erste bis zehnte Straße. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es12'), {
  inhalt: [
    { h: 'Orte in der Stadt', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el parque'), 'Park', V('la plaza'), 'Platz'],
        [V('el supermercado'), 'Supermarkt', V('la panadería'), 'Bäckerei'],
        [V('la farmacia'), 'Apotheke', V('el banco'), 'Bank'],
        [V('el museo'), 'Museum', V('el cine'), 'Kino'],
        [V('la biblioteca'), 'Bibliothek', V('la estación'), 'Bahnhof'],
        [V('el hospital'), 'Krankenhaus', V('la calle'), 'Straße'],
        [V('el restaurante'), 'Restaurant', V('la piscina'), 'Schwimmbad']
      ])}
      <p>Du kennst ${V('ir a')} (hingehen): ${V('Voy a la biblioteca.')} Vor männlichem Nomen wird <b>a + el</b> zu <b>al</b>: ${V('Voy al cine.')} (nicht ${E('a el cine')}).</p>` },
    { h: 'Nach dem Weg fragen', html: `
      ${tab(['Frage', 'Bedeutung'], [
        [V('¿Dónde está la farmacia?'), 'Wo ist die Apotheke?'],
        [V('¿Cómo llego al museo?'), 'Wie komme ich zum Museum?'],
        [V('¿Está lejos?'), 'Ist es weit?'],
        [V('Perdone, ¿hay un banco por aquí?'), 'Entschuldigung, gibt es hier eine Bank?']
      ])}
      <p>${V('Perdone')} (höflich) und ${V('Perdona')} (zu Kindern, Freunden) bedeuten „Entschuldigung“.</p>` },
    { h: 'Den Weg erklären', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('todo recto'), 'geradeaus', V('a la derecha'), 'nach rechts'],
        [V('a la izquierda'), 'nach links', V('al final de la calle'), 'am Ende der Straße'],
        [V('en la esquina'), 'an der Ecke', V('cruzar'), 'überqueren'],
        [V('la primera calle'), 'die erste Straße', V('la segunda calle'), 'die zweite Straße']
      ])}
      <p>Beispiel: ${V('Sigue todo recto, gira a la derecha y el museo está al final de la calle.')} Mit „du“ benutzt man den <b>Imperativ</b> (<i>sigue</i> = geh weiter, <i>gira</i> = biegen), den du später noch genauer lernst.</p>
      <p>Mit ${V('a pie')} gehst du zu Fuß, mit ${V('en autobús')} fährst du mit dem Bus, ${V('en metro')} mit der U-Bahn, ${V('en tren')} mit dem Zug, ${V('en bicicleta')} mit dem Rad.</p>` },
    { h: 'Ordnungszahlen (los ordinales)', html: `
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['1.', V('primero / primera'), '6.', V('sexto')], ['2.', V('segundo'), '7.', V('séptimo')], ['3.', V('tercero'), '8.', V('octavo')], ['4.', V('cuarto'), '9.', V('noveno')], ['5.', V('quinto'), '10.', V('décimo')]
      ])}
      <p>Ordnungszahlen passen sich an: ${V('la primera clase')}, ${V('el segundo piso')}, ${V('mi tercera vez')}. Vor einem männlichen Nomen werden <b>primero</b> und <b>tercero</b> zu <b>primer</b> und <b>tercer</b>: ${V('el primer día')}, ${V('el tercer piso')}. Bei Daten sagst du <b>el primero de mayo</b>, sonst nimmst du Grundzahlen (<i>el dos de mayo</i>).</p>` }
  ],
  merke: `<ul>
    <li><b>a + el = al</b> (voy al cine), aber <b>a la</b> (voy a la plaza).</li>
    <li>Nach dem Weg: <b>¿Dónde está …?</b> · <b>¿Cómo llego a …?</b></li>
    <li>Richtungen: <b>todo recto, a la derecha, a la izquierda, al final de la calle</b>.</li>
    <li>Verkehrsmittel mit <b>en</b> (en tren), aber <b>a pie</b>.</li>
    <li>Ordnungszahlen: <b>primero, segundo, tercero … décimo</b>; <b>primer / tercer</b> vor männlichen Nomen: <i>la segunda calle, el tercer piso</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Voy a el parque.')}</s> → ${E('Voy al parque.')} Und bei Verkehrsmitteln: <s>${E('Voy con autobús.')}</s> → ${E('Voy en autobús.')} „Zu Fuß“ heißt ${E('a pie')}, nicht <s>${E('en pie')}</s>.</p>`,
  eltern: `<ul>
    <li>Ihr Kind erklärt einen Weg (zum Beispiel Schulweg oder Weg zur Bäckerei) auf Spanisch. Schlüsselwörter: <i>todo recto, a la derecha, a la izquierda</i>.</li>
    <li>Aufpassen auf <i>al</i> (= a + el). Das ist ein häufiger Fehler.</li></ul>`,
  karten: [
    ['el parque', 'der Park'], ['el supermercado', 'der Supermarkt'], ['la farmacia', 'die Apotheke'], ['el museo', 'das Museum'], ['la biblioteca', 'die Bibliothek'], ['la estación', 'der Bahnhof'], ['la calle', 'die Straße'],
    ['la plaza', 'der Platz'], ['todo recto', 'geradeaus'], ['a la derecha', 'nach rechts'], ['a la izquierda', 'nach links'], ['al final de la calle', 'am Ende der Straße'], ['en la esquina', 'an der Ecke'],
    ['¿Dónde está la farmacia?', 'Wo ist die Apotheke?'], ['¿Cómo llego al museo?', 'Wie komme ich zum Museum?'], ['a pie', 'zu Fuß'], ['en autobús', 'mit dem Bus'], ['primero', 'erster'], ['segundo', 'zweiter'], ['tercero', 'dritter'],
    ['cuarto', 'vierter'], ['quinto', 'fünfter'], ['sexto', 'sechster'], ['séptimo', 'siebter'], ['octavo', 'achter'], ['noveno', 'neunter'], ['décimo', 'zehnter'], ['el primer día', 'der erste Tag']
  ],
  pool: [
    A('Wie heißt „Ich gehe ins Kino“?', ['Voy al cine.', 'Voy a el cine.', 'Voy en el cine.', 'Voy de cine.'], 0, 'a + el = al.'),
    A('Wie fragst du nach dem Weg zur Apotheke?', ['¿Cómo llego a la farmacia?', '¿Qué es la farmacia?', '¿Quién es la farmacia?', '¿Cuánto es la farmacia?'], 0, '¿Cómo llego a …? = Wie komme ich zu …?'),
    A('Was bedeutet „todo recto“?', ['geradeaus', 'nach rechts', 'nach links', 'zurück'], 0, 'todo recto = geradeaus.'),
    A('Wie sagst du „mit dem Bus“?', ['en autobús', 'con autobús', 'por autobús', 'a autobús'], 0, 'Verkehrsmittel mit en.'),
    A('Wie sagst du „zu Fuß“?', ['a pie', 'en pie', 'con pie', 'de pie'], 0, 'a pie = zu Fuß.'),
    A('Welcher Satz erklärt: „An der Ecke ist die Bank.“?', ['El banco está en la esquina.', 'El banco hay en la esquina.', 'Hay el banco en la esquina.', 'El banco es en la esquina.'], 0, 'Der Ort eines bestimmten Dings: estar.'),
    L('Voy ___ supermercado. (zum)', ['al'], 'a + el = al.', 'Setze al oder a la ein.'),
    L('Voy ___ biblioteca. (zur)', ['a la'], 'weiblich: a la.', 'Setze al oder a la ein.'),
    L('Sigue todo ___ y gira a la derecha.', ['recto'], 'todo recto = geradeaus.', 'Welches Wort fehlt?'),
    L('El museo está ___ final de la calle. (am)', ['al'], 'al final = am Ende.', 'Welches Wort fehlt?'),
    L('Voy al colegio ___ bicicleta.', ['en'], 'Verkehrsmittel mit en.', 'Welches Wort fehlt?'),
    L('¿___ está la estación? (Wo)', ['dónde', 'donde'], 'dónde = wo.', 'Welches Wort fehlt?'),
    Z('Wohin gehst du? Ordne zu.', ['Medikamente', 'Brot', 'Bücher', 'Film'], [['la farmacia', 0], ['la panadería', 1], ['la biblioteca', 2], ['el cine', 3]], 'farmacia = Medikamente, panadería = Brot, biblioteca = Bücher, cine = Film.'),
    Z('Ordne die Richtung zu.', ['geradeaus', 'rechts', 'links'], [['todo recto', 0], ['a la derecha', 1], ['a la izquierda', 2]], 'todo recto = geradeaus, derecha = rechts, izquierda = links.'),
    K('Klicke alle Orte in der Stadt an.', 'voy al *museo* y a la *farmacia* y luego al *parque* porque tengo hambre', 'museo, farmacia und parque sind Orte.'),
    K('Klicke alle Richtungsangaben an.', 'sigue *todo recto* luego a *la derecha* y el banco está *a la izquierda*', 'todo recto, a la derecha und a la izquierda.'),
    S('Ordne die Wörter zu einem Satz.', ['Voy', 'al', 'cine', 'en', 'autobús'], 'Voy al cine en autobús.', true),
    S('Ordne die Sätze zu einer Wegbeschreibung.', ['Sigue todo recto.', 'Gira a la derecha.', 'Cruza la plaza.', 'El museo está al final.'], 'Erst geradeaus, dann rechts, dann über den Platz, dann am Ende das Museum.', false),
    H('Perdone, ¿dónde está la farmacia?', 'Du hörst eine Frage. Wonach wird gefragt?', ['nach der Apotheke', 'nach dem Supermarkt', 'nach dem Bahnhof', 'nach der Bank'], 0, 'farmacia = Apotheke.'),
    H('Sigue todo recto y gira a la izquierda.', 'Du hörst eine Wegbeschreibung. Was machst du als Letztes?', ['nach links gehen', 'nach rechts gehen', 'umkehren', 'stehen bleiben'], 0, 'izquierda = links.'),
    H('La estación está lejos de aquí. Voy en autobús.', 'Du hörst zwei Sätze. Wie fährt die Person?', ['mit dem Bus', 'mit dem Rad', 'zu Fuß', 'mit dem Zug'], 0, 'autobús = Bus.'),
    D('Voy al parque a pie.', ['Voy al parque a pie.'], 'Ich gehe zu Fuß in den Park.'),
    D('¿Dónde está la biblioteca?', ['¿Dónde está la biblioteca?'], 'Wo ist die Bibliothek?'),
    A('Wie sagst du „der erste Tag“?', ['el primer día', 'el primero día', 'la primera día', 'el uno día'], 0, 'primer vor männlichem Nomen.'),
    A('Wie heißt „fünfter“?', ['quinto', 'cinco', 'quinte', 'cinto'], 0, 'quinto.'),
    L('El ___ día de clase. (primero)', ['primer'], 'primer vor männlichem Nomen.', 'Schreibe das Wort.'),
    Z('Ordne die Zahl zu.', ['3.', '6.', '8.', '10.'], [['tercero', 0], ['sexto', 1], ['octavo', 2], ['décimo', 3]], 'tercero = 3., sexto = 6., octavo = 8., décimo = 10.'),
    K('Klicke alle Ordnungszahlen an.', 'el *primer* día y la *segunda* clase y el *tercer* piso', 'primer, segunda, tercer.'),
    H('Mi cuarto está en el tercer piso.', 'Du hörst einen Satz. In welchem Stock ist das Zimmer?', ['im dritten', 'im ersten', 'im zweiten', 'im vierten'], 0, 'tercer = dritter.')
  ]
});
