/* es25: Der Subjuntivo: Bildung und erste Auslöser. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es25'), {
  inhalt: [
    { h: 'Was ist der Subjuntivo?', html: `
      <p>Bisher hast du mit dem <b>Indikativ</b> gesprochen: Wirklichkeit und Tatsachen (${E('Hablo español.')}). Der <b>Subjuntivo</b> (Konjunktiv) kommt dazu, wenn es um <b>Wünsche, Gefühle, Zweifel, Möglichkeiten oder Aufforderungen</b> geht. Er steht fast immer in einem <b>Nebensatz mit „que“</b>.</p>
      <p>${V('Quiero que vengas a mi fiesta.')} (Ich möchte, dass du auf meine Party kommst.) · ${V('Espero que llueva menos.')} (Ich hoffe, dass es weniger regnet.)</p>
      <p>Wichtig: Es sind <b>zwei verschiedene Personen</b>: Ich möchte (ich), dass <b>du</b> kommst (du). Bei <b>einer</b> Person nimmst du den Infinitiv: ${V('Quiero venir.')} (Ich möchte kommen.)</p>` },
    { h: 'Die Formen des Presente de subjuntivo', html: `
      <p>Du kennst sie schon vom verneinten Imperativ (<i>no hables, no comas</i>). Die Regel ist: Nimm die <b>yo-Form</b> im Präsens, streiche das <b>-o</b> und hänge den „umgekehrten“ Vokal an: bei <b>-ar</b> kommt <b>-e</b>, bei <b>-er / -ir</b> kommt <b>-a</b>.</p>
      ${tab(['Person', 'hablar', 'comer', 'vivir'], [
        ['yo', V('hable'), V('coma'), V('viva')],
        ['tú', V('hables'), V('comas'), V('vivas')],
        ['él / ella', V('hable'), V('coma'), V('viva')],
        ['nosotros', V('hablemos'), V('comamos'), V('vivamos')],
        ['vosotros', V('habléis'), V('comáis'), V('viváis')],
        ['ellos / ellas', V('hablen'), V('coman'), V('vivan')]
      ])}
      <p>Verben mit unregelmäßiger yo-Form übernehmen sie: ${E('tengo → tenga')}, ${E('hago → haga')}, ${E('salgo → salga')}, ${E('vengo → venga')}, ${E('digo → diga')}. Einige sind ganz eigen: ${V('sea')} (ser), ${V('vaya')} (ir), ${V('esté')} (estar), ${V('sepa')} (saber), ${V('dé')} (dar).</p>` },
    { h: 'Wann folgt der Subjuntivo?', html: `
      ${tab(['Bedeutung', 'Einleitung', 'Beispiel'], [
        ['Wunsch, Bitte, Befehl', V('querer que') + ', ' + V('pedir que') + ', ' + V('necesitar que'), V('Quiero que me ayudes.')],
        ['Gefühl', V('me alegra que') + ', ' + V('espero que') + ', ' + V('me gusta que'), V('Espero que estés bien.')],
        ['Zweifel, Möglichkeit', V('es posible que') + ', ' + V('no creo que') + ', ' + V('quizás'), V('Es posible que llueva.')],
        ['Meinung / Notwendigkeit', V('es importante que') + ', ' + V('es necesario que'), V('Es importante que estudies.')]
      ])}
      <p>Bei <b>sicheren Dingen</b> bleibt es im Indikativ: ${V('Creo que viene.')} (Ich glaube, dass er kommt.) – aber ${V('No creo que venga.')} (Ich glaube nicht, dass er kommt.)</p>` },
    { h: 'Nützliche feste Wendungen', html: `
      <p>${V('¡Que tengas un buen día!')} (Einen schönen Tag!) · ${V('¡Que lo pases bien!')} (Viel Spaß!) · ${V('¡Que descanses!')} (Schlaf gut!) · ${V('¡Que te mejores!')} (Gute Besserung!) · ${V('Ojalá que salga bien.')} (Hoffentlich geht es gut aus.)</p>` }
  ],
  merke: `<ul>
    <li>Subjuntivo nach Wunsch, Gefühl, Zweifel, Notwendigkeit, meist mit <b>que</b> und <b>zwei Personen</b>: Quiero <b>que vengas</b>.</li>
    <li>Bildung: yo-Form ohne -o + <b>-e-Endungen</b> (bei -ar) oder <b>-a-Endungen</b> (bei -er/-ir): hable, hables … / coma, comas …</li>
    <li>Eigene Formen: <b>sea, vaya, esté, sepa, dé</b>.</li>
    <li>Nur eine Person? Dann Infinitiv: <b>Quiero venir</b> (nicht „que venga“).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Quiero que vienes.')}</s> → ${E('Quiero que vengas.')} Und bei gleichem Subjekt kein <i>que</i>: <s>${E('Quiero que voy.')}</s> → ${E('Quiero ir.')} Nach <i>creer que</i> (bejaht) bleibt es beim Indikativ: ${E('Creo que viene.')}</p>`,
  eltern: `<ul>
    <li>Der Subjuntivo ist für Kinder in der Unterstufe ein <b>erster Einblick</b>. Wichtig sind <i>quiero que, espero que, es posible que</i> und die Bildungsregel (yo-Form ohne -o + umgekehrter Vokal).</li>
    <li>Eselsbrücke: Bei -ar-Verben kommt ein <b>e</b>, bei -er/-ir-Verben ein <b>a</b> – „<i>Das Gegenteil vom Infinitiv</i>“.</li>
    <li>Die Kapitel-Aufgaben bleiben bei einfachen Sätzen. Mehr dazu kommt in den nächsten Kapiteln.</li></ul>`,
  karten: [
    ['quiero que vengas', 'ich möchte, dass du kommst'], ['espero que estés bien', 'ich hoffe, dass es dir gut geht'], ['es posible que llueva', 'es kann sein, dass es regnet'], ['es importante que estudies', 'es ist wichtig, dass du lernst'],
    ['hable', 'ich spreche (Subjuntivo)'], ['hables', 'du sprichst (Subj.)'], ['coma', 'ich esse (Subj.)'], ['vivamos', 'wir leben (Subj.)'], ['tenga', 'ich habe (Subj.)'],
    ['sea', 'sei (Subj. von ser)'], ['vaya', 'gehe (Subj. von ir)'], ['esté', 'sei (Subj. von estar)'], ['¡Que tengas un buen día!', 'Einen schönen Tag!'], ['¡Que descanses!', 'Schlaf gut!'], ['ojalá', 'hoffentlich'], ['quizás', 'vielleicht']
  ],
  pool: [
    A('Welche Form ist richtig? „Ich möchte, dass du kommst.“', ['Quiero que vengas.', 'Quiero que vienes.', 'Quiero que venir.', 'Quiero vengas.'], 0, 'quiero que + Subjuntivo.'),
    A('Wie heißt der Subjuntivo von „hablar“ (yo)?', ['hable', 'hablo', 'habla', 'hablaré'], 0, '-ar → -e.'),
    A('Wie heißt der Subjuntivo von „comer“ (tú)?', ['comas', 'comes', 'comerás', 'comías'], 0, '-er → -a: comas.'),
    A('Wie heißt der Subjuntivo von „tener“ (yo)?', ['tenga', 'tengo', 'tengas', 'tene'], 0, 'yo-Form tengo → tenga.'),
    A('Welcher Satz braucht den Subjuntivo?', ['Espero que estés bien.', 'Creo que estás bien.', 'Sé que estás bien.', 'Veo que estás bien.'], 0, 'espero que → Subjuntivo.'),
    A('Wie sagst du „Ich möchte kommen“ (nur eine Person)?', ['Quiero venir.', 'Quiero que venga.', 'Quiero que vengo.', 'Quiero que vengas.'], 0, 'Bei gleichem Subjekt: Infinitiv.'),
    L('Quiero que tú ___ conmigo. (venir)', ['vengas'], 'venir → vengas.', 'Setze den Subjuntivo ein.'),
    L('Espero que ella ___ bien. (estar)', ['esté', 'este'], 'estar → esté.', 'Setze den Subjuntivo ein.'),
    L('Es importante que nosotros ___ mucho. (estudiar)', ['estudiemos'], 'estudiar → estudiemos.', 'Setze den Subjuntivo ein.'),
    L('Es posible que ___ mañana. (llover)', ['llueva'], 'llover → llueva.', 'Setze den Subjuntivo ein.'),
    L('Quiero que ellos ___ aquí. (comer)', ['coman'], 'comer → coman.', 'Setze den Subjuntivo ein.'),
    L('Espero que tú ___ un buen día. (tener)', ['tengas'], 'tener → tengas.', 'Setze den Subjuntivo ein.'),
    Z('Indikativ oder Subjuntivo?', ['Indikativ', 'Subjuntivo'], [['hablo', 0], ['hable', 1], ['comes', 0], ['comas', 1]], 'hablo, comes = Indikativ; hable, comas = Subjuntivo.'),
    Z('Ordne die Einleitung zu.', ['Wunsch', 'Gefühl', 'Zweifel'], [['quiero que', 0], ['espero que', 1], ['es posible que', 2]], 'quiero que = Wunsch, espero que = Gefühl/Hoffnung, es posible que = Möglichkeit/Zweifel.'),
    K('Klicke alle Subjuntivo-Formen an.', 'quiero que *vengas* y espero que *estés* bien pero yo estoy en casa', 'vengas und estés.'),
    K('Klicke die Einleitungen an, die einen Subjuntivo auslösen.', '*espero* que llueva y *quiero* que vengas y creo que viene', 'espero que und quiero que lösen den Subjuntivo aus.'),
    S('Ordne die Wörter zu einem Satz.', ['Quiero', 'que', 'vengas', 'a', 'mi', 'fiesta'], 'Quiero que vengas a mi fiesta.', true),
    S('Ordne die Wörter zu einem Satz.', ['Espero', 'que', 'estés', 'bien'], 'Espero que estés bien.', true),
    H('Quiero que vengas a mi fiesta.', 'Du hörst einen Satz. Was möchte die Person?', ['dass du zur Party kommst', 'dass du nach Hause gehst', 'dass du ein Geschenk kaufst', 'dass du mit ihr lernst'], 0, 'fiesta = Party.'),
    H('Es posible que llueva mañana.', 'Du hörst einen Satz. Was stimmt?', ['Vielleicht regnet es morgen.', 'Es regnet morgen ganz sicher.', 'Es regnet heute.', 'Es schneit morgen.'], 0, 'es posible que = vielleicht.'),
    H('¡Que tengas un buen día!', 'Du hörst einen Wunsch. Was wird gewünscht?', ['einen schönen Tag', 'gute Besserung', 'gute Nacht', 'viel Glück'], 0, 'un buen día = einen schönen Tag.'),
    D('Quiero que vengas.', ['Quiero que vengas.'], 'Ich möchte, dass du kommst.'),
    D('Espero que estés bien.', ['Espero que estés bien.'], 'Ich hoffe, dass es dir gut geht.')
  ]
});
