/* Kapitel 26: Salud y cuerpo – beim Arzt, Körperteile, Beschwerden. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es26'), {
  inhalt: [
    { h: 'Der Körper (el cuerpo)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la cabeza'), 'Kopf', V('la mano'), 'Hand'],
        [V('el ojo / los ojos'), 'Auge / Augen', V('el brazo'), 'Arm'],
        [V('la nariz'), 'Nase', V('la pierna'), 'Bein'],
        [V('la boca'), 'Mund', V('el pie'), 'Fuß'],
        [V('el oído / la oreja'), 'Gehör / Ohr', V('el estómago'), 'Magen, Bauch'],
        [V('los dientes'), 'Zähne', V('la espalda'), 'Rücken'],
        [V('la garganta'), 'Hals, Rachen', V('el corazón'), 'Herz']
      ])}
      <p>Achtung: <b>la mano</b> ist weiblich, obwohl es auf -o endet. <b>el día</b>, <b>el mapa</b> sind männlich, obwohl sie auf -a enden.</p>` },
    { h: 'Beschwerden: me duele und me duelen', html: `
      <p>Mit <b>doler</b> (wehtun, Stammwechsel o → ue) sagst du, was dir wehtut. Es wird wie <i>gustar</i> benutzt: ${V('Me duele la cabeza.')} (Mir tut der Kopf weh.) Bei der Mehrzahl: ${V('Me duelen los pies.')} · ${V('Le duele el estómago.')} (Ihm/Ihr tut der Magen weh.) · ${V('Te duelen los ojos.')}</p>
      <p>Weitere Beschwerden: ${V('Tengo fiebre.')} (Ich habe Fieber.) · ${V('Tengo tos.')} (Husten) · ${V('Tengo dolor de cabeza.')} (Kopfschmerzen) · ${V('Estoy resfriado / resfriada.')} (erkältet) · ${V('Estoy mareado / mareada.')} (Mir ist schwindelig.) · ${V('Me encuentro mal.')} (Mir geht’s schlecht.)</p>` },
    { h: 'Beim Arzt und in der Apotheke', html: `
      ${tab(['Spanisch', 'Bedeutung'], [
        [V('¿Qué le pasa?') + ' / ' + V('¿Qué te pasa?'), 'Was fehlt Ihnen / dir?'],
        [V('¿Desde cuándo?'), 'Seit wann?'],
        [V('Debe descansar.'), 'Sie müssen sich ausruhen.'],
        [V('Tiene que tomar este medicamento.'), 'Sie müssen dieses Medikament nehmen.'],
        [V('Es mejor beber mucha agua.'), 'Es ist besser, viel Wasser zu trinken.'],
        [V('Me duele aquí.'), 'Es tut hier weh.']
      ])}
      <p>Wichtige Wörter: ${V('el médico / la médica')} (Arzt / Ärztin), ${V('el medicamento')} (Medikament), ${V('la receta')} (Rezept), ${V('la cita')} (Termin), ${V('la farmacia')} (Apotheke), ${V('el hospital')} (Krankenhaus), ${V('la ambulancia')} (Rettungswagen).</p>` },
    { h: 'Ratschläge geben: deber, tener que, es mejor', html: `
      <p>${V('deber')} (sollen, müssen) + Infinitiv: ${V('Debes descansar.')} · ${V('tener que')} + Infinitiv: ${V('Tienes que beber agua.')} · ${V('es mejor')} + Infinitiv: ${V('Es mejor quedarse en casa.')} · Mit Subjuntivo: ${V('Es importante que descanses.')} · Mit Imperativ: ${V('¡Descansa!')} · ${V('No salgas hoy.')}</p>
      <p>Wünsche: ${V('¡Que te mejores!')} (Gute Besserung!) · ${V('¡Cuídate!')} (Pass auf dich auf!)</p>` }
  ],
  merke: `<ul>
    <li><b>Me duele</b> + Einzahl (la cabeza), <b>me duelen</b> + Mehrzahl (los pies). Wie <i>gustar</i>.</li>
    <li>Beschwerden: <b>tengo fiebre / tos / dolor de cabeza</b>, <b>estoy resfriado</b>.</li>
    <li>Rat: <b>debes</b> / <b>tienes que</b> + Infinitiv, <b>es mejor</b> + Infinitiv.</li>
    <li>Gute Besserung: <b>¡Que te mejores!</b></li></ul>`,
  fehler: `<p>Auf Deutsch sagt man „<i>mein</i> Kopf tut weh“, auf Spanisch steht der Artikel: <s>${E('Me duele mi cabeza.')}</s> → ${E('Me duele la cabeza.')} Und bei Mehrzahl: <s>${E('Me duele los pies.')}</s> → ${E('Me duelen los pies.')} „Ich habe Fieber“ heißt ${E('Tengo fiebre')} (nicht <s>${E('Soy fiebre')}</s>).</p>`,
  eltern: `<ul>
    <li>Das Thema ist nützlich für den Urlaub in Spanien: Beschwerden beim Arzt oder in der Apotheke beschreiben. Typische Sätze: <i>Me duele la cabeza. Tengo fiebre.</i></li>
    <li>Regel: <i>me duele / me duelen</i> – wie bei <i>gustar</i> richtet sich das Verb nach dem, was wehtut (Einzahl/Mehrzahl).</li></ul>`,
  karten: [
    ['la cabeza', 'der Kopf'], ['la mano', 'die Hand'], ['el brazo', 'der Arm'], ['la pierna', 'das Bein'], ['el pie', 'der Fuß'], ['el estómago', 'der Magen'], ['la espalda', 'der Rücken'], ['los dientes', 'die Zähne'], ['los ojos', 'die Augen'],
    ['Me duele la cabeza.', 'Mir tut der Kopf weh.'], ['Me duelen los pies.', 'Mir tun die Füße weh.'], ['Tengo fiebre.', 'Ich habe Fieber.'], ['Tengo tos.', 'Ich habe Husten.'], ['Estoy resfriado.', 'Ich bin erkältet.'],
    ['el médico', 'der Arzt'], ['el medicamento', 'das Medikament'], ['¡Que te mejores!', 'Gute Besserung!']
  ],
  pool: [
    A('Wie sagst du „Mir tut der Kopf weh“?', ['Me duele la cabeza.', 'Me duelen la cabeza.', 'Me duele mi cabeza.', 'Duele me la cabeza.'], 0, 'me duele + Artikel.'),
    A('Wie sagst du „Mir tun die Füße weh“?', ['Me duelen los pies.', 'Me duele los pies.', 'Me duelen el pie.', 'Duelo los pies.'], 0, 'Mehrzahl: me duelen.'),
    A('Wie sagst du „Ich habe Fieber“?', ['Tengo fiebre.', 'Soy fiebre.', 'Estoy fiebre.', 'Hay fiebre.'], 0, 'tener fiebre.'),
    A('Was bedeutet „Estoy resfriado“?', ['Ich bin erkältet.', 'Ich habe Hunger.', 'Ich bin müde.', 'Ich habe Fieber.'], 0, 'resfriado = erkältet.'),
    A('Was bedeutet „¡Que te mejores!“?', ['Gute Besserung!', 'Gute Nacht!', 'Viel Glück!', 'Guten Appetit!'], 0, 'Wunsch bei Krankheit.'),
    A('Welches Wort ist weiblich?', ['la mano', 'el brazo', 'el pie', 'el estómago'], 0, 'la mano ist weiblich.'),
    L('Me ___ el estómago. (doler)', ['duele'], 'Einzahl: duele.', 'Setze die Verbform ein.'),
    L('Me ___ los ojos. (doler)', ['duelen'], 'Mehrzahl: duelen.', 'Setze die Verbform ein.'),
    L('Tengo ___ de cabeza. (Schmerz)', ['dolor'], 'dolor de cabeza = Kopfschmerzen.', 'Welches Wort fehlt?'),
    L('Yo ___ resfriado. (estar)', ['estoy'], 'estar: estoy.', 'Setze die Verbform ein.'),
    L('Debes ___ mucho. (descansar)', ['descansar'], 'deber + Infinitiv.', 'Schreibe den Infinitiv.'),
    L('Es mejor ___ en casa. (quedarse)', ['quedarse'], 'es mejor + Infinitiv.', 'Schreibe den Infinitiv.'),
    Z('Ordne das Körperteil zu.', ['Kopf', 'Hand', 'Fuß', 'Bein'], [['la cabeza', 0], ['la mano', 1], ['el pie', 2], ['la pierna', 3]], 'cabeza = Kopf, mano = Hand, pie = Fuß, pierna = Bein.'),
    Z('Einzahl oder Mehrzahl? (me duele / me duelen)', ['me duele', 'me duelen'], [['la cabeza', 0], ['los pies', 1], ['el estómago', 0], ['las piernas', 1]], 'Einzahl: duele, Mehrzahl: duelen.'),
    K('Klicke alle Körperteile an.', 'me duele la *cabeza* y los *pies* pero el *estómago* está bien y tengo hambre', 'cabeza, pies und estómago.'),
    K('Klicke die Beschwerden an.', 'tengo *fiebre* y *tos* y estoy *resfriado* pero quiero comer', 'fiebre, tos und resfriado.'),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'duele', 'la', 'cabeza'], 'Me duele la cabeza.', true),
    S('Ordne die Wörter zu einem Satz.', ['Tengo', 'fiebre', 'y', 'tos'], 'Tengo fiebre y tos.', true),
    H('Me duele la cabeza y tengo fiebre.', 'Du hörst einen Satz. Was hat die Person?', ['Kopfschmerzen und Fieber', 'Husten und Bauchweh', 'Zahnschmerzen', 'nur Husten'], 0, 'cabeza = Kopf, fiebre = Fieber.'),
    H('Debes descansar y beber mucha agua.', 'Du hörst einen Rat. Was sollst du tun?', ['dich ausruhen und viel trinken', 'viel essen', 'Sport machen', 'zur Schule gehen'], 0, 'descansar = sich ausruhen.'),
    H('¿Qué te pasa?', 'Du hörst eine Frage. Was wird gefragt?', ['Was fehlt dir?', 'Wo wohnst du?', 'Wie heißt du?', 'Wie alt bist du?'], 0, '¿Qué te pasa? = Was ist los?'),
    D('Me duele la cabeza.', ['Me duele la cabeza.'], 'Mir tut der Kopf weh.'),
    D('Tengo fiebre y tos.', ['Tengo fiebre y tos.'], 'Ich habe Fieber und Husten.')
  ]
});
