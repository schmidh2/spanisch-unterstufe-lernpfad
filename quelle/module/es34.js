/* Kapitel 34 (Lektion 7): Entrar en contacto – Aussehen, Charakter, ser/estar + Adjektiv, jemanden identifizieren. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es34'), {
  inhalt: [
    { h: 'Aussehen (el aspecto)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('alto / alta'), 'groß', V('bajo / baja'), 'klein (Körpergröße)'],
        [V('delgado / delgada'), 'schlank', V('fuerte'), 'stark'],
        [V('rubio / rubia'), 'blond', V('moreno / morena'), 'dunkelhaarig'],
        [V('pelirrojo / pelirroja'), 'rothaarig', V('calvo'), 'kahl'],
        [V('el pelo largo / corto'), 'lange / kurze Haare', V('el pelo liso / rizado'), 'glatte / lockige Haare'],
        [V('los ojos azules / verdes / marrones'), 'blaue / grüne / braune Augen', V('llevar gafas'), 'eine Brille tragen']
      ])}
      <p>Mit <b>ser</b> beschreibst du, wie jemand <b>ist</b>: ${V('Mi hermano es alto y moreno.')} Mit <b>tener</b> sagst du, was er <b>hat</b>: ${V('Tiene el pelo corto y los ojos verdes.')} Mit <b>llevar</b>, was er <b>trägt</b>: ${V('Lleva gafas y una gorra.')}</p>` },
    { h: 'Charakter (el carácter)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('simpático / simpática'), 'sympathisch', V('antipático'), 'unsympathisch'],
        [V('divertido'), 'lustig', V('serio'), 'ernst'],
        [V('amable'), 'freundlich', V('tímido'), 'schüchtern'],
        [V('trabajador'), 'fleißig', V('perezoso'), 'faul'],
        [V('generoso'), 'großzügig', V('listo'), 'klug'],
        [V('paciente'), 'geduldig', V('nervioso'), 'nervös']
      ])}
      <p>Adjektive auf <b>-o</b> haben eine weibliche Form auf <b>-a</b> (${V('simpático / simpática')}), Adjektive auf <b>-e</b> oder Konsonant bleiben gleich (${V('amable')}, ${V('paciente')}, ${V('fuerte')}). Mehrzahl: + s / + es.</p>` },
    { h: 'ser oder estar + Adjektiv', html: `
      <p><b>ser</b> sagt, wie jemand <b>grundsätzlich</b> ist: ${V('Mi amiga es simpática.')} · ${V('Es alto.')} <b>estar</b> sagt, wie jemand <b>gerade</b> ist: ${V('Hoy estoy cansada.')} · ${V('Está nervioso.')} · ${V('Están contentos.')}</p>
      <p>Manche Adjektive verändern mit estar ihre Bedeutung: ${V('Es aburrido.')} (Er ist langweilig.) – ${V('Está aburrido.')} (Er langweilt sich.) · ${V('Es listo.')} (Er ist klug.) – ${V('Está listo.')} (Er ist bereit.)</p>` },
    { h: 'Jemanden identifizieren', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¿Quién es Marta?'), 'Wer ist Marta?'], [V('Es la chica que lleva gafas.'), 'Das ist das Mädchen mit Brille.'], [V('Es el de la camiseta roja.'), 'Das ist der im roten T-Shirt.'],
        [V('Es la de pelo largo.'), 'Das ist die mit langen Haaren.'], [V('Es mi mejor amigo.'), 'Das ist mein bester Freund.'], [V('Se parece a su madre.'), 'Sie sieht ihrer Mutter ähnlich.']
      ])}
      <p>Mit <b>el de … / la de …</b> bezeichnest du jemanden durch ein Merkmal: ${V('Mi tía es la de las gafas.')}</p>` }
  ],
  merke: `<ul>
    <li>Aussehen: <b>alto, bajo, delgado, rubio, moreno, pelirrojo, pelo largo / corto / liso / rizado, ojos azules</b>.</li>
    <li>Charakter: <b>simpático, divertido, serio, amable, tímido, trabajador, listo</b>.</li>
    <li><b>ser</b> = grundsätzlich, <b>tener</b> = Haare / Augen haben, <b>llevar</b> = tragen (Brille, Mütze).</li>
    <li><b>estar</b> + Adjektiv = jetzt (cansado, nervioso, contento). <b>es listo</b> (klug) ≠ <b>está listo</b> (bereit).</li>
    <li><b>el de …, la de …</b> = der / die mit …</li></ul>`,
  fehler: `<p>Bei Aussehen und Haaren wird oft <i>ser</i> statt <i>tener</i> benutzt: <s>${E('Es el pelo corto.')}</s> → ${E('Tiene el pelo corto.')} Das Adjektiv wird nicht angepasst: <s>${E('mi hermana es alto')}</s> → ${E('mi hermana es alta')}. Und <i>está aburrido</i> heißt „er langweilt sich“, nicht „er ist langweilig“.</p>`,
  eltern: `<ul>
    <li>Spiel „Wer ist es?“: Beschreiben Sie eine Person (auf Deutsch), Ihr Kind sagt die Beschreibung auf Spanisch oder umgekehrt. Dazu <i>ser</i> (Eigenschaft) und <i>tener / llevar</i> (Haare, Brille).</li>
    <li>Achten Sie darauf, dass das Adjektiv zum Geschlecht passt (<i>alto / alta</i>).</li></ul>`,
  karten: [
    ['alto', 'groß'], ['bajo', 'klein (Körpergröße)'], ['delgado', 'schlank'], ['fuerte', 'stark'], ['rubio', 'blond'], ['moreno', 'dunkelhaarig'], ['pelirrojo', 'rothaarig'], ['el pelo largo', 'die langen Haare'], ['el pelo corto', 'die kurzen Haare'], ['los ojos verdes', 'die grünen Augen'], ['llevar gafas', 'eine Brille tragen'],
    ['simpático', 'sympathisch'], ['divertido', 'lustig'], ['serio', 'ernst'], ['amable', 'freundlich'], ['tímido', 'schüchtern'], ['trabajador', 'fleißig'], ['perezoso', 'faul'], ['listo', 'klug'], ['Se parece a su madre.', 'Sie sieht ihrer Mutter ähnlich.'], ['el de … / la de …', 'der / die mit …']
  ],
  pool: [
    A('Wie sagst du „Sie ist groß und blond“?', ['Es alta y rubia.', 'Es alto y rubio.', 'Tiene alta y rubia.', 'Está alta y rubia.'], 0, 'ser + weibliche Adjektive.'),
    A('Wie sagst du „Er hat kurze Haare“?', ['Tiene el pelo corto.', 'Es el pelo corto.', 'Está el pelo corto.', 'Lleva el pelo corto.'], 0, 'tener + Haare.'),
    A('Wie sagst du „Sie trägt eine Brille“?', ['Lleva gafas.', 'Tiene gafas.', 'Es gafas.', 'Está gafas.'], 0, 'llevar = tragen.'),
    A('Welche Form ist richtig? „Mi hermana es muy ___.“', ['simpática', 'simpático', 'simpáticos', 'simpática el'], 0, 'weiblich: simpática.'),
    A('Welche Form ist richtig? „Mis amigos son ___.“', ['amables', 'amable', 'amabla', 'amabelos'], 0, 'amable → amables.'),
    A('Was bedeutet „Está aburrido“?', ['Er langweilt sich.', 'Er ist langweilig.', 'Er ist müde.', 'Er ist klug.'], 0, 'estar aburrido = sich langweilen.'),
    A('Wie sagst du „Das ist die mit den langen Haaren“?', ['Es la de pelo largo.', 'Es la que pelo largo.', 'Es el de pelo largo.', 'Es la en pelo largo.'], 0, 'la de + Merkmal.'),
    L('Mi madre es muy ___. (freundlich)', ['amable'], 'amable.', 'Schreibe das Adjektiv.'),
    L('Mi hermano es ___ y moreno. (groß)', ['alto'], 'alto (männlich).', 'Schreibe das Adjektiv.'),
    L('Ella ___ el pelo rizado. (tener)', ['tiene'], 'tener: ella tiene.', 'Setze die Verbform ein.'),
    L('Hoy ___ muy nerviosa. (estar, yo)', ['estoy'], 'estar: yo estoy.', 'Setze die Verbform ein.'),
    L('Mi tío ___ gafas. (llevar)', ['lleva'], 'llevar: él lleva.', 'Setze die Verbform ein.'),
    Z('Ordne das Merkmal zu.', ['Aussehen', 'Charakter'], [['alto', 0], ['rubio', 0], ['simpático', 1], ['trabajador', 1]], 'alto und rubio beschreiben das Aussehen, simpático und trabajador den Charakter.'),
    Z('Ordne das Gegenteil zu.', ['bajo', 'antipático', 'perezoso', 'serio'], [['alto', 0], ['simpático', 1], ['trabajador', 2], ['divertido', 3]], 'alto/bajo, simpático/antipático, trabajador/perezoso, divertido/serio.'),
    K('Klicke alle Aussehen-Wörter an.', 'mi primo es *alto* y *rubio* y muy simpático y tiene los ojos *verdes*', 'alto, rubio, verdes.'),
    K('Klicke alle Charakter-Wörter an.', 'mi amiga es *simpática* y *divertida* y tiene el pelo largo y es muy *amable*', 'simpática, divertida, amable.'),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'hermano', 'es', 'alto', 'y', 'moreno'], 'Mi hermano es alto y moreno.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'tía', 'lleva', 'gafas', 'y', 'tiene', 'el', 'pelo', 'corto'], 'Mi tía lleva gafas y tiene el pelo corto.', true),
    H('Mi amiga es alta, rubia y muy simpática.', 'Du hörst eine Beschreibung. Was stimmt?', ['Sie ist groß und blond.', 'Sie ist klein und dunkelhaarig.', 'Sie ist schüchtern.', 'Sie hat eine Brille.'], 0, 'alta = groß, rubia = blond.'),
    H('Mi tío es el que lleva gafas y una gorra.', 'Du hörst einen Satz. Was trägt der Onkel?', ['Brille und Mütze', 'nur eine Brille', 'Hut und Schal', 'nichts davon'], 0, 'gafas und gorra.'),
    H('Hoy estoy muy cansado.', 'Du hörst einen Satz. Wie fühlt sich die Person?', ['müde', 'froh', 'nervös', 'krank'], 0, 'cansado = müde.'),
    D('Mi hermano es alto y moreno.', ['Mi hermano es alto y moreno.'], 'Mein Bruder ist groß und dunkelhaarig.'),
    D('Ella tiene el pelo largo.', ['Ella tiene el pelo largo.', 'Tiene el pelo largo.'], 'Sie hat lange Haare.')
  ]
});
