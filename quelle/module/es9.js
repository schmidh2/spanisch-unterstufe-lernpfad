/* Kapitel 9: Mi día – reflexive Verben und Tagesablauf. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es9'), {
  inhalt: [
    { h: 'Was sind reflexive Verben?', html: `
      <p>Bei <b>reflexiven (rückbezüglichen) Verben</b> richtet sich die Handlung auf die Person selbst. Du kennst schon ${V('llamarse')} (sich nennen = heißen). Im Infinitiv hängt ein <b>-se</b> hinten dran: ${V('levantarse')} (aufstehen), ${V('ducharse')} (duschen), ${V('acostarse')} (ins Bett gehen).</p>
      <p>Vor der gebeugten Verbform steht ein kleines Wort, das zur Person passt:</p>
      ${tab(['Person', 'Pronomen', 'Beispiel: levantarse'], [
        ['yo', V('me'), V('me levanto')], ['tú', V('te'), V('te levantas')], ['él / ella / usted', V('se'), V('se levanta')],
        ['nosotros', V('nos'), V('nos levantamos')], ['vosotros', V('os'), V('os levantáis')], ['ellos / ellas / ustedes', V('se'), V('se levantan')]
      ])}
      <p>Das Verb selbst wird ganz normal gebeugt. Nur <b>acostarse</b> hat einen Stammwechsel (${E('o → ue')}): ${V('me acuesto')}, aber ${V('nos acostamos')}.</p>` },
    { h: 'Tagesablauf: wichtige Verben', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('despertarse'), 'aufwachen'], [V('levantarse'), 'aufstehen'], [V('ducharse'), 'duschen'], [V('lavarse los dientes'), 'sich die Zähne putzen'],
        [V('desayunar'), 'frühstücken'], [V('ir al colegio'), 'zur Schule gehen'], [V('almorzar / comer'), 'zu Mittag essen'], [V('hacer los deberes'), 'die Hausübung machen'],
        [V('cenar'), 'zu Abend essen'], [V('acostarse'), 'ins Bett gehen']
      ])}
      <p>Zeitangaben: ${V('por la mañana')}, ${V('por la tarde')}, ${V('por la noche')}, ${V('a las ocho')}, ${V('después')} (danach), ${V('luego')} (dann), ${V('primero')} (zuerst), ${V('siempre')} (immer), ${V('nunca')} (nie), ${V('a veces')} (manchmal).</p>
      <p>Ein kurzer Text: ${V('Me levanto a las siete. Me ducho y desayuno. Voy al colegio a las ocho. Por la tarde hago los deberes. Me acuesto a las diez.')}</p>` },
    { h: 'Reflexiv oder nicht?', html: `
      <p>Manche Verben gibt es mit und ohne <i>se</i> und mit anderer Bedeutung: ${V('lavar')} = waschen (etwas), ${V('lavarse')} = sich waschen. ${V('Lavo el coche.')} (Ich wasche das Auto.) · ${V('Me lavo las manos.')} (Ich wasche mir die Hände.)</p>
      <p>Bei Körperteilen und Kleidung steht auf Spanisch der <b>Artikel</b>, nicht „mein“: ${V('Me lavo las manos.')} (nicht „mis manos“).</p>
      <p>Mit Infinitiv kann das Pronomen vorne stehen oder hinten dranhängen: ${V('Me voy a levantar.')} oder ${V('Voy a levantarme.')}</p>` }
  ],
  merke: `<ul>
    <li>Reflexive Verben haben im Infinitiv ein <b>-se</b>: levantarse, ducharse, acostarse.</li>
    <li>Pronomen: <b>me, te, se, nos, os, se</b>. Sie stehen <b>vor</b> der Verbform: me levanto, te levantas …</li>
    <li>acostarse: Stammwechsel o → ue (me acuesto, nos acostamos).</li>
    <li>Körperteile mit Artikel: <b>Me lavo las manos.</b></li></ul>`,
  fehler: `<p>Das kleine Wort (me, te, se …) wird oft vergessen oder falsch gewählt: <s>${E('Levanto a las siete.')}</s> → ${E('Me levanto a las siete.')} Auch: <s>${E('Me lavo mis manos.')}</s> → ${E('Me lavo las manos.')} Bei <b>acostarse</b> gilt die Regel „Stamm im Singular und bei ellos“: ${E('me acuesto')} und ${E('se acuestan')}, aber ${E('nos acostamos')} und ${E('os acostáis')}.</p>`,
  eltern: `<ul>
    <li>Wichtig ist das <b>kleine Wort</b> vor dem Verb (me, te, se …). Wenn es fehlt, ist der Satz falsch. Sie können abfragen: „Ich stehe um sieben auf“ → <i>Me levanto a las siete</i>.</li>
    <li>Schöne Aufgabe: Ihr Kind erzählt seinen Tagesablauf in fünf Sätzen. Abgleich mit den Lösungskarten oder dem Konjugationstrainer.</li></ul>`,
  karten: [
    ['levantarse', 'aufstehen'], ['ducharse', 'duschen'], ['acostarse', 'ins Bett gehen'], ['despertarse', 'aufwachen'], ['lavarse los dientes', 'sich die Zähne putzen'],
    ['me levanto', 'ich stehe auf'], ['se levanta', 'er/sie steht auf'], ['nos acostamos', 'wir gehen ins Bett'], ['desayunar', 'frühstücken'], ['cenar', 'zu Abend essen'],
    ['primero', 'zuerst'], ['después', 'danach'], ['luego', 'dann'], ['siempre', 'immer'], ['nunca', 'nie'], ['a veces', 'manchmal'],
    ['Me acuesto a las diez.', 'Ich gehe um zehn Uhr ins Bett.'], ['¿A qué hora te levantas?', 'Um wie viel Uhr stehst du auf?']
  ],
  pool: [
    A('Wie sagst du „Ich stehe um sieben Uhr auf“?', ['Me levanto a las siete.', 'Levanto a las siete.', 'Se levanto a las siete.', 'Me levantas a las siete.'], 0, 'Reflexiv: me levanto.'),
    A('Welche Form ist richtig? „Er geht um zehn ins Bett.“', ['Se acuesta a las diez.', 'Se acosta a las diez.', 'Me acuesta a las diez.', 'Acuesta a las diez.'], 0, 'se acuesta (Stammwechsel o → ue).'),
    A('Welches Pronomen gehört zu „nosotros“?', ['nos', 'me', 'os', 'se'], 0, 'nosotros: nos levantamos.'),
    A('Was bedeutet „ducharse“?', ['duschen', 'aufstehen', 'sich waschen (Hände)', 'frühstücken'], 0, 'ducharse = duschen.'),
    A('Was bedeutet „Nunca me acuesto tarde“?', ['Ich gehe nie spät ins Bett.', 'Ich gehe immer spät ins Bett.', 'Ich gehe manchmal ins Bett.', 'Ich stehe nie spät auf.'], 0, 'nunca = nie, tarde = spät.'),
    A('Welcher Satz ist richtig?', ['Me lavo las manos.', 'Me lavo mis manos.', 'Lavo las manos me.'], 0, 'Bei Körperteilen steht der Artikel.'),
    L('Yo ___ levanto a las siete.', ['me'], 'yo → me.', 'Welches Wort fehlt?'),
    L('Tú ___ duchas por la mañana.', ['te'], 'tú → te.', 'Welches Wort fehlt?'),
    L('Mi hermana ___ levanta tarde.', ['se'], 'ella → se.', 'Welches Wort fehlt?'),
    L('Nosotros ___ acostamos a las diez.', ['nos'], 'nosotros → nos.', 'Welches Wort fehlt?'),
    L('Yo me ___ a las diez. (acostarse)', ['acuesto'], 'acostarse, yo: me acuesto.', 'Setze die Verbform ein.'),
    L('Ella se ___ rápido. (ducharse)', ['ducha'], 'ducharse, ella: se ducha.', 'Setze die Verbform ein.'),
    Z('Welches Pronomen passt?', ['me', 'te', 'se', 'nos'], [['yo', 0], ['tú', 1], ['mi madre', 2], ['nosotros', 3]], 'yo = me, tú = te, mi madre (ella) = se, nosotros = nos.'),
    Z('Ordne die Tageszeit zu.', ['morgens', 'nachmittags', 'abends'], [['por la mañana', 0], ['por la tarde', 1], ['por la noche', 2]], 'mañana = Vormittag, tarde = Nachmittag, noche = Abend.'),
    K('Klicke alle reflexiven Verbformen an.', '*me levanto* y desayuno y luego *me ducho* y voy al colegio', 'me levanto und me ducho sind reflexiv.'),
    K('Klicke alle Zeitangaben an.', '*primero* me levanto y *después* desayuno y *luego* voy al colegio', 'primero, después und luego sind Zeitangaben.'),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'levanto', 'a', 'las', 'siete'], 'Me levanto a las siete.', true),
    S('Ordne die Sätze zu einem Tagesablauf.', ['Me levanto a las siete.', 'Desayuno con mi familia.', 'Voy al colegio.', 'Hago los deberes.', 'Me acuesto a las diez.'], 'Von früh bis spät: levantarse, desayunar, colegio, deberes, acostarse.', false),
    H('Me levanto a las siete y me ducho.', 'Du hörst einen Satz. Was macht die Person zuerst?', ['Sie steht auf.', 'Sie duscht.', 'Sie geht ins Bett.', 'Sie frühstückt.'], 0, 'Zuerst me levanto (aufstehen), dann me ducho.'),
    H('Mi hermano se acuesta a las nueve.', 'Du hörst einen Satz. Wer geht um neun ins Bett?', ['der Bruder', 'die Schwester', 'der Vater', 'die Freundin'], 0, 'hermano = Bruder.'),
    H('Nunca desayuno en casa.', 'Du hörst einen Satz. Was stimmt?', ['Die Person frühstückt nie zu Hause.', 'Die Person frühstückt immer zu Hause.', 'Die Person isst nie zu Abend.', 'Die Person duscht nie.'], 0, 'nunca = nie.'),
    D('Me ducho por la mañana.', ['Me ducho por la mañana.'], 'Ich dusche am Morgen.'),
    D('Nos acostamos a las diez.', ['Nos acostamos a las diez.'], 'Wir gehen um zehn Uhr ins Bett.')
  ]
});
