/* es19: ir a + Infinitiv, ir oder venir. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es19'), {
  inhalt: [
    { h: 'Pläne mit ir a + Infinitiv', html: `
      <p>Mit <b>ir a + Infinitiv</b> sagst du, was du <b>vorhast</b> oder was <b>bald</b> passiert (die „nahe Zukunft“). Du beugst nur <i>ir</i>, das zweite Verb bleibt im Infinitiv.</p>
      ${tab(['Person', 'ir a + Infinitiv'], [
        ['yo', V('voy a viajar')], ['tú', V('vas a comer')], ['él / ella', V('va a leer')], ['nosotros', V('vamos a bailar')], ['vosotros', V('vais a jugar')], ['ellos', V('van a nadar')]
      ])}
      <p>Zeitangaben: ${V('mañana')} (morgen), ${V('pasado mañana')} (übermorgen), ${V('el próximo año')} (nächstes Jahr), ${V('la semana que viene')} (nächste Woche), ${V('este verano')} (diesen Sommer), ${V('en agosto')} (im August), ${V('dentro de una semana')} (in einer Woche).</p>
      <p>${V('Este verano voy a viajar a Eslovenia.')} · ${V('Mañana vamos a visitar el museo.')}</p>` },
    { h: 'Reisen und Urlaub', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('las vacaciones'), 'die Ferien, der Urlaub', V('el viaje'), 'die Reise'],
        [V('la playa'), 'der Strand', V('el mar'), 'das Meer'],
        [V('la montaña'), 'der Berg, das Gebirge', V('el hotel'), 'das Hotel'],
        [V('el aeropuerto'), 'der Flughafen', V('el billete'), 'die Fahrkarte, das Ticket'],
        [V('la maleta'), 'der Koffer', V('el pasaporte'), 'der Reisepass'],
        [V('el avión'), 'das Flugzeug', V('el tren'), 'der Zug'],
        [V('viajar'), 'reisen', V('visitar'), 'besichtigen, besuchen'],
        [V('nadar'), 'schwimmen', V('tomar el sol'), 'sich sonnen']
      ])}
      <p>Übernachten: ${V('Quiero una habitación doble.')} (ein Doppelzimmer) · ${V('una habitación individual')} (ein Einzelzimmer) · ${V('con desayuno')} (mit Frühstück).</p>` },
    { h: 'Länder, Städte, Fortbewegung', html: `
      <p>Wohin? <b>a</b> + Ort: ${V('Voy a España.')} · ${V('Vamos a Madrid.')} Woher? <b>de</b>: ${V('Soy de Austria.')} · ${V('Vengo de Viena.')} Wo? <b>en</b>: ${V('Estoy en la playa.')}</p>
      <p>Wie? Mit <b>en</b> + Verkehrsmittel: ${V('Voy en avión.')} · ${V('Vamos en tren.')} · ${V('Viajo en coche.')}. Wie lange? ${V('durante dos semanas')} (zwei Wochen lang), ${V('un fin de semana')} (ein Wochenende).</p>` },
    { h: 'ir oder venir?', html: `
      <p>Beide heißen „gehen / kommen“. Es kommt auf die <b>Blickrichtung</b> an:</p>
      ${tab(['Verb', 'Richtung', 'Beispiel'], [
        [V('venir'), 'zu dem Ort hin, wo ich (oder du) bin / sein werde', V('¿Vienes a mi fiesta? · Vengo a tu casa a las ocho.')],
        [V('ir'), 'von mir weg, an einen anderen Ort', V('Voy al cine. · ¿Vas a la playa?')]
      ])}
      <p>Wenn dich jemand ruft, antwortest du auf Spanisch mit <b>ir</b>: ${V('¡Voy!')} oder ${V('Ya voy.')} = Ich komme gleich! Das unterscheidet sich vom Deutschen und ist sehr häufig.</p>
      <p>${V('ir')}: ${V('voy, vas, va, vamos, vais, van')} · ${V('venir')}: ${V('vengo, vienes, viene, venimos, venís, vienen')}</p>` }
  ],
  merke: `<ul>
    <li><b>ir a + Infinitiv</b> = Pläne und nahe Zukunft: voy a viajar, vamos a comer.</li>
    <li>Nur <i>ir</i> wird gebeugt: voy, vas, va, vamos, vais, van. Das zweite Verb bleibt im Infinitiv.</li>
    <li>Verkehrsmittel: <b>en</b> avión / tren / coche. Ort: <b>a</b> (Ziel), <b>en</b> (wo), <b>de</b> (woher).</li>
    <li>Signalwörter: mañana, el próximo año, la semana que viene, este verano.</li>
    <li><b>venir</b> = zum Ort des Sprechers oder Hörers hin, <b>ir</b> = an einen anderen Ort. <b>¡Voy!</b> = Ich komme gleich!</li></ul>`,
  fehler: `<p>Das <b>a</b> wird oft vergessen: <s>${E('Voy viajar.')}</s> → ${E('Voy a viajar.')} Und das zweite Verb darf nicht gebeugt werden: <s>${E('Voy a viajo.')}</s> → ${E('Voy a viajar.')} Außerdem: „Ich fliege <i>mit</i> dem Flugzeug“ heißt ${E('Voy en avión.')}, nicht <s>${E('Voy con avión.')}</s>.</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach Plänen: „¿Qué vas a hacer en las vacaciones?“ („Was wirst du in den Ferien machen?“) – Ihr Kind antwortet mit <i>Voy a …</i>.</li>
    <li>Prüfen: <i>a</i> nach <i>ir</i> darf nicht fehlen, und das zweite Verb steht im Infinitiv.</li></ul>`,
  karten: [
    ['voy a viajar', 'ich werde reisen'], ['vas a comer', 'du wirst essen'], ['vamos a bailar', 'wir werden tanzen'], ['van a nadar', 'sie werden schwimmen'], ['las vacaciones', 'die Ferien'], ['el viaje', 'die Reise'],
    ['la playa', 'der Strand'], ['el mar', 'das Meer'], ['la montaña', 'der Berg'], ['el aeropuerto', 'der Flughafen'], ['la maleta', 'der Koffer'], ['el billete', 'das Ticket'], ['mañana', 'morgen'], ['pasado mañana', 'übermorgen'],
    ['el próximo año', 'nächstes Jahr'], ['la semana que viene', 'nächste Woche'], ['en avión', 'mit dem Flugzeug'], ['venir', 'kommen (zum Sprecher hin)'], ['ir', 'gehen / fahren'], ['¡Voy!', 'Ich komme gleich!']
  ],
  pool: [
    A('Wie sagst du „Ich werde reisen“?', ['Voy a viajar.', 'Voy viajar.', 'Voy a viajo.', 'Viajo a ir.'], 0, 'ir a + Infinitiv.'),
    A('Wie sagst du „Wir werden tanzen“?', ['Vamos a bailar.', 'Vamos bailar.', 'Vamos a bailamos.', 'Bailamos a ir.'], 0, 'nosotros: vamos a + Infinitiv.'),
    A('Welcher Satz ist richtig?', ['Voy en avión.', 'Voy con avión.', 'Voy a avión.', 'Voy por avión.'], 0, 'Verkehrsmittel mit en.'),
    A('Was bedeutet „la semana que viene“?', ['nächste Woche', 'letzte Woche', 'diese Woche', 'jede Woche'], 0, 'que viene = kommend.'),
    A('Wie sagst du „im August“?', ['en agosto', 'a agosto', 'de agosto', 'el agosto'], 0, 'Monat mit en.'),
    A('Was bedeutet „la maleta“?', ['der Koffer', 'das Ticket', 'die Reise', 'der Strand'], 0, 'maleta = Koffer.'),
    L('Mañana yo ___ a visitar el museo. (ir)', ['voy'], 'yo: voy.', 'Setze die Form von ir ein.'),
    L('Mis padres ___ a viajar. (ir)', ['van'], 'ellos: van.', 'Setze die Form von ir ein.'),
    L('Vamos ___ comer pizza.', ['a'], 'ir a + Infinitiv.', 'Welches Wort fehlt?'),
    L('Este verano voy a ___ en el mar. (schwimmen)', ['nadar'], 'nadar = schwimmen.', 'Schreibe den Infinitiv.'),
    L('Tú vas a ___ el pasaporte. (mitnehmen)', ['llevar'], 'llevar = mitnehmen.', 'Schreibe den Infinitiv.'),
    L('Voy ___ avión. (mit dem)', ['en'], 'en avión.', 'Welches Wort fehlt?'),
    Z('Ordne zu: Wo ist man?', ['am Strand', 'am Flughafen', 'im Hotel'], [['tomar el sol', 0], ['la maleta y el billete', 1], ['la habitación', 2]], 'Sonnen am Strand, Koffer und Ticket am Flughafen, Zimmer im Hotel.'),
    Z('Ordne die Person zu.', ['voy', 'vas', 'vamos', 'van'], [['yo', 0], ['tú', 1], ['nosotros', 2], ['ellos', 3]], 'yo voy, tú vas, nosotros vamos, ellos van.'),
    K('Klicke alle Verkehrsmittel an.', 'voy en *avión* y mi hermano va en *tren* y mi padre en *coche*', 'avión, tren und coche sind Verkehrsmittel.'),
    K('Klicke die Wörter an, die auf die Zukunft zeigen.', 'ayer fui al cine pero *mañana* voy a nadar y *pasado* *mañana* voy a viajar', 'mañana und pasado mañana zeigen in die Zukunft, ayer in die Vergangenheit.'),
    S('Ordne die Wörter zu einem Satz.', ['Este', 'verano', 'voy', 'a', 'viajar'], 'Este verano voy a viajar.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mañana', 'vamos', 'a', 'visitar', 'el', 'museo'], 'Mañana vamos a visitar el museo.', true),
    H('Mañana voy a ir a la playa.', 'Du hörst einen Satz. Was hat die Person vor?', ['an den Strand gehen', 'ins Kino gehen', 'zur Schule gehen', 'zu Hause bleiben'], 0, 'playa = Strand.'),
    H('Mis padres van a viajar en avión.', 'Du hörst einen Satz. Wie reisen die Eltern?', ['mit dem Flugzeug', 'mit dem Zug', 'mit dem Auto', 'mit dem Rad'], 0, 'avión = Flugzeug.'),
    H('El próximo año vamos a visitar Madrid.', 'Du hörst einen Satz. Wann wollen sie hin?', ['nächstes Jahr', 'diesen Sommer', 'letztes Jahr', 'morgen'], 0, 'el próximo año = nächstes Jahr.'),
    D('Voy a viajar en avión.', ['Voy a viajar en avión.'], 'Ich werde mit dem Flugzeug reisen.'),
    D('Mañana vamos a la playa.', ['Mañana vamos a la playa.'], 'Morgen gehen wir an den Strand.'),
    A('Du wirst gerufen. Was antwortest du?', ['¡Voy!', '¡Vengo!', '¡Voy aquí!', '¡Voy a!'], 0, 'Auf Spanisch: ¡Voy!'),
    A('Welches Verb passt? „¿___ a mi fiesta?“ (Kommst du)', ['Vienes', 'Vas', 'Vais', 'Vamos'], 0, 'zum Ort des Sprechers hin: venir.'),
    H('¿Vienes a mi fiesta el sábado?', 'Du hörst eine Frage. Was will die Person wissen?', ['ob du am Samstag zur Party kommst', 'wo die Party am Samstag ist', 'wie du heißt', 'wann die Schule beginnt'], 0, 'venir a mi fiesta.'),
    L('¡___ ! (Ich komme gleich!)', ['Voy', 'voy'], 'ir: voy.', 'Setze die Verbform ein.')
  ]
});
