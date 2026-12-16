/* Kapitel 1: ¡Hola! Begrüßen und sich vorstellen (ser, llamarse, Fragewörter). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es1'), {
  inhalt: [
    { h: 'Begrüßen und verabschieden', html: `
      <p>Wie du grüßt, hängt von der Tageszeit ab:</p>
      ${tab(['Spanisch', 'Wann?', 'Deutsch'], [
        [V('Buenos días'), 'am Morgen und Vormittag', 'guten Morgen / guten Tag'],
        [V('Buenas tardes'), 'ab Mittag bis zum Abend', 'guten Tag / guten Nachmittag'],
        [V('Buenas noches'), 'am Abend und in der Nacht', 'guten Abend / gute Nacht'],
        [V('Hola'), 'jederzeit, unter Freunden', 'hallo']
      ])}
      <p>Zum Verabschieden sagst du ${V('adiós')}, ${V('hasta luego')} (bis später), ${V('hasta mañana')} (bis morgen) oder unter Freunden ${V('chao')}.</p>
      <p>Wie geht’s? ${V('¿Qué tal?')} oder ${V('¿Cómo estás?')} Antworten: ${V('Muy bien, gracias.')} · ${V('Bien.')} · ${V('Regular.')} (so lala) · ${V('Mal.')}</p>` },
    { h: 'Sich vorstellen: llamarse (heißen)', html: `
      <p>Auf Spanisch sagst du nicht „ich bin …“, sondern „ich nenne mich …“: ${V('Me llamo Pablo.')} Das Verb ${E('llamarse')} hat ein kleines Wort davor, das dazugehört (${E('me, te, se, nos, os, se')}).</p>
      ${tab(['Person', 'Form', 'Deutsch'], [
        [E('yo'), V('me llamo'), 'ich heiße'], [E('tú'), V('te llamas'), 'du heißt'], [E('él / ella / usted'), V('se llama'), 'er / sie heißt, Sie heißen'],
        [E('nosotros / nosotras'), V('nos llamamos'), 'wir heißen'], [E('vosotros / vosotras'), V('os llamáis'), 'ihr heißt'], [E('ellos / ellas / ustedes'), V('se llaman'), 'sie heißen, Sie heißen']
      ])}
      <p>Fragen: ${V('¿Cómo te llamas?')} (zu einem Kind oder Freund) und ${V('¿Cómo se llama usted?')} (höflich, zu Erwachsenen). Zum Kennenlernen sagst du ${V('Mucho gusto.')} (Freut mich.) Ein Junge sagt auch ${V('Encantado.')}, ein Mädchen ${V('Encantada.')}</p>` },
    { h: 'ser: sein, wenn es um Herkunft und Wesen geht', html: `
      <p>${E('ser')} ist unregelmäßig. Diese Formen musst du auswendig lernen:</p>
      ${tab(['Person', 'ser', 'Beispiel'], [
        [E('yo'), V('soy'), V('Soy de Austria.')], [E('tú'), V('eres'), V('¿De dónde eres?')], [E('él / ella / usted'), V('es'), V('Ella es de Madrid.')],
        [E('nosotros / nosotras'), V('somos'), V('Somos amigos.')], [E('vosotros / vosotras'), V('sois'), V('¿Sois de Roma?')], [E('ellos / ellas / ustedes'), V('son'), V('Ellos son de Francia.')]
      ])}
      <p>Die Personwörter (${E('yo, tú, …')}) lässt man meist weg, weil die Verbform schon zeigt, wer gemeint ist: ${V('Soy de Viena.')} Man benutzt sie nur zur Betonung oder bei Gegensätzen: ${V('Yo soy de Viena, ¿y tú?')}</p>
      <p><b>tú</b> sagst du zu Kindern, Freunden und der Familie, <b>usted</b> (mit der Form von „er/sie“) zu Erwachsenen, die du nicht gut kennst. <b>vosotros</b> ist in Spanien die Mehrzahl von „du“ (ihr).</p>` },
    { h: 'Länder und Nationalitäten', html: `
      <p>Die Ländernamen stehen ohne Artikel: ${V('Austria')}, ${V('Alemania')}, ${V('España')}, ${V('Italia')}, ${V('Francia')}. Nationalitäten und Sprachen schreibt man auf Spanisch <b>klein</b>.</p>
      ${tab(['Land', 'er (männlich)', 'sie (weiblich)'], [
        [E('Austria'), V('austriaco'), V('austriaca')], [E('Alemania'), V('alemán'), V('alemana')], [E('España'), V('español'), V('española')],
        [E('Italia'), V('italiano'), V('italiana')], [E('Francia'), V('francés'), V('francesa')]
      ])}
      <p>Ein Junge sagt ${V('Soy austriaco.')}, ein Mädchen ${V('Soy austriaca.')} Oder mit dem Land: ${V('Soy de Austria.')}</p>` },
    { h: 'Fragewörter', html: `
      <p>Alle Fragewörter haben einen <b>Akzent</b>:</p>
      ${tab(['Fragewort', 'Bedeutung', 'Beispiel'], [
        [V('¿Cómo?'), 'wie', V('¿Cómo te llamas?')], [V('¿Dónde?'), 'wo', V('¿Dónde estás?')], [V('¿De dónde?'), 'woher', V('¿De dónde eres?')],
        [V('¿Quién?'), 'wer', V('¿Quién es ella?')], [V('¿Qué?'), 'was', V('¿Qué tal?')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>ser</b>: soy, eres, es, somos, sois, son (unregelmäßig!).</li>
    <li><b>llamarse</b>: me llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman.</li>
    <li>Das Personwort (yo, tú, …) fällt meistens weg.</li>
    <li>tú für Freunde, usted für höfliche Anrede; vosotros ist „ihr“ in Spanien.</li>
    <li>Nationalitäten und Sprachen schreibt man klein. Länder stehen ohne Artikel.</li>
    <li>Fragewörter tragen einen Akzent: ¿cómo?, ¿dónde?, ¿quién?, ¿qué?</li></ul>`,
  fehler: `<p>Auf Deutsch sagt man „Ich komme aus Österreich“ oder „Ich bin Österreicher“. Auf Spanisch gehört das <b>de</b> dazu, wenn du das Land nennst: ${E('Soy de Austria.')} und nicht <s>${E('Soy Austria.')}</s> (das hieße „Ich bin Österreich“). Ein zweiter Klassiker: Nationalitäten werden klein geschrieben, ${E('soy alemán')}, nicht <s>${E('Soy Alemán')}</s>.</p>`,
  eltern: `<ul>
    <li>Ihr Kind lernt, sich vorzustellen, zu begrüßen und zu sagen, woher es kommt. Das Verb <i>ser</i> (sein) muss es auswendig können.</li>
    <li>Üben Sie das Kennenlernen im Rollenspiel: Sie lesen die deutschen Fragen vor, Ihr Kind antwortet auf Spanisch. Im Eltern-Modus mit „Ich lese Deutsch vor“ geht das mit Lösung und Vorlesen.</li>
    <li>Typisch: das Personwort wird weggelassen (<i>Soy de Viena</i>, nicht <i>Yo soy de Viena</i>) und Fragewörter haben einen Akzent.</li></ul>`,
  karten: [
    ['hola', 'hallo'], ['buenos días', 'guten Morgen, guten Tag (am Vormittag)'], ['buenas tardes', 'guten Tag (am Nachmittag)'], ['buenas noches', 'guten Abend, gute Nacht'],
    ['adiós', 'auf Wiedersehen'], ['hasta luego', 'bis später'], ['hasta mañana', 'bis morgen'], ['¿Qué tal?', 'Wie geht’s?'], ['Muy bien, gracias.', 'Sehr gut, danke.'],
    ['¿Cómo te llamas?', 'Wie heißt du?'], ['Me llamo Ana.', 'Ich heiße Ana.'], ['Mucho gusto.', 'Freut mich.'], ['¿De dónde eres?', 'Woher kommst du?'],
    ['Soy de Austria.', 'Ich komme aus Österreich.'], ['el amigo / la amiga', 'der Freund / die Freundin'], ['alemán / alemana', 'deutsch (männlich / weiblich)']
  ],
  pool: [
    A('Welche Begrüßung passt am Morgen?', ['Buenos días', 'Buenas noches', 'Hasta luego', 'Buenas tardes'], 0, 'Buenos días sagt man am Morgen und Vormittag.'),
    A('Was bedeutet „¿Cómo te llamas?“?', ['Wie heißt du?', 'Woher kommst du?', 'Wie geht’s?', 'Wo wohnst du?'], 0, 'llamarse = heißen: ¿Cómo te llamas? = Wie heißt du?'),
    A('Wie sagst du „Ich komme aus Österreich“?', ['Soy de Austria.', 'Eres de Austria.', 'Soy Austria.', 'Me llamo de Austria.'], 0, 'Herkunft: ser + de + Land. Soy de Austria.'),
    A('Wie fragst du eine erwachsene Person höflich nach ihrem Namen?', ['¿Cómo se llama usted?', '¿Cómo te llamas?', '¿Cómo me llamo?', '¿Cómo llamas?'], 0, 'Höflich (usted) benutzt man die Form wie bei „er/sie“: se llama.'),
    A('Welche Schreibung ist richtig?', ['Soy alemán.', 'Soy Alemán.', 'Soy alemàn.'], 0, 'Nationalitäten schreibt man auf Spanisch klein, und das Akzentzeichen ist ´ (á, é …), nie `.'),
    A('Welche Form von ser gehört zu „vosotros“?', ['sois', 'somos', 'son', 'soy'], 0, 'vosotros sois = ihr seid (in Spanien).'),
    L('Yo ___ de Viena.', ['soy'], 'yo soy: ser ist unregelmäßig.', 'Setze die richtige Form von ser ein.'),
    L('¿De dónde ___ tú?', ['eres'], 'tú eres = du bist.', 'Setze die richtige Form von ser ein.'),
    L('Ellos ___ de España.', ['son'], 'ellos son = sie sind.', 'Setze die richtige Form von ser ein.'),
    L('Nosotros ___ amigos.', ['somos'], 'nosotros somos = wir sind.', 'Setze die richtige Form von ser ein.'),
    L('Mi hermana ___ Lucía.', ['se llama'], 'Für „sie“ heißt es se llama.', 'Setze die richtige Form von llamarse ein.'),
    L('Me llamo Pablo. ¿Y tú? ¿Cómo ___ llamas?', ['te'], 'Zu tú gehört te: te llamas.', 'Welches kleine Wort fehlt?'),
    Z('Ordne jedem Personwort die richtige Form von ser zu.', ['soy', 'eres', 'es', 'somos', 'sois', 'son'], [['yo', 0], ['tú', 1], ['ella', 2], ['nosotros', 3], ['vosotros', 4], ['ellos', 5]], 'ser: soy, eres, es, somos, sois, son.'),
    Z('Welches Land passt zur Nationalität?', ['Austria', 'España', 'Alemania', 'Italia'], [['austriaco', 0], ['español', 1], ['alemán', 2], ['italiano', 3], ['austriaca', 0], ['española', 1]], 'austriaco/-a = Österreich, español/-a = Spanien, alemán/alemana = Deutschland, italiano/-a = Italien.'),
    K('Klicke alle Formen des Verbs ser an.', 'Ana *es* de Madrid y nosotros *somos* de Viena y vosotros *sois* de Roma', 'es, somos und sois sind Formen von ser.'),
    K('Klicke alle Fragewörter an.', 'Dime *cómo* te llamas *quién* eres y *dónde* vives', 'cómo, quién und dónde sind Fragewörter, alle mit Akzent.'),
    S('Bringe das kurze Gespräch in die richtige Reihenfolge.', ['Hola, me llamo Ana.', 'Mucho gusto, Ana. Yo me llamo Pablo.', '¿De dónde eres, Pablo?', 'Soy de Viena, ¿y tú?', 'Yo soy de Madrid.'], 'Erst begrüßen, dann sich vorstellen, dann fragen und antworten.', false),
    S('Ordne die Wörter zu einem Satz.', ['Soy', 'de', 'Austria'], 'Soy de Austria. = Ich komme aus Österreich.', true),
    H('Me llamo Lucía.', 'Du hörst einen Satz. Wie heißt die Person?', ['Lucía', 'Luisa', 'Lola', 'Laura'], 0, 'Me llamo Lucía = Ich heiße Lucía.'),
    H('¿De dónde eres?', 'Du hörst eine Frage. Was wird gefragt?', ['Woher kommst du?', 'Wie heißt du?', 'Wie geht’s?', 'Wo wohnst du?'], 0, '¿De dónde eres? = Woher kommst du?'),
    H('Buenas noches.', 'Du hörst einen Gruß. Wann sagt man das?', ['am Abend und in der Nacht', 'am Morgen', 'am frühen Nachmittag', 'nur zum Abschied am Mittag'], 0, 'Buenas noches = guten Abend, gute Nacht.'),
    D('Soy de Austria.', ['Soy de Austria.'], 'Soy de Austria. = Ich komme aus Österreich.'),
    D('Hasta luego.', ['Hasta luego.'], 'Hasta luego = bis später.')
  ]
});
