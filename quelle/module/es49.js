/* Kapitel 49 (Band 2, Unidad 5): Hay un problema – Probleme, Beschwerden, Sprachreise, Ferien mit Pannen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es49'), {
  inhalt: [
    { h: 'Probleme nennen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Hay un problema.'), 'Es gibt ein Problem.'], [V('No funciona.'), 'Es funktioniert nicht.'], [V('Está roto / rota.'), 'Es ist kaputt.'],
        [V('Falta algo.'), 'Es fehlt etwas.'], [V('Hace mucho ruido.'), 'Es ist sehr laut.'], [V('Está sucio / sucia.'), 'Es ist schmutzig.'],
        [V('No hay agua caliente.'), 'Es gibt kein warmes Wasser.'], [V('He perdido mi maleta.'), 'Ich habe meinen Koffer verloren.']
      ])}
      <p>Geräte: ${V('la calefacción')} (Heizung), ${V('el aire acondicionado')} (Klimaanlage), ${V('la llave')} (Schlüssel), ${V('el wifi')} (WLAN), ${V('la ducha')} (Dusche).</p>` },
    { h: 'Sich höflich beschweren', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Perdone, tengo una queja.'), 'Entschuldigung, ich habe eine Beschwerde.'], [V('La ducha no funciona.'), 'Die Dusche funktioniert nicht.'],
        [V('¿Puede arreglarlo, por favor?'), 'Können Sie das bitte reparieren?'], [V('Quiero hablar con el director.'), 'Ich möchte mit dem Direktor sprechen.'],
        [V('Necesito otra habitación.'), 'Ich brauche ein anderes Zimmer.'], [V('No estoy contento / contenta.'), 'Ich bin nicht zufrieden.']
      ])}
      <p>Und die Antwort der anderen Seite: ${V('Lo siento mucho.')} · ${V('Ahora mismo lo soluciono.')} (Ich löse das sofort.) · ${V('Le damos otra habitación.')} (Wir geben Ihnen ein anderes Zimmer.) · ${V('Sin problema.')}</p>` },
    { h: 'Sprachreise und Gastfamilie', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el curso de idiomas'), 'der Sprachkurs', V('la familia de acogida'), 'die Gastfamilie'],
        [V('la residencia'), 'das Wohnheim', V('el profesor / la profesora'), 'Lehrer / Lehrerin'],
        [V('la excursión'), 'der Ausflug', V('el horario'), 'der Zeitplan']
      ])}
      <p class="es">${V('Estoy en Valencia en un curso de idiomas. Vivo con una familia muy amable, pero mi habitación es pequeña y no hay wifi. ¿Podría hablar con la profesora?')}</p>
      <p>Mit <b>¿Podría …?</b> (Könnte ich …?) fragst du besonders höflich (Condicional).</p>` }
  ],
  merke: `<ul>
    <li><b>No funciona</b> (geht nicht), <b>está roto</b> (kaputt), <b>falta</b> (fehlt), <b>hay un problema</b>.</li>
    <li>Beschweren: <b>Perdone, tengo una queja. ¿Puede arreglarlo? Necesito…</b></li>
    <li>Höflich fragen: <b>¿Podría…?</b> · mit „Sie“: <b>usted</b>-Form (<i>puede, tiene</i>).</li>
    <li>Antwort der Gegenseite: <b>Lo siento mucho. Ahora mismo lo soluciono.</b></li></ul>`,
  fehler: `<p>Bei fremden Erwachsenen, an der Rezeption und im Sekretariat verwendest du die <b>höfliche Form (usted)</b>: <s>${E('¿Puedes arreglarlo?')}</s> unter Freunden, aber ${E('¿Puede arreglarlo?')} im Hotel. Und: <i>funcionar</i> heißt „funktionieren“, <s>${E('Mi móvil no funciono.')}</s> → ${E('Mi móvil no funciona.')}</p>`,
  eltern: `<ul>
    <li>Rollenspiel „Hotel“: Sie sind die Rezeption, das Kind beschwert sich: <i>Perdone, la ducha no funciona.</i> Antworten Sie mit <i>Lo siento. Ahora mismo lo soluciono.</i></li>
    <li>Das Kind nennt drei Dinge, die „no funcionan“ (wifi, ducha, calefacción).</li></ul>`,
  karten: [
    ['el problema', 'das Problem'], ['no funciona', 'funktioniert nicht'], ['está roto', 'ist kaputt'], ['faltar', 'fehlen'], ['sucio', 'schmutzig'], ['el ruido', 'der Lärm'], ['la queja', 'die Beschwerde'],
    ['arreglar', 'reparieren / in Ordnung bringen'], ['la calefacción', 'die Heizung'], ['el aire acondicionado', 'die Klimaanlage'], ['la llave', 'der Schlüssel'], ['la ducha', 'die Dusche'], ['el curso de idiomas', 'der Sprachkurs'],
    ['la familia de acogida', 'die Gastfamilie'], ['la excursión', 'der Ausflug'], ['Perdone.', 'Entschuldigung.'], ['Lo siento mucho.', 'Es tut mir sehr leid.'], ['Ahora mismo.', 'Sofort.'], ['Necesito otra habitación.', 'Ich brauche ein anderes Zimmer.'], ['No estoy contento.', 'Ich bin nicht zufrieden.']
  ],
  pool: [
    A('Was bedeutet „No funciona“?', ['Es funktioniert nicht.', 'Es ist neu.', 'Es ist teuer.', 'Es fehlt.'], 0, 'funcionar = funktionieren.'),
    A('Was bedeutet „Está roto“?', ['Es ist kaputt.', 'Es ist rot.', 'Es ist neu.', 'Es ist sauber.'], 0, 'roto = kaputt.'),
    A('Wie bittest du im Hotel höflich um Hilfe?', ['¿Puede arreglarlo, por favor?', '¿Puedes arreglarlo?', 'Arregla lo.', '¿Arreglo?'], 0, 'usted-Form: puede.'),
    A('Was bedeutet „Tengo una queja“?', ['Ich habe eine Beschwerde.', 'Ich habe eine Frage.', 'Ich habe ein Problem mit dir.', 'Ich bin müde.'], 0, 'la queja = Beschwerde.'),
    A('Was bedeutet „la familia de acogida“?', ['die Gastfamilie', 'die große Familie', 'die Familie im Hotel', 'die Familie des Lehrers'], 0, 'acogida = Aufnahme.'),
    A('Wie sagst du „Die Heizung funktioniert nicht“?', ['La calefacción no funciona.', 'La calefacción no funcionas.', 'Calefacción no es.', 'La calefacción no hay.'], 0, 'funciona (3. Person).'),
    A('Was antwortet die Rezeption freundlich?', ['Lo siento mucho. Ahora mismo lo soluciono.', 'No me importa.', 'Es su problema.', 'Hasta luego.'], 0, 'Entschuldigung und sofortige Hilfe.'),
    A('Was bedeutet „Falta una toalla“?', ['Es fehlt ein Handtuch.', 'Das Handtuch ist neu.', 'Es gibt zu viele Handtücher.', 'Das Handtuch ist nass.'], 0, 'faltar = fehlen.'),
    L('La ducha no ___ . (funcionar)', ['funciona'], 'ella funciona.', 'Setze die Verbform ein.'),
    L('Mi habitación está ___ . (schmutzig)', ['sucia'], 'habitación weiblich: sucia.', 'Schreibe das Wort.'),
    L('Perdone, tengo una ___ . (Beschwerde)', ['queja'], 'una queja.', 'Schreibe das Wort.'),
    L('No hay ___ caliente. (Wasser)', ['agua'], 'el agua.', 'Schreibe das Wort.'),
    L('Necesito ___ habitación. (eine andere)', ['otra'], 'otra habitación.', 'Schreibe das Wort.'),
    L('¿___ hablar con el director? (Könnte ich)', ['Podría', 'podría', 'Podria', 'podria'], 'Condicional von poder.', 'Setze die Verbform ein.'),
    Z('Hotelproblem oder Lösung?', ['Problem', 'Lösung'], [['No funciona el wifi.', 0], ['Hace mucho ruido.', 0], ['Ahora mismo lo arreglo.', 1], ['Le damos otra habitación.', 1]], 'Das sind Probleme und Lösungsvorschläge.'),
    Z('Wie sprichst du? tú oder usted?', ['tú (Freund)', 'usted (Rezeption)'], [['¿Puedes ayudarme?', 0], ['¿Puede ayudarme?', 1], ['¿Tienes la llave?', 0], ['¿Tiene la llave?', 1]], 'Puede, tiene = usted.'),
    K('Klicke an, was nicht funktioniert.', 'En mi habitación la *calefacción* no funciona y la *ducha* tampoco', 'calefacción und ducha.'),
    K('Klicke die Verbform an, die „ich löse“ bedeutet.', 'Lo siento mucho y ahora mismo *soluciono* el problema', 'soluciono = ich löse.'),
    S('Ordne die Wörter zu einem Satz.', ['Perdone,', 'tengo', 'una', 'queja'], 'Perdone, tengo una queja.', true),
    S('Ordne die Sätze zu einem Gespräch.', ['Perdone, la ducha no funciona.', 'Lo siento mucho. ¿Qué habitación es?', 'La 205, en la segunda planta.', 'Ahora mismo mando a un técnico.'], 'Problem, Frage, Antwort, Lösung.', false),
    H('Perdone, la calefacción no funciona.', 'Du hörst einen Satz. Was ist das Problem?', ['Die Heizung funktioniert nicht.', 'Die Dusche ist kalt.', 'Das WLAN ist langsam.', 'Der Schlüssel fehlt.'], 0, 'calefacción = Heizung.'),
    H('Necesito otra habitación porque hay mucho ruido.', 'Du hörst einen Satz. Warum braucht die Person ein anderes Zimmer?', ['Es ist zu laut.', 'Es ist zu dunkel.', 'Es ist zu klein.', 'Es ist zu kalt.'], 0, 'ruido = Lärm.'),
    H('Lo siento mucho. Ahora mismo lo soluciono.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie entschuldigt sich und hilft sofort.', 'Sie lehnt ab.', 'Sie lacht.', 'Sie fragt nach dem Preis.'], 0, 'Lo siento = Entschuldigung.'),
    D('La ducha no funciona.', ['La ducha no funciona.'], 'Die Dusche funktioniert nicht.'),
    D('Necesito otra habitación.', ['Necesito otra habitación.', 'Necesito otra habitacion.'], 'Ich brauche ein anderes Zimmer.')
  ]
});
