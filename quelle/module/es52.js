/* Kapitel 52 (Band 2, Unidad 6): Mucho trabajo – Arbeit, Praktikum, Lebenslauf, Bewerbung. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es52'), {
  inhalt: [
    { h: 'Arbeit und Beruf', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el trabajo'), 'die Arbeit', V('el empleo'), 'die Stelle'],
        [V('la empresa'), 'die Firma', V('la oficina'), 'das Büro'],
        [V('el jefe / la jefa'), 'der Chef / die Chefin', V('el compañero / la compañera'), 'der Kollege / die Kollegin'],
        [V('el sueldo'), 'das Gehalt', V('el horario'), 'die Arbeitszeit'],
        [V('las prácticas'), 'das Praktikum (Mehrzahl)', V('el trabajo de verano'), 'der Ferialjob']
      ])}
      <p>${V('Trabajo en una empresa pequeña.')} · ${V('Mi jefa es muy amable.')} · ${V('Las prácticas duran dos semanas.')} · ${V('Busco un trabajo de verano.')}</p>` },
    { h: 'Stellenanzeige und Lebenslauf', html: `
      <p class="es">${V('Se busca ayudante para tienda de deportes. Horario: de lunes a viernes, de 10 a 14 horas. Se necesita: buen trato con clientes, nivel básico de inglés. Interesados: enviar currículum a …')}</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('se busca'), 'gesucht wird'], [V('el ayudante / la ayudante'), 'der Helfer / die Helferin'], [V('el currículum'), 'der Lebenslauf'], [V('la experiencia'), 'die Erfahrung'],
        [V('los estudios'), 'die Ausbildung'], [V('los idiomas'), 'die Sprachen'], [V('el nivel básico'), 'das Grundniveau']
      ])}
      <p>Im Lebenslauf: ${V('Me llamo …, tengo 17 años.')} · ${V('Hablo alemán, inglés y español.')} · ${V('He trabajado en un supermercado.')} · ${V('Soy puntual y responsable.')}</p>` },
    { h: 'Ein kurzer Bewerbungsbrief', html: `
      <p class="es">${V('Estimados señores:')}<br>${V('Les escribo por el anuncio del trabajo de verano. Soy estudiante, tengo 17 años y hablo tres idiomas. Me gusta trabajar con personas y soy muy responsable. Adjunto mi currículum. Quedo a su disposición para una entrevista.')}<br>${V('Atentamente, Ana García')}</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Estimados señores:'), 'Sehr geehrte Damen und Herren,'], [V('Les escribo por…'), 'Ich schreibe Ihnen wegen …'], [V('Adjunto mi currículum.'), 'Anbei mein Lebenslauf.'],
        [V('Quedo a su disposición.'), 'Ich stehe zur Verfügung.'], [V('Atentamente,'), 'Mit freundlichen Grüßen,'], [V('la entrevista'), 'das Vorstellungsgespräch']
      ])}` }
  ],
  merke: `<ul>
    <li><b>el trabajo, la empresa, el jefe, el compañero, el sueldo, el horario</b>. <b>las prácticas</b> = Praktikum (immer Mehrzahl).</li>
    <li>Anzeige: <b>se busca…</b> (gesucht wird) · <b>se necesita…</b> (benötigt wird).</li>
    <li>Lebenslauf: <b>el currículum, la experiencia, los estudios, los idiomas</b>.</li>
    <li>Brief: <b>Estimados señores: … Atentamente,</b> · <b>Adjunto mi currículum. Quedo a su disposición.</b></li></ul>`,
  fehler: `<p><i>las prácticas</i> steht fast immer in der <b>Mehrzahl</b>: ${E('Hago unas prácticas en una empresa.')} Der <i>Lebenslauf</i> heißt in Spanien ${V('el currículum')} (kurz <i>el CV</i>). Der Brief endet nie mit <s>${E('Chao')}</s>, sondern mit ${E('Atentamente,')}</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Qué trabajo te gustaría hacer de mayor?</i> – <i>Me gustaría ser…</i> (siehe auch die Berufe aus den ersten Kapiteln).</li>
    <li>Lassen Sie das Kind den Lebenslauf in drei Sätzen vorlesen: <i>Me llamo… Tengo… años. Hablo…</i></li></ul>`,
  karten: [
    ['el trabajo', 'die Arbeit'], ['el empleo', 'die Stelle'], ['la empresa', 'die Firma'], ['la oficina', 'das Büro'], ['el jefe', 'der Chef'], ['el compañero', 'der Kollege'], ['el sueldo', 'das Gehalt'], ['el horario', 'die Arbeitszeit'],
    ['las prácticas', 'das Praktikum'], ['se busca', 'gesucht wird'], ['el currículum', 'der Lebenslauf'], ['la experiencia', 'die Erfahrung'], ['los estudios', 'die Ausbildung'], ['los idiomas', 'die Sprachen'], ['la entrevista', 'das Vorstellungsgespräch'],
    ['Atentamente,', 'Mit freundlichen Grüßen,'], ['Estimados señores:', 'Sehr geehrte Damen und Herren,'], ['Adjunto mi currículum.', 'Anbei mein Lebenslauf.'], ['responsable', 'verantwortungsbewusst'], ['puntual', 'pünktlich']
  ],
  pool: [
    A('Was bedeutet „la empresa“?', ['die Firma', 'die Stelle', 'das Büro', 'der Chef'], 0, 'empresa = Firma.'),
    A('Was bedeutet „Se busca ayudante“?', ['Ein Helfer wird gesucht.', 'Ein Helfer sucht.', 'Ich suche Hilfe.', 'Hilfe verkauft.'], 0, 'se busca = gesucht wird.'),
    A('Wie heißt „der Lebenslauf“?', ['el currículum', 'la entrevista', 'el sueldo', 'el horario'], 0, 'el currículum (oder el CV).'),
    A('Wie heißt „das Praktikum“?', ['las prácticas', 'el práctico', 'la práctica', 'las practicas de trabajo'], 0, 'meist Mehrzahl: las prácticas.'),
    A('Wie endet ein formeller Brief?', ['Atentamente,', 'Chao,', 'Hasta luego,', 'Besos,'], 0, 'Atentamente = Mit freundlichen Grüßen.'),
    A('Was bedeutet „el sueldo“?', ['das Gehalt', 'die Arbeitszeit', 'der Boden', 'der Chef'], 0, 'sueldo = Gehalt.'),
    A('Wie beginnt ein formeller Brief?', ['Estimados señores:', 'Hola chicos:', 'Querido amigo:', 'Buenas noches:'], 0, 'Estimados señores = Sehr geehrte Damen und Herren.'),
    A('Was bedeutet „Adjunto mi currículum“?', ['Anbei mein Lebenslauf.', 'Ich schreibe meinen Lebenslauf.', 'Ich suche meinen Lebenslauf.', 'Ich habe keinen Lebenslauf.'], 0, 'adjuntar = beifügen.'),
    L('Trabajo en una ___ pequeña. (Firma)', ['empresa'], 'la empresa.', 'Schreibe das Wort.'),
    L('Mi ___ es muy amable. (Chefin)', ['jefa'], 'la jefa.', 'Schreibe das Wort.'),
    L('Hablo tres ___ . (Sprachen)', ['idiomas'], 'los idiomas.', 'Schreibe das Wort.'),
    L('Les escribo ___ el anuncio. (wegen)', ['por'], 'por el anuncio.', 'Welches Wort fehlt?'),
    L('Soy ___ y llego siempre a tiempo. (pünktlich)', ['puntual'], 'puntual.', 'Schreibe das Wort.'),
    L('Quedo a su ___ . (Verfügung)', ['disposición', 'disposicion'], 'a su disposición.', 'Schreibe das Wort.'),
    Z('Anzeige oder Lebenslauf?', ['Stellenanzeige', 'Lebenslauf'], [['Se busca ayudante.', 0], ['Horario: de 10 a 14 horas.', 0], ['Hablo inglés y alemán.', 1], ['He trabajado en un supermercado.', 1]], 'Anzeige: se busca, Horario; Lebenslauf: Ich-Aussagen.'),
    Z('Wer ist wer?', ['Person', 'Ort', 'Sache'], [['el jefe', 0], ['la oficina', 1], ['el sueldo', 2], ['la compañera', 0]], 'jefe, compañera = Personen; oficina = Ort; sueldo = Sache.'),
    K('Klicke die Berufsbegriffe an.', 'Mi *jefa* trabaja en una *empresa* de deportes y viaja mucho', 'jefa und empresa.'),
    K('Klicke die Teile eines Lebenslaufs an.', 'En el *currículum* pongo mis *estudios* y los *idiomas* y mi color favorito', 'currículum, estudios, idiomas.'),
    S('Ordne die Wörter zu einem Satz.', ['Les', 'escribo', 'por', 'el', 'anuncio'], 'Les escribo por el anuncio.', true),
    S('Ordne die Sätze zu einem Brief.', ['Estimados señores:', 'Les escribo por el anuncio.', 'Adjunto mi currículum.', 'Atentamente, Ana'], 'Anrede, Anlass, Beilage, Gruß.', false),
    H('Se busca ayudante para una tienda de deportes.', 'Du hörst eine Anzeige. Was wird gesucht?', ['ein Helfer für ein Sportgeschäft', 'ein Koch', 'ein Lehrer', 'ein Fahrer'], 0, 'tienda de deportes = Sportgeschäft.'),
    H('Tengo diecisiete años y hablo tres idiomas.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie ist 17 und spricht drei Sprachen.', 'Sie ist 16 und spricht zwei Sprachen.', 'Sie ist 17 und lernt Spanisch.', 'Sie ist 18 und arbeitet.'], 0, 'diecisiete, tres idiomas.'),
    H('Las prácticas duran dos semanas.', 'Du hörst einen Satz. Wie lange dauert das Praktikum?', ['zwei Wochen', 'zwei Monate', 'zwei Tage', 'ein Jahr'], 0, 'dos semanas.'),
    D('Les escribo por el anuncio.', ['Les escribo por el anuncio.'], 'Ich schreibe Ihnen wegen der Anzeige.'),
    D('Adjunto mi currículum.', ['Adjunto mi currículum.', 'Adjunto mi curriculum.'], 'Anbei mein Lebenslauf.')
  ]
});
