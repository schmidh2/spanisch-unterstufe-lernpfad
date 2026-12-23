/* es14: Wetter, Jahreszeiten, Himmelsrichtungen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es14'), {
  inhalt: [
    { h: 'Das Wetter (el tiempo)', html: `
      <p>Auf die Frage ${V('¿Qué tiempo hace?')} (Wie ist das Wetter?) antwortest du meist mit <b>hace</b> (von ${E('hacer')}) und einem Nomen:</p>
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('Hace sol.'), 'Die Sonne scheint.', V('Hace viento.'), 'Es ist windig.'],
        [V('Hace calor.'), 'Es ist heiß.', V('Hace frío.'), 'Es ist kalt.'],
        [V('Hace buen tiempo.'), 'Das Wetter ist schön.', V('Hace mal tiempo.'), 'Das Wetter ist schlecht.'],
        [V('Llueve.'), 'Es regnet.', V('Nieva.'), 'Es schneit.'],
        [V('Está nublado.'), 'Es ist bewölkt.', V('Hay tormenta.'), 'Es gibt ein Gewitter.'],
        [V('Hay niebla.'), 'Es ist neblig.', V('Hay mucho viento.'), 'Es ist sehr windig.']
      ])}
      <p>${V('llover')} und ${V('nevar')} sind Verben mit Stammwechsel (${E('o → ue')} und ${E('e → ie')}), man benutzt sie nur in der 3. Person: ${V('llueve')}, ${V('nieva')}. Mit <b>mucho</b> verstärkst du: ${V('Hace mucho calor.')}</p>` },
    { h: 'Die Jahreszeiten und das Wetter dazu', html: `
      ${tab(['Jahreszeit', 'Typisches Wetter'], [
        [V('la primavera') + ' (Frühling)', V('Hace buen tiempo y llueve a veces.')],
        [V('el verano') + ' (Sommer)', V('Hace mucho calor.')],
        [V('el otoño') + ' (Herbst)', V('Hace viento y llueve.')],
        [V('el invierno') + ' (Winter)', V('Hace frío y nieva.')]
      ])}
      <p>${V('En verano')} = im Sommer, ${V('en invierno')} = im Winter (ohne Artikel, mit <b>en</b>). Das Wetter heute: ${V('hoy')}, morgen: ${V('mañana')}, gestern: ${V('ayer')}.</p>` },
    { h: 'Himmelsrichtungen', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el norte'), 'Norden', V('el sur'), 'Süden'],
        [V('el este'), 'Osten', V('el oeste'), 'Westen'],
        [V('el noreste'), 'Nordosten', V('el suroeste'), 'Südwesten'],
        [V('en el norte de España'), 'im Norden Spaniens', V('al sur de Madrid'), 'südlich von Madrid']
      ])}
      <p>${V('En el norte llueve mucho.')} · ${V('En el sur hace calor.')} · ${V('Galicia está en el noroeste.')} · ${V('Andalucía está en el sur de España.')}</p>` },
    { h: 'Der Wetterbericht', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Hoy hace sol en todo el país.'), 'Heute scheint überall die Sonne.'], [V('Hoy hay nubes y viento.'), 'Heute gibt es Wolken und Wind.'], [V('Las temperaturas bajan.'), 'Die Temperaturen sinken.'],
        [V('Va a llover por la tarde.'), 'Am Nachmittag wird es regnen.'], [V('Hay tormentas en el norte.'), 'Im Norden gibt es Gewitter.'], [V('Hace diez grados.'), 'Es hat zehn Grad.'], [V('La máxima es de veinte grados.'), 'Die Höchsttemperatur ist 20 Grad.']
      ])}
      <p>Du kennst: ${V('hace sol')}, ${V('hace viento')}, ${V('hace calor')}, ${V('hace frío')}, ${V('llueve')}, ${V('nieva')}. Dazu: ${V('hay niebla')} (Nebel), ${V('hay nubes')} (Wolken), ${V('está nublado')} (bewölkt), ${V('está despejado')} (wolkenlos).</p>` },
    { h: 'ser, estar, hay: die drei im Vergleich', html: `
      <p>Jetzt kennst du drei wichtige Verben für „sein / es gibt“. So wählst du richtig:</p>
      ${tab(['Verb', 'Wann?', 'Beispiel'], [
        [V('ser'), 'Wesen, Eigenschaft, Herkunft, Beruf, Uhrzeit, Datum', V('Soy alto.') + '<br>' + V('Es de Madrid.') + '<br>' + V('Son las ocho.')],
        [V('estar'), 'Befinden, Ort (von etwas Bestimmtem), vorübergehender Zustand', V('Estoy cansado.') + '<br>' + V('El libro está en la mesa.') + '<br>' + V('Está nublado.')],
        [V('hay'), 'Es gibt (mit un / una / Zahl, ohne el / la)', V('Hay un parque cerca.') + '<br>' + V('Hay dos gatos.')]
      ])}
      <p>Beim Wetter beschreibt <b>hacer</b> die Bedingung (${E('hace calor')}), <b>estar</b> den Himmel (${E('está nublado')}) und <b>hay</b> das Ereignis (${E('hay tormenta')}).</p>` }
  ],
  merke: `<ul>
    <li>Wetter: <b>Hace sol / calor / frío / viento / buen tiempo / mal tiempo.</b> · <b>Llueve. Nieva.</b> · <b>Está nublado.</b> · <b>Hay tormenta / niebla.</b></li>
    <li>„Sehr“ beim Wetter: <b>mucho</b> (hace mucho calor, hace mucho frío).</li>
    <li><b>ser</b> = Eigenschaft, <b>estar</b> = Befinden/Ort, <b>hay</b> = es gibt.</li>
    <li>Jahreszeit: <b>en verano, en invierno, en primavera, en otoño</b>.</li>
    <li>Himmelsrichtungen: <b>el norte, el sur, el este, el oeste</b>. <b>está nublado</b> = bewölkt, <b>está despejado</b> = wolkenlos, <b>hay niebla</b> = neblig.</li></ul>`,
  fehler: `<p>Auf Deutsch sagt man „es ist heiß“, also wird oft <s>${E('Es calor.')}</s> geschrieben. Richtig ist ${E('Hace calor.')} Wenn <i>du</i> heiß hast (ein Gefühl), sagst du ${E('Tengo calor.')}, nicht <s>${E('Estoy calor.')}</s> oder <s>${E('Soy calor.')}</s>. Beim Wetter wird also weder <i>ser</i> noch <i>estar</i> benutzt, sondern <i>hacer</i>.</p>`,
  eltern: `<ul>
    <li>Gesprächsanlass für jeden Tag: „¿Qué tiempo hace hoy?“ Ihr Kind antwortet: „Hace sol / Llueve / Hace frío.“</li>
    <li>Die Unterscheidung <i>ser / estar / hay</i> ist ein Grundstein für die nächsten Jahre. Die kurze Tabelle im Kapitel ist als Merkhilfe gedacht.</li></ul>`,
  karten: [
    ['¿Qué tiempo hace?', 'Wie ist das Wetter?'], ['Hace sol.', 'Die Sonne scheint.'], ['Hace calor.', 'Es ist heiß.'], ['Hace frío.', 'Es ist kalt.'], ['Hace viento.', 'Es ist windig.'], ['Llueve.', 'Es regnet.'],
    ['Nieva.', 'Es schneit.'], ['Está nublado.', 'Es ist bewölkt.'], ['Hay tormenta.', 'Es gibt ein Gewitter.'], ['la primavera', 'der Frühling'], ['el verano', 'der Sommer'], ['el otoño', 'der Herbst'], ['el invierno', 'der Winter'],
    ['Tengo calor.', 'Mir ist heiß.'], ['Tengo frío.', 'Mir ist kalt.'], ['ayer', 'gestern'], ['mañana', 'morgen'], ['el norte', 'der Norden'], ['el sur', 'der Süden'], ['el este', 'der Osten'], ['el oeste', 'der Westen'],
    ['hay niebla', 'es ist neblig'], ['está nublado', 'es ist bewölkt'], ['está despejado', 'es ist wolkenlos'], ['las temperaturas bajan', 'die Temperaturen sinken'], ['la tormenta', 'das Gewitter'],
    ['hace diez grados', 'es hat zehn Grad']
  ],
  pool: [
    A('Wie sagst du „Es ist heiß“ (Wetter)?', ['Hace calor.', 'Es calor.', 'Está calor.', 'Hay calor.'], 0, 'Wetter mit hacer.'),
    A('Wie sagst du „Mir ist kalt“?', ['Tengo frío.', 'Soy frío.', 'Hace frío.', 'Estoy frío.'], 0, 'Gefühle mit tener.'),
    A('Was bedeutet „Está nublado“?', ['Es ist bewölkt.', 'Es regnet.', 'Es ist neblig.', 'Die Sonne scheint.'], 0, 'nublado = bewölkt.'),
    A('Welcher Satz ist richtig?', ['En invierno nieva.', 'En el invierno es nieve.', 'En invierno hay nieva.'], 0, 'nevar: nieva.'),
    A('Welches Verb passt? „___ un parque cerca.“', ['Hay', 'Es', 'Está', 'Hace'], 0, 'Es gibt: hay.'),
    A('Welches Verb passt? „Mi casa ___ en el centro.“', ['está', 'es', 'hay', 'hace'], 0, 'Der Ort eines bestimmten Dings: estar.'),
    L('___ sol hoy. (Die Sonne scheint.)', ['hace'], 'Hace sol.', 'Setze hace / hay / está ein.'),
    L('Hoy ___ mucho. (es regnet)', ['llueve'], 'llueve = es regnet.', 'Setze das Verb ein.'),
    L('___ nublado. (Es ist bewölkt.)', ['está', 'esta'], 'Está nublado.', 'Setze hace / hay / está ein.'),
    L('___ tormenta esta tarde. (Es gibt ein Gewitter.)', ['hay'], 'Hay tormenta.', 'Setze hace / hay / está ein.'),
    L('En ___ hace calor. (Sommer)', ['verano'], 'verano = Sommer.', 'Schreibe die Jahreszeit.'),
    L('En ___ nieva mucho. (Winter)', ['invierno'], 'invierno = Winter.', 'Schreibe die Jahreszeit.'),
    Z('Welche Jahreszeit passt?', ['la primavera', 'el verano', 'el otoño', 'el invierno'], [['Hace mucho calor.', 1], ['Nieva.', 3], ['Hace viento y llueve.', 2], ['Hace buen tiempo y florecen las flores.', 0]], 'Hitze = Sommer, Schnee = Winter, Wind und Regen = Herbst, schönes Wetter = Frühling.'),
    Z('Ordne das Wetter zu.', ['Sonne', 'Regen', 'Schnee', 'Wind'], [['hace sol', 0], ['llueve', 1], ['nieva', 2], ['hace viento', 3]], 'sol = Sonne, llueve = Regen, nieva = Schnee, viento = Wind.'),
    K('Klicke alle Wetterwörter an.', 'hoy *llueve* y *hace* *frío* y *nieva* en la montaña', 'llueve, hace, frío und nieva gehören zum Wetter.'),
    K('Klicke alle Jahreszeiten an.', 'en *verano* hace calor y en *invierno* nieva y en la clase hay veinte alumnos', 'verano und invierno sind Jahreszeiten.'),
    S('Ordne die Wörter zu einem Satz.', ['Hoy', 'hace', 'mucho', 'calor'], 'Hoy hace mucho calor.', true),
    S('Ordne die Wörter zu einem Satz.', ['En', 'invierno', 'hace', 'frío'], 'En invierno hace frío.', true),
    H('Hoy llueve y hace viento.', 'Du hörst einen Satz. Wie ist das Wetter?', ['Regen und Wind', 'Sonne und Hitze', 'Schnee und Kälte', 'Nebel'], 0, 'llueve = es regnet, viento = Wind.'),
    H('En verano hace mucho calor.', 'Du hörst einen Satz. Welche Jahreszeit ist gemeint?', ['Sommer', 'Winter', 'Herbst', 'Frühling'], 0, 'verano = Sommer.'),
    H('Mañana hay tormenta.', 'Du hörst einen Satz. Was gibt es morgen?', ['ein Gewitter', 'viel Schnee', 'Sonne', 'Nebel'], 0, 'tormenta = Gewitter.'),
    D('Hoy hace buen tiempo.', ['Hoy hace buen tiempo.'], 'Heute ist schönes Wetter.'),
    D('En invierno nieva mucho.', ['En invierno nieva mucho.'], 'Im Winter schneit es viel.'),
    A('Welches Wort ist der Herbst?', ['el otoño', 'el verano', 'la primavera', 'el invierno'], 0, 'otoño = Herbst.'),
    L('En ___ hace mucho calor. (Sommer)', ['verano'], 'el verano.', 'Schreibe das Wort.'),
    Z('Ordne die Jahreszeit zu.', ['Frühling', 'Sommer', 'Herbst', 'Winter'], [['la primavera', 0], ['el verano', 1], ['el otoño', 2], ['el invierno', 3]], 'primavera = Frühling, verano = Sommer, otoño = Herbst, invierno = Winter.'),
    K('Klicke alle Jahreszeiten an.', 'en *verano* hace calor y en *invierno* hace frío y en *otoño* llueve', 'verano, invierno, otoño.'),
    A('Wie heißt „der Westen“?', ['el oeste', 'el este', 'el sur', 'el norte'], 0, 'oeste = Westen.'),
    A('Wie sagst du „im Norden Spaniens“?', ['en el norte de España', 'en el norte España', 'al norte en España', 'en norte de España'], 0, 'en el norte de + Land.'),
    A('Was bedeutet „está nublado“?', ['es ist bewölkt', 'es ist heiß', 'es regnet', 'es ist kalt'], 0, 'nublado = bewölkt.'),
    L('En el ___ llueve mucho. (Norden)', ['norte'], 'el norte.', 'Schreibe das Wort.'),
    L('Hoy hace mucho ___ . (Wind)', ['viento'], 'hace viento.', 'Schreibe das Wort.'),
    Z('Ordne die Himmelsrichtung zu.', ['Norden', 'Süden', 'Osten', 'Westen'], [['el norte', 0], ['el sur', 1], ['el este', 2], ['el oeste', 3]], 'norte = Norden, sur = Süden, este = Osten, oeste = Westen.'),
    H('Mañana va a llover en el norte.', 'Du hörst eine Wettermeldung. Wo regnet es?', ['im Norden', 'im Süden', 'im Westen', 'im Osten'], 0, 'norte = Norden.'),
    H('Hoy hay niebla y hace frío.', 'Du hörst einen Satz. Wie ist das Wetter?', ['neblig und kalt', 'sonnig und heiß', 'windig und warm', 'regnerisch'], 0, 'niebla = Nebel.'),
    D('Hoy hace mucho calor.', ['Hoy hace mucho calor.'], 'Heute ist es sehr heiß.')
  ]
});
