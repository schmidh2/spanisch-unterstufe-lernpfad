/* es62: Spontan reagieren mit kurzen Ausrufen. Alle Beispiele und Aufgaben sind eigene. */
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
    { h: 'Reagieren: Überraschung, Freude, Bedauern', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¡No me digas!'), 'Was du nicht sagst! Echt?'], [V('¡Increíble!'), 'Unglaublich!'], [V('¡Qué suerte!'), 'So ein Glück!'], [V('¡Qué pena!'), 'Wie schade!'], [V('¡Qué bien!'), 'Wie schön!'], [V('¡Qué horror!'), 'Wie schrecklich!'], [V('Lo siento.'), 'Das tut mir leid.'], [V('¡Felicidades!'), 'Gratuliere!']
      ])}
      <p>Mit <b>¡Qué + Eigenschaft!</b> rufst du etwas aus: ${V('¡Qué bonito!')} · ${V('¡Qué cansado estoy!')} · ${V('¡Qué simpática es tu madre!')}</p>` }
  ],
  merke: `<ul>
    <li>Ausrufe: <b>¡Vaya! ¡Anda! ¡Venga! ¡Vale! ¡Madre mía! ¡Qué va! ¡Qué bien! ¡Qué pena!</b></li>
    <li>Reaktionen: <b>¡No me digas! ¡Increíble! ¡Qué suerte! Lo siento.</b> Mit <b>¡Qué + Eigenschaft!</b> rufst du etwas aus: <i>¡Qué bonito!</i></li></ul>`,
  fehler: `<p><i>¡Vale!</i> sagt man in Lateinamerika oft nicht; dort sagt man eher <i>¡Bueno!</i> oder <i>¡Está bien!</i>, in Mexiko <i>¡Órale!</i> oder <i>¡Va!</i>. Beim Reisen darauf achten, wo du bist.</p>`,
  eltern: `<ul>
    <li>Reagieren Sie auf Spanisch mit Ausrufen: Das Kind erzählt etwas, Sie sagen <i>¡Vaya!</i> / <i>¡Qué bien!</i> / <i>¡Qué pena!</i>. Dann tauschen Sie die Rollen.</li>
    <li>Fragen Sie: <i>¿Quedamos a las cinco?</i> – <i>¡Vale!</i> oder <i>¡Venga!</i></li></ul>`,
  karten: [
    ['¡Vaya!', 'Na so was!'], ['¡Anda!', 'Na los! / Ach was!'], ['¡Madre mía!', 'Du meine Güte!'], ['¡Qué va!', 'Ach was! / Keineswegs!'], ['¡Vale!', 'OK!'], ['¡Venga!', 'Los! / OK!'], ['¡Qué bien!', 'Wie schön!'],
    ['¡Qué pena!', 'Wie schade!'], ['¡No me digas!', 'Was du nicht sagst!'], ['¡Increíble!', 'Unglaublich!'], ['¡Qué suerte!', 'So ein Glück!'], ['Lo siento.', 'Das tut mir leid.'], ['¡Felicidades!', 'Gratuliere!']
  ],
  pool: [
    A('Was sagst du, wenn du „OK“ meinst (Spanien)?', ['¡Vale!', '¡Vaya!', '¡Anda!', '¡Ay!'], 0, '¡Vale! = OK.'),
    A('Was bedeutet „¡Madre mía!“', ['Du meine Güte!', 'Meine Mutter!', 'Gute Nacht!', 'Guten Appetit!'], 0, 'Ausruf der Überraschung.'),
    A('Was bedeutet „¡Qué va!“', ['Ach was! / Keineswegs!', 'Wohin geht es denn?', 'Was kommt?', 'Hoffentlich!'], 0, '¡Qué va! = Ach was!'),
    L('¿Quedamos a las cinco? – ¡___ ! (OK)', ['Vale', 'vale'], '¡Vale!', 'Schreibe das Wort.'),
    L('¡___ , qué sorpresa! (Na so was)', ['Vaya', 'vaya'], '¡Vaya!', 'Schreibe das Wort.'),
    Z('Freude oder Mitleid?', ['Freude', 'Mitleid'], [['¡Qué bien!', 0], ['¡Qué alegría!', 0], ['¡Qué pena!', 1], ['¡Qué lástima!', 1]], 'bien und alegría = Freude; pena und lástima = Mitleid.'),
    K('Klicke die Ausrufe an.', 'Cuando me sorprendo digo *vaya* y cuando animo a alguien digo *anda*', 'vaya (Überraschung) und anda (Ermunterung).'),
    H('¿Quedamos a las cinco? – ¡Vale!', 'Du hörst ein kurzes Gespräch. Was antwortet die zweite Person?', ['Sie ist einverstanden.', 'Sie sagt ab.', 'Sie fragt nach dem Ort.', 'Sie kommt später.'], 0, 'vale = einverstanden.'),
    D('Madre mía, qué calor.', ['Madre mía, qué calor.', 'Madre mia, que calor.', '¡Madre mía, qué calor!'], 'Du meine Güte, ist das heiß.'),
    A('Wie reagierst du auf eine schlechte Nachricht?', ['¡Qué pena!', '¡Qué suerte!', '¡Felicidades!', '¡Increíble!'], 0, '¡Qué pena! = Wie schade!'),
    A('Wie reagierst du auf eine gute Nachricht (Gratulation)?', ['¡Felicidades!', '¡Qué pena!', 'Lo siento.', '¡Qué horror!'], 0, 'felicidades = Gratuliere.'),
    L('¡Qué ___! (schade)', ['pena'], '¡Qué pena!', 'Schreibe das Wort.'),
    Z('Ordne die Reaktion zu.', ['schlechte Nachricht', 'gute Nachricht'], [['¡Qué pena!', 0], ['Lo siento.', 0], ['¡Qué suerte!', 1], ['¡Felicidades!', 1]], 'pena und lo siento sind traurig, suerte und felicidades sind freudig.'),
    H('¡No me digas! ¡Qué suerte!', 'Du hörst zwei Rufe. Wie reagiert die Person?', ['überrascht und froh', 'traurig', 'wütend', 'sehr gelangweilt'], 0, 'no me digas, qué suerte.'),
    D('¡Qué suerte!', ['¡Qué suerte!', 'Qué suerte'], 'So ein Glück!'),
    S('Ordne die Wörter zu einem Ausruf.', ['¡Qué', 'cansado', 'estoy', 'hoy!'], '¡Qué cansado estoy hoy! = Bin ich heute müde!', true),
    S('Ordne das Gespräch.', ['He aprobado el examen.', '¡No me digas! ¡Felicidades!', 'Gracias. ¿Comemos un helado?', '¡Vale, vamos!'], 'Neuigkeit, Glückwunsch, Vorschlag, Zustimmung.', false),
    L('¡Qué ___! (So ein Glück!)', ['suerte'], '¡Qué suerte!', 'Schreibe das Wort.')
  ]
});
