/* Kapitel 7: Mi casa (Zimmer, Möbel, Ortswörter, estar und hay). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es7'), {
  inhalt: [
    { h: 'Die Wohnung und ihre Zimmer', html: `
      <p>Eine Wohnung heißt in Spanien ${V('el piso')}, ein Haus ${V('la casa')}. Ein Haus oder eine Wohnung kann ${V('grande')} (groß), ${V('pequeño')} (klein), ${V('nuevo')} (neu) oder ${V('antiguo')} (alt) sein.</p>
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la cocina'), 'Küche', V('el baño'), 'Badezimmer'],
        [V('el salón'), 'Wohnzimmer', V('el comedor'), 'Esszimmer'],
        [V('el dormitorio'), 'Schlafzimmer', V('la terraza'), 'Terrasse'],
        [V('el jardín'), 'Garten', V('el garaje'), 'Garage']
      ])}` },
    { h: 'Möbel und Gegenstände', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la cama'), 'Bett', V('el armario'), 'Schrank'],
        [V('la mesa'), 'Tisch', V('la silla'), 'Stuhl'],
        [V('el sofá'), 'Sofa', V('la estantería'), 'Regal'],
        [V('la lámpara'), 'Lampe', V('el ordenador'), 'Computer'],
        [V('la ventana'), 'Fenster', V('la puerta'), 'Tür']
      ])}
      <p>Beschreiben kannst du mit ${E('ser')} und dem Adjektiv: ${V('La cocina es grande.')} · ${V('Mi cama es cómoda.')} Das Adjektiv passt sich an (${E('grande')} bleibt gleich, ${E('cómodo / cómoda')} nicht).</p>` },
    { h: 'Wo ist etwas? Ortswörter', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('en'), 'in, auf, an', V('El libro está en la mesa.')],
        [V('encima de'), 'auf, über', V('La lámpara está encima de la mesa.')],
        [V('debajo de'), 'unter', V('El gato está debajo de la silla.')],
        [V('delante de'), 'vor', V('La mochila está delante de la puerta.')],
        [V('detrás de'), 'hinter', V('El jardín está detrás de la casa.')],
        [V('al lado de'), 'neben', V('La cama está al lado de la ventana.')],
        [V('entre'), 'zwischen', V('El sofá está entre la mesa y la puerta.')],
        [V('cerca de'), 'in der Nähe von', V('La cocina está cerca del salón.')],
        [V('lejos de'), 'weit weg von', V('El garaje está lejos de la casa.')]
      ])}
      <p>Rechts und links: ${V('a la derecha de')} und ${V('a la izquierda de')}.</p>
      <p><b>de + el wird zu del:</b> ${E('cerca de el salón')} → ${V('cerca del salón')}. Vor ${E('la, los, las')} bleibt es ${E('de la, de los, de las')}.</p>` },
    { h: 'estar und hay: wo und was', html: `
      <p>Mit <b>estar</b> sagst du, <i>wo</i> etwas Bestimmtes ist: ${V('La lámpara está en el salón.')} Mit <b>hay</b> sagst du, <i>was</i> es gibt: ${V('En el salón hay un sofá y dos sillas.')} Nach <i>hay</i> stehen ${E('un, una, dos, …')}, nicht ${E('el, la')}.</p>
      <p>Fragen: ${V('¿Dónde está el baño?')} · ${V('¿Qué hay en tu habitación?')} · ${V('¿Cuántas habitaciones hay?')}</p>` }
  ],
  merke: `<ul>
    <li><b>estar</b> = wo ist etwas Bestimmtes? <b>hay</b> = was gibt es? (mit un/una/Zahl).</li>
    <li>Ortswörter: en, encima de, debajo de, delante de, detrás de, al lado de, entre, cerca de, lejos de.</li>
    <li><b>de + el = del</b> (cerca del salón), aber <b>de la</b>.</li>
    <li>Zimmer und Möbel immer mit Artikel lernen: <b>el</b> salón, <b>la</b> cocina.</li></ul>`,
  fehler: `<p>Nach Ortswörtern wie <i>cerca de</i> und <i>al lado de</i> vergessen viele das <b>de</b> oder die Verschmelzung: <s>${E('cerca de el salón')}</s> heißt ${E('cerca del salón')}. Und: <s>${E('Hay la lámpara en el salón.')}</s> ist falsch. Entweder ${E('La lámpara está en el salón.')} oder ${E('Hay una lámpara en el salón.')}</p>`,
  eltern: `<ul>
    <li>Ihr Kind beschreibt Zimmer und sagt, wo etwas liegt. Das Wichtigste: <i>estar</i> für den Ort eines bestimmten Dings, <i>hay</i> für „es gibt“, und <i>del</i> (aus de + el).</li>
    <li>Gutes Spiel: Sie verstecken einen Gegenstand im Zimmer und Ihr Kind fragt <i>¿Está encima de …?</i>. Die Lösungskarten zeigen die Wörter mit Vorlesen.</li></ul>`,
  karten: [
    ['la cocina', 'die Küche'], ['el salón', 'das Wohnzimmer'], ['el dormitorio', 'das Schlafzimmer'], ['el baño', 'das Badezimmer'], ['la terraza', 'die Terrasse'], ['el jardín', 'der Garten'],
    ['la cama', 'das Bett'], ['la mesa', 'der Tisch'], ['la silla', 'der Stuhl'], ['el armario', 'der Schrank'], ['la estantería', 'das Regal'], ['la ventana', 'das Fenster'],
    ['encima de', 'auf, über'], ['debajo de', 'unter'], ['al lado de', 'neben'], ['delante de', 'vor'], ['detrás de', 'hinter'], ['entre', 'zwischen'], ['cerca de', 'in der Nähe von'],
    ['¿Dónde está el baño?', 'Wo ist das Badezimmer?'], ['En el salón hay un sofá.', 'Im Wohnzimmer gibt es ein Sofa.']
  ],
  pool: [
    A('Wie fragst du „Wo ist das Badezimmer?“', ['¿Dónde está el baño?', '¿Dónde hay el baño?', '¿Qué es el baño?', '¿Cómo está el baño?'], 0, 'Wo etwas Bestimmtes ist: estar.'),
    A('Welcher Satz ist richtig?', ['En el salón hay un sofá.', 'En el salón hay el sofá.', 'En el salón es un sofá.'], 0, 'Nach hay steht un/una oder eine Zahl.'),
    A('Was bedeutet „debajo de“?', ['unter', 'über', 'neben', 'hinter'], 0, 'debajo de = unter.'),
    A('Wie heißt „neben dem Fenster“?', ['al lado de la ventana', 'delante de la ventana', 'entre la ventana', 'lejos de la ventana'], 0, 'al lado de = neben.'),
    A('Wie schreibst du „in der Nähe des Wohnzimmers“?', ['cerca del salón', 'cerca de el salón', 'cerca de lo salón', 'cerca al salón'], 0, 'de + el = del.'),
    A('Welches Wort passt zu „la cocina“?', ['grande', 'grando', 'grandas', 'grandos'], 0, 'grande hat nur eine Form für männlich und weiblich.'),
    L('La lámpara ___ encima de la mesa.', ['está'], 'Der Ort der Lampe: está.', 'Setze está oder hay ein.'),
    L('En mi habitación ___ una cama y un armario.', ['hay'], 'Es gibt ein Bett und einen Schrank: hay.', 'Setze está oder hay ein.'),
    L('El gato está ___ de la silla. (unter)', ['debajo'], 'debajo de = unter.', 'Setze das Ortswort ein.'),
    L('El jardín está ___ de la casa. (hinter)', ['detrás'], 'detrás de = hinter.', 'Setze das Ortswort ein.'),
    L('La cocina está cerca ___ salón.', ['del'], 'de + el = del.', 'Setze de, del oder de la ein.'),
    L('Mi casa es muy ___. (groß)', ['grande'], 'grande = groß.', 'Schreibe das Adjektiv.'),
    Z('Zimmer oder Möbel?', ['Zimmer', 'Möbel'], [['la cocina', 0], ['la cama', 1], ['el baño', 0], ['el armario', 1], ['el dormitorio', 0], ['la estantería', 1]], 'Cocina, baño und dormitorio sind Zimmer. Cama, armario und estantería sind Möbel.'),
    Z('Was bedeutet das Ortswort?', ['auf, über', 'unter', 'neben', 'vor'], [['encima de', 0], ['debajo de', 1], ['al lado de', 2], ['delante de', 3]], 'encima de = auf, debajo de = unter, al lado de = neben, delante de = vor.'),
    K('Klicke alle Zimmer an.', 'la *cocina* la mesa el *baño* la silla el *salón*', 'cocina, baño und salón sind Zimmer.'),
    K('Klicke alle Ortswörter an.', 'la mochila está *encima* de la mesa y el gato está *debajo* de la silla y la lámpara está *cerca* de la puerta', 'encima, debajo und cerca sind Ortswörter (jeweils mit de).'),
    S('Ordne die Wörter zu einem Satz.', ['La', 'lámpara', 'está', 'encima', 'de', 'la', 'mesa'], 'La lámpara está encima de la mesa.', true),
    S('Ordne die Wörter zu einem Satz.', ['En', 'el', 'salón', 'hay', 'un', 'sofá'], 'En el salón hay un sofá.', true),
    H('El gato está debajo de la mesa.', 'Du hörst einen Satz. Wo ist die Katze?', ['unter dem Tisch', 'auf dem Tisch', 'neben dem Tisch', 'hinter dem Tisch'], 0, 'debajo de = unter.'),
    H('Mi dormitorio es pequeño, pero tiene una ventana grande.', 'Du hörst einen Satz. Was stimmt?', ['Das Zimmer ist klein, das Fenster groß.', 'Das Zimmer ist groß, das Fenster klein.', 'Das Zimmer hat keine Fenster.', 'Das Zimmer ist neu.'], 0, 'pequeño = klein, grande = groß.'),
    H('¿Dónde está la cocina?', 'Du hörst eine Frage. Was wird gefragt?', ['Wo ist die Küche?', 'Was gibt es in der Küche?', 'Wie ist die Küche?', 'Wer ist in der Küche?'], 0, '¿Dónde está …? = Wo ist …?'),
    D('La cama está al lado de la ventana.', ['La cama está al lado de la ventana.'], 'Das Bett ist neben dem Fenster.'),
    D('En el jardín hay un perro.', ['En el jardín hay un perro.'], 'Im Garten gibt es einen Hund.')
  ]
});
