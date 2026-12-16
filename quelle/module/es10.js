/* Kapitel 10: Verben mit Stammwechsel (e→ie, o→ue). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es10'), {
  inhalt: [
    { h: 'Die Schuhregel: der Stamm verändert sich', html: `
      <p>Bei manchen Verben wird der Vokal im Stamm <b>betont</b> und verändert sich: ${E('e → ie')} oder ${E('o → ue')}. Das passiert in den Formen <b>yo, tú, él, ellos</b>. Bei <b>nosotros</b> und <b>vosotros</b> bleibt der Stamm unverändert. Zeichnet man diese Formen in einer Tabelle ein, sieht der Rahmen wie ein <b>Schuh</b> aus. Deshalb sagt man oft „Schuhverben“.</p>
      ${tab(['Person', 'querer (e → ie)', 'poder (o → ue)'], [
        ['yo', V('quiero'), V('puedo')], ['tú', V('quieres'), V('puedes')], ['él / ella', V('quiere'), V('puede')],
        ['nosotros', V('queremos'), V('podemos')], ['vosotros', V('queréis'), V('podéis')], ['ellos / ellas', V('quieren'), V('pueden')]
      ])}
      <p>Die Endungen sind ganz normal (-o, -es, -e, -emos, -éis, -en). Nur der Stamm ändert sich in der Mitte.</p>` },
    { h: 'e → ie und o → ue: wichtige Verben', html: `
      ${tab(['e → ie', 'Deutsch', 'o → ue', 'Deutsch'], [
        [V('querer'), 'wollen, lieben', V('poder'), 'können, dürfen'],
        [V('empezar'), 'beginnen', V('dormir'), 'schlafen'],
        [V('preferir'), 'lieber mögen', V('volver'), 'zurückkommen'],
        [V('pensar'), 'denken, vorhaben', V('encontrar'), 'finden, treffen'],
        [V('cerrar'), 'schließen', V('costar'), 'kosten'],
        [V('entender'), 'verstehen', V('jugar (u → ue)'), 'spielen']
      ])}
      <p>${V('jugar')} ist ein Sonderfall: Hier wird <b>u</b> zu <b>ue</b>: ${V('juego')}, ${V('juegas')}, ${V('juega')}, ${V('jugamos')}, ${V('jugáis')}, ${V('juegan')}.</p>
      <p>Beispiele: ${V('Quiero un helado.')} · ${V('No puedo venir.')} · ${V('La clase empieza a las ocho.')} · ${V('¿Entiendes la pregunta?')} · ${V('Duermo ocho horas.')} · ${V('Juego al fútbol.')}</p>` },
    { h: 'Verb + Infinitiv', html: `
      <p>Nach <i>querer, poder, preferir, empezar a</i> steht oft ein <b>Infinitiv</b>, der Stamm wechselt nur beim ersten Verb: ${V('Quiero comer.')} · ${V('Puedes ayudarme.')} · ${V('Empezamos a leer.')} Bei <i>empezar</i> und <i>volver</i> steht ein kleines <b>a</b>: ${V('Empiezo a estudiar.')} · ${V('Vuelvo a casa.')}</p>` }
  ],
  merke: `<ul>
    <li>Stammwechsel bei <b>yo, tú, él, ellos</b> – <b>nicht</b> bei nosotros und vosotros („Schuhverben“).</li>
    <li>e → ie: quiero, prefiero, empiezo, entiendo. o → ue: puedo, duermo, vuelvo. u → ue: juego.</li>
    <li>Endungen sind regelmäßig. Verb + Infinitiv: <b>Quiero comer.</b></li></ul>`,
  fehler: `<p>Häufig wird der Stamm auch bei <i>nosotros</i> und <i>vosotros</i> gewechselt: <s>${E('queremos → quieremos')}</s>, richtig ist ${E('queremos')}. Umgekehrt vergessen manche den Wechsel in der Singular- oder 3.-Person-Mehrzahl: <s>${E('Yo podo')}</s> → ${E('Yo puedo')}. Und bei <i>jugar</i> bitte nicht <s>${E('jugo')}</s> sagen: ${E('juego')}.</p>`,
  eltern: `<ul>
    <li>Der Schuh-Trick ist die Merkregel: Der Stamm ändert sich bei <i>yo, tú, él, ellos</i> und bleibt bei <i>nosotros, vosotros</i>. Fragen Sie die Formen von <i>querer</i> oder <i>poder</i> quer durch die Personen ab.</li>
    <li>Im Konjugationstrainer gibt es diese Verben mit Beispielsätzen.</li></ul>`,
  karten: [
    ['querer', 'wollen, lieben'], ['poder', 'können, dürfen'], ['empezar', 'beginnen'], ['dormir', 'schlafen'], ['preferir', 'lieber mögen'], ['volver', 'zurückkommen'], ['jugar', 'spielen'],
    ['pensar', 'denken, vorhaben'], ['entender', 'verstehen'], ['cerrar', 'schließen'], ['encontrar', 'finden, treffen'],
    ['quiero', 'ich will'], ['puedes', 'du kannst'], ['empieza', 'er/sie beginnt'], ['duermen', 'sie schlafen'], ['jugamos', 'wir spielen'],
    ['No puedo venir.', 'Ich kann nicht kommen.'], ['Quiero un helado.', 'Ich möchte ein Eis.']
  ],
  pool: [
    A('Wie heißt „ich will“?', ['quiero', 'quero', 'queiro', 'quieres'], 0, 'querer: e → ie, yo quiero.'),
    A('Welche Form ist richtig? „Wir können.“', ['podemos', 'puedemos', 'pudemos', 'poedemos'], 0, 'Bei nosotros bleibt der Stamm: podemos.'),
    A('Welche Form ist richtig? „Du schläfst.“', ['duermes', 'dormes', 'doermes', 'duermas'], 0, 'dormir: o → ue, tú duermes.'),
    A('Bei welcher Person bleibt der Stamm unverändert?', ['nosotros', 'yo', 'tú', 'ellos'], 0, 'Bei nosotros und vosotros ändert sich der Stamm nicht.'),
    A('Welcher Satz ist richtig?', ['Mis amigos juegan al fútbol.', 'Mis amigos jugan al fútbol.', 'Mis amigos juegamos al fútbol.'], 0, 'jugar: ellos juegan.'),
    A('Was bedeutet „Empiezo a estudiar“?', ['Ich beginne zu lernen.', 'Ich höre auf zu lernen.', 'Ich kann lernen.', 'Ich will lernen.'], 0, 'empezar a + Infinitiv = beginnen zu.'),
    L('Yo ___ ir al cine. (querer)', ['quiero'], 'querer, yo: quiero.', 'Setze die Verbform ein.'),
    L('Ella ___ jugar al tenis. (poder)', ['puede'], 'poder, ella: puede.', 'Setze die Verbform ein.'),
    L('Nosotros ___ a las ocho. (empezar)', ['empezamos'], 'Bei nosotros bleibt der Stamm: empezamos.', 'Setze die Verbform ein.'),
    L('Mis padres ___ en el salón. (dormir)', ['duermen'], 'ellos: duermen.', 'Setze die Verbform ein.'),
    L('Yo ___ al fútbol. (jugar)', ['juego'], 'jugar, yo: juego.', 'Setze die Verbform ein.'),
    L('¿___ tú la pregunta? (entender)', ['entiendes'], 'entender, tú: entiendes.', 'Setze die Verbform ein.'),
    Z('Welcher Stammwechsel gehört zu welchem Verb?', ['e → ie', 'o → ue'], [['querer', 0], ['empezar', 0], ['poder', 1], ['dormir', 1], ['volver', 1], ['preferir', 0]], 'e → ie: querer, empezar, preferir. o → ue: poder, dormir, volver.'),
    Z('Ordne die Form der Person zu.', ['yo', 'tú', 'nosotros', 'ellos'], [['puedo', 0], ['puedes', 1], ['podemos', 2], ['pueden', 3]], 'puedo, puedes, podemos, pueden.'),
    K('Klicke die Formen mit Stammwechsel an.', 'yo *quiero* tú *quieres* nosotros queremos vosotros queréis ellos *quieren*', 'Bei nosotros und vosotros bleibt der Stamm.'),
    K('Klicke die Formen ohne Stammwechsel an.', 'yo duermo tú duermes nosotros *dormimos* vosotros *dormís* ellos duermen', 'dormimos und dormís haben keinen Stammwechsel.'),
    S('Ordne die Wörter zu einem Satz.', ['Quiero', 'comer', 'una', 'pizza'], 'Quiero comer una pizza.', true),
    S('Ordne die Wörter zu einem Satz.', ['La', 'clase', 'empieza', 'a', 'las', 'ocho'], 'La clase empieza a las ocho.', true),
    H('No puedo venir hoy.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie kann heute nicht kommen.', 'Sie will heute kommen.', 'Sie kommt morgen.', 'Sie geht heute nicht hin.'], 0, 'no puedo venir = ich kann nicht kommen.'),
    H('Mi gato duerme mucho.', 'Du hörst einen Satz. Was macht die Katze?', ['Sie schläft viel.', 'Sie spielt viel.', 'Sie isst viel.', 'Sie läuft viel.'], 0, 'duerme = schläft.'),
    H('Mis amigos juegan en el parque.', 'Du hörst einen Satz. Wo spielen die Freunde?', ['im Park', 'im Garten', 'im Schwimmbad', 'zu Hause'], 0, 'parque = Park.'),
    D('Quiero un helado.', ['Quiero un helado.'], 'Ich möchte ein Eis.'),
    D('Mis padres duermen mucho.', ['Mis padres duermen mucho.'], 'Meine Eltern schlafen viel.')
  ]
});
