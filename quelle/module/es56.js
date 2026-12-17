/* Kapitel 56 (Band 2, Unidad 7): Alguien, nadie, algo, nada – Indefinitpronomen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es56'), {
  inhalt: [
    { h: 'Personen und Dinge: alguien, nadie, algo, nada', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('alguien'), 'jemand', V('¿Hay alguien en casa?')], [V('nadie'), 'niemand', V('No hay nadie. · Nadie contesta.')],
        [V('algo'), 'etwas', V('¿Quieres algo de beber?')], [V('nada'), 'nichts', V('No quiero nada. · No pasa nada.')]
      ])}
      <p><b>Doppelte Verneinung:</b> Im Spanischen ist sie normal und richtig. Steht <i>nadie / nada</i> <b>nach</b> dem Verb, brauchst du davor <b>no</b>: ${V('No veo a nadie.')} · ${V('No tengo nada.')} Steht es <b>vor</b> dem Verb, entfällt <i>no</i>: ${V('Nadie lo sabe.')} · ${V('Nada es imposible.')}</p>` },
    { h: 'alguno und ninguno', html: `
      <p>Sie ersetzen ein Nomen („irgendeiner / keiner“) und richten sich in Geschlecht und Zahl danach. Vor einem <b>männlichen Nomen in der Einzahl</b> werden sie verkürzt:</p>
      ${tab(['Form', 'Beispiel', 'Deutsch'], [
        [V('algún / alguna / algunos / algunas'), V('¿Tienes algún libro? · Algunas amigas vienen.'), 'irgendein, einige'],
        [V('ningún / ninguna'), V('No tengo ningún problema. · Ninguna idea.'), 'kein'],
        [V('alguno / ninguno (ohne Nomen)'), V('¿Algún libro? – No, ninguno.'), 'irgendeiner / keiner']
      ])}
      <p>Ein <i>ningún</i> hat <b>keine Mehrzahl</b>: <s>${E('ningunos amigos')}</s> → ${E('ningún amigo')} oder ${E('ninguno de mis amigos')}.</p>` },
    { h: 'todo, cada, otro, varios', html: `
      ${tab(['Spanisch', 'Bedeutung', 'Beispiel'], [
        [V('todo / toda / todos / todas'), 'alles, ganz, alle', V('Todo está bien. · Todos los días. · Toda la tarde.')],
        [V('cada'), 'jeder (unveränderlich)', V('Cada alumno trae su libro.')],
        [V('otro / otra / otros / otras'), 'ein anderer, noch ein', V('Quiero otro café. · Otras personas vienen.')],
        [V('varios / varias'), 'mehrere', V('Tengo varios amigos en Madrid.')],
        [V('mucho / poco'), 'viel / wenig', V('Hay mucha gente. · Hay poco tiempo.')]
      ])}
      <p>Vor <i>otro</i> steht <b>kein</b> unbestimmter Artikel: <s>${E('un otro café')}</s> → ${E('otro café')}.</p>` }
  ],
  merke: `<ul>
    <li><b>alguien</b> (jemand) · <b>nadie</b> (niemand) · <b>algo</b> (etwas) · <b>nada</b> (nichts).</li>
    <li>Nach dem Verb: <b>no … nadie / nada</b> (doppelte Verneinung). Vor dem Verb: nur <b>Nadie / Nada</b>.</li>
    <li><b>algún, ningún</b> vor männlichen Nomen im Singular · <b>alguna, ninguna</b> weiblich.</li>
    <li><b>todo</b> (alles), <b>cada</b> (jeder, immer gleich), <b>otro</b> (ohne un), <b>varios</b> (mehrere).</li></ul>`,
  fehler: `<p><s>${E('No veo nadie.')}</s> → ${E('No veo a nadie.')} (vor Personen steht <i>a</i>). <s>${E('Tengo alguno libro.')}</s> → ${E('Tengo algún libro.')} (vor männlichem Nomen verkürzt). <s>${E('un otro libro')}</s> → ${E('otro libro')} (ohne <i>un</i>).</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Hay alguien en el parque?</i> – <i>No, no hay nadie.</i> Das Kind übt, <i>no</i> vor <i>nadie / nada</i> zu setzen.</li>
    <li>Spiel „Was ist in der Tasche?“: <i>¿Tienes algo en la mochila?</i> – <i>No tengo nada. / Tengo algunos libros.</i></li></ul>`,
  karten: [
    ['alguien', 'jemand'], ['nadie', 'niemand'], ['algo', 'etwas'], ['nada', 'nichts'], ['algún', 'irgendein (männlich)'], ['alguna', 'irgendeine'], ['algunos', 'einige'], ['ningún', 'kein (männlich)'], ['ninguna', 'keine'],
    ['todo', 'alles'], ['todos', 'alle'], ['cada', 'jeder'], ['otro', 'ein anderer'], ['varios', 'mehrere'], ['No pasa nada.', 'Es macht nichts.'], ['No veo a nadie.', 'Ich sehe niemanden.'],
    ['Nadie lo sabe.', 'Niemand weiß es.'], ['¿Quieres algo?', 'Möchtest du etwas?'], ['Cada día', 'jeden Tag'], ['otro café', 'noch ein Kaffee']
  ],
  pool: [
    A('Was bedeutet „nadie“?', ['niemand', 'nichts', 'jemand', 'alle'], 0, 'nadie = niemand.'),
    A('Was bedeutet „algo“?', ['etwas', 'jemand', 'nichts', 'alles'], 0, 'algo = etwas.'),
    A('Was ist richtig?', ['No veo a nadie.', 'No veo nadie.', 'Veo no a nadie.', 'No veo a nada.'], 0, 'Personen mit a: a nadie.'),
    A('Was ist richtig?', ['Nadie lo sabe.', 'No nadie lo sabe.', 'Nadie no lo sabe.', 'Nada lo sabe.'], 0, 'Vor dem Verb entfällt no.'),
    A('Welche Form passt? „¿Tienes ___ libro?“ (irgendein)', ['algún', 'alguno', 'alguna', 'algunos'], 0, 'vor männlichem Singular: algún.'),
    A('Welche Form passt? „No tengo ___ idea.“ (keine)', ['ninguna', 'ningún', 'ninguno', 'ningunas'], 0, 'idea weiblich: ninguna.'),
    A('Wie sagst du „noch ein Kaffee“?', ['otro café', 'un otro café', 'otro un café', 'uno otro café'], 0, 'Kein un vor otro.'),
    A('Was bedeutet „No pasa nada“?', ['Es macht nichts.', 'Es passiert viel.', 'Niemand kommt.', 'Es passiert alles.'], 0, 'No pasa nada = kein Problem.'),
    L('¿Hay ___ en casa? (jemand)', ['alguien'], 'alguien = jemand.', 'Schreibe das Wort.'),
    L('No quiero ___ . (nichts)', ['nada'], 'no + nada.', 'Schreibe das Wort.'),
    L('___ lo sabe. (niemand)', ['Nadie', 'nadie'], 'Vor dem Verb ohne no.', 'Schreibe das Wort.'),
    L('Tengo ___ amigos en Madrid. (mehrere)', ['varios'], 'varios amigos.', 'Schreibe das Wort.'),
    L('___ alumno trae su libro. (jeder)', ['Cada', 'cada'], 'cada ist unveränderlich.', 'Schreibe das Wort.'),
    L('Quiero ___ vaso de agua. (noch ein)', ['otro'], 'otro vaso.', 'Schreibe das Wort.'),
    Z('Personen oder Dinge?', ['Personen', 'Dinge'], [['alguien', 0], ['nadie', 0], ['algo', 1], ['nada', 1]], 'alguien / nadie = Personen, algo / nada = Dinge.'),
    Z('bejaht oder verneint?', ['bejaht', 'verneint'], [['alguien', 0], ['algo', 0], ['nadie', 1], ['ninguno', 1]], 'alguien, algo bejahend; nadie, ninguno verneinend.'),
    K('Klicke die Wörter an, die „niemand“ oder „nichts“ ausdrücken.', 'No veo a *nadie* y no hay *nada* en la mesa', 'nadie und nada.'),
    K('Klicke die Wörter an, die „einige / mehrere“ bedeuten.', 'Tengo *algunos* amigos y *varias* primas en Madrid', 'algunos und varias.'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'hay', 'nadie', 'en', 'casa'], 'No hay nadie en casa.', true),
    S('Ordne die Wörter zu einem Satz.', ['¿Quieres', 'algo', 'de', 'beber?'], '¿Quieres algo de beber?', true),
    H('No hay nadie en el parque.', 'Du hörst einen Satz. Was ist im Park?', ['niemand', 'viele Leute', 'ein Hund', 'ein Fest'], 0, 'nadie = niemand.'),
    H('¿Quieres algo de beber?', 'Du hörst eine Frage. Was bietet die Person an?', ['etwas zu trinken', 'etwas zu essen', 'ein Geschenk', 'Hilfe'], 0, 'algo de beber = etwas zu trinken.'),
    H('Cada día estudio una hora.', 'Du hörst einen Satz. Wie oft lernt die Person?', ['jeden Tag', 'jede Woche', 'jeden Monat', 'nie'], 0, 'cada día = jeden Tag.'),
    D('No veo a nadie.', ['No veo a nadie.'], 'Ich sehe niemanden.'),
    D('No pasa nada.', ['No pasa nada.'], 'Es macht nichts.')
  ]
});
