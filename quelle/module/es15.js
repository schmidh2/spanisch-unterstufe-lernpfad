/* Kapitel 15: Lo que he hecho – pretérito perfecto. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es15'), {
  inhalt: [
    { h: 'haber + Partizip', html: `
      <p>Das <b>pretérito perfecto</b> sagt, was <b>heute, in dieser Woche oder gerade eben</b> passiert ist. Es wird mit <b>haber</b> (hier als Hilfsverb) und dem <b>Partizip</b> gebildet.</p>
      ${tab(['Person', 'haber', 'Beispiel'], [
        ['yo', V('he'), V('he hablado')], ['tú', V('has'), V('has comido')], ['él / ella / usted', V('ha'), V('ha vivido')],
        ['nosotros', V('hemos'), V('hemos hablado')], ['vosotros', V('habéis'), V('habéis comido')], ['ellos / ellas / ustedes', V('han'), V('han vivido')]
      ])}
      <p>Das Partizip bildest du so: <b>-ar → -ado</b> (${V('hablado')}), <b>-er / -ir → -ido</b> (${V('comido')}, ${V('vivido')}). Das Partizip bleibt <b>immer gleich</b>, es hat keine Endungen für Person, Geschlecht oder Zahl.</p>
      <p>Zwischen <i>haber</i> und dem Partizip steht nie ein anderes Wort: ${V('No he comido.')} (nicht <i>he no comido</i>).</p>` },
    { h: 'Unregelmäßige Partizipien', html: `
      ${tab(['Infinitiv', 'Partizip', 'Beispiel'], [
        [V('hacer'), V('hecho'), V('He hecho los deberes.')],
        [V('escribir'), V('escrito'), V('Ha escrito una carta.')],
        [V('ver'), V('visto'), V('Hemos visto una película.')],
        [V('decir'), V('dicho'), V('¿Qué has dicho?')],
        [V('poner'), V('puesto'), V('He puesto la mesa.')],
        [V('abrir'), V('abierto'), V('Han abierto la puerta.')],
        [V('volver'), V('vuelto'), V('Hemos vuelto a casa.')]
      ])}` },
    { h: 'Wann benutzt man das Perfecto?', html: `
      <p>Typische Signalwörter: ${V('hoy')} (heute), ${V('esta mañana')} (heute Morgen), ${V('esta semana')} (diese Woche), ${V('este año')} (dieses Jahr), ${V('ya')} (schon), ${V('todavía no')} (noch nicht), ${V('alguna vez')} (jemals), ${V('nunca')} (nie).</p>
      <p>${V('Hoy he desayunado a las siete.')} · ${V('¿Ya has hecho los deberes?')} – ${V('Todavía no los he hecho.')} · ${V('Nunca he estado en España.')}</p>
      <p><b>Wichtig:</b> Im Spanischen (Spanien) benutzt man das Perfecto, wenn die Zeit noch nicht abgeschlossen ist (heute, diese Woche). Für gestern, letzte Woche und früher kommt das Indefinido (nächstes Kapitel).</p>` }
  ],
  merke: `<ul>
    <li>Perfecto = <b>he / has / ha / hemos / habéis / han</b> + Partizip.</li>
    <li>Partizip: <b>-ar → -ado, -er/-ir → -ido</b>. Immer gleich, kein Wort dazwischen.</li>
    <li>Unregelmäßig: hecho, escrito, visto, dicho, puesto, abierto, vuelto.</li>
    <li>Signalwörter: hoy, esta semana, este año, ya, todavía no, nunca.</li></ul>`,
  fehler: `<p>Typische Fehler: <s>${E('He hablo')}</s> → ${E('He hablado')} (nach <i>haber</i> steht das Partizip, nicht die Präsensform). Das Partizip bekommt keine Endung für Plural: <s>${E('Han comidos')}</s> → ${E('Han comido')}. Und „<i>ich habe nicht gegessen</i>“ heißt ${E('No he comido')}, das „no“ steht vor <i>haber</i>.</p>`,
  eltern: `<ul>
    <li>Wichtig: <i>he/has/ha/hemos/habéis/han</i> + Partizip auf <i>-ado / -ido</i>. Die sieben unregelmäßigen Partizipien (hecho, escrito, visto, dicho, puesto, abierto, vuelto) abfragen.</li>
    <li>Gut für den Alltag: „Was hast du heute schon gemacht?“ → <i>Hoy he … </i>.</li></ul>`,
  karten: [
    ['he hablado', 'ich habe gesprochen'], ['has comido', 'du hast gegessen'], ['ha vivido', 'er/sie hat gelebt'], ['hemos estudiado', 'wir haben gelernt'], ['han bailado', 'sie haben getanzt'],
    ['hecho', 'gemacht (Partizip von hacer)'], ['escrito', 'geschrieben'], ['visto', 'gesehen'], ['dicho', 'gesagt'], ['puesto', 'gestellt'], ['abierto', 'geöffnet'], ['vuelto', 'zurückgekommen'],
    ['ya', 'schon'], ['todavía no', 'noch nicht'], ['esta semana', 'diese Woche'], ['nunca', 'nie'], ['alguna vez', 'jemals']
  ],
  pool: [
    A('Wie heißt „ich habe gesprochen“?', ['he hablado', 'he hablo', 'he hablando', 'hablé'], 0, 'he + hablado.'),
    A('Wie heißt das Partizip von „comer“?', ['comido', 'comado', 'comiendo', 'comeido'], 0, '-er → -ido.'),
    A('Wie heißt das Partizip von „hacer“?', ['hecho', 'hacido', 'hacado', 'hacho'], 0, 'hecho (unregelmäßig).'),
    A('Wie heißt das Partizip von „escribir“?', ['escrito', 'escribido', 'escribado', 'escriptio'], 0, 'escrito (unregelmäßig).'),
    A('Welche Form ist richtig? „Wir haben gelernt.“', ['hemos estudiado', 'habemos estudiado', 'hemos estudiados', 'han estudiado'], 0, 'nosotros: hemos.'),
    A('Wie sagst du „Ich habe noch nicht gegessen“?', ['Todavía no he comido.', 'He no comido todavía.', 'No hemos comido.', 'Todavía he comido no.'], 0, 'no steht vor haber.'),
    L('Hoy yo ___ comido pizza. (haber)', ['he'], 'yo: he.', 'Setze die Form von haber ein.'),
    L('Tú ___ estudiado mucho. (haber)', ['has'], 'tú: has.', 'Setze die Form von haber ein.'),
    L('Mi madre ha ___ una carta. (escribir)', ['escrito'], 'escribir → escrito.', 'Setze das Partizip ein.'),
    L('Hemos ___ una película. (ver)', ['visto'], 'ver → visto.', 'Setze das Partizip ein.'),
    L('¿Ya has ___ los deberes? (hacer)', ['hecho'], 'hacer → hecho.', 'Setze das Partizip ein.'),
    L('Ellos han ___ en Madrid. (vivir)', ['vivido'], 'vivir → vivido.', 'Setze das Partizip ein.'),
    Z('Ordne das Hilfsverb der Person zu.', ['he', 'has', 'ha', 'han'], [['yo', 0], ['tú', 1], ['ella', 2], ['ellos', 3]], 'yo he, tú has, él/ella ha, ellos han.'),
    Z('Ordne das Partizip dem Infinitiv zu.', ['hecho', 'visto', 'dicho', 'puesto'], [['hacer', 0], ['ver', 1], ['decir', 2], ['poner', 3]], 'hacer → hecho, ver → visto, decir → dicho, poner → puesto.'),
    K('Klicke alle Partizipien an.', 'hoy he *comido* pizza y he *bebido* agua y no he *dormido*', 'comido, bebido und dormido sind Partizipien.'),
    K('Klicke die Signalwörter für das Perfecto an.', '*hoy* *esta* semana *todavía* no he terminado *ya* he comido', 'hoy, esta, todavía, ya.'),
    S('Ordne die Wörter zu einem Satz.', ['Hoy', 'he', 'hecho', 'los', 'deberes'], 'Hoy he hecho los deberes.', true),
    S('Ordne die Wörter zu einem Satz.', ['Ya', 'hemos', 'comido', 'hoy'], 'Ya hemos comido hoy.', true),
    H('Hoy he comido pizza con mis amigos.', 'Du hörst einen Satz. Was hat die Person gegessen?', ['Pizza', 'Salat', 'Eis', 'Brot'], 0, 'pizza = Pizza.'),
    H('Todavía no he hecho los deberes.', 'Du hörst einen Satz. Was stimmt?', ['Die Hausübung ist noch nicht gemacht.', 'Die Hausübung ist schon gemacht.', 'Die Person hat keine Hausübung.', 'Die Person macht sie morgen.'], 0, 'todavía no = noch nicht.'),
    H('Este año hemos visto muchas películas.', 'Du hörst einen Satz. Was haben sie gesehen?', ['viele Filme', 'viele Bücher', 'viele Länder', 'viele Tiere'], 0, 'películas = Filme.'),
    D('He escrito una carta.', ['He escrito una carta.'], 'Ich habe einen Brief geschrieben.'),
    D('Hemos comido pizza hoy.', ['Hemos comido pizza hoy.'], 'Wir haben heute Pizza gegessen.')
  ]
});
