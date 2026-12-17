/* Kapitel 62 (Band 2, Unidad 9): ¡Vaya! ¡Anda! – Ausrufe, mismo, Gesten und Alltagssprache. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es62'), {
  inhalt: [
    { h: 'Ausrufe: was man in Spanien ständig hört', html: `
      ${tab(['Spanisch', 'Bedeutung', 'Beispiel'], [
        [V('¡Vaya!'), 'Na so was! / Meine Güte!', V('¡Vaya, qué sorpresa!')],
        [V('¡Anda!'), 'Na los! / Ach was! / Komm schon!', V('¡Anda, ven con nosotros!')],
        [V('¡Qué bien!'), 'Wie schön!', V('¡Qué bien que vengas!')],
        [V('¡Qué pena!'), 'Wie schade!', V('¡Qué pena que no puedas venir!')],
        [V('¡Ojalá!'), 'Hoffentlich!', V('¡Ojalá!')],
        [V('¡Ay!'), 'Autsch! / Oh!', V('¡Ay, me duele!')],
        [V('¡Madre mía!'), 'Du meine Güte!', V('¡Madre mía, qué calor!')],
        [V('¡Qué va!'), 'Ach was! / Keineswegs!', V('¿Te molesta? – ¡Qué va!')],
        [V('¡Vale!'), 'OK! / Einverstanden!', V('¿Quedamos a las cinco? – ¡Vale!')],
        [V('¡Venga!'), 'Los! / OK! / Komm!', V('¡Venga, vámonos!')]
      ])}
      <p>Wichtig: Diese Ausrufe haben nicht immer eine wörtliche Übersetzung. Sie zeigen Gefühle: Überraschung, Freude, Mitleid, Zustimmung. Sie klingen vor allem in Spanien (<i>¡Vale!</i>, <i>¡Venga!</i>) sehr natürlich.</p>` },
    { h: 'mismo: derselbe, selbst, genau', html: `
      <p><b>mismo</b> richtet sich nach dem Nomen (<i>mismo, misma, mismos, mismas</i>) und hat zwei Bedeutungen:</p>
      ${tab(['Bedeutung', 'Beispiel', 'Deutsch'], [
        ['derselbe (vor dem Nomen)', V('Tenemos el mismo profesor.'), 'Wir haben denselben Lehrer.'],
        ['derselbe', V('Vivimos en la misma calle.'), 'Wir wohnen in derselben Straße.'],
        ['selbst (nach dem Nomen)', V('Lo hice yo mismo.'), 'Ich habe es selbst gemacht.'],
        ['genau (hier, jetzt)', V('Vivo aquí mismo.'), 'Ich wohne genau hier.'],
        ['ebenso', V('Lo mismo, por favor.'), 'Dasselbe bitte.']
      ])}
      <p>Feste Wendungen: ${V('Es lo mismo.')} (Es ist dasselbe.) · ${V('Da lo mismo.')} (Es ist egal.) · ${V('ahora mismo')} (sofort) · ${V('mañana mismo')} (gleich morgen).</p>` },
    { h: 'Gesten und Höflichkeit', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('dar dos besos'), 'zwei Küsschen geben (Begrüßung in Spanien)'], [V('dar la mano'), 'die Hand geben'], [V('saludar'), 'grüßen'],
        [V('hablar cerca'), 'nah beieinander sprechen (in Spanien üblich)'], [V('la sobremesa'), 'das Sitzenbleiben nach dem Essen'], [V('tutear'), 'duzen'], [V('tratar de usted'), 'siezen']
      ])}
      <p>In Spanien gibt man sich zur Begrüßung unter Freunden und Familie oft <b>zwei Küsschen</b> (${V('dos besos')}), erst auf die rechte, dann auf die linke Wange. Frauen und Männer tun das häufig; Männer geben sich oft die Hand.</p>` }
  ],
  merke: `<ul>
    <li>Ausrufe: <b>¡Vaya! ¡Anda! ¡Venga! ¡Vale! ¡Madre mía! ¡Qué va! ¡Qué bien! ¡Qué pena!</b></li>
    <li><b>mismo/a/os/as</b> = derselbe (vor dem Nomen): <i>el mismo profesor</i>. Nach dem Nomen / Pronomen = selbst: <i>yo mismo</i>.</li>
    <li><b>ahora mismo</b> = sofort · <b>aquí mismo</b> = genau hier · <b>lo mismo</b> = dasselbe.</li>
    <li>Begrüßung: <b>dar dos besos, dar la mano</b>. <b>tutear</b> (duzen) · <b>tratar de usted</b> (siezen).</li></ul>`,
  fehler: `<p><i>mismo</i> richtet sich nach dem Nomen: <s>${E('la mismo calle')}</s> → ${E('la misma calle')}. Und <i>¡Vale!</i> sagt man in Lateinamerika oft nicht; dort sagt man eher <i>¡Bueno!</i> oder <i>¡Está bien!</i>, in Mexiko <i>¡Órale!</i> oder <i>¡Va!</i>. Beim Reisen darauf achten, wo du bist.</p>`,
  eltern: `<ul>
    <li>Reagieren Sie auf Spanisch mit Ausrufen: Das Kind erzählt etwas, Sie sagen <i>¡Vaya!</i> / <i>¡Qué bien!</i> / <i>¡Qué pena!</i>. Dann tauschen Sie die Rollen.</li>
    <li>Fragen Sie: <i>¿Quedamos a las cinco?</i> – <i>¡Vale!</i> oder <i>¡Venga!</i></li></ul>`,
  karten: [
    ['¡Vaya!', 'Na so was!'], ['¡Anda!', 'Na los! / Ach was!'], ['¡Madre mía!', 'Du meine Güte!'], ['¡Qué va!', 'Ach was! / Keineswegs!'], ['¡Vale!', 'OK!'], ['¡Venga!', 'Los! / OK!'], ['¡Qué bien!', 'Wie schön!'], ['¡Qué pena!', 'Wie schade!'],
    ['el mismo', 'derselbe'], ['la misma', 'dieselbe'], ['ahora mismo', 'sofort'], ['aquí mismo', 'genau hier'], ['Es lo mismo.', 'Es ist dasselbe.'], ['Da lo mismo.', 'Es ist egal.'], ['yo mismo', 'ich selbst'],
    ['dar dos besos', 'zwei Küsschen geben'], ['dar la mano', 'die Hand geben'], ['tutear', 'duzen'], ['tratar de usted', 'siezen'], ['la sobremesa', 'das Sitzenbleiben nach dem Essen']
  ],
  pool: [
    A('Was sagst du, wenn du „OK“ meinst (Spanien)?', ['¡Vale!', '¡Vaya!', '¡Anda!', '¡Ay!'], 0, '¡Vale! = OK.'),
    A('Was bedeutet „¡Madre mía!“', ['Du meine Güte!', 'Meine Mutter!', 'Gute Nacht!', 'Guten Appetit!'], 0, 'Ausruf der Überraschung.'),
    A('Was bedeutet „¡Qué va!“', ['Ach was! / Keineswegs!', 'Wohin geht es?', 'Was kommt?', 'Hoffentlich!'], 0, '¡Qué va! = Ach was!'),
    A('Was bedeutet „ahora mismo“?', ['sofort', 'später', 'gestern', 'nie'], 0, 'ahora mismo = sofort.'),
    A('Welche Form passt? „Vivimos en la ___ calle.“', ['misma', 'mismo', 'mismas', 'mismos'], 0, 'calle ist weiblich.'),
    A('Welche Form passt? „Tenemos el ___ profesor.“', ['mismo', 'misma', 'mismas', 'mismos'], 0, 'profesor männlich.'),
    A('Was bedeutet „Da lo mismo“?', ['Es ist egal.', 'Gib es mir.', 'Gib mir dasselbe.', 'Es gibt ein Problem.'], 0, 'Da lo mismo = egal.'),
    A('Was bedeutet „dar dos besos“?', ['zwei Küsschen geben', 'zweimal anrufen', 'zwei Geschenke geben', 'zweimal grüßen'], 0, 'besos = Küsse.'),
    L('¿Quedamos a las cinco? – ¡___ ! (OK)', ['Vale', 'vale'], '¡Vale!', 'Schreibe das Wort.'),
    L('Lo hice yo ___ . (selbst)', ['mismo'], 'yo mismo.', 'Schreibe das Wort.'),
    L('Vengo ahora ___ . (sofort)', ['mismo'], 'ahora mismo.', 'Schreibe das Wort.'),
    L('Es lo ___ . (dasselbe)', ['mismo'], 'lo mismo.', 'Schreibe das Wort.'),
    L('¡___ , qué sorpresa! (Na so was)', ['Vaya', 'vaya'], '¡Vaya!', 'Schreibe das Wort.'),
    L('Mis amigos y yo vivimos en la ___ calle. (dieselbe)', ['misma'], 'misma.', 'Schreibe das Wort.'),
    Z('Freude oder Mitleid?', ['Freude', 'Mitleid'], [['¡Qué bien!', 0], ['¡Qué alegría!', 0], ['¡Qué pena!', 1], ['¡Qué lástima!', 1]], 'bien und alegría = Freude; pena und lástima = Mitleid.'),
    Z('tutear oder usted?', ['duzen (tú)', 'siezen (usted)'], [['¿Cómo te llamas?', 0], ['¿Cómo se llama usted?', 1], ['¿Puedes ayudarme?', 0], ['¿Puede ayudarme?', 1]], 'Mit tú sagst du te / -s, mit usted se / -.'),
    K('Klicke die Ausrufe an.', 'Cuando me sorprendo digo *vaya* y cuando animo a alguien digo *anda*', 'vaya (Überraschung) und anda (Ermunterung).'),
    K('Klicke alle Formen von „mismo“ an.', 'Tenemos el *mismo* profesor y vivimos en la *misma* calle', 'mismo und misma.'),
    S('Ordne die Wörter zu einem Satz.', ['Tenemos', 'el', 'mismo', 'profesor'], 'Tenemos el mismo profesor.', true),
    S('Ordne die Wörter zu einem Satz.', ['Voy', 'ahora', 'mismo'], 'Voy ahora mismo.', true),
    H('¡Vaya! No sabía que vivías aquí mismo.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie ist überrascht, dass du hier wohnst.', 'Sie ist wütend.', 'Sie ist müde.', 'Sie hat Hunger.'], 0, 'vaya = Überraschung; aquí mismo = genau hier.'),
    H('¿Quedamos a las cinco? – ¡Vale!', 'Du hörst ein kurzes Gespräch. Was antwortet die zweite Person?', ['Sie ist einverstanden.', 'Sie sagt ab.', 'Sie fragt nach dem Ort.', 'Sie kommt später.'], 0, 'vale = einverstanden.'),
    H('Es lo mismo, no pasa nada.', 'Du hörst einen Satz. Was heißt das?', ['Es ist dasselbe, es macht nichts.', 'Es ist anders.', 'Es ist schlimm.', 'Es ist neu.'], 0, 'lo mismo = dasselbe.'),
    D('Voy ahora mismo.', ['Voy ahora mismo.'], 'Ich komme sofort.'),
    D('Madre mía, qué calor.', ['Madre mía, qué calor.', 'Madre mia, que calor.', '¡Madre mía, qué calor!'], 'Du meine Güte, ist das heiß.')
  ]
});
