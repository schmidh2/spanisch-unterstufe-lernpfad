/* Kapitel 46 (Band 2, Unidad 4): De fiesta – Feste, Einladungen, Glückwünsche, Geschenke. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es46'), {
  inhalt: [
    { h: 'Feste und Feiern', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la fiesta'), 'das Fest, die Party', V('el cumpleaños'), 'der Geburtstag'],
        [V('la boda'), 'die Hochzeit', V('la Navidad'), 'Weihnachten'],
        [V('el Año Nuevo'), 'Neujahr', V('el aniversario'), 'der Jahrestag'],
        [V('el invitado / la invitada'), 'der Gast', V('el regalo'), 'das Geschenk'],
        [V('la tarta'), 'die Torte', V('las velas'), 'die Kerzen']
      ])}
      <p>${V('Hacemos una fiesta en casa.')} · ${V('Mi cumpleaños es en mayo.')} · ${V('Los invitados traen regalos.')}</p>` },
    { h: 'Einladen, zusagen, absagen', html: `
      ${tab(['Situation', 'Spanisch', 'Deutsch'], [
        ['Einladen', V('¿Quieres venir a mi fiesta?'), 'Möchtest du zu meiner Party kommen?'],
        ['Einladen', V('Te invito a mi cumpleaños.'), 'Ich lade dich zu meinem Geburtstag ein.'],
        ['Zusagen', V('¡Claro! Con mucho gusto.'), 'Klar! Sehr gern.'],
        ['Zusagen', V('Sí, me encantaría ir.'), 'Ja, ich würde sehr gern kommen.'],
        ['Absagen', V('Lo siento, no puedo.'), 'Es tut mir leid, ich kann nicht.'],
        ['Absagen', V('Gracias, pero tengo otro plan.'), 'Danke, aber ich habe etwas anderes vor.']
      ])}
      <p>Für Zeit und Ort: ${V('Es el sábado a las siete en mi casa.')} · ${V('Puedes traer algo de beber.')}</p>` },
    { h: 'Gratulieren und beschenken', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¡Feliz cumpleaños!'), 'Alles Gute zum Geburtstag!'], [V('¡Felicidades!'), 'Gratuliere! / Herzlichen Glückwunsch!'], [V('¡Enhorabuena!'), 'Gratuliere! (zu einem Erfolg)'],
        [V('¡Feliz Navidad!'), 'Frohe Weihnachten!'], [V('¡Feliz Año Nuevo!'), 'Ein glückliches neues Jahr!'], [V('¡Que lo pases bien!'), 'Viel Spaß!'],
        [V('Esto es para ti.'), 'Das ist für dich.'], [V('¡Qué bonito! Muchas gracias.'), 'Wie schön! Vielen Dank.'], [V('No hacía falta.'), 'Das wäre nicht nötig gewesen.']
      ])}
      <p>Beim Anstoßen: ${V('¡Salud!')} · ${V('¡Brindemos!')} (Stoßen wir an!)</p>` }
  ],
  merke: `<ul>
    <li><b>la fiesta, el cumpleaños, la boda, el regalo, el invitado</b>.</li>
    <li>Einladen: <b>¿Quieres venir a…? Te invito a…</b> · Zusagen: <b>¡Claro! / Me encantaría.</b> · Absagen: <b>Lo siento, no puedo.</b></li>
    <li>Gratulieren: <b>¡Feliz cumpleaños! ¡Felicidades! ¡Enhorabuena!</b> · Beim Beschenken: <b>Esto es para ti.</b></li>
    <li><b>¡Felicidades!</b> sagst du zu jedem Fest, <b>¡Enhorabuena!</b> zu einem Erfolg (Prüfung, Baby, neue Arbeit).</li></ul>`,
  fehler: `<p><i>el invitado</i> ist der Gast (auch: der Eingeladene). Die Einladung heißt ${V('la invitación')}. Und: <s>${E('Te invito al mi fiesta.')}</s> → ${E('Te invito a mi fiesta.')} (kein Artikel vor <i>mi</i>.)</p>`,
  eltern: `<ul>
    <li>Spielen Sie eine Einladung: Sie sagen <i>¿Quieres venir a mi fiesta el sábado?</i> Das Kind sagt zu oder ab (mit Grund).</li>
    <li>Gratulieren Sie auf Spanisch, wenn jemand Geburtstag hat: <i>¡Feliz cumpleaños!</i></li></ul>`,
  karten: [
    ['la fiesta', 'das Fest'], ['el cumpleaños', 'der Geburtstag'], ['la boda', 'die Hochzeit'], ['el regalo', 'das Geschenk'], ['el invitado', 'der Gast'], ['la invitación', 'die Einladung'], ['la tarta', 'die Torte'],
    ['¡Feliz cumpleaños!', 'Alles Gute zum Geburtstag!'], ['¡Felicidades!', 'Glückwunsch!'], ['¡Enhorabuena!', 'Gratuliere! (zu einem Erfolg)'], ['¡Feliz Navidad!', 'Frohe Weihnachten!'], ['¡Salud!', 'Prost!'],
    ['Te invito a mi fiesta.', 'Ich lade dich zu meiner Party ein.'], ['Me encantaría.', 'Ich würde sehr gern.'], ['Lo siento, no puedo.', 'Tut mir leid, ich kann nicht.'], ['Esto es para ti.', 'Das ist für dich.'],
    ['No hacía falta.', 'Das wäre nicht nötig gewesen.'], ['¿Quieres venir a mi fiesta?', 'Möchtest du zu meiner Party kommen?'], ['Con mucho gusto.', 'Sehr gern.'], ['brindar', 'anstoßen']
  ],
  pool: [
    A('Was sagst du zum Geburtstag?', ['¡Feliz cumpleaños!', '¡Feliz Navidad!', '¡Enhorabuena!', '¡Buen provecho!'], 0, 'cumpleaños = Geburtstag.'),
    A('Was passt zu einer bestandenen Prüfung?', ['¡Enhorabuena!', '¡Feliz Navidad!', 'Lo siento.', '¡Buen viaje!'], 0, 'Enhorabuena = Gratuliere zu einem Erfolg.'),
    A('Was bedeutet „Lo siento, no puedo“?', ['Es tut mir leid, ich kann nicht.', 'Ich spüre es nicht.', 'Ich möchte nicht.', 'Das ist nicht möglich.'], 0, 'lo siento = es tut mir leid.'),
    A('Wie sagst du „die Einladung“?', ['la invitación', 'el invitado', 'la fiesta', 'el regalo'], 0, 'la invitación.'),
    A('Wie lädst du jemanden ein?', ['Te invito a mi fiesta.', 'Te invito mi fiesta.', 'Invito te fiesta.', 'Me invito a fiesta.'], 0, 'invitar a + Ort / Fest.'),
    A('Was bedeutet „Esto es para ti“?', ['Das ist für dich.', 'Das gehört dir.', 'Das kommt von dir.', 'Das ist wie du.'], 0, 'para ti = für dich.'),
    A('Was sagst du, wenn du gerne zusagst?', ['¡Claro! Con mucho gusto.', 'Lo siento, no puedo.', 'No hacía falta.', 'No quiero.'], 0, 'Con mucho gusto = sehr gern.'),
    A('Was bedeutet „la boda“?', ['die Hochzeit', 'die Torte', 'das Fest', 'die Party'], 0, 'la boda = Hochzeit.'),
    L('¡Feliz ___ ! (Geburtstag)', ['cumpleaños', 'cumpleanos'], 'cumpleaños.', 'Schreibe das Wort.'),
    L('Te ___ a mi fiesta. (einladen, ich)', ['invito'], 'invitar: yo invito.', 'Setze die Verbform ein.'),
    L('Esto es para ___ . (dich)', ['ti'], 'para ti.', 'Schreibe das Wort.'),
    L('¡___! (Gratuliere zu einem Erfolg)', ['Enhorabuena', 'enhorabuena'], 'Enhorabuena.', 'Schreibe das Wort.'),
    L('Lo ___ , no puedo. (es tut mir leid)', ['siento'], 'lo siento.', 'Setze die Verbform ein.'),
    L('Los ___ traen regalos. (die Gäste)', ['invitados'], 'los invitados.', 'Schreibe das Wort.'),
    Z('Zusagen oder absagen?', ['Zusagen', 'Absagen'], [['Me encantaría ir.', 0], ['¡Claro! Con mucho gusto.', 0], ['Lo siento, no puedo.', 1], ['Tengo otro plan.', 1]], 'Me encantaría und con mucho gusto = Zusage.'),
    Z('Zu welchem Anlass?', ['Geburtstag', 'Weihnachten', 'Neujahr'], [['¡Feliz cumpleaños!', 0], ['¡Feliz Navidad!', 1], ['¡Feliz Año Nuevo!', 2], ['Feliz cumpleaños, abuela.', 0]], 'Jeder Wunsch hat seinen Anlass.'),
    K('Klicke die Feste an.', 'Mi *cumpleaños* es en mayo y la *boda* de mi tía es en junio', 'cumpleaños und boda.'),
    K('Klicke die Gegenstände an, die zu einer Geburtstagsfeier gehören.', 'Hay una *tarta* con *velas* y muchos globos en la fiesta', 'tarta und velas.'),
    S('Ordne die Wörter zu einem Satz.', ['Te', 'invito', 'a', 'mi', 'cumpleaños'], 'Te invito a mi cumpleaños.', true),
    S('Ordne die Sätze zu einem Gespräch.', ['¿Quieres venir a mi fiesta?', 'Sí, me encantaría. ¿Cuándo es?', 'Es el sábado a las siete.', '¡Perfecto! Gracias.'], 'Einladung, Zusage, Zeit, Dank.', false),
    H('¡Feliz cumpleaños! Esto es para ti.', 'Du hörst zwei Sätze. Was passiert?', ['Jemand gratuliert und schenkt etwas.', 'Jemand sagt ab.', 'Jemand sucht den Weg.', 'Jemand bestellt Essen.'], 0, 'Feliz cumpleaños + regalo.'),
    H('Lo siento, no puedo ir a la fiesta.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie sagt ab.', 'Sie sagt zu.', 'Sie lädt ein.', 'Sie gratuliert.'], 0, 'no puedo = ich kann nicht.'),
    H('La fiesta es el sábado a las siete en mi casa.', 'Du hörst einen Satz. Wann ist die Party?', ['Samstag um sieben', 'Sonntag um sieben', 'Samstag um acht', 'Freitag um sieben'], 0, 'sábado, las siete.'),
    D('¡Feliz cumpleaños!', ['¡Feliz cumpleaños!', 'Feliz cumpleaños', 'Feliz cumpleaños!'], 'Alles Gute zum Geburtstag!'),
    D('Te invito a mi fiesta.', ['Te invito a mi fiesta.'], 'Ich lade dich zu meiner Party ein.')
  ]
});
