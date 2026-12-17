/* Kapitel 53 (Band 2, Unidad 6): ¿Por o para? – zwei kleine Wörter. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es53'), {
  inhalt: [
    { h: 'para: wohin, wozu, für wen, bis wann', html: `
      <p><b>para</b> schaut nach <b>vorn</b>: auf ein Ziel, einen Zweck, einen Empfänger.</p>
      ${tab(['Bedeutung', 'Beispiel', 'Deutsch'], [
        ['Zweck (um zu)', V('Estudio para aprender español.'), 'Ich lerne, um Spanisch zu lernen.'],
        ['Empfänger (für)', V('Este regalo es para ti.'), 'Dieses Geschenk ist für dich.'],
        ['Frist (bis)', V('La tarea es para el lunes.'), 'Die Hausübung ist bis Montag.'],
        ['Richtung (nach)', V('Salgo para Madrid mañana.'), 'Ich fahre morgen nach Madrid ab.'],
        ['Meinung (für mich)', V('Para mí, es muy fácil.'), 'Für mich ist es sehr leicht.']
      ])}` },
    { h: 'por: warum, wodurch, wie lange', html: `
      <p><b>por</b> schaut zurück oder zur Seite: auf einen <b>Grund</b>, einen <b>Weg</b>, eine <b>Dauer</b>, einen <b>Tausch</b>.</p>
      ${tab(['Bedeutung', 'Beispiel', 'Deutsch'], [
        ['Grund (wegen)', V('No salgo por la lluvia.'), 'Ich gehe wegen des Regens nicht aus.'],
        ['Weg (durch, entlang)', V('Paso por el parque.'), 'Ich gehe durch den Park.'],
        ['Tageszeit / Dauer', V('Estudio por la mañana. · Trabajo por dos horas.'), 'Ich lerne am Vormittag. · Ich arbeite zwei Stunden lang.'],
        ['Tausch (für, gegen)', V('Pago diez euros por el libro.'), 'Ich zahle zehn Euro für das Buch.'],
        ['Medium (per)', V('Hablo por teléfono.'), 'Ich spreche am Telefon.'],
        ['Dank / Entschuldigung', V('Gracias por tu ayuda. · Perdón por llegar tarde.'), 'Danke für deine Hilfe. · Verzeihung, dass ich zu spät komme.']
      ])}
      <p>Feste Ausdrücke: ${V('por favor')} · ${V('por eso')} (deshalb) · ${V('por fin')} (endlich) · ${V('por ejemplo')} (zum Beispiel) · ${V('por supuesto')} (natürlich) · ${V('por lo menos')} (wenigstens)</p>` },
    { h: 'Eselsbrücke', html: `
      <p><b>para</b> = Ziel →  „<i>dorthin, dafür</i>“.<br><b>por</b> = Ursache oder Durchgang →  „<i>deshalb, hindurch</i>“.</p>
      <p>Test: Kannst du „<b>um … zu</b>“ oder „<b>für</b>“ (Empfänger) sagen? → <b>para</b>. Kannst du „<b>wegen</b>“ oder „<b>durch</b>“ sagen? → <b>por</b>.</p>` }
  ],
  merke: `<ul>
    <li><b>para</b>: Zweck (um zu), Empfänger, Frist, Richtung, Meinung.</li>
    <li><b>por</b>: Grund (wegen), Weg (durch), Tageszeit / Dauer, Tausch / Preis, Medium, Dank.</li>
    <li><b>por la mañana / tarde / noche</b>, aber: <b>a las ocho de la mañana</b>.</li>
    <li>Feste Ausdrücke: <b>por favor, por eso, por fin, por ejemplo, por supuesto</b>.</li></ul>`,
  fehler: `<p><s>${E('Estudio por aprender.')}</s> → ${E('Estudio para aprender.')} (Zweck). <s>${E('Gracias para tu ayuda.')}</s> → ${E('Gracias por tu ayuda.')} (Dank). Und nicht verwechseln: <i>¿Por qué?</i> (warum) und <i>¿Para qué?</i> (wozu): <i>¿Para qué estudias?</i> – <i>Para viajar.</i></p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Para qué estudias español?</i> – <i>Para viajar / hablar con mis primos / ...</i> Und: <i>¿Por qué estudias español?</i> – <i>Porque me gusta.</i> (So merkt sich das Kind den Unterschied.)</li>
    <li>Beim Einkaufen: <i>¿Cuánto pagas por el pan?</i> – <i>Pago … euros por el pan.</i></li></ul>`,
  karten: [
    ['para', 'für / um zu / nach (Richtung)'], ['por', 'wegen / durch / für (Tausch)'], ['¿Para qué?', 'Wozu?'], ['¿Por qué?', 'Warum?'], ['para ti', 'für dich'], ['para el lunes', 'bis Montag'],
    ['por la mañana', 'am Vormittag'], ['por la tarde', 'am Nachmittag'], ['por la noche', 'in der Nacht / am Abend'], ['por teléfono', 'am Telefon'], ['por favor', 'bitte'], ['por eso', 'deshalb'], ['por fin', 'endlich'],
    ['por ejemplo', 'zum Beispiel'], ['por supuesto', 'natürlich'], ['Gracias por todo.', 'Danke für alles.'], ['Pago diez euros por el libro.', 'Ich zahle zehn Euro für das Buch.'], ['Voy para el centro.', 'Ich gehe Richtung Zentrum.']
  ],
  pool: [
    A('Welches Wort passt? „Este regalo es ___ ti.“', ['para', 'por', 'de', 'a'], 0, 'Empfänger → para.'),
    A('Welches Wort passt? „Gracias ___ tu ayuda.“', ['por', 'para', 'de', 'con'], 0, 'Dank → por.'),
    A('Welches Wort passt? „Estudio ___ ser médico.“ (um zu werden)', ['para', 'por', 'de', 'en'], 0, 'Zweck → para.'),
    A('Welches Wort passt? „No salgo ___ la lluvia.“', ['por', 'para', 'en', 'a'], 0, 'Grund → por.'),
    A('Welches Wort passt? „Paso ___ el parque.“', ['por', 'para', 'en', 'a'], 0, 'Weg → por.'),
    A('Welches Wort passt? „La tarea es ___ el lunes.“', ['para', 'por', 'de', 'desde'], 0, 'Frist → para.'),
    A('Was bedeutet „por eso“?', ['deshalb', 'zum Beispiel', 'endlich', 'bitte'], 0, 'por eso = deshalb.'),
    A('Was fragt „¿Para qué estudias?“', ['Wozu lernst du?', 'Warum lernst du?', 'Was lernst du?', 'Wo lernst du?'], 0, 'para qué = wozu.'),
    L('Estudio ___ la mañana. (am Vormittag)', ['por'], 'por la mañana.', 'Welches Wort fehlt?'),
    L('Pago cinco euros ___ el pan. (für)', ['por'], 'Tausch: por.', 'Welches Wort fehlt?'),
    L('Salgo ___ Madrid mañana. (nach, Richtung)', ['para'], 'Richtung: para.', 'Welches Wort fehlt?'),
    L('Hablo ___ teléfono con mi abuela. (am)', ['por'], 'por teléfono.', 'Welches Wort fehlt?'),
    L('Este libro es ___ mi hermana. (für)', ['para'], 'Empfänger: para.', 'Welches Wort fehlt?'),
    L('Tengo clase, ___ eso no voy. (deshalb)', ['por'], 'por eso.', 'Welches Wort fehlt?'),
    Z('por oder para?', ['por', 'para'], [['Gracias ___ todo.', 0], ['Es ___ ti.', 1], ['Voy ___ el parque.', 0], ['Estudio ___ aprender.', 1]], 'por: Dank, Weg; para: Empfänger, Zweck.'),
    Z('Grund, Zweck oder Weg?', ['Grund (por)', 'Zweck (para)', 'Weg (por)'], [['No voy por el frío.', 0], ['Estudio para aprobar.', 1], ['Camino por la calle.', 2], ['Corro para estar en forma.', 1]], 'Grund und Weg: por, Zweck: para.'),
    K('Klicke alle Wörter an, die „para“ sind.', 'Este libro es *para* ti y este es *para* mi hermana', 'zweimal para.'),
    K('Klicke die Ausdrücke mit „por“ an.', 'Quiero un café *por* favor y gracias *por* todo', 'por favor und gracias por.'),
    S('Ordne die Wörter zu einem Satz.', ['Gracias', 'por', 'tu', 'ayuda'], 'Gracias por tu ayuda.', true),
    S('Ordne die Wörter zu einem Satz.', ['Estudio', 'español', 'para', 'viajar'], 'Estudio español para viajar.', true),
    H('Este regalo es para ti.', 'Du hörst einen Satz. Für wen ist das Geschenk?', ['für dich', 'von dir', 'für sie', 'für uns'], 0, 'para ti = für dich.'),
    H('Paso por el parque todos los días.', 'Du hörst einen Satz. Was macht die Person?', ['Sie geht täglich durch den Park.', 'Sie wohnt im Park.', 'Sie fährt nach Madrid.', 'Sie spielt im Park.'], 0, 'por el parque = durch den Park.'),
    H('No salgo por la lluvia.', 'Du hörst einen Satz. Warum geht die Person nicht aus?', ['wegen des Regens', 'wegen der Hausübung', 'wegen der Kälte', 'wegen der Schule'], 0, 'lluvia = Regen.'),
    D('Gracias por todo.', ['Gracias por todo.'], 'Danke für alles.'),
    D('Esto es para ti.', ['Esto es para ti.'], 'Das ist für dich.')
  ]
});
