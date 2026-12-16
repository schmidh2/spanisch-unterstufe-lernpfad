/* Kapitel 20: Comparar – más que, menos que, el más. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es20'), {
  inhalt: [
    { h: 'Vergleichen: größer, kleiner, gleich', html: `
      ${tab(['Vergleich', 'Muster', 'Beispiel'], [
        ['mehr / -er als', V('más … que'), V('Ana es más alta que Pablo.')],
        ['weniger als', V('menos … que'), V('Mi casa es menos grande que la tuya.')],
        ['(genau)so … wie', V('tan … como'), V('Luis es tan rápido como Pedro.')],
        ['so viel(e) … wie', V('tanto/a/os/as … como'), V('Tengo tantos libros como tú.')]
      ])}
      <p>Das Adjektiv bleibt <b>unverändert</b> und passt sich nur in Geschlecht und Zahl an: ${V('Ana es más alta.')} · ${V('Los gatos son más pequeños que los perros.')} Nach <b>que</b> kommt, womit verglichen wird. Bei Zahlen steht <b>de</b>: ${V('Tengo más de diez libros.')}</p>` },
    { h: 'Mit Nomen und Verben', html: `
      <p>Mit Nomen: ${V('más amigos que')} (mehr Freunde als), ${V('menos tiempo que')} (weniger Zeit als). Mit Verben: ${V('Corro más que tú.')} (Ich laufe mehr als du.) · ${V('Como menos que mi hermano.')}</p>
      <p>Mit <b>tanto</b> passt sich das Wort an: ${V('Tengo tanta hambre como tú.')} · ${V('Tiene tantos amigos como yo.')}</p>` },
    { h: 'Besondere Formen: mejor, peor, mayor, menor', html: `
      ${tab(['Grundform', 'Vergleich', 'Bedeutung'], [
        [V('bueno / buena'), V('mejor'), 'besser'],
        [V('malo / mala'), V('peor'), 'schlechter'],
        [V('grande'), V('mayor') + ' (Alter) / ' + V('más grande') + ' (Größe)', 'älter / größer'],
        [V('pequeño'), V('menor') + ' (Alter) / ' + V('más pequeño') + ' (Größe)', 'jünger / kleiner']
      ])}
      <p>${V('Mi hermano es mayor que yo.')} (älter) · ${V('Este libro es mejor que aquel.')} · ${V('La pizza es peor que la pasta.')} Die Mehrzahl von <i>mejor / peor</i> ist <b>mejores / peores</b>.</p>` },
    { h: 'Der Superlativ: el más …', html: `
      <p>Das <b>Beste, Größte, Schnellste</b> nennst du mit Artikel + más/menos + Adjektiv + <b>de</b>: ${V('Ana es la más alta de la clase.')} · ${V('Este es el libro más interesante de la biblioteca.')} · ${V('Luis es el menos rápido del grupo.')} Und: ${V('el mejor')} (der Beste), ${V('la peor')} (die Schlechteste).</p>` }
  ],
  merke: `<ul>
    <li><b>más … que</b> (mehr als), <b>menos … que</b> (weniger als), <b>tan … como</b> (so … wie).</li>
    <li>Bei Zahlen: <b>más de</b> diez (nicht „que“).</li>
    <li><b>mejor</b> (besser), <b>peor</b> (schlechter), <b>mayor</b> (älter), <b>menor</b> (jünger).</li>
    <li>Superlativ: <b>el / la más</b> + Adjektiv + <b>de</b>: la más alta de la clase.</li></ul>`,
  fehler: `<p>Auf Deutsch heißt es „größer <i>als</i>“, auf Spanisch nur <b>que</b>: <s>${E('más alto como')}</s> → ${E('más alto que')}. Außerdem sagt man nicht <s>${E('más bueno')}</s>, sondern ${E('mejor')}, und nicht <s>${E('más malo')}</s>, sondern ${E('peor')}. Bei Mengen: <s>${E('más que diez')}</s> → ${E('más de diez')}.</p>`,
  eltern: `<ul>
    <li>Zentrale Muster: <i>más … que</i>, <i>menos … que</i>, <i>tan … como</i> und die Sonderformen <i>mejor / peor</i>. Quizfrage: „Wer ist älter, du oder dein Cousin?“ → <i>Soy menor que él.</i></li>
    <li>Der Superlativ endet mit <i>de</i> (nicht „in“): <i>la más alta de la clase</i>.</li></ul>`,
  karten: [
    ['más … que', 'mehr / -er … als'], ['menos … que', 'weniger … als'], ['tan … como', 'so … wie'], ['tanto … como', 'so viel … wie'], ['mejor', 'besser'], ['peor', 'schlechter'], ['mayor', 'älter'], ['menor', 'jünger'],
    ['el más alto', 'der Größte'], ['la más rápida', 'die Schnellste'], ['alto / bajo', 'groß / klein (Körpergröße)'], ['rápido / lento', 'schnell / langsam'], ['fácil / difícil', 'leicht / schwierig'], ['más de diez', 'mehr als zehn'],
    ['Ana es más alta que Pablo.', 'Ana ist größer als Pablo.'], ['Soy mayor que mi hermana.', 'Ich bin älter als meine Schwester.']
  ],
  pool: [
    A('Wie sagst du „Ana ist größer als Pablo“?', ['Ana es más alta que Pablo.', 'Ana es más alta como Pablo.', 'Ana es alta más que Pablo.', 'Ana es más alto que Pablo.'], 0, 'más + Adjektiv (alta) + que.'),
    A('Wie sagst du „Luis ist so schnell wie Pedro“?', ['Luis es tan rápido como Pedro.', 'Luis es tan rápido que Pedro.', 'Luis es más rápido como Pedro.', 'Luis es tanto rápido como Pedro.'], 0, 'tan … como.'),
    A('Wie heißt „besser“?', ['mejor', 'más bueno', 'más mejor', 'buenor'], 0, 'mejor.'),
    A('Wie heißt „schlechter“?', ['peor', 'más malo', 'malor', 'menos bueno'], 0, 'peor.'),
    A('Wie sagst du „mehr als zehn Bücher“?', ['más de diez libros', 'más que diez libros', 'más como diez libros', 'más a diez libros'], 0, 'Bei Zahlen: más de.'),
    A('Wie sagst du „die Größte der Klasse“?', ['la más alta de la clase', 'la más alta en la clase', 'la más alta que la clase', 'la alta más de la clase'], 0, 'Superlativ endet mit de.'),
    L('Mi hermano es ___ que yo. (älter)', ['mayor'], 'mayor = älter.', 'Schreibe das Wort.'),
    L('Este libro es ___ que aquel. (besser)', ['mejor'], 'mejor.', 'Schreibe das Wort.'),
    L('Soy más alta ___ mi hermana.', ['que'], 'Vergleich mit que.', 'Welches Wort fehlt?'),
    L('Tengo más ___ diez euros.', ['de'], 'Bei Zahlen: de.', 'Welches Wort fehlt?'),
    L('Ana es la más rápida ___ la clase.', ['de'], 'Superlativ: de.', 'Welches Wort fehlt?'),
    L('Ellos son ___ altos como nosotros. (genauso)', ['tan'], 'tan … como.', 'Welches Wort fehlt?'),
    Z('Ordne das Adjektiv dem Gegenteil zu.', ['alto', 'rápido', 'fácil'], [['bajo', 0], ['lento', 1], ['difícil', 2]], 'alto – bajo, rápido – lento, fácil – difícil.'),
    Z('Ordne den Vergleich zu.', ['besser', 'schlechter', 'älter', 'jünger'], [['mejor', 0], ['peor', 1], ['mayor', 2], ['menor', 3]], 'mejor = besser, peor = schlechter, mayor = älter, menor = jünger.'),
    K('Klicke die Wörter an, die einen Vergleich anzeigen.', 'Ana es *más* alta *que* Pablo y yo soy *tan* alto *como* Luis', 'más, que, tan und como bilden Vergleiche.'),
    K('Klicke alle Adjektive an.', 'mi hermano es *alto* y *rápido* y juega al fútbol', 'alto und rápido sind Adjektive.'),
    S('Ordne die Wörter zu einem Satz.', ['Ana', 'es', 'más', 'alta', 'que', 'Pablo'], 'Ana es más alta que Pablo.', true),
    S('Ordne die Wörter zu einem Satz.', ['Es', 'la', 'más', 'alta', 'de', 'España'], 'Es la más alta de España.', true),
    H('Mi hermano es mayor que yo.', 'Du hörst einen Satz. Wer ist älter?', ['der Bruder', 'die Person selbst', 'beide gleich', 'die Schwester'], 0, 'mayor = älter.'),
    H('Este libro es mejor que aquel.', 'Du hörst einen Satz. Was stimmt?', ['Dieses Buch ist besser.', 'Dieses Buch ist schlechter.', 'Beide sind gleich gut.', 'Das Buch ist größer.'], 0, 'mejor = besser.'),
    H('Luis es el más rápido de la clase.', 'Du hörst einen Satz. Wer ist am schnellsten?', ['Luis', 'Pedro', 'Ana', 'der Lehrer'], 0, 'el más rápido = der Schnellste.'),
    D('Ana es más alta que Pablo.', ['Ana es más alta que Pablo.'], 'Ana ist größer als Pablo.'),
    D('Mi hermano es mayor que yo.', ['Mi hermano es mayor que yo.'], 'Mein Bruder ist älter als ich.')
  ]
});
