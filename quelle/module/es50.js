/* Kapitel 50 (Band 2, Unidad 5): No te preocupes – Krankheit, Apotheke, verneinter Imperativ. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es50'), {
  inhalt: [
    { h: 'Krank sein: Symptome', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('Tengo fiebre.'), 'Ich habe Fieber.', V('Tengo tos.'), 'Ich habe Husten.'],
        [V('Me duele la cabeza.'), 'Ich habe Kopfschmerzen.', V('Me duele la garganta.'), 'Mir tut der Hals weh.'],
        [V('Estoy resfriado / resfriada.'), 'Ich bin erkältet.', V('Tengo gripe.'), 'Ich habe die Grippe.'],
        [V('Me encuentro mal.'), 'Mir geht es schlecht.', V('Estoy mareado / mareada.'), 'Mir ist schwindlig.']
      ])}
      <p>Nützlich: ${V('estar enfermo / enferma')} (krank sein), ${V('ponerse bien')} (gesund werden), ${V('tener alergia')}, ${V('tener náuseas')} (Übelkeit).</p>` },
    { h: 'Apotheke und Arzt', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la farmacia'), 'die Apotheke', V('el médico / la médica'), 'der Arzt / die Ärztin'],
        [V('la pastilla'), 'die Tablette', V('el jarabe'), 'der Hustensaft'],
        [V('la receta'), 'das Rezept', V('el termómetro'), 'das Thermometer'],
        [V('la cita'), 'der Termin', V('la medicina'), 'das Medikament']
      ])}
      <p>${V('Quisiera algo para la tos.')} (Ich hätte gern etwas gegen Husten.) · ${V('Tome una pastilla cada ocho horas.')} (Nehmen Sie alle acht Stunden eine Tablette.) · ${V('Necesito una cita con el médico.')}</p>` },
    { h: 'Der verneinte Imperativ: no comas!', html: `
      <p>Beim Verbot („Iss nicht!“) wird der Imperativ anders gebildet als beim Befehl. Du nimmst die <b>Subjuntivo-Form</b> und setzt <b>no</b> davor.</p>
      ${tab(['Verb', 'Befehl (tú)', 'Verbot (tú)', 'Verbot (vosotros)'], [
        [V('hablar'), V('habla'), V('no hables'), V('no habléis')], [V('comer'), V('come'), V('no comas'), V('no comáis')], [V('escribir'), V('escribe'), V('no escribas'), V('no escribáis')],
        [V('hacer'), V('haz'), V('no hagas'), V('no hagáis')], [V('ir'), V('ve'), V('no vayas'), V('no vayáis')], [V('ser'), V('sé'), V('no seas'), V('no seáis')]
      ])}
      <p>Regel für tú: <b>-ar → -es</b>, <b>-er / -ir → -as</b>. Pronomen stehen <b>vor</b> dem Verb: ${V('No te levantes.')} · ${V('No lo comas.')} (beim Befehl hängen sie hinten: <i>¡Levántate! ¡Cómelo!</i>)</p>
      <p>${V('No te preocupes.')} (Mach dir keine Sorgen.) · ${V('No hables con la boca llena.')} · ${V('No bebas agua fría.')} · ${V('No salgas sin abrigo.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Me duele la cabeza / la garganta</b> · <b>tengo fiebre / tos / gripe</b> · <b>estoy resfriado</b>.</li>
    <li>Apotheke: <b>la pastilla, el jarabe, la receta</b>. Arzt: <b>una cita</b>.</li>
    <li>Verbot (tú): <b>no + Subjuntivo-Form</b>: <i>no hables, no comas, no escribas</i>.</li>
    <li>-ar → <b>-es</b>, -er / -ir → <b>-as</b>. Unregelmäßig: <b>no hagas, no vayas, no seas, no pongas, no salgas</b>.</li>
    <li>Pronomen beim Verbot <b>vor</b> dem Verb: <b>no te levantes</b>.</li></ul>`,
  fehler: `<p><s>${E('No habla.')}</s> als Verbot ist falsch → ${E('No hables.')} Und beim Verbot nie <s>${E('No levántate.')}</s>, sondern ${E('No te levantes.')} Das Pronomen steht <b>vor</b> dem Verb.</p>`,
  eltern: `<ul>
    <li>Spielen Sie Arzt und Patient: Sie sagen <i>¿Qué te pasa?</i> Das Kind antwortet <i>Me duele la cabeza / Tengo fiebre.</i></li>
    <li>Verbote üben: Sie sagen <i>No comas…</i> und das Kind ergänzt einen sinnvollen Satz. Merkhilfe: -ar → -<b>e</b>s, -er/-ir → -<b>a</b>s (der „Vokalwechsel“).</li></ul>`,
  karten: [
    ['la fiebre', 'das Fieber'], ['la tos', 'der Husten'], ['la gripe', 'die Grippe'], ['resfriado', 'erkältet'], ['la garganta', 'der Hals'], ['mareado', 'schwindlig'], ['la farmacia', 'die Apotheke'],
    ['la pastilla', 'die Tablette'], ['el jarabe', 'der Hustensaft'], ['la receta', 'das Rezept'], ['la cita', 'der Termin'], ['Me duele la cabeza.', 'Ich habe Kopfschmerzen.'], ['Me encuentro mal.', 'Mir geht es schlecht.'],
    ['No te preocupes.', 'Mach dir keine Sorgen.'], ['no hables', 'sprich nicht'], ['no comas', 'iss nicht'], ['no hagas', 'mach nicht'], ['no vayas', 'geh nicht'], ['no seas', 'sei nicht'], ['no te levantes', 'steh nicht auf']
  ],
  pool: [
    A('Was bedeutet „Tengo fiebre“?', ['Ich habe Fieber.', 'Ich habe Hunger.', 'Ich habe Durst.', 'Ich habe Husten.'], 0, 'fiebre = Fieber.'),
    A('Was bedeutet „Me duele la garganta“?', ['Mir tut der Hals weh.', 'Mir tut der Kopf weh.', 'Ich habe Husten.', 'Ich habe Hunger.'], 0, 'garganta = Hals.'),
    A('Wie heißt „die Tablette“?', ['la pastilla', 'la receta', 'la cita', 'el jarabe'], 0, 'la pastilla.'),
    A('Wie sagst du „Iss nicht!“ (tú)?', ['¡No comas!', '¡No come!', '¡No comes!', '¡No comer!'], 0, 'Verbot: no comas.'),
    A('Wie sagst du „Sprich nicht!“ (tú)?', ['¡No hables!', '¡No habla!', '¡No hablas!', '¡No hablar!'], 0, 'Verbot: no hables.'),
    A('Wie sagst du „Mach das nicht!“ (tú)?', ['¡No lo hagas!', '¡No lo haz!', '¡No lo hace!', '¡No hazlo!'], 0, 'hacer → no hagas.'),
    A('Wie sagst du „Mach dir keine Sorgen!“?', ['¡No te preocupes!', '¡No preocúpate!', '¡No te preocupa!', '¡Te no preocupes!'], 0, 'Pronomen vor dem Verb.'),
    A('Was sagst du in der Apotheke?', ['Quisiera algo para la tos.', 'Tengo una cita.', 'Me duele la receta.', 'Estoy en la farmacia.'], 0, 'algo para la tos = etwas gegen Husten.'),
    L('¡No ___ ! (hablar, tú)', ['hables'], '-ar → -es.', 'Setze die Verbform ein.'),
    L('¡No ___ ! (comer, tú)', ['comas'], '-er → -as.', 'Setze die Verbform ein.'),
    L('¡No ___ ! (ir, tú)', ['vayas'], 'ir → vayas.', 'Setze die Verbform ein.'),
    L('¡No te ___ ! (levantarse, tú)', ['levantes'], 'Pronomen vorn, -ar → -es.', 'Setze die Verbform ein.'),
    L('Me ___ la cabeza. (weh tun)', ['duele'], 'doler: me duele.', 'Setze die Verbform ein.'),
    L('Tengo ___ y estoy cansado. (Fieber)', ['fiebre'], 'la fiebre.', 'Schreibe das Wort.'),
    Z('Befehl oder Verbot?', ['Befehl', 'Verbot'], [['come', 0], ['habla', 0], ['no comas', 1], ['no hables', 1]], 'Das Verbot hat die Subjuntivo-Form.'),
    Z('Wo tut es weh?', ['Kopf', 'Hals', 'Bauch'], [['Me duele la cabeza.', 0], ['Me duele la garganta.', 1], ['Me duele la barriga.', 2], ['Tengo dolor de cabeza.', 0]], 'cabeza = Kopf, garganta = Hals, barriga = Bauch.'),
    K('Klicke die Verbote an.', 'No *comas* mucho dulce y no *bebas* agua muy fría', 'comas und bebas.'),
    K('Klicke die Krankheiten an.', 'Tengo *gripe* y *tos* pero no tengo hambre', 'gripe und tos.'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'te', 'preocupes', 'por', 'el', 'examen'], 'No te preocupes por el examen.', true),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'duele', 'la', 'cabeza', 'y', 'tengo', 'fiebre'], 'Me duele la cabeza y tengo fiebre.', true),
    H('Me duele la garganta y tengo tos.', 'Du hörst einen Satz. Was hat die Person?', ['Halsschmerzen und Husten', 'Kopfschmerzen und Fieber', 'Bauchweh und Durst', 'nur Schnupfen'], 0, 'garganta und tos.'),
    H('No comas tantos dulces, por favor.', 'Du hörst einen Satz. Was wird verboten?', ['zu viele Süßigkeiten essen', 'Wasser trinken', 'laufen', 'schlafen'], 0, 'dulces = Süßes.'),
    H('Quisiera algo para la fiebre, por favor.', 'Du hörst einen Satz. Wo ist die Person?', ['in der Apotheke', 'in der Schule', 'am Bahnhof', 'im Kino'], 0, 'algo para la fiebre = Apotheke.'),
    D('Me duele la cabeza.', ['Me duele la cabeza.'], 'Ich habe Kopfschmerzen.'),
    D('No te preocupes.', ['No te preocupes.'], 'Mach dir keine Sorgen.')
  ]
});
