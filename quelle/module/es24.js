/* es24: Morgen und vielleicht: Futuro und Condicional. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es24'), {
  inhalt: [
    { h: 'Das Futuro simple: Pläne und Vermutungen', html: `
      <p>Das <b>futuro</b> bildest du aus dem <b>ganzen Infinitiv</b> plus Endungen. Es sind für alle drei Verbgruppen (-ar, -er, -ir) <b>dieselben Endungen</b>:</p>
      ${tab(['Person', 'Endung', 'hablar', 'comer', 'vivir'], [
        ['yo', '-é', V('hablaré'), V('comeré'), V('viviré')],
        ['tú', '-ás', V('hablarás'), V('comerás'), V('vivirás')],
        ['él / ella', '-á', V('hablará'), V('comerá'), V('vivirá')],
        ['nosotros', '-emos', V('hablaremos'), V('comeremos'), V('viviremos')],
        ['vosotros', '-éis', V('hablaréis'), V('comeréis'), V('viviréis')],
        ['ellos / ellas', '-án', V('hablarán'), V('comerán'), V('vivirán')]
      ])}
      <p>${V('Mañana estudiaré mucho.')} · ${V('El próximo año viajaremos a Italia.')} Im Alltag nimmt man oft lieber <b>ir a + Infinitiv</b> (${V('Voy a estudiar.')}).</p>
      <p>Das Futuro dient auch für <b>Vermutungen</b> über die Gegenwart: ${V('¿Qué hora será?')} (Wie spät es wohl ist?) · ${V('Estará en casa.')} (Er wird wohl zu Hause sein.)</p>` },
    { h: 'Unregelmäßiger Stamm im Futuro', html: `
      <p>Einige Verben haben einen <b>besonderen Stamm</b>, die Endungen bleiben gleich:</p>
      ${tab(['Infinitiv', 'Stamm', 'yo', 'nosotros'], [
        [V('tener'), 'tendr-', V('tendré'), V('tendremos')],
        [V('poder'), 'podr-', V('podré'), V('podremos')],
        [V('hacer'), 'har-', V('haré'), V('haremos')],
        [V('decir'), 'dir-', V('diré'), V('diremos')],
        [V('salir'), 'saldr-', V('saldré'), V('saldremos')],
        [V('venir'), 'vendr-', V('vendré'), V('vendremos')],
        [V('querer'), 'querr-', V('querré'), V('querremos')],
        [V('saber'), 'sabr-', V('sabré'), V('sabremos')]
      ])}` },
    { h: 'Das Condicional: höflich bitten und wünschen', html: `
      <p>Das <b>condicional</b> (Konditional, „würde“-Form) bildest du aus dem Infinitiv plus <b>-ía, -ías, -ía, -íamos, -íais, -ían</b> (wie die Endungen des Imperfecto von -er/-ir). Der Stamm ist derselbe wie im Futuro.</p>
      ${tab(['Person', 'hablar', 'comer', 'Beispiel'], [
        ['yo', V('hablaría'), V('comería'), V('Me gustaría viajar.')],
        ['tú', V('hablarías'), V('comerías'), V('¿Podrías ayudarme?')],
        ['él / ella', V('hablaría'), V('comería'), V('Querría un café.')],
        ['nosotros', V('hablaríamos'), V('comeríamos'), V('Iríamos al cine.')]
      ])}
      <p>Typisch: ${V('Me gustaría …')} (Ich möchte gern …) · ${V('¿Podrías …?')} (Könntest du …?) · ${V('¿Podría …?')} (Könnte ich …? höflich) · ${V('Yo en tu lugar, estudiaría más.')} (An deiner Stelle würde ich mehr lernen.) · ${V('Querría un helado.')} (Ich hätte gern ein Eis.)</p>` },
    { h: 'Wenn … dann: der Si-Satz (eine Variante)', html: `
      <p>Für Dinge, die du dir wünschst oder vorstellst: ${V('Si tuviera dinero, viajaría.')} (Wenn ich Geld hätte, würde ich reisen.) Der <b>Wenn-Teil</b> steht im <i>Subjuntivo-Imperfecto</i> (kommt später); für jetzt reicht es, den <b>Dann-Teil mit Condicional</b> zu erkennen: ${E('viajaría')}.</p>
      <p>Einfachere „wenn“-Sätze für wahrscheinliche Dinge: ${V('Si llueve, me quedo en casa.')} (Präsens + Präsens) · ${V('Si tengo tiempo, te llamaré.')} (Präsens + Futuro).</p>` }
  ],
  merke: `<ul>
    <li><b>Futuro</b>: Infinitiv + <b>-é, -ás, -á, -emos, -éis, -án</b> (hablaré, comerás).</li>
    <li>Unregelmäßiger Stamm: <b>tendr-, podr-, har-, dir-, saldr-, vendr-, querr-, sabr-</b>.</li>
    <li><b>Condicional</b>: Infinitiv + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: Me gustaría, ¿Podrías …?</li>
    <li>Das Futuro drückt auch Vermutungen aus: Estará en casa.</li></ul>`,
  fehler: `<p>Die Akzente beim Futuro nicht vergessen: <s>${E('hablare')}</s> → ${E('hablaré')}. Und der unregelmäßige Stamm: <s>${E('tenerá')}</s> → ${E('tendrá')}, <s>${E('haceré')}</s> → ${E('haré')}. Das Condicional hat <b>immer</b> ein <b>-ía</b> (auch bei -ar-Verben): <s>${E('hablaba')}</s> wäre das Imperfecto, richtig ist ${E('hablaría')}.</p>`,
  eltern: `<ul>
    <li>Zwei Zeiten, die oft verwechselt werden: <i>comerá</i> (Futuro, Akzent auf der Endung) und <i>comería</i> (Condicional, „würde essen“). Der Akzent kommt am Ende (-ás, -á) beim Futuro, bei -ía im Condicional.</li>
    <li>Höflichkeitssätze mit <i>Me gustaría …</i> und <i>¿Podrías …?</i> können Sie im Alltag üben.</li></ul>`,
  karten: [
    ['hablaré', 'ich werde sprechen'], ['comerás', 'du wirst essen'], ['vivirá', 'er/sie wird wohnen'], ['viajaremos', 'wir werden reisen'], ['tendré', 'ich werde haben'], ['podré', 'ich werde können'], ['haré', 'ich werde machen'], ['diré', 'ich werde sagen'], ['saldré', 'ich werde hinausgehen'], ['vendré', 'ich werde kommen'],
    ['me gustaría', 'ich möchte gern'], ['¿Podrías ayudarme?', 'Könntest du mir helfen?'], ['querría', 'ich hätte gern'], ['Iríamos al cine.', 'Wir würden ins Kino gehen.'], ['Estará en casa.', 'Er wird wohl zu Hause sein.'], ['Si llueve, me quedo en casa.', 'Wenn es regnet, bleibe ich zu Hause.']
  ],
  pool: [
    A('Wie heißt „ich werde sprechen“?', ['hablaré', 'hablo', 'hablaría', 'hablaba'], 0, 'Futuro: hablar + é.'),
    A('Wie heißt „du wirst essen“?', ['comerás', 'comes', 'comías', 'comerías'], 0, 'Futuro: comer + ás.'),
    A('Wie heißt „ich werde haben“ (tener)?', ['tendré', 'teneré', 'tengré', 'tenré'], 0, 'tener: tendr-.'),
    A('Wie heißt „ich werde machen“ (hacer)?', ['haré', 'haceré', 'hagré', 'harás'], 0, 'hacer: har-.'),
    A('Wie heißt „ich möchte gern reisen“ (viajar)?', ['Me gustaría viajar.', 'Me gusta viajaré.', 'Me gustaba viajar.', 'Me gustará viajar.'], 0, 'me gustaría = ich möchte gern.'),
    A('Wie bittest du höflich: „Könntest du mir helfen?“', ['¿Podrías ayudarme?', '¿Puedes ayudarme?', '¿Podrás ayudarme?', '¿Podías ayudarme?'], 0, '¿Podrías …? (Condicional).'),
    L('Mañana yo ___ mucho. (estudiar)', ['estudiaré'], 'estudiar + é.', 'Setze das Futuro ein.'),
    L('El próximo año nosotros ___ a Italia. (viajar)', ['viajaremos'], 'viajar + emos.', 'Setze das Futuro ein.'),
    L('Mis padres ___ en casa. (estar, Vermutung)', ['estarán'], 'estar + án.', 'Setze das Futuro ein.'),
    L('Ella ___ un helado. (querer, höflich, Condicional)', ['querría', 'queria'], 'querr- + ía.', 'Setze das Condicional ein.'),
    L('Yo ___ al cine. (ir, „würde ich gehen“)', ['iría', 'iria'], 'ir + ía.', 'Setze das Condicional ein.'),
    L('Si tengo tiempo, te ___. (llamar, Futuro)', ['llamaré'], 'llamar + é.', 'Setze das Futuro ein.'),
    Z('Futuro oder Condicional?', ['Futuro', 'Condicional'], [['hablaré', 0], ['hablaría', 1], ['comerás', 0], ['comerías', 1]], 'Futuro: -é/-ás, Condicional: -ía/-ías.'),
    Z('Ordne den Infinitiv zu (Stamm im Futuro).', ['tener', 'poder', 'hacer', 'venir'], [['tendr-', 0], ['podr-', 1], ['har-', 2], ['vendr-', 3]], 'tener: tendr-, poder: podr-, hacer: har-, venir: vendr-.'),
    K('Klicke alle Futuro-Formen an.', 'mañana *hablaré* con ella y *comeremos* juntos y ayer comí pizza', 'hablaré und comeremos.'),
    K('Klicke die Condicional-Formen an.', 'me *gustaría* viajar y *iría* a Italia y ahora estudio', 'gustaría und iría.'),
    S('Ordne die Wörter zu einem Satz.', ['Mañana', 'estudiaré', 'mucho', 'para', 'el', 'examen'], 'Mañana estudiaré mucho para el examen.', true),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'gustaría', 'viajar', 'a', 'Italia'], 'Me gustaría viajar a Italia.', true),
    H('Mañana hablaré con mi profesora.', 'Du hörst einen Satz. Wann spricht die Person mit der Lehrerin?', ['morgen', 'gestern', 'heute', 'letzte Woche'], 0, 'mañana = morgen; hablaré = Futuro.'),
    H('¿Podrías ayudarme, por favor?', 'Du hörst eine Frage. Wie ist sie?', ['eine höfliche Bitte um Hilfe', 'ein Befehl', 'eine Frage nach der Zeit', 'eine Frage nach dem Weg'], 0, '¿Podrías …? = Könntest du …?'),
    H('Me gustaría tener un perro.', 'Du hörst einen Satz. Was wünscht sich die Person?', ['einen Hund', 'eine Katze', 'ein Pferd', 'einen Vogel'], 0, 'perro = Hund.'),
    D('Mañana estudiaré mucho.', ['Mañana estudiaré mucho.'], 'Morgen werde ich viel lernen.'),
    D('Me gustaría viajar.', ['Me gustaría viajar.'], 'Ich möchte gern reisen.')
  ]
});
