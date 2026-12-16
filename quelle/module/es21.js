/* Kapitel 21: Cuando era niño – pretérito imperfecto. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es21'), {
  inhalt: [
    { h: 'Wofür braucht man das Imperfecto?', html: `
      <p>Das <b>pretérito imperfecto</b> beschreibt in der Vergangenheit, <b>wie etwas war</b> und was man <b>früher regelmäßig tat</b>. Anfang und Ende sind nicht wichtig:</p>
      <p>${V('Cuando era niño, vivía en un pueblo.')} (Als ich Kind war, wohnte ich in einem Dorf.) · ${V('Mi abuela siempre cocinaba los domingos.')} (… kochte immer sonntags.) · ${V('Hacía mucho calor.')} (Es war sehr heiß.)</p>
      <p>Signalwörter: ${V('siempre')} (immer), ${V('a menudo')} (oft), ${V('todos los días')} (jeden Tag), ${V('de niño / de pequeño')} (als Kind), ${V('antes')} (früher), ${V('cada verano')} (jeden Sommer).</p>` },
    { h: 'Die Formen (regelmäßig)', html: `
      ${tab(['Person', '-ar: hablar', '-er: comer', '-ir: vivir'], [
        ['yo', V('hablaba'), V('comía'), V('vivía')],
        ['tú', V('hablabas'), V('comías'), V('vivías')],
        ['él / ella / usted', V('hablaba'), V('comía'), V('vivía')],
        ['nosotros', V('hablábamos'), V('comíamos'), V('vivíamos')],
        ['vosotros', V('hablabais'), V('comíais'), V('vivíais')],
        ['ellos / ellas / ustedes', V('hablaban'), V('comían'), V('vivían')]
      ])}
      <p><b>-er</b> und <b>-ir</b> haben im Imperfecto die gleichen Endungen. Bei <b>yo</b> und <b>él</b> ist die Form <b>gleich</b>, man erkennt die Person am Satz oder am Pronomen.</p>` },
    { h: 'Nur drei Unregelmäßige: ser, ir, ver', html: `
      ${tab(['Person', 'ser', 'ir', 'ver'], [
        ['yo', V('era'), V('iba'), V('veía')],
        ['tú', V('eras'), V('ibas'), V('veías')],
        ['él / ella', V('era'), V('iba'), V('veía')],
        ['nosotros', V('éramos'), V('íbamos'), V('veíamos')],
        ['vosotros', V('erais'), V('ibais'), V('veíais')],
        ['ellos / ellas', V('eran'), V('iban'), V('veían')]
      ])}
      <p>${V('Cuando era pequeño, iba a la playa cada verano.')} · ${V('Mis padres eran jóvenes.')} · ${V('Veíamos la tele por la noche.')} Alle anderen Verben sind regelmäßig, auch die mit Stammwechsel: ${V('podía')}, ${V('quería')}, ${V('dormía')}.</p>` },
    { h: 'Beschreiben und Uhrzeit in der Vergangenheit', html: `
      <p>Wie jemand oder etwas <b>war</b>: ${V('Mi abuelo era alto y simpático.')} · ${V('La casa tenía un jardín grande.')} Alter und Uhrzeit: ${V('Tenía diez años.')} · ${V('Eran las ocho.')} · ${V('Era la una.')} (<i>ser</i> im Imperfecto bei der Uhrzeit.)</p>` }
  ],
  merke: `<ul>
    <li>Imperfecto: <b>-aba, -abas, -aba, -ábamos, -abais, -aban</b> (-ar) und <b>-ía, -ías, -ía, -íamos, -íais, -ían</b> (-er/-ir).</li>
    <li>Unregelmäßig sind nur <b>ser</b> (era), <b>ir</b> (iba), <b>ver</b> (veía).</li>
    <li>Wofür? Beschreibung in der Vergangenheit, Gewohnheit, „früher immer“, Alter, Uhrzeit.</li>
    <li>Signalwörter: siempre, a menudo, todos los días, de niño, antes, cada verano.</li></ul>`,
  fehler: `<p>Die Akzente bei <b>-er/-ir</b> werden oft vergessen: <s>${E('comia')}</s> → ${E('comía')}. Bei <b>nosotros</b> sitzt der Akzent bei -ar auf der drittletzten Silbe: ${E('hablábamos')}. Außerdem: <s>${E('Yo soy pequeño cuando')}</s> → ${E('Cuando era pequeño')}. Beim Erzählen in der Vergangenheit muss <i>ser</i> auch in der Vergangenheit stehen.</p>`,
  eltern: `<ul>
    <li>Das Imperfecto ist „die Zeit für früher“ (<i>antes, siempre, de niño</i>). Üben Sie: „Erzähle, wie dein Leben im Kindergarten war“ – mit <i>era, iba, jugaba, vivía</i>.</li>
    <li>Nur drei unregelmäßige Verben: <i>ser, ir, ver</i> – das lässt sich gut abfragen.</li></ul>`,
  karten: [
    ['hablaba', 'ich sprach (immer), er/sie sprach'], ['comía', 'ich aß (früher)'], ['vivíamos', 'wir wohnten'], ['jugaban', 'sie spielten'],
    ['era', 'ich war / er war'], ['eras', 'du warst'], ['éramos', 'wir waren'], ['iba', 'ich ging (früher)'], ['íbamos', 'wir gingen'], ['veía', 'ich sah (früher)'],
    ['siempre', 'immer'], ['a menudo', 'oft'], ['todos los días', 'jeden Tag'], ['de niño', 'als Kind'], ['antes', 'früher'], ['cada verano', 'jeden Sommer'], ['Tenía diez años.', 'Ich war zehn Jahre alt.']
  ],
  pool: [
    A('Wie heißt „ich sprach (früher oft)“?', ['hablaba', 'hablé', 'hablo', 'hablía'], 0, 'Imperfecto: hablaba.'),
    A('Wie heißt „wir aßen (früher)“?', ['comíamos', 'comimos', 'comábamos', 'comiamos'], 0, 'comíamos (mit Akzent).'),
    A('Wie heißt „ich war“ (Imperfecto von ser)?', ['era', 'fui', 'estaba', 'eras'], 0, 'ser: era.'),
    A('Wie heißt „ich ging (früher)“ (ir)?', ['iba', 'fui', 'ía', 'ibía'], 0, 'ir: iba.'),
    A('Welches Signalwort passt zum Imperfecto?', ['siempre', 'ayer', 'anteayer', 'el lunes pasado'], 0, 'siempre = immer (Gewohnheit).'),
    A('Welche Aussage ist ein Imperfecto-Satz (Beschreibung)?', ['La casa tenía un jardín grande.', 'Ayer compré una casa.', 'Fui al jardín.', 'Compraré una casa.'], 0, 'tenía: Beschreibung in der Vergangenheit.'),
    L('Cuando era niño, yo ___ en un pueblo. (vivir)', ['vivía'], 'vivir, yo: vivía.', 'Setze die Form ein.'),
    L('Mis abuelos ___ muy simpáticos. (ser)', ['eran'], 'ser: eran.', 'Setze die Form ein.'),
    L('Nosotros ___ al colegio a pie. (ir)', ['íbamos', 'ibamos'], 'ir, nosotros: íbamos.', 'Setze die Form ein.'),
    L('Tú ___ mucho fútbol. (jugar)', ['jugabas'], 'jugar, tú: jugabas.', 'Setze die Form ein.'),
    L('Ella siempre ___ la tele por la noche. (ver)', ['veía', 'veia'], 'ver: veía.', 'Setze die Form ein.'),
    L('De pequeño yo ___ ocho años. (tener)', ['tenía', 'tenia'], 'tener: tenía.', 'Setze die Form ein.'),
    Z('Ordne die Person zu.', ['yo / él', 'tú', 'nosotros', 'ellos'], [['comía', 0], ['comías', 1], ['comíamos', 2], ['comían', 3]], 'comía = yo/él, comías = tú, comíamos = nosotros, comían = ellos.'),
    Z('Imperfecto oder Presente?', ['Imperfecto', 'Presente'], [['jugaba', 0], ['como', 1], ['vivíamos', 0], ['tienes', 1]], 'jugaba und vivíamos sind Imperfecto, como und tienes Presente.'),
    K('Klicke alle Formen im Imperfecto an.', 'cuando *era* niño *vivía* en un pueblo y *iba* a la escuela y ahora vivo en Viena', 'era, vivía und iba sind Imperfecto, vivo ist Präsens.'),
    K('Klicke die Signalwörter an.', '*siempre* comíamos en casa y *a* *menudo* íbamos al parque', 'siempre und a menudo.'),
    S('Ordne die Wörter zu einem Satz.', ['Cuando', 'era', 'niño', 'vivía', 'en', 'un', 'pueblo'], 'Cuando era niño vivía en un pueblo.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'abuela', 'siempre', 'cocinaba', 'los', 'domingos'], 'Mi abuela siempre cocinaba los domingos.', true),
    H('Cuando era niño, iba a la playa cada verano.', 'Du hörst einen Satz. Was machte die Person als Kind?', ['Sie ging jeden Sommer an den Strand.', 'Sie fuhr nie an den Strand.', 'Sie ging gestern an den Strand.', 'Sie wird an den Strand gehen.'], 0, 'iba … cada verano = ging jeden Sommer.'),
    H('Mi abuelo era alto y simpático.', 'Du hörst einen Satz. Wie war der Großvater?', ['groß und sympathisch', 'klein und lustig', 'alt und krank', 'jung und schnell'], 0, 'alto = groß, simpático = sympathisch.'),
    H('Todos los días jugábamos en el parque.', 'Du hörst einen Satz. Wie oft spielten sie?', ['jeden Tag', 'nie', 'einmal', 'am Sonntag'], 0, 'todos los días = jeden Tag.'),
    D('Cuando era niño, vivía en un pueblo.', ['Cuando era niño, vivía en un pueblo.'], 'Als ich Kind war, wohnte ich in einem Dorf.'),
    D('Mi abuela siempre cocinaba.', ['Mi abuela siempre cocinaba.'], 'Meine Großmutter kochte immer.')
  ]
});
