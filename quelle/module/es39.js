/* es39: Reisebericht: Perfecto oder Indefinido?. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es39'), {
  inhalt: [
    { h: 'Vom Urlaub erzählen: Perfecto oder Indefinido?', html: `
      <p>Du hast zwei Vergangenheitsformen kennengelernt: das <b>Perfecto</b> (<i>he comido</i>) und das <b>Indefinido</b> (<i>comí</i>). Welche du nimmst, hängt vom <b>Zeitwort</b> ab.</p>
      ${tab(['Zeitmarker', 'Zeit', 'Beispiel'], [
        [V('hoy, esta mañana, este año, esta semana, todavía no, ya, alguna vez, nunca'), 'Perfecto', V('Este verano he viajado a Italia.')],
        [V('ayer, anoche, el año pasado, la semana pasada, hace dos días, en 2020'), 'Indefinido', V('El año pasado viajé a Italia.')]
      ])}
      <p>Merkhilfe: Ist der Zeitraum <b>noch nicht vorbei</b> (heute, dieses Jahr, schon mal), nimmst du das Perfecto. Ist er <b>vorbei</b> (gestern, letztes Jahr), das Indefinido.</p>` },
    { h: 'Reiseerlebnisse', html: `
      <p>${V('El verano pasado fui a la montaña con mi prima.')} · ${V('Dormimos en una tienda de campaña y vimos una marmota.')} · ${V('Perdí el mapa y caminamos tres horas más.')} · ${V('Lo pasé genial.')} · ${V('Hizo mucho frío por la noche.')} · ${V('Volvimos a casa el domingo.')}</p>
      <p>Die Formen von ${V('ser / ir')}: ${V('fui, fuiste, fue, fuimos, fuisteis, fueron')} – für beide Verben gleich. Aus dem Zusammenhang weißt du, ob „war“ oder „ging“ gemeint ist.</p>` }
  ],
  merke: `<ul>
    <li><b>Perfecto</b>: hoy, este año, esta semana, ya, todavía no, alguna vez, nunca.</li>
    <li><b>Indefinido</b>: ayer, el año pasado, la semana pasada, hace + Zeit, en 2020.</li>
    <li><b>fui, fue, fuimos, fueron</b> = ich war / ich ging (ser / ir).</li></ul>`,
  fehler: `<p>Zeitmarker und Zeit müssen zusammenpassen: <s>${E('Ayer he comido sopa.')}</s> → ${E('Ayer comí sopa.')} · <s>${E('Esta semana comí sopa.')}</s> → ${E('Esta semana he comido sopa.')} <i>ser</i> und <i>ir</i> haben im Indefinido die gleichen Formen (<i>fui</i>); der Zusammenhang zeigt, welches gemeint ist.</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach dem letzten Urlaub: <i>¿Adónde fuiste el año pasado? ¿Qué tiempo hizo?</i> Das Kind benutzt <b>Indefinido</b> (gestern, letztes Jahr).</li>
    <li>Mit <i>hoy / esta semana</i> verwenden Sie das Perfecto (<i>he …</i>).</li></ul>`,
  karten: [
    ['hoy', 'heute (Perfecto)'], ['este año', 'dieses Jahr (Perfecto)'], ['ya', 'schon'], ['todavía no', 'noch nicht'], ['alguna vez', 'schon einmal'], ['ayer', 'gestern (Indefinido)'], ['el año pasado', 'letztes Jahr (Indefinido)'],
    ['hace dos días', 'vor zwei Tagen'], ['fui', 'ich war / ich ging'], ['Lo pasé genial.', 'Es war toll.'], ['anoche', 'gestern Abend / letzte Nacht'], ['esta semana', 'diese Woche']
  ],
  pool: [
    A('Welche Zeit passt? „Ayer ___ a la playa.“', ['fui', 'he ido', 'voy', 'iba'], 0, 'ayer → Indefinido: fui.'),
    A('Welche Zeit passt? „Esta semana ___ mucho.“ (comer)', ['he comido', 'comí', 'comimos', 'como'], 0, 'esta semana → Perfecto.'),
    A('Welche Zeit passt? „El año pasado ___ a Italia.“ (viajar)', ['viajé', 'he viajado', 'viajo', 'viajaba'], 0, 'el año pasado → Indefinido.'),
    A('Was bedeutet „Lo pasé genial“?', ['Es war toll.', 'Ich bin gegangen.', 'Ich habe es verloren.', 'Es war schlecht.'], 0, 'pasarlo bien = sich amüsieren.'),
    L('Ayer ___ al cine. (ir, yo)', ['fui'], 'ir im Indefinido: fui.', 'Setze die Verbform ein.'),
    L('Esta mañana ___ comido. (haber, yo)', ['he'], 'Perfecto: he + Partizip.', 'Welches Wort fehlt?'),
    L('Hace dos días ___ a casa. (volver, yo)', ['volví', 'volvi'], 'volver im Indefinido: volví.', 'Setze die Verbform ein.'),
    Z('Perfecto oder Indefinido?', ['Perfecto', 'Indefinido'], [['hoy', 0], ['esta semana', 0], ['ayer', 1], ['el año pasado', 1]], 'hoy und esta semana: Perfecto, ayer und el año pasado: Indefinido.'),
    K('Klicke alle Zeitmarker für das Indefinido an.', '*ayer* fui al cine y *anoche* dormí bien y *anteayer* viajé a Linz', 'ayer, anoche, anteayer.'),
    K('Klicke alle Zeitmarker für das Perfecto an.', '*hoy* he comido y *nunca* he viajado en tren y *ya* he terminado', 'hoy, nunca, ya.'),
    S('Ordne die Wörter zu einem Satz.', ['El', 'año', 'pasado', 'fui', 'a', 'la', 'playa'], 'El año pasado fui a la playa.', true),
    S('Ordne die Wörter zu einem Satz.', ['Hoy', 'he', 'visto', 'el', 'tiempo', 'en', 'internet'], 'Hoy he visto el tiempo en internet.', true),
    H('El año pasado fui a la playa con mi familia.', 'Du hörst einen Satz. Wann war das?', ['letztes Jahr', 'heute', 'gestern', 'nächstes Jahr'], 0, 'el año pasado.'),
    D('El año pasado fui a la playa.', ['El año pasado fui a la playa.', 'El año pasado, fui a la playa.'], 'Letztes Jahr bin ich an den Strand gefahren.'),
    A('Welche Zeit passt? „¿___ alguna vez un oso?“ (ver, tú)', ['Has visto', 'Viste', 'Ves', 'Veías'], 0, 'alguna vez → Perfecto: has visto.'),
    L('Anoche ___ una tormenta. (ver, nosotros)', ['vimos'], 'anoche → Indefinido: vimos.', 'Setze die Verbform ein.'),
    H('Esta semana he visto dos museos.', 'Du hörst einen Satz. Wann war das?', ['diese Woche', 'letzte Woche', 'gestern', 'letztes Jahr'], 0, 'esta semana = diese Woche.'),
    H('Ayer perdí el mapa.', 'Du hörst einen Satz. Was ist gestern passiert?', ['Die Person hat die Karte verloren.', 'Die Person hat eine Karte gekauft.', 'Die Person hat den Bus verpasst.', 'Die Person hat jemanden getroffen.'], 0, 'perdí el mapa = ich habe die Karte verloren.'),
    D('Todavía no he terminado.', ['Todavía no he terminado.'], 'Ich bin noch nicht fertig.')
  ]
});
