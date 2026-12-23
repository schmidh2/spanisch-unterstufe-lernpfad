/* es38: Reservieren: Fahrt, Zimmer, Eintrittskarten. Alle Beispiele und Aufgaben sind eigene. */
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
      <p>${V('Voy de vacaciones a la playa.')} · ${V('Quería reservar dos billetes para Trieste.')} · ${V('Prefiero viajar en tren.')}</p>` },
    { h: 'Im Hotel', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Quería una habitación doble / individual.'), 'Ich hätte gern ein Doppel- / Einzelzimmer.'], [V('¿Tienen habitaciones libres?'), 'Haben Sie freie Zimmer?'], [V('Una noche / dos noches.'), 'Eine Nacht / zwei Nächte.'],
        [V('¿El desayuno está incluido?'), 'Ist das Frühstück inbegriffen?'], [V('¿A qué hora es el check-out?'), 'Wann muss man das Zimmer verlassen?'], [V('La llave de la habitación, por favor.'), 'Den Zimmerschlüssel, bitte.'], [V('¿Hay wifi?'), 'Gibt es WLAN?']
      ])}` },
    { h: 'Karten kaufen und reservieren', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Dos entradas para el concierto, por favor.'), 'Zwei Karten für das Konzert, bitte.'], [V('¿Cuánto cuesta la entrada?'), 'Wie viel kostet die Eintrittskarte?'], [V('Hay descuento para estudiantes.'), 'Es gibt Ermäßigung für Schüler/Studenten.'],
        [V('¿Puedo reservar una mesa?'), 'Kann ich einen Tisch reservieren?'], [V('Quería reservar para cuatro personas.'), 'Ich möchte für vier Personen reservieren.'], [V('A nombre de Pérez.'), 'Auf den Namen Pérez.'], [V('Está completo.'), 'Es ist ausverkauft / voll.']
      ])}` }
  ],
  merke: `<ul>
    <li>Reise: <b>el billete, el vuelo, la maleta, el aeropuerto, la estación, la playa, el viaje</b>.</li>
    <li>Hotel: <b>una habitación doble / individual, una noche, el desayuno está incluido, la llave</b>.</li>
    <li>Karten: <b>Dos entradas, por favor.</b> · <b>¿Puedo reservar una mesa?</b> · <b>A nombre de …</b></li></ul>`,
  fehler: `<p>Nach <i>reservar</i> steht die Dauer mit <b>para</b>: ${E('una habitación para dos noches')}. Und „Ticket“ hat zwei Wörter: ${E('el billete')} für Zug oder Flug, ${E('la entrada')} für Kino, Konzert oder Museum.</p>`,
  eltern: `<ul>
    <li>Spielen Sie eine Hotelbuchung: Das Kind ruft an und bucht <i>una habitación doble para dos noches</i>.</li>
    <li>Rollenspiel „Karten kaufen“ an der Kasse: <i>Dos entradas, por favor.</i></li></ul>`,
  karten: [
    ['las vacaciones', 'die Ferien'], ['viajar', 'reisen'], ['el billete', 'das Ticket'], ['la maleta', 'der Koffer'], ['el vuelo', 'der Flug'], ['el aeropuerto', 'der Flughafen'], ['la playa', 'der Strand'], ['la montaña', 'der Berg'],
    ['el camping', 'der Campingplatz'], ['la habitación doble', 'das Doppelzimmer'], ['la habitación individual', 'das Einzelzimmer'], ['la llave', 'der Schlüssel'], ['la noche', 'die Nacht'],
    ['el desayuno incluido', 'Frühstück inbegriffen'], ['la entrada', 'die Eintrittskarte'], ['reservar', 'reservieren'], ['el descuento', 'die Ermäßigung'], ['Está completo.', 'Es ist ausverkauft.']
  ],
  pool: [
    A('Wie heißt „der Koffer“?', ['la maleta', 'el billete', 'la llave', 'el vuelo'], 0, 'la maleta = Koffer.'),
    A('Wie bittest du um ein Doppelzimmer?', ['Quería una habitación doble.', 'Quería un cuarto de baño.', 'Quería una cama.', 'Quería una mesa doble.'], 0, 'habitación doble.'),
    A('Was bedeutet „¿El desayuno está incluido?“', ['Ist das Frühstück inbegriffen?', 'Wann gibt es Frühstück?', 'Wo ist das Frühstück?', 'Kostet das Frühstück?'], 0, 'incluido = inbegriffen.'),
    L('Quería una habitación ___ . (Doppelzimmer)', ['doble'], 'habitación doble.', 'Schreibe das Wort.'),
    Z('Ordne den Ort zu.', ['Flug', 'Zug', 'Hotel', 'Strand'], [['el aeropuerto', 0], ['la estación', 1], ['la habitación', 2], ['la playa', 3]], 'aeropuerto: Flug, estación: Zug, habitación: Hotel, playa: Strand.'),
    K('Klicke alle Reisewörter an.', 'preparo la *maleta* y compro el *billete* para el *vuelo* y como una manzana', 'maleta, billete, vuelo.'),
    S('Ordne die Wörter zu einem Satz.', ['Quería', 'una', 'habitación', 'doble', 'para', 'dos', 'noches'], 'Quería una habitación doble para dos noches.', true),
    H('Quería una habitación individual para tres noches.', 'Du hörst einen Satz. Für wie viele Nächte?', ['drei', 'zwei', 'vier', 'eine'], 0, 'tres noches.'),
    H('Mi vuelo sale a las siete de la mañana.', 'Du hörst einen Satz. Wann geht der Flug?', ['um sieben Uhr früh', 'um sieben Uhr abends', 'um acht Uhr', 'um zehn Uhr'], 0, 'siete de la mañana.'),
    D('Quería una habitación doble.', ['Quería una habitación doble.'], 'Ich hätte gern ein Doppelzimmer.'),
    A('Wie bittest du um zwei Karten?', ['Dos entradas, por favor.', 'Dos cartas, por favor.', 'Dos billetes de cine.', 'Dos entradas de por favor.'], 0, 'la entrada = Eintrittskarte.'),
    A('Wie reservierst du einen Tisch?', ['¿Puedo reservar una mesa?', '¿Puedo reservar una carta?', '¿Sé reservar una mesa?', '¿Puedo conocer una mesa?'], 0, 'reservar una mesa.'),
    L('Dos ___ para el concierto, por favor.', ['entradas'], 'las entradas = Karten.', 'Schreibe das Wort.'),
    S('Ordne die Wörter zu einem Satz.', ['Dos', 'entradas', 'para', 'el', 'concierto', 'por', 'favor'], 'Dos entradas para el concierto, por favor.', true),
    H('Quería reservar una mesa para cuatro personas.', 'Du hörst einen Satz. Für wie viele Personen?', ['vier', 'zwei', 'drei', 'fünf'], 0, 'cuatro = 4.'),
    H('Hay descuento para estudiantes.', 'Du hörst einen Satz. Was gibt es?', ['eine Ermäßigung', 'ein Geschenk', 'ein Menü', 'eine Führung'], 0, 'descuento = Ermäßigung.'),
    D('Dos entradas, por favor.', ['Dos entradas, por favor.', 'Dos entradas por favor'], 'Zwei Karten, bitte.')
  ]
});
