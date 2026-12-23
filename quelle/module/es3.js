/* es3: el, la, los, las: Nomen bei Familie und Beruf. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es3'), {
  inhalt: [
    { h: 'Die Familie (la familia)', html: `
      ${tab(['männlich', 'weiblich', 'Deutsch'], [
        [V('el padre'), V('la madre'), 'Vater, Mutter (zusammen: ' + V('los padres') + ' = Eltern)'],
        [V('el hermano'), V('la hermana'), 'Bruder, Schwester (zusammen: ' + V('los hermanos') + ' = Geschwister)'],
        [V('el abuelo'), V('la abuela'), 'Opa, Oma (zusammen: ' + V('los abuelos') + ' = Großeltern)'],
        [V('el tío'), V('la tía'), 'Onkel, Tante'],
        [V('el primo'), V('la prima'), 'Cousin, Cousine'],
        [V('el amigo'), V('la amiga'), 'Freund, Freundin']
      ])}
      <p>Die männliche Mehrzahl gilt auch für gemischte Gruppen: ${V('los hermanos')} können Brüder <i>oder</i> Brüder und Schwestern sein.</p>` },
    { h: 'Der Artikel: el, la, los, las', html: `
      <p>Jedes spanische Nomen ist <b>männlich</b> oder <b>weiblich</b>. Es gibt kein „sächlich“.</p>
      ${tab(['', 'männlich', 'weiblich'], [
        ['bestimmt, Einzahl (der, die, das)', E('el'), E('la')], ['bestimmt, Mehrzahl (die)', E('los'), E('las')],
        ['unbestimmt, Einzahl (ein, eine)', E('un'), E('una')], ['unbestimmt, Mehrzahl (einige)', E('unos'), E('unas')]
      ])}
      <p>Meistens sind Nomen auf <b>-o</b> männlich (${V('el libro')}) und Nomen auf <b>-a</b> weiblich (${V('la casa')}). Bei anderen Endungen lernst du den Artikel gleich mit: ${V('el padre')}, ${V('la madre')}, ${V('la ciudad')}. Ausnahmen gibt es, zum Beispiel ${V('el día')} (der Tag) und ${V('el problema')} (das Problem) sind männlich, ${V('la mano')} (die Hand) ist weiblich.</p>` },
    { h: 'Die Mehrzahl (el plural)', html: `
      ${tab(['Das Wort endet auf …', 'Mehrzahl', 'Beispiel'], [
        ['einen Vokal', E('+ s'), V('casa → casas', 'casa, casas') + ' · ' + V('hermano → hermanos', 'hermano, hermanos')],
        ['einen Konsonanten', E('+ es'), V('ciudad → ciudades', 'ciudad, ciudades') + ' · ' + V('profesor → profesores', 'profesor, profesores')],
        ['z', E('z → ces'), V('lápiz → lápices', 'lápiz, lápices')]
      ])}
      <p>Der Artikel verändert sich mit: ${E('el → los')}, ${E('la → las')}, ${E('un → unos')}, ${E('una → unas')}. Beispiel: ${V('el hermano → los hermanos', 'el hermano, los hermanos')}, ${V('la amiga → las amigas', 'la amiga, las amigas')}.</p>` },
    { h: 'mi, tu, su: wem gehört etwas?', html: `
      ${tab(['', 'ein Ding (Einzahl)', 'mehrere Dinge (Mehrzahl)'], [
        ['mein / meine', V('mi'), V('mis')], ['dein / deine', V('tu'), V('tus')], ['sein, ihr, Ihr', V('su'), V('sus')]
      ])}
      <p>Wichtig: ${E('mi, tu, su')} richten sich nach dem, was gehört, nicht nach dem Besitzer, und sie haben keine männliche oder weibliche Form: ${V('mi padre')}, ${V('mi madre')}, ${V('mis hermanos')}, ${V('mis hermanas')}. Auch ${E('su')} kann „sein“, „ihr“ oder „Ihr“ bedeuten: ${V('su abuelo')}.</p>
      <p class="small">Merke: ${E('tu')} (dein, ohne Akzent) und ${E('tú')} (du, mit Akzent) sind verschiedene Wörter.</p>` },
    { h: 'Adjektive passen sich an', html: `
      <p>Ein Adjektiv richtet sich nach dem Nomen in <b>Geschlecht</b> und <b>Zahl</b>. Es steht meistens <b>nach</b> dem Nomen oder nach ${E('ser')}.</p>
      ${tab(['', 'männlich', 'weiblich'], [
        ['Einzahl', V('alto') + ', ' + V('simpático'), V('alta') + ', ' + V('simpática')],
        ['Mehrzahl', V('altos') + ', ' + V('simpáticos'), V('altas') + ', ' + V('simpáticas')]
      ])}
      <p>Adjektive auf <b>-e</b> haben keine eigene weibliche Form: ${V('grande')}, ${V('inteligente')}. Mehrzahl: ${V('grandes')}, ${V('inteligentes')}.</p>
      <p>Beispiele: ${V('Mi madre es simpática.')} · ${V('Mis primos son altos.')} · ${V('Tengo un perro grande.')}</p>
      <p>Wichtige Adjektive: ${V('alto')} (groß gewachsen), ${V('bajo')} (klein gewachsen), ${V('simpático')} (nett), ${V('antipático')} (unsympathisch), ${V('joven')} (jung), ${V('mayor')} (älter, alt), ${V('rubio')} (blond), ${V('moreno')} (dunkelhaarig), ${V('divertido')} (lustig).</p>
      <p>Nach Geschwistern fragst du mit ${V('¿Tienes hermanos?')} Du antwortest ${V('Sí, tengo dos hermanos.')} oder ${V('No, no tengo hermanos.')} (Die Verneinung lernst du im nächsten Kapitel genauer kennen.)</p>` },
    { h: 'Berufe (las profesiones)', html: `
      <p>Berufe haben oft eine männliche und eine weibliche Form: ${V('el profesor / la profesora')}, ${V('el médico / la médica')}, ${V('el actor / la actriz')}, ${V('el director / la directora')}. Bei Berufen auf <b>-ista</b> und <b>-e</b> sind beide Formen gleich: ${V('el futbolista / la futbolista')}, ${V('el cantante / la cantante')}, ${V('el estudiante / la estudiante')}.</p>
      <p>Fragen und Antworten: ${V('¿Quién es?')} – ${V('Es una cantante.')} · ${V('¿Qué hace?')} – ${V('Es futbolista.')} Bei Berufen steht nach <i>ser</i> <b>kein Artikel</b>: ${V('Soy profesor.')} (nicht <i>soy un profesor</i>, außer mit Zusatz).</p>` }
  ],
  merke: `<ul>
    <li>Zwei Geschlechter: <b>el</b> (männlich), <b>la</b> (weiblich). Mehrzahl: <b>los, las</b>. Ein, eine: <b>un, una</b>.</li>
    <li>Mehrzahl: Vokal → <b>+s</b>, Konsonant → <b>+es</b>, z → <b>ces</b>.</li>
    <li><b>mi, tu, su</b> (Einzahl) und <b>mis, tus, sus</b> (Mehrzahl) richten sich nach der Zahl des Nomens.</li>
    <li>Adjektive passen sich an: alto, alta, altos, altas. Auf -e: grande, grandes.</li>
    <li>Berufe: <b>-o / -a</b> (médico / médica), <b>-ista</b> und viele auf <b>-e</b> gleich (futbolista, cantante). Nach <i>ser</i> ohne Artikel: Soy profesor.</li></ul>`,
  fehler: `<p>Typisch ist, das Adjektiv nicht anzupassen: <s>${E('Mi madre es simpático.')}</s> Richtig ist ${E('Mi madre es simpática.')} Und im Plural steckt das <b>s</b> in <b>drei</b> Wörtern: ${E('mis hermanos altos')}.</p>`,
  eltern: `<ul>
    <li>Neu ist für Ihr Kind, dass jedes Nomen männlich oder weiblich ist (<i>el/la</i>) und dass sich auch Adjektive anpassen. Das ist auf Deutsch kaum vorhanden und braucht Übung.</li>
    <li>Tipp: Nomen immer <b>mit Artikel</b> lernen (<i>la casa</i>, nicht nur <i>casa</i>). Im Vokabeltrainer akzeptiert die Seite die Antwort mit und ohne Artikel.</li>
    <li>Gutes Gespräch: Ihr Kind beschreibt seine Familie mit Adjektiven (<i>Mi abuela es simpática</i>).</li></ul>`,
  karten: [
    ['el padre', 'der Vater'], ['la madre', 'die Mutter'], ['los padres', 'die Eltern'], ['el hermano', 'der Bruder'], ['la hermana', 'die Schwester'], ['los hermanos', 'die Geschwister (auch: die Brüder)'],
    ['el abuelo', 'der Opa, Großvater'], ['la abuela', 'die Oma, Großmutter'], ['el tío', 'der Onkel'], ['la tía', 'die Tante'], ['el primo', 'der Cousin'], ['la prima', 'die Cousine'], ['simpático / simpática', 'nett, sympathisch'],
    ['alto / alta', 'groß (gewachsen)'], ['bajo / baja', 'klein (gewachsen)'], ['divertido / divertida', 'lustig'], ['Mi madre es simpática.', 'Meine Mutter ist nett.'], ['Tengo dos hermanos.', 'Ich habe zwei Geschwister (Brüder).'],
    ['el profesor / la profesora', 'der Lehrer / die Lehrerin'], ['el médico / la médica', 'der Arzt / die Ärztin'], ['el futbolista', 'der Fußballspieler'], ['el cantante', 'der Sänger']
  ],
  pool: [
    A('Welcher Artikel passt zu „madre“?', ['la', 'el', 'los', 'las'], 0, 'madre ist weiblich: la madre.'),
    A('Wie lautet die Mehrzahl von „casa“?', ['casas', 'casaes', 'cases', 'casa'], 0, 'Endet das Wort auf einen Vokal, hängt man -s an.'),
    A('Wie lautet die Mehrzahl von „ciudad“?', ['ciudades', 'ciudads', 'ciudadas', 'ciudadies'], 0, 'Endet das Wort auf einen Konsonanten, hängt man -es an.'),
    A('Wie sagst du „meine Geschwister“?', ['mis hermanos', 'mi hermanos', 'mis hermano', 'mi hermano'], 0, 'Mehrzahl: mis hermanos. Beide Wörter bekommen das s.'),
    A('Welcher Satz ist richtig?', ['Mi madre es simpática.', 'Mi madre es simpático.', 'Mis madre es simpática.', 'Mi madre son simpática.'], 0, 'madre ist weiblich, Einzahl: simpática, und ser heißt es.'),
    A('Was bedeutet „mis“?', ['meine (Mehrzahl)', 'mein (Einzahl)', 'deine (Mehrzahl)', 'seine (Einzahl)'], 0, 'mis = meine, vor einem Nomen in der Mehrzahl.'),
    Z('Welcher Artikel passt: el oder la?', ['el', 'la'], [['padre', 0], ['madre', 1], ['hermano', 0], ['abuela', 1], ['primo', 0], ['tía', 1]], 'Meistens: -o männlich, -a weiblich. padre ist männlich, madre weiblich.'),
    Z('Welches Wort passt davor: mi oder mis?', ['mi', 'mis'], [['hermano', 0], ['abuelos', 1], ['tía', 0], ['primos', 1], ['madre', 0], ['amigas', 1]], 'Einzahl: mi, Mehrzahl: mis.'),
    L('Tengo dos ___ (hermano).', ['hermanos'], 'Mehrzahl von hermano: hermanos.', 'Setze die Mehrzahl ein.'),
    L('___ abuela se llama Marta.', ['mi'], 'abuela ist Einzahl: mi abuela.', 'Setze mi oder mis ein.'),
    L('Mis primos ___ simpáticos.', ['son'], 'Mehrzahl: ellos son.', 'Setze die richtige Form von ser ein.'),
    L('Mi hermana es ___ (alto).', ['alta'], 'hermana ist weiblich, also alta.', 'Setze das Adjektiv in der richtigen Form ein.'),
    L('Mis padres son ___ (simpático).', ['simpáticos'], 'Mehrzahl und männlich: simpáticos.', 'Setze das Adjektiv in der richtigen Form ein.'),
    L('el amigo → ___ amigos', ['los'], 'Die Mehrzahl von el ist los.', 'Setze den Artikel in der Mehrzahl ein.'),
    K('Klicke alle weiblichen Wörter an.', 'padre *madre* hermano *hermana* tío *tía* abuelo *abuela*', 'madre, hermana, tía und abuela sind weiblich.'),
    K('Klicke alle Wörter an, die „mein / meine“ bedeuten.', '*mi* madre y *mis* hermanos y tu gato', 'mi und mis bedeuten „mein“ und „meine“. tu heißt „dein“.'),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'abuelo', 'es', 'muy', 'simpático'], 'Mi abuelo es muy simpático. = Mein Opa ist sehr nett.', true),
    S('Ordne die Wörter zu einem Satz.', ['Tengo', 'dos', 'hermanos', 'y', 'una', 'hermana'], 'Tengo dos hermanos y una hermana.', true),
    H('Mi madre se llama Marta.', 'Du hörst einen Satz. Wer heißt Marta?', ['die Mutter', 'der Vater', 'die Schwester', 'die Oma'], 0, 'Mi madre se llama Marta: die Mutter heißt Marta.'),
    H('Tengo dos hermanas.', 'Du hörst einen Satz. Was bedeutet er?', ['Ich habe zwei Schwestern.', 'Ich habe zwei Brüder.', 'Ich habe eine Schwester.', 'Ich habe zwei Cousinen.'], 0, 'hermanas = Schwestern (weiblich, Mehrzahl).'),
    H('Mis abuelos son muy simpáticos.', 'Du hörst einen Satz. Wer ist nett?', ['die Großeltern', 'die Eltern', 'die Geschwister', 'die Cousins'], 0, 'abuelos = Großeltern (oder Opas).'),
    D('mi hermano', ['mi hermano'], 'mi hermano = mein Bruder.'),
    D('Mi abuela es simpática.', ['Mi abuela es simpática.'], 'Mi abuela es simpática. = Meine Oma ist nett. Das Adjektiv passt sich an (simpática).'),
    L('Mi madre es ___. (Lehrerin)', ['profesora'], 'weiblich: profesora.', 'Schreibe den Beruf.'),
    K('Klicke alle Berufe an.', 'mi padre es *médico* y mi madre es *profesora* y mi hermano es *futbolista*', 'médico, profesora und futbolista.'),
    H('Mi madre es médica.', 'Du hörst einen Satz. Was ist die Mutter von Beruf?', ['Ärztin', 'Lehrerin', 'Sängerin', 'Fußballspielerin'], 0, 'médica = Ärztin.')
  ]
});
