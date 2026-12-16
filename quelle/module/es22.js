/* Kapitel 22: Indefinido o imperfecto – zwei Vergangenheitszeiten unterscheiden. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es22'), {
  inhalt: [
    { h: 'Die Grundidee: Ereignis oder Hintergrund', html: `
      <p>Wenn du in der Vergangenheit erzählst, brauchst du zwei Zeiten:</p>
      ${tab(['', 'Indefinido', 'Imperfecto'], [
        ['Frage', 'Was geschah? (Ereignis)', 'Wie war es? (Hintergrund)'],
        ['Zeitpunkt', 'abgeschlossen, Anfang und Ende', 'Anfang und Ende unwichtig, Gewohnheit'],
        ['Signalwörter', V('ayer') + ', ' + V('de repente') + ', ' + V('el lunes') + ', ' + V('una vez'), V('siempre') + ', ' + V('todos los días') + ', ' + V('de niño') + ', ' + V('antes')],
        ['Beispiel', V('Ayer fui al cine.'), V('Cuando era niño, iba al cine.')]
      ])}
      <p>Stell dir einen <b>Film</b> vor: Das Imperfecto ist die <b>Kulisse</b> (Wetter, Ort, Gefühle: ${V('Hacía sol y yo estaba tranquilo.')}), das Indefinido sind die <b>Handlungen</b> im Vordergrund (${V('De repente sonó el teléfono.')}).</p>` },
    { h: 'Beide im selben Satz', html: `
      <p>Oft kommen beide gemeinsam vor: Etwas geschah (Indefinido), <b>während</b> etwas anderes im Hintergrund war (Imperfecto):</p>
      <p>${V('Cuando llegué a casa, mi madre cocinaba.')} (Als ich nach Hause kam [Ereignis], kochte meine Mutter [Hintergrund].)</p>
      <p>${V('Estaba en el parque cuando empezó a llover.')} (Ich war im Park [Hintergrund], als es zu regnen begann [Ereignis].)</p>
      <p>${V('Mientras comíamos, sonó el timbre.')} (Während wir aßen, klingelte es.)</p>` },
    { h: 'Zwei Fragen zum Entscheiden', html: `
      <ul>
        <li><b>Hat die Handlung einen klaren Anfang und ein klares Ende?</b> (${E('ayer, el lunes, una vez, de repente, en 2020')}) → Indefinido.</li>
        <li><b>Beschreibst du, wie etwas war, oder was man immer wieder tat?</b> (${E('siempre, antes, de niño, todos los días, cada verano, mientras')}) → Imperfecto.</li>
      </ul>
      <p>Auch <b>Alter, Uhrzeit, Wetter und Gefühle</b> stehen meist im Imperfecto: ${V('Tenía diez años.')} · ${V('Eran las ocho.')} · ${V('Estaba cansado.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Indefinido</b> = was geschah (abgeschlossen): ayer, el lunes, una vez, de repente.</li>
    <li><b>Imperfecto</b> = wie war es / was tat man immer: siempre, antes, de niño, mientras.</li>
    <li>Beschreibungen (Alter, Uhrzeit, Wetter, Gefühl) → Imperfecto. Einzelne Handlungen → Indefinido.</li>
    <li>Beides im Satz: <b>Cuando llegué (Indef.), mi madre cocinaba (Imperf.).</b></li></ul>`,
  fehler: `<p>Ein häufiger Fehler: bei „früher“ trotzdem das Indefinido nehmen: <s>${E('De niño fui al parque todos los días.')}</s> → ${E('De niño iba al parque todos los días.')} Umgekehrt: <s>${E('Ayer iba al cine.')}</s> → ${E('Ayer fui al cine.')}</p>`,
  eltern: `<ul>
    <li>Das ist ein <b>Kernthema</b> in der Mitte der Unterstufe. Der Film-Vergleich („Kulisse“ gegen „Handlung“) hilft vielen Kindern.</li>
    <li>Fragen Sie nach beidem: „Was hast du gestern gemacht?“ (Indefinido) und „Was hast du als Kind jeden Tag gemacht?“ (Imperfecto).</li></ul>`,
  karten: [
    ['Ayer fui al cine.', 'Gestern bin ich ins Kino gegangen.'], ['De niño iba al cine.', 'Als Kind ging ich ins Kino.'], ['mientras', 'während'], ['de repente', 'plötzlich'], ['una vez', 'einmal'], ['antes', 'früher'], ['siempre', 'immer'],
    ['Cuando llegué, cocinaba mi madre.', 'Als ich ankam, kochte meine Mutter.'], ['Hacía sol.', 'Die Sonne schien.'], ['Estaba cansado.', 'Ich war müde.'], ['Tenía diez años.', 'Ich war zehn Jahre alt.'], ['Eran las ocho.', 'Es war acht Uhr.'],
    ['Empezó a llover.', 'Es begann zu regnen.'], ['sonó el teléfono', 'das Telefon klingelte']
  ],
  pool: [
    A('Welche Zeit verlangt „ayer“?', ['Indefinido', 'Imperfecto', 'Presente', 'Futuro'], 0, 'ayer = abgeschlossenes Ereignis.'),
    A('Welche Zeit verlangt „de niño“?', ['Imperfecto', 'Indefinido', 'Perfecto', 'Futuro'], 0, 'de niño = Gewohnheit früher.'),
    A('Welcher Satz ist richtig?', ['De niño iba al parque todos los días.', 'De niño fui al parque todos los días.', 'De niño voy al parque todos los días.'], 0, 'Gewohnheit früher → Imperfecto.'),
    A('Welcher Satz ist richtig?', ['Ayer fui al cine.', 'Ayer iba al cine.', 'Ayer voy al cine.'], 0, 'ayer → Indefinido.'),
    A('„Als ich ankam, kochte meine Mutter.“', ['Cuando llegué, mi madre cocinaba.', 'Cuando llegaba, mi madre cocinó.', 'Cuando llegué, mi madre cocinó.', 'Cuando llegaba, mi madre cocinaba.'], 0, 'Ereignis: llegué; Hintergrund: cocinaba.'),
    A('Was steht im Imperfecto?', ['das Wetter im Hintergrund', 'ein einmaliges Ereignis', 'ein genaues Datum', 'ein Zeitpunkt wie „el lunes“'], 0, 'Hintergrund, Beschreibung, Gewohnheit.'),
    L('Ayer yo ___ al cine. (ir)', ['fui'], 'ayer → Indefinido: fui.', 'Setze die richtige Zeit ein.'),
    L('De niño yo ___ al parque. (ir)', ['iba'], 'de niño → Imperfecto: iba.', 'Setze die richtige Zeit ein.'),
    L('Hoy no, pero ayer ___ mucho. (llover)', ['llovió', 'llovio'], 'ayer → Indefinido.', 'Setze die richtige Zeit ein.'),
    L('Mientras yo ___ , sonó el teléfono. (comer)', ['comía', 'comia'], 'mientras → Imperfecto.', 'Setze die richtige Zeit ein.'),
    L('Eran las ocho y yo ___ cansado. (estar)', ['estaba'], 'Gefühl im Hintergrund: estaba.', 'Setze die richtige Zeit ein.'),
    L('De repente ___ el teléfono. (sonar)', ['sonó', 'sono'], 'de repente → Indefinido: sonó.', 'Setze die richtige Zeit ein.'),
    Z('Indefinido oder Imperfecto?', ['Indefinido', 'Imperfecto'], [['ayer', 0], ['de repente', 0], ['siempre', 1], ['antes', 1], ['mientras', 1], ['una vez', 0]], 'ayer, de repente, una vez → Indefinido. siempre, antes, mientras → Imperfecto.'),
    Z('Ereignis oder Beschreibung?', ['Ereignis', 'Beschreibung'], [['llegué a casa', 0], ['hacía frío', 1], ['empezó a llover', 0], ['tenía diez años', 1]], 'llegué, empezó = Ereignis; hacía, tenía = Beschreibung.'),
    K('Klicke alle Imperfecto-Formen an.', 'cuando *llegué* mi madre *cocinaba* y mi padre *leía* el periódico', 'cocinaba und leía beschreiben den Hintergrund (llegué ist Indefinido).'),
    K('Klicke die Indefinido-Formen an.', 'estaba en el parque cuando *empezó* a llover y *corrí* a casa', 'empezó und corrí sind Ereignisse.'),
    S('Ordne die Wörter zu einem Satz.', ['Cuando', 'llegué', 'mi', 'madre', 'cocinaba'], 'Cuando llegué, mi madre cocinaba.', true),
    S('Ordne die Sätze zu einer kleinen Geschichte.', ['Hacía mucho sol.', 'Estaba en el parque.', 'De repente empezó a llover.', 'Corrí a casa.'], 'Erst die Kulisse (Sonne, Park), dann das Ereignis (Regen), dann die Handlung.', false),
    H('De niño siempre jugaba en el jardín.', 'Du hörst einen Satz. Welche Zeit hörst du?', ['Imperfecto (Gewohnheit früher)', 'Indefinido (einmal)', 'Futuro', 'Presente'], 0, 'jugaba = Imperfecto.'),
    H('Ayer comí pizza con mi familia.', 'Du hörst einen Satz. Welche Zeit hörst du?', ['Indefinido (Ereignis)', 'Imperfecto (Gewohnheit)', 'Futuro', 'Presente'], 0, 'comí = Indefinido.'),
    H('Estaba en el parque cuando empezó a llover.', 'Du hörst einen Satz. Was war zuerst da?', ['Die Person war im Park.', 'Es regnete schon stark.', 'Die Person lief heim.', 'Es war Nacht.'], 0, 'estaba = Hintergrund, empezó a llover = Ereignis.'),
    D('Ayer fui al cine.', ['Ayer fui al cine.'], 'Gestern ging ich ins Kino.'),
    D('De niño iba al parque.', ['De niño iba al parque.'], 'Als Kind ging ich in den Park.')
  ]
});
