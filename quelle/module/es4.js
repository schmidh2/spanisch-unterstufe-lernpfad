/* es4: Verben auf -ar und das kleine Wort no. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es4'), {
  inhalt: [
    { h: 'Schule und Fächer', html: `
      <p>Das sagst du über deine Schule (${E('el colegio')}) und deine Klasse (${E('la clase')}):</p>
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el profesor / la profesora'), 'Lehrer / Lehrerin', V('el alumno / la alumna'), 'Schüler / Schülerin'],
        [V('la mochila'), 'Rucksack, Schultasche', V('el libro'), 'Buch'],
        [V('el cuaderno'), 'Heft', V('el lápiz'), 'Bleistift'],
        [V('el bolígrafo'), 'Kugelschreiber', V('la goma'), 'Radiergummi'],
        [V('las matemáticas'), 'Mathematik', V('el inglés'), 'Englisch'],
        [V('la música'), 'Musik', V('la educación física'), 'Turnen, Sport']
      ])}
      <p>${V('hoy')} heißt „heute“, ${V('mucho')} „viel“ und ${V('un poco')} „ein bisschen“.</p>` },
    { h: 'Verben auf -ar', html: `
      <p>Viele Verben enden im Infinitiv auf <b>-ar</b>: ${V('hablar')} (sprechen), ${V('estudiar')} (lernen), ${V('trabajar')} (arbeiten), ${V('cantar')} (singen), ${V('escuchar')} (zuhören), ${V('mirar')} (anschauen), ${V('necesitar')} (brauchen).</p>
      <p>Sie sind <b>regelmäßig</b>: Du nimmst den <b>Stamm</b> (Infinitiv ohne -ar) und hängst die Endung an.</p>
      ${tab(['Person', 'Endung', 'hablar'], [
        [E('yo'), '-o', V('hablo')], [E('tú'), '-as', V('hablas')], [E('él / ella / usted'), '-a', V('habla')],
        [E('nosotros / nosotras'), '-amos', V('hablamos')], [E('vosotros / vosotras'), '-áis', V('habláis')], [E('ellos / ellas / ustedes'), '-an', V('hablan')]
      ])}
      <p>Beispiele: ${V('Estudio español.')} · ${V('Mi madre trabaja en Viena.')} · ${V('Hablamos alemán.')} Mit dem Konjugationstrainer übst du die Formen auch einzeln.</p>` },
    { h: 'Verneinen mit no', html: `
      <p>Zum Verneinen setzt du <b>no</b> direkt <b>vor das Verb</b>: ${V('No hablo francés.')} · ${V('Mi hermano no estudia mucho.')}</p>
      <p>Ja/Nein-Fragen unterscheiden sich in der Schrift nur durch die Zeichen, in der Sprache durch die Satzmelodie: ${V('¿Hablas español?')} – ${V('Sí, hablo un poco.')} / ${V('No, no hablo español.')}</p>` },
    { h: 'hay: es gibt', html: `
      <p>${E('hay')} bedeutet „es gibt“ und verändert sich nie, ob es um eines oder mehrere geht: ${V('Hay un libro.')} · ${V('Hay tres libros.')} Verneint: ${V('No hay libros.')} Fragen: ${V('¿Qué hay en la mochila?')} · ${V('¿Hay un profesor?')}</p>
      <p>Nach ${E('hay')} stehen meistens <b>unbestimmte</b> Artikel oder Zahlen (${E('un, una, dos, tres …')}), nicht ${E('el, la')}.</p>` },
    { h: 'estar: wo etwas ist und wie es geht', html: `
      <p>${E('estar')} ist unregelmäßig. Du benutzt es für den <b>Ort</b> und für das <b>Befinden</b>:</p>
      ${tab(['Person', 'estar', 'Beispiel'], [
        [E('yo'), V('estoy'), V('Estoy en la clase.')], [E('tú'), V('estás'), V('¿Cómo estás?')], [E('él / ella / usted'), V('está'), V('El libro está en la mochila.')],
        [E('nosotros / nosotras'), V('estamos'), V('Estamos en el colegio.')], [E('vosotros / vosotras'), V('estáis'), V('¿Estáis bien?')], [E('ellos / ellas / ustedes'), V('están'), V('Los lápices están en la mesa.')]
      ])}
      <p><b>hay</b> oder <b>estar</b>? ${V('Hay un libro en la mesa.')} sagt, <i>dass</i> da ein Buch liegt (neu, unbestimmt). ${V('El libro está en la mesa.')} sagt, <i>wo</i> das bestimmte Buch ist, von dem man schon spricht.</p>
      <p>Ortswörter: ${V('en')} (in, auf), ${V('en la mesa')} (auf dem Tisch), ${V('en la mochila')} (in der Tasche).</p>` },
    { h: 'Noch mehr Fächer', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la historia'), 'Geschichte', V('la geografía'), 'Geografie'],
        [V('la biología'), 'Biologie', V('la informática'), 'Informatik'],
        [V('el arte'), 'Zeichnen', V('la lengua'), 'Muttersprache, Sprache']
      ])}
      <p>${V('Mi asignatura favorita es la música.')} (Mein Lieblingsfach ist Musik.)</p>` }
  ],
  merke: `<ul>
    <li>-ar-Verben: Stamm + <b>-o, -as, -a, -amos, -áis, -an</b>.</li>
    <li><b>no</b> steht direkt vor dem Verb: No hablo francés.</li>
    <li><b>hay</b> = es gibt (Einzahl und Mehrzahl gleich), danach un/una oder Zahlen.</li>
    <li><b>estar</b>: estoy, estás, está, estamos, estáis, están (Ort und Befinden).</li>
    <li>hay: <i>dass</i> etwas da ist. estar: <i>wo</i> etwas ist.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Hay el libro en la mesa.')}</s> Nach <i>hay</i> steht kein bestimmter Artikel, richtig ist ${E('Hay un libro en la mesa.')} oder ${E('El libro está en la mesa.')} Außerdem vergessen viele den Akzent bei ${E('habláis')}, ${E('estás')} und ${E('está')}: Der Akzent ändert den Klang und manchmal die Bedeutung.</p>`,
  eltern: `<ul>
    <li>Ihr Kind lernt die ersten regelmäßigen Verben (-ar), das Verneinen mit <i>no</i>, den Unterschied zwischen <i>hay</i> (es gibt) und <i>estar</i> (sich befinden) und viele Schulwörter.</li>
    <li>Die sechs Formen sind das Wichtigste: Im Konjugationstrainer üben Sie am besten mit <i>hablar</i>, <i>estudiar</i>, <i>trabajar</i>.</li>
    <li>Fragen Sie Ihr Kind nach dem Rucksack: „Was ist in deiner Schultasche?“ Es antwortet mit <i>Hay …</i>. Im Eltern-Modus sehen Sie die Lösung.</li></ul>`,
  karten: [
    ['la clase', 'die Klasse, der Unterricht'], ['el profesor', 'der Lehrer'], ['la profesora', 'die Lehrerin'], ['el alumno / la alumna', 'der Schüler / die Schülerin'], ['la mochila', 'der Rucksack, die Schultasche'],
    ['el libro', 'das Buch'], ['el cuaderno', 'das Heft'], ['el lápiz', 'der Bleistift'], ['el bolígrafo', 'der Kugelschreiber'], ['la goma', 'der Radiergummi'], ['las matemáticas', 'Mathematik'], ['la música', 'Musik'],
    ['la educación física', 'Turnen, Sport'], ['el inglés', 'Englisch'], ['hablar', 'sprechen'], ['estudiar', 'lernen, studieren'], ['trabajar', 'arbeiten'], ['hay', 'es gibt'], ['No hay clase hoy.', 'Heute gibt es keinen Unterricht.'],
    ['¿Qué hay en la mochila?', 'Was ist in der Schultasche?'], ['la lengua', 'Muttersprache, Sprache'], ['la historia', 'Geschichte'], ['la geografía', 'Geografie'], ['la biología', 'Biologie'], ['el arte', 'Zeichnen'],
    ['la informática', 'Informatik']
  ],
  pool: [
    A('Welche Form passt? „Yo ___ español.“', ['hablo', 'hablas', 'habla', 'hablan'], 0, 'yo → -o: hablo.'),
    A('Wie sagst du „Wir lernen Englisch“?', ['Estudiamos inglés.', 'Estudio inglés.', 'Estudian inglés.', 'Estudiáis inglés.'], 0, 'nosotros → -amos: estudiamos.'),
    A('Was bedeutet „Hay un libro en la mesa.“?', ['Es gibt ein Buch auf dem Tisch.', 'Das Buch ist rot.', 'Ich habe ein Buch.', 'Das Buch auf dem Tisch ist meines.'], 0, 'hay = es gibt.'),
    A('Wie sagst du „Ich spreche kein Französisch“?', ['No hablo francés.', 'Hablo no francés.', 'Francés no hablo.', 'No hablar francés.'], 0, 'no steht direkt vor dem Verb.'),
    A('Welcher Satz ist richtig?', ['El libro está en la mochila.', 'Hay el libro en la mochila.', 'El libro hay en la mochila.'], 0, 'Das bestimmte Buch (el libro): estar. Hay braucht un/una oder eine Zahl.'),
    A('Welche Endung haben -ar-Verben bei „vosotros“?', ['-áis', '-amos', '-an', '-as'], 0, 'vosotros → -áis: habláis, estudiáis.'),
    L('Tú ___ mucho.', ['estudias'], 'tú → -as: estudias.', 'Setze die richtige Form von estudiar ein.'),
    L('Mi madre ___ en Viena.', ['trabaja'], 'ella → -a: trabaja.', 'Setze die richtige Form von trabajar ein.'),
    L('Nosotros ___ alemán.', ['hablamos'], 'nosotros → -amos: hablamos.', 'Setze die richtige Form von hablar ein.'),
    L('Vosotros ___ inglés.', ['habláis'], 'vosotros → -áis: habláis, mit Akzent.', 'Setze die richtige Form von hablar ein.'),
    L('Ellos ___ música.', ['estudian'], 'ellos → -an: estudian.', 'Setze die richtige Form von estudiar ein.'),
    L('En mi mochila ___ tres libros.', ['hay'], 'Es gibt drei Bücher: hay.', 'Setze hay oder está ein.'),
    L('El profesor ___ en la clase.', ['está'], 'Der bestimmte Lehrer, wo er ist: está (mit Akzent).', 'Setze hay oder está ein.'),
    L('No ___ francés. (yo)', ['hablo'], 'No hablo francés. = Ich spreche kein Französisch.', 'Setze die richtige Form von hablar ein.'),
    Z('Ordne jede Form des Verbs hablar der richtigen Person zu.', ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos'], [['hablo', 0], ['hablas', 1], ['habla', 2], ['hablamos', 3], ['habláis', 4], ['hablan', 5]], 'hablo, hablas, habla, hablamos, habláis, hablan.'),
    Z('Fach oder Schulmaterial?', ['Fach', 'Schulmaterial'], [['las matemáticas', 0], ['el cuaderno', 1], ['la música', 0], ['la goma', 1], ['el inglés', 0], ['la mochila', 1]], 'Matemáticas, música und inglés sind Fächer. Cuaderno, goma und mochila sind Schulsachen.'),
    K('Klicke alle Verben an.', 'Mi hermano *estudia* inglés y yo *hablo* español y ellos *trabajan* mucho', 'estudia, hablo und trabajan sind Verben.'),
    K('Klicke alle Schulsachen an.', 'el *libro* la *mochila* el padre la *goma* el *cuaderno* la abuela', 'libro, mochila, goma und cuaderno sind Schulsachen.'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'hablo', 'francés'], 'No hablo francés.', true),
    S('Ordne die Wörter zu einem Satz.', ['Hay', 'tres', 'libros', 'en', 'la', 'mochila'], 'Hay tres libros en la mochila.', true),
    H('Hablo español y un poco de inglés.', 'Du hörst einen Satz. Welche Sprachen spricht die Person?', ['Spanisch und ein bisschen Englisch', 'Deutsch und Spanisch', 'nur Englisch', 'Italienisch und Französisch'], 0, 'hablo español y un poco de inglés.'),
    H('En la mochila hay un cuaderno y dos lápices.', 'Du hörst einen Satz. Was ist in der Schultasche?', ['ein Heft und zwei Bleistifte', 'zwei Hefte und ein Bleistift', 'ein Buch und zwei Radiergummis', 'drei Bücher'], 0, 'un cuaderno y dos lápices.'),
    H('No hay clase hoy.', 'Du hörst einen Satz. Was bedeutet er?', ['Heute gibt es keinen Unterricht.', 'Heute gibt es Unterricht.', 'Der Lehrer ist krank.', 'Heute ist eine Prüfung.'], 0, 'no hay clase hoy = heute gibt es keinen Unterricht.'),
    D('Estudio matemáticas.', ['Estudio matemáticas.'], 'Estudio matemáticas. = Ich lerne Mathematik. Auf matemáticas liegt der Akzent auf dem á.'),
    D('Ellos trabajan mucho.', ['Ellos trabajan mucho.'], 'Ellos trabajan mucho. = Sie arbeiten viel.'),
    Z('Ordne die Fächer zu.', ['Sprache', 'Zahlen', 'Bewegung', 'Kunst'], [['la lengua', 0], ['las matemáticas', 1], ['la educación física', 2], ['el arte', 3]], 'lengua = Sprache, matemáticas = Zahlen, educación física = Bewegung, arte = Kunst.'),
    K('Klicke alle Schulfächer an.', 'hoy tengo *matemáticas* y *historia* y luego *música*', 'matemáticas, historia, música.'),
    D('Mi asignatura favorita es la música.', ['Mi asignatura favorita es la música.'], 'Mein Lieblingsfach ist Musik.')
  ]
});
