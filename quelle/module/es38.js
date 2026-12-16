/* Kapitel 38 (Lektion 9): La principal es descansar – Urlaub, Reise buchen, Hotel, lo + Adjektiv, lo que. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es38'), {
  inhalt: [
    { h: 'Urlaub und Reise buchen', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('las vacaciones'), 'die Ferien', V('viajar'), 'reisen'],
        [V('el billete'), 'das Ticket', V('la maleta'), 'der Koffer'],
        [V('el vuelo'), 'der Flug', V('el aeropuerto'), 'der Flughafen'],
        [V('la estación'), 'der Bahnhof', V('el tren'), 'der Zug'],
        [V('la playa'), 'der Strand', V('la montaña'), 'der Berg'],
        [V('el camping'), 'der Campingplatz', V('el viaje'), 'die Reise']
      ])}
      <p>${V('Voy de vacaciones a la playa.')} · ${V('Quería reservar dos billetes para Barcelona.')} · ${V('Prefiero viajar en tren.')}</p>` },
    { h: 'Im Hotel', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Quería una habitación doble / individual.'), 'Ich hätte gern ein Doppel- / Einzelzimmer.'], [V('¿Tienen habitaciones libres?'), 'Haben Sie freie Zimmer?'], [V('Una noche / dos noches.'), 'Eine Nacht / zwei Nächte.'],
        [V('¿El desayuno está incluido?'), 'Ist das Frühstück inbegriffen?'], [V('¿A qué hora es el check-out?'), 'Wann muss man das Zimmer verlassen?'], [V('La llave de la habitación, por favor.'), 'Den Zimmerschlüssel, bitte.'], [V('¿Hay wifi?'), 'Gibt es WLAN?']
      ])}` },
    { h: 'Die Jahreszeiten und Monate', html: `
      <p>${V('la primavera')} (Frühling) · ${V('el verano')} (Sommer) · ${V('el otoño')} (Herbst) · ${V('el invierno')} (Winter). Monate werden klein geschrieben: ${V('enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre')}. ${V('En verano hace calor.')} · ${V('Mi cumpleaños es en marzo.')} Mit ${V('en')} sagst du „im“: ${V('en julio')}, ${V('en invierno')}.</p>` },
    { h: 'lo + Adjektiv, lo que', html: `
      <p><b>lo</b> vor einem Adjektiv macht daraus „das Gute / das Schöne …“: ${V('lo bueno')} (das Gute) · ${V('lo malo')} (das Schlechte) · ${V('lo mejor')} (das Beste) · ${V('lo importante')} (das Wichtige). Beispiel: ${V('Lo mejor de las vacaciones es la playa.')}</p>
      <p><b>lo que</b> heißt „das, was“: ${V('Lo que más me gusta es nadar.')} · ${V('No entiendo lo que dices.')} · ${V('La principal es descansar.')} (Das Wichtigste ist, sich zu erholen.) Die Variante mit <i>lo que más</i> hebt hervor: ${V('lo que más me gusta')} (das, was mir am besten gefällt).</p>` }
  ],
  merke: `<ul>
    <li>Reise: <b>el billete, el vuelo, la maleta, el aeropuerto, la estación, la playa, el viaje</b>.</li>
    <li>Hotel: <b>una habitación doble / individual, una noche, el desayuno está incluido, la llave</b>.</li>
    <li>Jahreszeiten: <b>primavera, verano, otoño, invierno</b>. Monate klein. <b>en julio</b>, <b>en verano</b>.</li>
    <li><b>lo + Adjektiv</b> = das Gute, das Beste. <b>lo que</b> = das, was.</li></ul>`,
  fehler: `<p>Monate und Jahreszeiten werden <b>klein</b> geschrieben: <s>${E('en Julio')}</s> → ${E('en julio')}. <i>lo</i> + Adjektiv bleibt immer gleich (kein el / la): <s>${E('el mejor de las vacaciones')}</s> → ${E('lo mejor de las vacaciones')} (das Beste, nicht „der / die Beste“). Und <i>lo que</i> nicht mit <i>qué</i> verwechseln: ${E('No sé qué quieres.')} (Frage) vs. ${E('No entiendo lo que dices.')}</p>`,
  eltern: `<ul>
    <li>Spielen Sie eine Hotelbuchung: Das Kind ruft an und bucht <i>una habitación doble para dos noches</i>.</li>
    <li>Gut zum Üben von <b>lo mejor / lo que más me gusta</b>: <i>¿Qué es lo mejor de tus vacaciones?</i></li></ul>`,
  karten: [
    ['las vacaciones', 'die Ferien'], ['viajar', 'reisen'], ['el billete', 'das Ticket'], ['la maleta', 'der Koffer'], ['el vuelo', 'der Flug'], ['el aeropuerto', 'der Flughafen'], ['la playa', 'der Strand'], ['la montaña', 'der Berg'], ['el camping', 'der Campingplatz'],
    ['la habitación doble', 'das Doppelzimmer'], ['la habitación individual', 'das Einzelzimmer'], ['la llave', 'der Schlüssel'], ['la noche', 'die Nacht'], ['el desayuno incluido', 'Frühstück inbegriffen'],
    ['la primavera', 'der Frühling'], ['el verano', 'der Sommer'], ['el otoño', 'der Herbst'], ['el invierno', 'der Winter'], ['lo mejor', 'das Beste'], ['lo que', 'das, was']
  ],
  pool: [
    A('Wie heißt „der Koffer“?', ['la maleta', 'el billete', 'la llave', 'el vuelo'], 0, 'la maleta = Koffer.'),
    A('Wie bittest du um ein Doppelzimmer?', ['Quería una habitación doble.', 'Quería un cuarto de baño.', 'Quería una cama.', 'Quería una mesa doble.'], 0, 'habitación doble.'),
    A('Welches Wort ist der Herbst?', ['el otoño', 'el verano', 'la primavera', 'el invierno'], 0, 'otoño = Herbst.'),
    A('Wie schreibst du richtig?', ['en julio', 'en Julio', 'En julio', 'en JULIO'], 0, 'Monate klein.'),
    A('Wie sagst du „das Beste“?', ['lo mejor', 'el mejor', 'la mejor', 'mejor lo'], 0, 'lo + Adjektiv.'),
    A('Wie sagst du „das, was ich sage“?', ['lo que digo', 'qué digo', 'el que digo', 'que lo digo'], 0, 'lo que.'),
    A('Was bedeutet „¿El desayuno está incluido?“', ['Ist das Frühstück inbegriffen?', 'Wann gibt es Frühstück?', 'Wo ist das Frühstück?', 'Kostet das Frühstück?'], 0, 'incluido = inbegriffen.'),
    L('Quería una habitación ___ . (Doppelzimmer)', ['doble'], 'habitación doble.', 'Schreibe das Wort.'),
    L('En ___ hace mucho calor. (Sommer)', ['verano'], 'el verano.', 'Schreibe das Wort.'),
    L('___ mejor de las vacaciones es la playa.', ['lo'], 'lo mejor.', 'Welches Wort fehlt?'),
    L('Lo ___ más me gusta es nadar.', ['que'], 'lo que más me gusta.', 'Welches Wort fehlt?'),
    L('Mi cumpleaños es en ___ . (März)', ['marzo'], 'marzo.', 'Schreibe das Wort.'),
    Z('Ordne die Jahreszeit zu.', ['Frühling', 'Sommer', 'Herbst', 'Winter'], [['la primavera', 0], ['el verano', 1], ['el otoño', 2], ['el invierno', 3]], 'primavera = Frühling, verano = Sommer, otoño = Herbst, invierno = Winter.'),
    Z('Ordne den Ort zu.', ['Flug', 'Zug', 'Hotel', 'Strand'], [['el aeropuerto', 0], ['la estación', 1], ['la habitación', 2], ['la playa', 3]], 'aeropuerto: Flug, estación: Zug, habitación: Hotel, playa: Strand.'),
    K('Klicke alle Reisewörter an.', 'preparo la *maleta* y compro el *billete* para el *vuelo* y como una manzana', 'maleta, billete, vuelo.'),
    K('Klicke alle Jahreszeiten an.', 'en *verano* hace calor y en *invierno* hace frío y en *otoño* llueve', 'verano, invierno, otoño.'),
    S('Ordne die Wörter zu einem Satz.', ['Lo', 'mejor', 'de', 'las', 'vacaciones', 'es', 'la', 'playa'], 'Lo mejor de las vacaciones es la playa.', true),
    S('Ordne die Wörter zu einem Satz.', ['Quería', 'una', 'habitación', 'doble', 'para', 'dos', 'noches'], 'Quería una habitación doble para dos noches.', true),
    H('Quería una habitación individual para tres noches.', 'Du hörst einen Satz. Für wie viele Nächte?', ['drei', 'zwei', 'vier', 'eine'], 0, 'tres noches.'),
    H('Lo que más me gusta de las vacaciones es nadar.', 'Du hörst einen Satz. Was gefällt der Person am besten?', ['das Schwimmen', 'das Essen', 'das Lesen', 'das Reisen'], 0, 'nadar = schwimmen.'),
    H('Mi vuelo sale a las siete de la mañana.', 'Du hörst einen Satz. Wann geht der Flug?', ['um sieben Uhr früh', 'um sieben Uhr abends', 'um acht Uhr', 'um zehn Uhr'], 0, 'siete de la mañana.'),
    D('Quería una habitación doble.', ['Quería una habitación doble.'], 'Ich hätte gern ein Doppelzimmer.'),
    D('Lo mejor es la playa.', ['Lo mejor es la playa.'], 'Das Beste ist der Strand.')
  ]
});
