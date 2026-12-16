/* Kapitel 33 (Lektion 7): La familia de hoy – Familienformen, Besitz (mío, tuyo), Relativsätze mit que/donde, Reaktionen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es33'), {
  inhalt: [
    { h: 'Familien heute', html: `
      <p>Familien sehen unterschiedlich aus: ${V('Vivo con mis padres y mis hermanos.')} · ${V('Vivo solo con mi madre.')} · ${V('Mis padres están divorciados.')} · ${V('Mi padre tiene una nueva pareja.')} · ${V('Tengo dos casas.')} · ${V('Soy hijo único / hija única.')}</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('la familia numerosa'), 'die Großfamilie / kinderreiche Familie'], [V('la madre soltera'), 'die alleinerziehende Mutter'], [V('los padres divorciados'), 'die geschiedenen Eltern'],
        [V('la pareja'), 'der Partner / die Partnerin'], [V('el hijo único / la hija única'), 'Einzelkind'], [V('vivir con'), 'wohnen bei / mit'], [V('cuidar de'), 'sich kümmern um']
      ])}` },
    { h: 'Wem gehört das? (el mío, el tuyo)', html: `
      <p>Die Formen <b>mío, tuyo, suyo, nuestro, vuestro</b> ersetzen ein Nomen und stehen mit dem Artikel: ${V('Este libro es el mío.')} (Dieses Buch ist meines.) · ${V('¿Esta mochila es la tuya?')} · ${V('Esos zapatos son los suyos.')} Sie passen sich an Geschlecht und Zahl an:</p>
      ${tab(['', 'Einzahl m', 'Einzahl f', 'Mehrzahl m', 'Mehrzahl f'], [
        ['meiner', V('el mío'), V('la mía'), V('los míos'), V('las mías')],
        ['deiner', V('el tuyo'), V('la tuya'), V('los tuyos'), V('las tuyas')],
        ['seiner / ihrer', V('el suyo'), V('la suya'), V('los suyos'), V('las suyas')]
      ])}
      <p>Nach <i>ser</i> kann der Artikel auch wegfallen: ${V('Este libro es mío.')} (Dieses Buch gehört mir.)</p>` },
    { h: 'Relativsätze mit que und donde', html: `
      <p>Mit <b>que</b> hängst du einen Satz an ein Wort an (wer / was): ${V('Mi hermana es la chica que lleva gafas.')} · ${V('Tengo un amigo que vive en Chile.')} · ${V('Es el libro que me gusta.')} Mit <b>donde</b> sagst du, <b>wo</b>: ${V('Esta es la casa donde viven mis abuelos.')} · ${V('Es la ciudad donde nací.')}</p>
      <p><b>que</b> bleibt immer gleich (kein Geschlecht, keine Mehrzahl). Es steht zwischen den beiden Sätzen und wird <b>nie weggelassen</b> (im Deutschen sagst du „das Buch, das …“, im Spanischen immer <i>que</i>).</p>` },
    { h: 'Reagieren: Überraschung, Freude, Bedauern', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¡No me digas!'), 'Was du nicht sagst! Echt?'], [V('¡Increíble!'), 'Unglaublich!'], [V('¡Qué suerte!'), 'So ein Glück!'], [V('¡Qué pena!'), 'Wie schade!'], [V('¡Qué bien!'), 'Wie schön!'], [V('¡Qué horror!'), 'Wie schrecklich!'], [V('Lo siento.'), 'Das tut mir leid.'], [V('¡Felicidades!'), 'Gratuliere!']
      ])}
      <p>Mit <b>¡Qué + Eigenschaft!</b> rufst du etwas aus: ${V('¡Qué bonito!')} · ${V('¡Qué cansado estoy!')} · ${V('¡Qué simpática es tu madre!')}</p>` }
  ],
  merke: `<ul>
    <li>Familie: <b>vivir con, soltera, divorciados, pareja, hijo único</b>.</li>
    <li><b>el mío, la mía, los míos, las mías</b> (ebenso tuyo, suyo) ersetzen ein Nomen: <b>Este libro es el mío.</b></li>
    <li><b>que</b> = der / die / das (Relativsatz), nie weglassen. <b>donde</b> = wo.</li>
    <li>Reaktionen: <b>¡No me digas! ¡Increíble! ¡Qué suerte! ¡Qué pena! ¡Qué bien!</b></li></ul>`,
  fehler: `<p>Im Relativsatz wird <i>que</i> gern vergessen: <s>${E('Tengo un amigo vive en Chile.')}</s> → ${E('Tengo un amigo que vive en Chile.')} <i>mío</i> hat vier Formen: ${E('la mía')} (nicht <s>${E('la mío')}</s>). Und <i>donde</i> ist ohne Akzent (Relativ), <i>dónde</i> mit Akzent nur in Fragen.</p>`,
  eltern: `<ul>
    <li>Bitten Sie Ihr Kind, Ihre Familie auf Spanisch zu beschreiben: <i>Tengo un tío que vive en …, Mi abuela es la que …</i>. Gut geeignet, um <b>que</b> zu üben.</li>
    <li>Auch gut: Familienfotos beschreiben („Das ist die Frau, die …“).</li></ul>`,
  karten: [
    ['vivir con', 'wohnen mit'], ['la pareja', 'der Partner / die Partnerin'], ['hijo único', 'Einzelkind'], ['divorciado', 'geschieden'], ['soltero', 'ledig / allein'],
    ['el mío', 'meiner'], ['la mía', 'meine'], ['el tuyo', 'deiner'], ['el suyo', 'seiner / ihrer'], ['que', 'der / die / das (Relativ)'], ['donde', 'wo (Relativ)'],
    ['¡No me digas!', 'Was du nicht sagst!'], ['¡Increíble!', 'Unglaublich!'], ['¡Qué suerte!', 'So ein Glück!'], ['¡Qué pena!', 'Wie schade!'], ['¡Qué bien!', 'Wie schön!'], ['Lo siento.', 'Das tut mir leid.'], ['¡Felicidades!', 'Gratuliere!']
  ],
  pool: [
    A('Welches Wort verbindet: „Tengo un amigo ___ vive en Chile“?', ['que', 'quien', 'donde', 'qué'], 0, 'Relativ: que.'),
    A('Welches Wort passt? „Esta es la casa ___ viven mis abuelos.“', ['donde', 'que', 'dónde', 'cuando'], 0, 'donde = wo.'),
    A('Wie sagst du „Dieses Buch ist meines“?', ['Este libro es el mío.', 'Este libro es mío el.', 'Este libro es la mía.', 'Este libro es mi.'], 0, 'el mío (männlich, Einzahl).'),
    A('Wie sagst du „Die Mütze ist deine“?', ['La gorra es la tuya.', 'La gorra es el tuyo.', 'La gorra es la tu.', 'La gorra es tuya la.'], 0, 'la tuya (weiblich).'),
    A('Wie reagierst du auf eine schlechte Nachricht?', ['¡Qué pena!', '¡Qué suerte!', '¡Felicidades!', '¡Increíble!'], 0, '¡Qué pena! = Wie schade!'),
    A('Wie reagierst du auf eine gute Nachricht (Gratulation)?', ['¡Felicidades!', '¡Qué pena!', 'Lo siento.', '¡Qué horror!'], 0, 'felicidades = Gratuliere.'),
    A('Was bedeutet „hijo único“?', ['Einzelkind', 'Zwilling', 'Stiefsohn', 'Enkel'], 0, 'único = einzig.'),
    L('Es el libro ___ me gusta. (der)', ['que'], 'que = der / den / das.', 'Welches Wort fehlt?'),
    L('Esta es la ciudad ___ nací. (wo)', ['donde'], 'donde = wo.', 'Welches Wort fehlt?'),
    L('¿Esta mochila es la ___? (deine)', ['tuya'], 'la tuya = deine (weiblich).', 'Schreibe das Wort.'),
    L('Estos zapatos son los ___. (meine)', ['míos', 'mios'], 'los míos = meine (männlich, Mehrzahl).', 'Schreibe das Wort.'),
    L('¡Qué ___! (schade)', ['pena'], '¡Qué pena!', 'Schreibe das Wort.'),
    Z('Ordne die Reaktion zu.', ['schlechte Nachricht', 'gute Nachricht'], [['¡Qué pena!', 0], ['Lo siento.', 0], ['¡Qué suerte!', 1], ['¡Felicidades!', 1]], 'pena und lo siento sind traurig, suerte und felicidades sind freudig.'),
    Z('Ordne das Besitzwort zu.', ['meiner', 'deiner', 'seiner', 'unserer'], [['el mío', 0], ['el tuyo', 1], ['el suyo', 2], ['el nuestro', 3]], 'mío = meiner, tuyo = deiner, suyo = seiner, nuestro = unserer.'),
    K('Klicke alle Relativwörter an.', 'es la casa *donde* vivo y la chica *que* me gusta y el libro *que* leo', 'donde und que.'),
    K('Klicke alle Besitzwörter an.', 'esta mochila es la *mía* y esa gorra es la *tuya* y esos son los *suyos*', 'mía, tuya, suyos.'),
    S('Ordne die Wörter zu einem Satz.', ['Tengo', 'un', 'primo', 'que', 'vive', 'en', 'Chile'], 'Tengo un primo que vive en Chile.', true),
    S('Ordne die Wörter zu einem Satz.', ['Esta', 'es', 'la', 'casa', 'donde', 'viven', 'mis', 'abuelos'], 'Esta es la casa donde viven mis abuelos.', true),
    H('Este libro es el mío.', 'Du hörst einen Satz. Wem gehört das Buch?', ['dem Sprecher', 'dem Zuhörer', 'der Lehrerin', 'niemandem'], 0, 'el mío = meiner.'),
    H('Tengo un tío que vive en Argentina.', 'Du hörst einen Satz. Wer lebt in Argentinien?', ['ein Onkel', 'ein Cousin', 'der Opa', 'ein Freund'], 0, 'tío = Onkel.'),
    H('¡No me digas! ¡Qué suerte!', 'Du hörst zwei Rufe. Wie reagiert die Person?', ['überrascht und froh', 'traurig', 'wütend', 'gelangweilt'], 0, 'no me digas, qué suerte.'),
    D('¡Qué suerte!', ['¡Qué suerte!', 'Qué suerte'], 'So ein Glück!'),
    D('Tengo un tío que vive en Chile.', ['Tengo un tío que vive en Chile.'], 'Ich habe einen Onkel, der in Chile lebt.')
  ]
});
