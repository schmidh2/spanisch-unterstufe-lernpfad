/* es17: Unregelmäßig im Indefinido: fui, hice, tuve. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es17'), {
  inhalt: [
    { h: 'ser und ir: gleiche Formen', html: `
      <p>Im Indefinido haben <b>ser</b> (sein) und <b>ir</b> (gehen) <b>dieselben Formen</b>. Der Satz zeigt, was gemeint ist:</p>
      ${tab(['Person', 'ser / ir'], [
        ['yo', V('fui')], ['tú', V('fuiste')], ['él / ella / usted', V('fue')], ['nosotros', V('fuimos')], ['vosotros', V('fuisteis')], ['ellos / ellas / ustedes', V('fueron')]
      ])}
      <p>${V('Ayer fui al cine.')} (gehen) · ${V('La película fue muy divertida.')} (sein) · ${V('Fuimos a la playa.')} · ${V('Mi tío fue profesor.')}</p>` },
    { h: 'Der Stamm ändert sich: hacer, tener, estar …', html: `
      <p>Viele wichtige Verben haben im Indefinido einen eigenen Stamm und <b>besondere Endungen ohne Akzent</b>: <b>-e, -iste, -o, -imos, -isteis, -ieron</b> (nach j: <b>-eron</b>).</p>
      ${tab(['Infinitiv', 'Stamm', 'yo', 'él', 'ellos'], [
        [V('tener'), 'tuv-', V('tuve'), V('tuvo'), V('tuvieron')],
        [V('estar'), 'estuv-', V('estuve'), V('estuvo'), V('estuvieron')],
        [V('hacer'), 'hic- (z)', V('hice'), V('hizo'), V('hicieron')],
        [V('poder'), 'pud-', V('pude'), V('pudo'), V('pudieron')],
        [V('poner'), 'pus-', V('puse'), V('puso'), V('pusieron')],
        [V('querer'), 'quis-', V('quise'), V('quiso'), V('quisieron')],
        [V('venir'), 'vin-', V('vine'), V('vino'), V('vinieron')],
        [V('decir'), 'dij-', V('dije'), V('dijo'), V('dijeron')],
        [V('dar'), 'd-', V('di'), V('dio'), V('dieron')],
        [V('ver'), 'v-', V('vi'), V('vio'), V('vieron')]
      ])}
      <p>Beispiele: ${V('Ayer tuve mucho que hacer.')} · ${V('El verano pasado estuvimos en la playa.')} · ${V('Mi hermana hizo un pastel.')} · ${V('Dije la verdad.')} · ${V('Vi a mis primos.')}</p>
      <p>Achtung: <b>hacer</b> bei él heißt ${E('hizo')} (mit <b>z</b>), damit das c weich bleibt. <b>dar</b> und <b>ver</b> haben keine Akzente: ${E('di')}, ${E('dio')}, ${E('vi')}, ${E('vio')}.</p>` },
    { h: 'Erzählen: Reihenfolge der Ereignisse', html: `
      <p>Mit diesen kleinen Wörtern machst du eine Geschichte lebendig: ${V('primero')} (zuerst), ${V('después')} (danach), ${V('luego')} (dann), ${V('por fin')} (endlich), ${V('al final')} (am Ende), ${V('de repente')} (plötzlich).</p>
      <p>${V('Ayer fui al parque. Primero jugué al fútbol. Después comí un bocadillo. Por fin volví a casa.')}</p>` }
  ],
  merke: `<ul>
    <li><b>ser / ir</b> haben im Indefinido dieselben Formen: <b>fui, fuiste, fue, fuimos, fuisteis, fueron</b>.</li>
    <li>Unregelmäßiger Stamm + <b>-e, -iste, -o, -imos, -isteis, -ieron</b> (ohne Akzent): tuve, estuve, hice, pude, puse, quise, vine.</li>
    <li>dije, dijeron (nach j: -eron). <b>hacer</b>: hice, <b>hizo</b>.</li>
    <li>dar / ver: <b>di, diste, dio …</b> und <b>vi, viste, vio …</b> ohne Akzent.</li></ul>`,
  fehler: `<p>Der häufigste Fehler: <i>ser</i> und <i>ir</i> werden mit regelmäßigen Endungen gebildet. Richtig sind aber ${E('fui, fuiste, fue …')}. Und beim unregelmäßigen Stamm gilt: <b>kein Akzent</b>: <s>${E('tuvé')}</s> → ${E('tuve')}, <s>${E('hicé')}</s> → ${E('hice')}. Bei <i>hacer</i> ist die Form für él <b>hizo</b>, nicht <s>${E('hico')}</s>.</p>`,
  eltern: `<ul>
    <li>Die unregelmäßigen Formen müssen auswendig gelernt werden. Eine Liste auf dem Kühlschrank hilft: <i>fui, tuve, estuve, hice, pude, puse, quise, vine, dije, di, vi</i> (die yo-Formen).</li>
    <li>Abfrage: Sie nennen den Infinitiv und die Person (Deutsch), Ihr Kind antwortet. Lösung zeigen Sie mit dem Eltern-Modus an.</li></ul>`,
  karten: [
    ['fui', 'ich war / ich ging'], ['fuiste', 'du warst / du gingst'], ['fue', 'er/sie war / ging'], ['fuimos', 'wir waren / gingen'], ['fueron', 'sie waren / gingen'],
    ['tuve', 'ich hatte'], ['estuve', 'ich war (an einem Ort)'], ['hice', 'ich machte'], ['hizo', 'er/sie machte'], ['pude', 'ich konnte'], ['puse', 'ich stellte'], ['quise', 'ich wollte'], ['vine', 'ich kam'], ['dije', 'ich sagte'], ['di', 'ich gab'], ['vi', 'ich sah'],
    ['primero', 'zuerst'], ['por fin', 'endlich'], ['de repente', 'plötzlich']
  ],
  pool: [
    A('Wie heißt „ich ging“ (ir) im Indefinido?', ['fui', 'ví', 'iba', 'ido'], 0, 'ir/ser: fui.'),
    A('Wie heißt „ich war“ (ser) im Indefinido?', ['fui', 'era', 'estuve', 'fue'], 0, 'ser: fui.'),
    A('Wie heißt „ich hatte“ (tener)?', ['tuve', 'tuvé', 'tené', 'tuvi'], 0, 'tener → tuve (ohne Akzent).'),
    A('Wie heißt „er machte“ (hacer)?', ['hizo', 'hico', 'hacío', 'hiso'], 0, 'hacer: él hizo.'),
    A('Wie heißt „sie sagten“ (decir)?', ['dijeron', 'dijieron', 'decieron', 'dicieron'], 0, 'decir: dijeron (nach j: -eron).'),
    A('Wie heißt „wir waren am Strand“ (estar)?', ['Estuvimos en la playa.', 'Fuimos en la playa.', 'Estamos en la playa.', 'Estuvamos en la playa.'], 0, 'estar: estuvimos.'),
    L('Ayer ___ al cine. (ich ging)', ['fui'], 'ir: fui.', 'Setze die Form ein.'),
    L('La película ___ muy divertida. (war)', ['fue'], 'ser: fue.', 'Setze die Form ein.'),
    L('Yo ___ mucho que hacer. (tener)', ['tuve'], 'tener: tuve.', 'Setze die Form ein.'),
    L('Mi madre ___ una tarta. (hacer)', ['hizo'], 'hacer: hizo.', 'Setze die Form ein.'),
    L('Nosotros ___ en la playa. (estar)', ['estuvimos'], 'estar: estuvimos.', 'Setze die Form ein.'),
    L('Yo ___ a mi abuela. (ver)', ['vi'], 'ver: vi (ohne Akzent).', 'Setze die Form ein.'),
    Z('Ordne die Form dem Verb zu.', ['ser / ir', 'tener', 'hacer', 'estar'], [['fuimos', 0], ['tuvieron', 1], ['hicimos', 2], ['estuviste', 3]], 'fuimos = ser/ir, tuvieron = tener, hicimos = hacer, estuviste = estar.'),
    Z('Ordne die yo-Form zu.', ['ich konnte', 'ich stellte', 'ich wollte', 'ich kam'], [['pude', 0], ['puse', 1], ['quise', 2], ['vine', 3]], 'pude = konnte, puse = stellte, quise = wollte, vine = kam.'),
    K('Klicke alle Formen von ser/ir an.', 'ayer *fui* al parque y mi madre *fue* al banco y nosotros *fuimos* al cine', 'fui, fue und fuimos.'),
    K('Klicke die Formen mit Stammwechsel an.', 'ayer *tuve* clase y *estuve* en casa y luego comí', 'tuve und estuve haben einen besonderen Stamm.'),
    S('Ordne die Wörter zu einem Satz.', ['Ayer', 'fui', 'al', 'cine', 'con', 'mis', 'amigos'], 'Ayer fui al cine con mis amigos.', true),
    S('Ordne die Sätze zu einer Geschichte.', ['Ayer fui al parque.', 'Primero jugué al fútbol.', 'Después comí un bocadillo.', 'Por fin volví a casa.'], 'Zuerst Park, dann Fußball, dann Bocadillo, dann zurück.', false),
    H('Ayer estuve en casa de mi abuela.', 'Du hörst einen Satz. Wo war die Person?', ['bei der Großmutter', 'im Kino', 'im Park', 'in der Schule'], 0, 'estuve = war, abuela = Großmutter.'),
    H('Mi hermano hizo los deberes.', 'Du hörst einen Satz. Was machte der Bruder?', ['die Hausübung', 'das Essen', 'einen Ausflug', 'ein Foto'], 0, 'hizo = machte.'),
    H('Fuimos al cine y vimos una película.', 'Du hörst einen Satz. Was haben sie gemacht?', ['Sie gingen ins Kino und sahen einen Film.', 'Sie blieben den ganzen Abend zu Hause.', 'Sie gingen in die Schule.', 'Sie kochten.'], 0, 'fuimos al cine = wir gingen ins Kino.'),
    D('Ayer fui al parque.', ['Ayer fui al parque.'], 'Gestern ging ich in den Park.'),
    D('Mis padres tuvieron mucho trabajo.', ['Mis padres tuvieron mucho trabajo.'], 'Meine Eltern hatten viel Arbeit.')
  ]
});
