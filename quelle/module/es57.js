/* Kapitel 57 (Band 2, Unidad 7): Ya había salido – pretérito pluscuamperfecto. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es57'), {
  inhalt: [
    { h: 'Was war vorher? Das Plusquamperfekt', html: `
      <p>Mit dem <b>pluscuamperfecto</b> sagst du, dass etwas <b>schon vorher</b> passiert war, bevor etwas anderes geschah.</p>
      <p>Bildung: <b>haber im Imperfecto</b> + <b>Partizip</b> (das kennst du vom Perfecto: <i>he hablado</i>).</p>
      ${tab(['Person', 'haber (Imperfecto)', 'Beispiel'], [
        ['yo', V('había'), V('había comido')], ['tú', V('habías'), V('habías comido')], ['él / ella / usted', V('había'), V('había comido')],
        ['nosotros', V('habíamos'), V('habíamos comido')], ['vosotros', V('habíais'), V('habíais comido')], ['ellos / ellas / ustedes', V('habían'), V('habían comido')]
      ])}
      <p>Die Partizipien sind dieselben wie im Perfecto, auch die unregelmäßigen: <i>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto</i>.</p>` },
    { h: 'Wann benutzt du es?', html: `
      <p>Immer wenn zwei Dinge in der Vergangenheit geschehen und das eine <b>zuerst</b> war:</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Cuando llegué, mis amigos ya habían salido.'), 'Als ich ankam, waren meine Freunde schon weggegangen.'],
        [V('No pude entrar porque había perdido la llave.'), 'Ich konnte nicht hinein, weil ich den Schlüssel verloren hatte.'],
        [V('Ya había cenado cuando llamaste.'), 'Ich hatte schon gegessen, als du angerufen hast.'],
        [V('Nunca había visto el mar.'), 'Ich hatte nie das Meer gesehen.']
      ])}
      <p>Hilfswörter: ${V('ya')} (schon), ${V('todavía no')} (noch nicht), ${V('antes de')} (vor), ${V('después de')} (nach), ${V('cuando')} (als), ${V('nunca')} (nie), ${V('por primera vez')} (zum ersten Mal)</p>` },
    { h: 'Plusquamperfekt oder Indefinido?', html: `
      <p>Das <b>Indefinido</b> erzählt die Ereignisse der Reihe nach. Das <b>Plusquamperfekt</b> schaut einen Schritt weiter zurück:</p>
      <p class="es">${V('Ayer llegué a casa a las ocho. Mi hermano ya había cenado y mis padres habían salido.')}</p>
      <p><i>llegué</i> ist das Hauptereignis. <i>había cenado, habían salido</i> war <b>vorher</b> schon passiert.</p>` }
  ],
  merke: `<ul>
    <li>Plusquamperfekt = <b>había / habías / había / habíamos / habíais / habían + Partizip</b>.</li>
    <li>Es erzählt, was <b>vorher</b> passiert war: <b>Cuando llegué, ya habían salido.</b></li>
    <li>Partizipien wie im Perfecto: <b>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto</b>.</li>
    <li>Signalwörter: <b>ya, todavía no, antes de, nunca, por primera vez</b>.</li></ul>`,
  fehler: `<p><s>${E('Cuando llegué, mis amigos ya salieron.')}</s> → ${E('Cuando llegué, mis amigos ya habían salido.')} Wenn die Handlung <b>vor</b> der anderen lag, brauchst du das Plusquamperfekt. Und: <i>había</i> und <i>habías</i> haben denselben Stamm wie im Imperfecto, nicht mit dem Perfecto (<i>he, has</i>) verwechseln.</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach dem gestrigen Tag: <i>¿Qué habías hecho antes de cenar?</i> – <i>Ya había hecho los deberes.</i></li>
    <li>Fragen Sie: <i>¿Habías estado alguna vez en … antes?</i> – <i>No, nunca había estado.</i></li></ul>`,
  karten: [
    ['había comido', 'ich hatte gegessen'], ['habías visto', 'du hattest gesehen'], ['había salido', 'er / sie hatte das Haus verlassen'], ['habíamos hecho', 'wir hatten gemacht'], ['habíais dicho', 'ihr hattet gesagt'],
    ['habían escrito', 'sie hatten geschrieben'], ['ya', 'schon'], ['todavía no', 'noch nicht'], ['antes de', 'vor'], ['después de', 'nach'], ['por primera vez', 'zum ersten Mal'], ['nunca había visto', 'ich hatte nie gesehen'],
    ['Ya había cenado.', 'Ich hatte schon gegessen.'], ['Ya habían salido.', 'Sie waren schon weggegangen.'], ['había perdido', 'ich hatte verloren']
  ],
  pool: [
    A('Wie bildest du „Ich hatte gegessen“?', ['había comido', 'he comido', 'comí', 'comía'], 0, 'había + Partizip.'),
    A('Wie bildest du „Wir hatten gemacht“?', ['habíamos hecho', 'hemos hecho', 'hacíamos', 'hicimos'], 0, 'habíamos + hecho.'),
    A('Wie bildest du „Sie hatten geschrieben“?', ['habían escrito', 'han escrito', 'escribían', 'escribieron'], 0, 'habían + escrito.'),
    A('Wann nimmst du das Plusquamperfekt?', ['Wenn etwas vor einem anderen Ereignis geschah', 'Wenn etwas heute passiert', 'Wenn etwas immer passiert', 'Wenn etwas bald passiert'], 0, 'Plusquamperfekt = vorzeitig.'),
    A('Was bedeutet „Nunca había visto el mar“?', ['Ich hatte nie das Meer gesehen.', 'Ich sehe nie das Meer.', 'Ich werde das Meer nie sehen.', 'Ich habe das Meer nie gesehen.'], 0, 'nunca había visto = hatte nie gesehen.'),
    A('Welche Form passt? „Cuando llegué, ya ___ salido.“ (sie)', ['habían', 'han', 'habrán', 'habían de'], 0, 'ellos habían salido.'),
    A('Welche Form passt? „No pude entrar porque ___ perdido la llave.“ (ich)', ['había', 'he', 'habré', 'habría'], 0, 'yo había perdido.'),
    A('Wie heißt das Partizip von „ver“?', ['visto', 'veído', 'vido', 'vista'], 0, 'ver → visto.'),
    L('Ya ___ cenado cuando llamaste. (haber, ich, Imperfecto)', ['había'], 'yo había.', 'Setze die Verbform ein.'),
    L('Tú ya ___ llegado. (haber, Imperfecto)', ['habías'], 'tú habías.', 'Setze die Verbform ein.'),
    L('Nosotros ___ hecho los deberes. (haber, Imperfecto)', ['habíamos', 'habiamos'], 'nosotros habíamos.', 'Setze die Verbform ein.'),
    L('Mis padres ya habían ___ . (salir, Partizip)', ['salido'], 'salir → salido.', 'Setze die Verbform ein.'),
    L('Yo había ___ la puerta. (abrir, Partizip)', ['abierto'], 'abrir → abierto.', 'Setze die Verbform ein.'),
    L('Ella había ___ una carta. (escribir, Partizip)', ['escrito'], 'escribir → escrito.', 'Setze die Verbform ein.'),
    Z('Was war zuerst? Ordne zu.', ['zuerst (Plusquamperfekt)', 'danach (Indefinido)'], [['Ya había cenado', 0], ['llegué a casa', 1], ['habían salido', 0], ['llamó mi amiga', 1]], 'Plusquamperfekt = vorher, Indefinido = Hauptereignis.'),
    Z('Welche Form gehört zu welcher Person?', ['yo', 'nosotros', 'ellos'], [['había visto', 0], ['habíamos visto', 1], ['habían visto', 2], ['había hecho', 0]], 'había (yo / él), habíamos (nosotros), habían (ellos).'),
    K('Klicke das Hilfsverb an.', 'Ellos ya *habían* salido cuando llegué', 'habían ist das Hilfsverb.'),
    K('Klicke die Partizipien an.', 'Mi hermano ya había *comido* y mis padres habían *salido*', 'comido und salido sind die Partizipien.'),
    S('Ordne die Wörter zu einem Satz.', ['Ya', 'había', 'cenado', 'cuando', 'llamaste'], 'Ya había cenado cuando llamaste.', true),
    S('Ordne die Wörter zu einem Satz.', ['Nunca', 'había', 'visto', 'el', 'mar'], 'Nunca había visto el mar.', true),
    H('Cuando llegué, mis amigos ya habían salido.', 'Du hörst einen Satz. Wer war schon weg?', ['die Freunde', 'die Eltern', 'der Bruder', 'die Lehrerin'], 0, 'amigos.'),
    H('No pude entrar porque había perdido la llave.', 'Du hörst einen Satz. Warum konnte die Person nicht hinein?', ['Sie hatte den Schlüssel verloren.', 'Die Tür war kaputt.', 'Es war zu spät.', 'Es war niemand zu Hause.'], 0, 'perdido la llave = Schlüssel verloren.'),
    H('Ya había cenado cuando llamaste.', 'Du hörst einen Satz. Was war schon passiert?', ['Die Person hatte gegessen.', 'Die Person hatte gearbeitet.', 'Die Person war schon im Bett.', 'Die Person hatte telefoniert.'], 0, 'cenar = zu Abend essen.'),
    D('Ya había cenado.', ['Ya había cenado.', 'Ya habia cenado.'], 'Ich hatte schon zu Abend gegessen.'),
    D('Nunca había visto el mar.', ['Nunca había visto el mar.', 'Nunca habia visto el mar.'], 'Ich hatte nie das Meer gesehen.')
  ]
});
