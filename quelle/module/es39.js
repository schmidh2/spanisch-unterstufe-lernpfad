/* Kapitel 39 (Lektion 9): ¿Qué tiempo hace? / Volver al pasado – Himmelsrichtungen, Wetterbericht, Reiseerlebnisse, Zeitmarker für Perfecto und Indefinido. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es39'), {
  inhalt: [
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
        [V('Mañana habrá sol en todo el país.'), 'Morgen scheint überall die Sonne.'], [V('Hoy hay nubes y viento.'), 'Heute gibt es Wolken und Wind.'], [V('Las temperaturas bajan.'), 'Die Temperaturen sinken.'],
        [V('Va a llover por la tarde.'), 'Am Nachmittag wird es regnen.'], [V('Hay tormentas en el norte.'), 'Im Norden gibt es Gewitter.'], [V('Hace diez grados.'), 'Es hat zehn Grad.'], [V('La máxima es de veinte grados.'), 'Die Höchsttemperatur ist 20 Grad.']
      ])}
      <p>Du kennst: ${V('hace sol')}, ${V('hace viento')}, ${V('hace calor')}, ${V('hace frío')}, ${V('llueve')}, ${V('nieva')}. Dazu: ${V('hay niebla')} (Nebel), ${V('hay nubes')} (Wolken), ${V('está nublado')} (bewölkt), ${V('está despejado')} (wolkenlos).</p>` },
    { h: 'Vom Urlaub erzählen: Perfecto oder Indefinido?', html: `
      <p>Du hast zwei Vergangenheitsformen kennengelernt: das <b>Perfecto</b> (<i>he comido</i>) und das <b>Indefinido</b> (<i>comí</i>). Welche du nimmst, hängt vom <b>Zeitwort</b> ab.</p>
      ${tab(['Zeitmarker', 'Zeit', 'Beispiel'], [
        [V('hoy, esta mañana, este año, esta semana, todavía no, ya, alguna vez, nunca'), 'Perfecto', V('Este verano he viajado a Italia.')],
        [V('ayer, anoche, el año pasado, la semana pasada, hace dos días, en 2020'), 'Indefinido', V('El año pasado viajé a Italia.')]
      ])}
      <p>Merkhilfe: Ist der Zeitraum <b>noch nicht vorbei</b> (heute, dieses Jahr, schon mal), nimmst du das Perfecto. Ist er <b>vorbei</b> (gestern, letztes Jahr), das Indefinido.</p>` },
    { h: 'Reiseerlebnisse', html: `
      <p>${V('El año pasado fui a la playa con mi familia.')} · ${V('Nadamos en el mar y comimos paella.')} · ${V('Visité un museo y compré un recuerdo.')} · ${V('Lo pasé genial.')} · ${V('Hizo mucho calor.')} · ${V('Volvimos a casa el domingo.')}</p>
      <p>Die Formen von ${V('ser / ir')}: ${V('fui, fuiste, fue, fuimos, fuisteis, fueron')} – für beide Verben gleich. Aus dem Zusammenhang weißt du, ob „war“ oder „ging“ gemeint ist.</p>` }
  ],
  merke: `<ul>
    <li><b>el norte, el sur, el este, el oeste</b>. <b>en el norte de España</b> · <b>al sur de …</b></li>
    <li>Wetterbericht: <b>hay nubes / niebla / viento · está nublado / despejado · las temperaturas bajan · va a llover</b>.</li>
    <li><b>Perfecto</b>: hoy, este año, esta semana, ya, todavía no, alguna vez, nunca.</li>
    <li><b>Indefinido</b>: ayer, el año pasado, la semana pasada, hace + Zeit, en 2020.</li>
    <li><b>fui, fue, fuimos, fueron</b> = ich war / ich ging (ser / ir).</li></ul>`,
  fehler: `<p>Zeitmarker und Zeit müssen zusammenpassen: <s>${E('Ayer he comido paella.')}</s> → ${E('Ayer comí paella.')} · <s>${E('Esta semana comí paella.')}</s> → ${E('Esta semana he comido paella.')} <i>ser</i> und <i>ir</i> haben im Indefinido die gleichen Formen (<i>fui</i>); der Zusammenhang zeigt, welches gemeint ist.</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach dem letzten Urlaub: <i>¿Adónde fuiste el año pasado? ¿Qué tiempo hizo?</i> Das Kind benutzt <b>Indefinido</b> (gestern, letztes Jahr).</li>
    <li>Mit <i>hoy / esta semana</i> verwenden Sie das Perfecto (<i>he …</i>).</li></ul>`,
  karten: [
    ['el norte', 'der Norden'], ['el sur', 'der Süden'], ['el este', 'der Osten'], ['el oeste', 'der Westen'], ['hay niebla', 'es ist neblig'], ['está nublado', 'es ist bewölkt'], ['está despejado', 'es ist wolkenlos'], ['las temperaturas bajan', 'die Temperaturen sinken'], ['la tormenta', 'das Gewitter'], ['hace diez grados', 'es hat zehn Grad'],
    ['hoy', 'heute (Perfecto)'], ['este año', 'dieses Jahr (Perfecto)'], ['ya', 'schon'], ['todavía no', 'noch nicht'], ['alguna vez', 'schon einmal'], ['ayer', 'gestern (Indefinido)'], ['el año pasado', 'letztes Jahr (Indefinido)'], ['hace dos días', 'vor zwei Tagen'], ['fui', 'ich war / ich ging'], ['Lo pasé genial.', 'Es war toll.']
  ],
  pool: [
    A('Wie heißt „der Westen“?', ['el oeste', 'el este', 'el sur', 'el norte'], 0, 'oeste = Westen.'),
    A('Wie sagst du „im Norden Spaniens“?', ['en el norte de España', 'en el norte España', 'al norte en España', 'en norte de España'], 0, 'en el norte de + Land.'),
    A('Welche Zeit passt? „Ayer ___ a la playa.“', ['fui', 'he ido', 'voy', 'iba'], 0, 'ayer → Indefinido: fui.'),
    A('Welche Zeit passt? „Esta semana ___ mucho.“ (comer)', ['he comido', 'comí', 'comimos', 'como'], 0, 'esta semana → Perfecto.'),
    A('Welche Zeit passt? „El año pasado ___ a Italia.“ (viajar)', ['viajé', 'he viajado', 'viajo', 'viajaba'], 0, 'el año pasado → Indefinido.'),
    A('Was bedeutet „está nublado“?', ['es ist bewölkt', 'es ist heiß', 'es regnet', 'es ist kalt'], 0, 'nublado = bewölkt.'),
    A('Was bedeutet „Lo pasé genial“?', ['Es war toll.', 'Ich bin gegangen.', 'Ich habe es verloren.', 'Es war schlecht.'], 0, 'pasarlo bien = sich amüsieren.'),
    L('En el ___ llueve mucho. (Norden)', ['norte'], 'el norte.', 'Schreibe das Wort.'),
    L('Ayer ___ al cine. (ir, yo)', ['fui'], 'ir im Indefinido: fui.', 'Setze die Verbform ein.'),
    L('Esta mañana ___ comido. (haber, yo)', ['he'], 'Perfecto: he + Partizip.', 'Welches Wort fehlt?'),
    L('Hace dos días ___ a casa. (volver, yo)', ['volví', 'volvi'], 'volver im Indefinido: volví.', 'Setze die Verbform ein.'),
    L('Hoy hace mucho ___ . (Wind)', ['viento'], 'hace viento.', 'Schreibe das Wort.'),
    Z('Perfecto oder Indefinido?', ['Perfecto', 'Indefinido'], [['hoy', 0], ['esta semana', 0], ['ayer', 1], ['el año pasado', 1]], 'hoy und esta semana: Perfecto, ayer und el año pasado: Indefinido.'),
    Z('Ordne die Himmelsrichtung zu.', ['Norden', 'Süden', 'Osten', 'Westen'], [['el norte', 0], ['el sur', 1], ['el este', 2], ['el oeste', 3]], 'norte = Norden, sur = Süden, este = Osten, oeste = Westen.'),
    K('Klicke alle Zeitmarker für das Indefinido an.', '*ayer* fui al cine y *anoche* dormí bien y *anteayer* viajé a Cádiz', 'ayer, anoche, anteayer.'),
    K('Klicke alle Zeitmarker für das Perfecto an.', '*hoy* he comido y *nunca* he viajado en tren y *ya* he terminado', 'hoy, nunca, ya.'),
    S('Ordne die Wörter zu einem Satz.', ['El', 'año', 'pasado', 'fui', 'a', 'la', 'playa'], 'El año pasado fui a la playa.', true),
    S('Ordne die Wörter zu einem Satz.', ['Hoy', 'he', 'visto', 'el', 'tiempo', 'en', 'internet'], 'Hoy he visto el tiempo en internet.', true),
    H('Mañana va a llover en el norte.', 'Du hörst eine Wettermeldung. Wo regnet es?', ['im Norden', 'im Süden', 'im Westen', 'im Osten'], 0, 'norte = Norden.'),
    H('El año pasado fui a la playa con mi familia.', 'Du hörst einen Satz. Wann war das?', ['letztes Jahr', 'heute', 'gestern', 'nächstes Jahr'], 0, 'el año pasado.'),
    H('Hoy hay niebla y hace frío.', 'Du hörst einen Satz. Wie ist das Wetter?', ['neblig und kalt', 'sonnig und heiß', 'windig und warm', 'regnerisch'], 0, 'niebla = Nebel.'),
    D('El año pasado fui a la playa.', ['El año pasado fui a la playa.', 'El año pasado, fui a la playa.'], 'Letztes Jahr bin ich an den Strand gefahren.'),
    D('Hoy hace mucho calor.', ['Hoy hace mucho calor.'], 'Heute ist es sehr heiß.')
  ]
});
