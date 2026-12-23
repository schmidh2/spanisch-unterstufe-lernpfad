/* es33: Sätze verbinden mit que, donde und lo que. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es33'), {
  inhalt: [
    { h: 'Relativsätze mit que und donde', html: `
      <p>Mit <b>que</b> hängst du einen Satz an ein Wort an (wer / was): ${V('Mi hermana es la chica que lleva gafas.')} · ${V('Tengo un amigo que vive en Chile.')} · ${V('Es el libro que me gusta.')} Mit <b>donde</b> sagst du, <b>wo</b>: ${V('Esta es la casa donde viven mis abuelos.')} · ${V('Es la ciudad donde nací.')}</p>
      <p><b>que</b> bleibt immer gleich (kein Geschlecht, keine Mehrzahl). Es steht zwischen den beiden Sätzen und wird <b>nie weggelassen</b> (im Deutschen sagst du „das Buch, das …“, im Spanischen immer <i>que</i>).</p>` },
    { h: 'lo + Adjektiv, lo que', html: `
      <p><b>lo</b> vor einem Adjektiv macht daraus „das Gute / das Schöne …“: ${V('lo bueno')} (das Gute) · ${V('lo malo')} (das Schlechte) · ${V('lo mejor')} (das Beste) · ${V('lo importante')} (das Wichtige). Beispiel: ${V('Lo mejor de las vacaciones es la playa.')}</p>
      <p><b>lo que</b> heißt „das, was“: ${V('Lo que más me gusta es nadar.')} · ${V('No entiendo lo que dices.')} · ${V('Lo principal es descansar.')} (Das Wichtigste ist, sich zu erholen.) Die Variante mit <i>lo que más</i> hebt hervor: ${V('lo que más me gusta')} (das, was mir am besten gefällt).</p>` }
  ],
  merke: `<ul>
    <li><b>que</b> = der / die / das (Relativsatz), nie weglassen. <b>donde</b> = wo.</li>
    <li><b>lo + Adjektiv</b> = das Gute, das Beste. <b>lo que</b> = das, was.</li></ul>`,
  fehler: `<p>Im Relativsatz wird <i>que</i> gern vergessen: <s>${E('Tengo un amigo vive en Chile.')}</s> → ${E('Tengo un amigo que vive en Chile.')} Und <i>donde</i> ist ohne Akzent (Relativ), <i>dónde</i> mit Akzent nur in Fragen. <i>lo</i> + Adjektiv bleibt immer gleich: ${E('lo mejor de las vacaciones')}.</p>`,
  eltern: `<ul>
    <li>Bitten Sie Ihr Kind, Ihre Familie auf Spanisch zu beschreiben: <i>Tengo un tío que vive en …, Mi abuela es la que …</i>. Gut geeignet, um <b>que</b> zu üben.</li>
    <li>Auch gut: Familienfotos beschreiben („Das ist die Frau, die …“).</li>
    <li>Satz beginnen, Kind ergänzt: <i>Lo que más me gusta es …</i></li></ul>`,
  karten: [
    ['que', 'der / die / das (Relativ)'], ['donde', 'wo (Relativ)'], ['lo mejor', 'das Beste'], ['lo que', 'das, was'], ['lo bueno', 'das Gute'], ['lo malo', 'das Schlechte'], ['lo importante', 'das Wichtige'],
    ['la casa donde vivo', 'das Haus, in dem ich wohne'], ['la chica que canta', 'das Mädchen, das singt']
  ],
  pool: [
    A('Welches Wort verbindet: „Tengo un amigo ___ vive en Chile“?', ['que', 'quien', 'donde', 'qué'], 0, 'Relativ: que.'),
    A('Welches Wort passt? „Esta es la casa ___ viven mis abuelos.“', ['donde', 'que', 'dónde', 'cuando'], 0, 'donde = wo.'),
    L('Es el libro ___ me gusta. (der)', ['que'], 'que = der / den / das.', 'Welches Wort fehlt?'),
    L('Esta es la ciudad ___ nací. (wo)', ['donde'], 'donde = wo.', 'Welches Wort fehlt?'),
    K('Klicke alle Relativwörter an.', 'es la casa *donde* vivo y la chica *que* me gusta y el libro *que* leo', 'donde und que.'),
    S('Ordne die Wörter zu einem Satz.', ['Tengo', 'un', 'primo', 'que', 'vive', 'en', 'Chile'], 'Tengo un primo que vive en Chile.', true),
    S('Ordne die Wörter zu einem Satz.', ['Esta', 'es', 'la', 'casa', 'donde', 'viven', 'mis', 'abuelos'], 'Esta es la casa donde viven mis abuelos.', true),
    H('Tengo un tío que vive en Argentina.', 'Du hörst einen Satz. Wer lebt in Argentinien?', ['ein Onkel', 'ein Cousin', 'der Opa', 'ein Freund'], 0, 'tío = Onkel.'),
    D('Tengo un tío que vive en Chile.', ['Tengo un tío que vive en Chile.'], 'Ich habe einen Onkel, der in Chile lebt.'),
    A('Wie sagst du „das Beste“?', ['lo mejor', 'el mejor', 'la mejor', 'mejor lo'], 0, 'lo + Adjektiv.'),
    A('Wie sagst du „das, was ich sage“?', ['lo que digo', 'qué digo', 'el que digo', 'que lo digo'], 0, 'lo que.'),
    L('___ mejor de las vacaciones es la playa.', ['lo'], 'lo mejor.', 'Welches Wort fehlt?'),
    L('Lo ___ más me gusta es nadar.', ['que'], 'lo que más me gusta.', 'Welches Wort fehlt?'),
    S('Ordne die Wörter zu einem Satz.', ['Lo', 'mejor', 'de', 'las', 'vacaciones', 'es', 'la', 'playa'], 'Lo mejor de las vacaciones es la playa.', true),
    H('Lo que más me gusta de las vacaciones es nadar.', 'Du hörst einen Satz. Was gefällt der Person am besten?', ['das Schwimmen', 'das Essen', 'das Lesen', 'das Reisen'], 0, 'nadar = schwimmen.'),
    D('Lo mejor es la playa.', ['Lo mejor es la playa.'], 'Das Beste ist der Strand.'),
    A('Was bedeutet „lo importante“?', ['das Wichtige', 'der Wichtige', 'die Wichtigen', 'wichtiger'], 0, 'lo + Adjektiv = das …'),
    L('No entiendo lo ___ dices. (was)', ['que'], 'lo que = das, was.', 'Welches Wort fehlt?'),
    Z('que oder donde?', ['que', 'donde'], [['El parque ___ jugamos es grande.', 1], ['La chica ___ canta es mi prima.', 0], ['El pueblo ___ vive mi tía es bonito.', 1], ['El perro ___ ladra es negro.', 0]], 'Ort, an dem etwas geschieht: donde. Person oder Ding: que.')
  ]
});
