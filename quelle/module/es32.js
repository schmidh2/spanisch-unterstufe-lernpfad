/* Kapitel 32 (Lektion 7): Mi familia grande – Verwandte, conocer, Akkusativ mit a, Besitz. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es32'), {
  inhalt: [
    { h: 'Die Verwandten (los parientes)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el abuelo / la abuela'), 'Opa / Oma', V('los abuelos'), 'Großeltern'],
        [V('el tío / la tía'), 'Onkel / Tante', V('los tíos'), 'Onkel und Tante'],
        [V('el primo / la prima'), 'Cousin / Cousine', V('los primos'), 'Cousinen und Cousins'],
        [V('el sobrino / la sobrina'), 'Neffe / Nichte', V('el nieto / la nieta'), 'Enkel / Enkelin'],
        [V('el padrastro / la madrastra'), 'Stiefvater / Stiefmutter', V('el hermanastro'), 'Stiefbruder'],
        [V('el marido / la mujer'), 'Ehemann / Ehefrau', V('los suegros'), 'Schwiegereltern'],
        [V('los gemelos'), 'die Zwillinge', V('los hijos'), 'die Kinder (Söhne und Töchter)']
      ])}
      <p>Die <b>männliche Mehrzahl</b> meint oft Männer und Frauen zusammen: ${V('los abuelos')} (Opa und Oma), ${V('los tíos')} (Onkel und Tante), ${V('los hermanos')} (Geschwister). In einem anderen Land kann die Familie anders aussehen: In Spanien wohnen oft mehr Generationen näher beieinander.</p>` },
    { h: 'conocer: kennen, kennenlernen', html: `
      <p><b>conocer</b> ist ein Verb, das in der 1. Person ein <b>-zc-</b> bekommt: ${V('conozco')}. Alle anderen Formen sind regelmäßig.</p>
      ${tab(['Person', 'conocer'], [
        ['yo', V('conozco')], ['tú', V('conoces')], ['él / ella / usted', V('conoce')], ['nosotros/-as', V('conocemos')], ['vosotros/-as', V('conocéis')], ['ellos / ellas / ustedes', V('conocen')]
      ])}
      <p>Genauso: ${V('parecer')} → ${V('parezco')}, ${V('traducir')} → ${V('traduzco')}, ${V('conducir')} → ${V('conduzco')}. <b>conocer</b> sagst du für Menschen und Orte: ${V('Conozco a tu hermana.')} · ${V('Conozco Madrid.')} Für Wissen (Fakten) nimmst du <b>saber</b>: ${V('No sé la respuesta.')}</p>` },
    { h: 'Das kleine „a“ bei Personen', html: `
      <p>Wenn das Objekt eine <b>bestimmte Person</b> ist, steht davor <b>a</b>: ${V('Conozco a Marta.')} · ${V('Veo a mi abuela.')} · ${V('Llamo a mi tío.')} Bei Dingen steht kein a: ${V('Veo la tele.')} · ${V('Conozco el parque.')}</p>
      <p>Das gilt auch bei der Frage ${V('¿A quién ves?')} (Wen siehst du?) und ${V('¿A quiénes conoces?')} (Wen kennst du?). Vor <i>el</i> wird <i>a</i> + <i>el</i> zu <b>al</b>: ${V('Veo al profesor.')}</p>` },
    { h: 'Nosotros und vosotros: mi, nuestro, vuestro', html: `
      ${tab(['Besitzer', 'Einzahl (m / f)', 'Mehrzahl (m / f)'], [
        ['ich', V('mi'), V('mis')], ['du', V('tu'), V('tus')], ['er / sie', V('su'), V('sus')],
        ['wir', V('nuestro / nuestra'), V('nuestros / nuestras')], ['ihr', V('vuestro / vuestra'), V('vuestros / vuestras')], ['sie (viele)', V('su'), V('sus')]
      ])}
      <p>${V('Nuestra familia es grande.')} · ${V('Vuestros abuelos viven en Salzburgo.')} Das Wort richtet sich nach dem, was besessen wird, nicht nach dem Besitzer.</p>` }
  ],
  merke: `<ul>
    <li>Verwandte: <b>abuelo, tío, primo, sobrino, nieto, marido / mujer, gemelos</b>. Mehrzahl männlich = gemischt (los abuelos).</li>
    <li><b>conocer</b>: conozco, conoces, conoce, conocemos, conocéis, conocen (-zc- bei yo). Ebenso <b>parecer → parezco</b>.</li>
    <li><b>a</b> bei bestimmten Personen als Objekt: <b>Conozco a Marta.</b> Bei Dingen ohne a.</li>
    <li><b>nuestro, vuestro</b> (wie ein Adjektiv: nuestra, nuestros …); <b>su / sus</b> auch für „ihr (Mehrzahl)“.</li></ul>`,
  fehler: `<p>Die 1. Person bei <i>conocer</i> wird oft regelmäßig gebildet: <s>${E('yo conoco')}</s> → ${E('yo conozco')}. Das <b>a</b> vor Personen wird vergessen: <s>${E('Conozco Marta.')}</s> → ${E('Conozco a Marta.')} Und <i>conocer</i> nicht mit <i>saber</i> verwechseln (Personen/Orte vs. Wissen).</p>`,
  eltern: `<ul>
    <li>Fragen Sie nach der Familie: <i>¿Cómo se llama tu abuela? ¿Tienes primos?</i> Das Kind benennt Verwandte mit Artikel (<i>mi tío Karl</i>).</li>
    <li>Typischer Fehler: <b>a</b> vor Personen vergessen, und <i>yo conozco</i> mit -zc-.</li></ul>`,
  karten: [
    ['el abuelo / la abuela', 'Opa / Oma'], ['los abuelos', 'die Großeltern'], ['el tío / la tía', 'Onkel / Tante'], ['el primo / la prima', 'Cousin / Cousine'], ['el sobrino / la sobrina', 'Neffe / Nichte'], ['el nieto / la nieta', 'Enkel / Enkelin'], ['el marido', 'der Ehemann'], ['la mujer', 'die Ehefrau'], ['los gemelos', 'die Zwillinge'], ['los hijos', 'die Kinder'],
    ['conocer', 'kennen, kennenlernen'], ['conozco', 'ich kenne'], ['conoces', 'du kennst'], ['conocemos', 'wir kennen'], ['parecer', 'scheinen'], ['Conozco a Marta.', 'Ich kenne Marta.'], ['¿A quién ves?', 'Wen siehst du?'],
    ['nuestro / nuestra', 'unser / unsere'], ['vuestro / vuestra', 'euer / eure']
  ],
  pool: [
    A('Wie sagst du „Ich kenne Marta“?', ['Conozco a Marta.', 'Conozco Marta.', 'Sé a Marta.', 'Conoco a Marta.'], 0, 'conocer + a vor Personen.'),
    A('Welche Form ist richtig? „Yo ___ a tu hermano.“', ['conozco', 'conoco', 'conozo', 'conoces'], 0, 'conocer: yo conozco.'),
    A('Welche Form ist richtig? „Vosotros ___ a mis abuelos.“', ['conocéis', 'conozcáis', 'conoceis', 'conocen'], 0, 'vosotros conocéis.'),
    A('Was sind „los abuelos“?', ['Großeltern', 'Onkel', 'Cousins', 'Eltern'], 0, 'los abuelos = Großeltern (Opa und Oma).'),
    A('Was sind „los tíos“?', ['Onkel und Tante', 'Cousins', 'Nichten', 'Großeltern'], 0, 'los tíos = Onkel und Tante.'),
    A('Wie fragst du „Wen siehst du?“', ['¿A quién ves?', '¿Quién ves?', '¿Qué ves?', '¿Cómo ves?'], 0, 'bei einer Person: a quién.'),
    A('Welcher Satz ist richtig?', ['Veo a mi abuela.', 'Veo mi abuela.', 'Veo de mi abuela.', 'Veo en mi abuela.'], 0, 'Person als Objekt: a.'),
    L('Yo ___ a tu madre. (conocer)', ['conozco'], 'yo conozco.', 'Setze die Verbform ein.'),
    L('Tú ___ a mi tío. (conocer)', ['conoces'], 'tú conoces.', 'Setze die Verbform ein.'),
    L('Veo ___ mi profesor. (a + el)', ['al'], 'a + el = al.', 'Welches Wort fehlt?'),
    L('___ familia es grande. (unsere)', ['nuestra'], 'nuestra = unsere (weiblich).', 'Schreibe das Wort.'),
    L('El hermano de mi madre es mi ___. (Onkel)', ['tío', 'tio'], 'el tío = Onkel.', 'Schreibe das Wort.'),
    Z('Ordne das Wort zu.', ['Opa', 'Tante', 'Cousin', 'Enkel'], [['el abuelo', 0], ['la tía', 1], ['el primo', 2], ['el nieto', 3]], 'abuelo = Opa, tía = Tante, primo = Cousin, nieto = Enkel.'),
    Z('Mit oder ohne a?', ['mit a', 'ohne a'], [['Conozco ___ Marta.', 0], ['Conozco ___ el parque.', 1], ['Veo ___ mi abuela.', 0], ['Veo ___ la tele.', 1]], 'Vor Personen steht a, vor Dingen nicht.'),
    K('Klicke alle Verwandten an.', 'mi *abuela* y mi *tío* y mi *prima* viven aquí pero el perro no', 'abuela, tío und prima.'),
    K('Klicke alle Formen von conocer an.', 'yo *conozco* a Ana y tú *conoces* a Pablo y nosotros *conocemos* a todos', 'conozco, conoces, conocemos.'),
    S('Ordne die Wörter zu einem Satz.', ['Conozco', 'a', 'tu', 'prima', 'Lucía'], 'Conozco a tu prima Lucía.', true),
    S('Ordne die Wörter zu einem Satz.', ['Nuestros', 'abuelos', 'viven', 'en', 'Salzburgo'], 'Nuestros abuelos viven en Salzburgo.', true),
    H('Mi tío Pablo vive en Madrid con mis primos.', 'Du hörst einen Satz. Wo wohnt der Onkel?', ['in Madrid', 'in Wien', 'in Sevilla', 'in Barcelona'], 0, 'vive en Madrid.'),
    H('Conozco a tus abuelos.', 'Du hörst einen Satz. Wen kennt die Person?', ['die Großeltern', 'die Eltern', 'die Cousins', 'die Lehrer'], 0, 'abuelos = Großeltern.'),
    H('No conozco a tu hermana.', 'Du hörst einen Satz. Was stimmt?', ['Die Person kennt die Schwester nicht.', 'Die Person kennt die Schwester gut.', 'Die Schwester ist krank.', 'Die Person hat keine Schwester.'], 0, 'no conozco = ich kenne nicht.'),
    D('Conozco a tu hermana.', ['Conozco a tu hermana.'], 'Ich kenne deine Schwester.'),
    D('Mis abuelos viven en Viena.', ['Mis abuelos viven en Viena.'], 'Meine Großeltern leben in Wien.')
  ]
});
