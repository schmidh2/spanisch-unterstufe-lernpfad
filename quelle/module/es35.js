/* Kapitel 35 (Lektion 8): ¿Vienes con nosotros? – Verabredung, conmigo/contigo, quedar, Telefon. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es35'), {
  inhalt: [
    { h: 'Sich verabreden', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¿Vienes con nosotros?'), 'Kommst du mit uns mit?'], [V('¿Quieres venir al cine?'), 'Willst du ins Kino mitkommen?'], [V('¿Qué tal si vamos al parque?'), 'Wie wäre es, wenn wir in den Park gehen?'],
        [V('¿Quedamos mañana?'), 'Treffen wir uns morgen?'], [V('¿A qué hora quedamos?'), 'Um wie viel Uhr treffen wir uns?'], [V('¿Dónde quedamos?'), 'Wo treffen wir uns?'],
        [V('Quedamos a las cinco en la plaza.'), 'Wir treffen uns um fünf am Platz.'], [V('Nos vemos allí.'), 'Wir sehen uns dort.']
      ])}
      <p>Mit <b>quedar</b> in der Bedeutung <b>„sich treffen“</b> verabredest du dich. Ohne Pronomen steht es für das Treffen selbst: ${V('Quedamos a las seis.')} Mit <b>quedarse</b> bedeutet es „bleiben“: ${V('Me quedo en casa.')} (Ich bleibe zu Hause.)</p>` },
    { h: 'Zusagen und Absagen', html: `
      ${tab(['Zusagen', 'Absagen'], [
        [V('¡Vale!'), V('Lo siento, no puedo.')], [V('¡Claro que sí!'), V('Hoy no puedo, tengo que estudiar.')], [V('¡Me apetece mucho!'), V('No me apetece.')], [V('Buena idea.'), V('Mejor otro día.')]
      ])}
      <p>${V('apetecer')} funktioniert wie <i>gustar</i>: ${V('Me apetece un helado.')} (Ich habe Lust auf ein Eis.) · ${V('¿Te apetece ir al cine?')}</p>` },
    { h: 'Mit mir, mit dir: conmigo und contigo', html: `
      <p>Nach Präpositionen stehen bestimmte Pronomen: ${V('para mí')}, ${V('para ti')}, ${V('para él')}, ${V('para ella')}, ${V('para nosotros')}, ${V('para vosotros')}. Aber mit <b>con</b> gibt es Sonderformen:</p>
      ${tab(['mit …', 'Spanisch', 'Beispiel'], [
        ['mir', V('conmigo'), V('¿Vienes conmigo?')], ['dir', V('contigo'), V('Quiero ir contigo.')], ['ihm / ihr', V('con él / con ella'), V('Voy con ella.')], ['uns', V('con nosotros/-as'), V('Viene con nosotros.')], ['euch', V('con vosotros/-as'), V('Voy con vosotros.')]
      ])}
      <p>Auch nach anderen Präpositionen: ${V('a mí')}, ${V('para ti')}, ${V('sin ti')}, ${V('de ella')}. Nur <i>yo</i> und <i>tú</i> werden zu <b>mí</b> und <b>ti</b> (Ausnahme: <i>entre tú y yo</i>, <i>según tú</i>).</p>` },
    { h: 'Telefonieren', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('¿Diga? / ¿Dígame?'), 'Hallo? (am Telefon)'], [V('Hola, soy Marta. ¿Está Ana?'), 'Hallo, hier ist Marta. Ist Ana da?'], [V('Un momento, por favor.'), 'Einen Moment, bitte.'],
        [V('No está ahora.'), 'Sie ist gerade nicht da.'], [V('¿Quieres dejar un mensaje?'), 'Möchtest du eine Nachricht hinterlassen?'], [V('Te llamo luego.'), 'Ich rufe dich später an.'], [V('Hasta luego.'), 'Bis später.']
      ])}` }
  ],
  merke: `<ul>
    <li><b>¿Quedamos …?</b> = Treffen wir uns …? · <b>quedarse</b> = bleiben.</li>
    <li>Zusagen: <b>¡Vale! ¡Claro! Me apetece.</b> Absagen: <b>No puedo. No me apetece. Mejor otro día.</b></li>
    <li><b>conmigo, contigo</b>; sonst <b>con él / ella / nosotros / vosotros</b>.</li>
    <li>Nach Präposition: <b>mí, ti, él, ella …</b> (para mí, sin ti).</li>
    <li>Telefon: <b>¿Diga? · ¿Está …? · Un momento · Te llamo luego.</b></li></ul>`,
  fehler: `<p><i>con mí</i> und <i>con ti</i> gibt es nicht: <s>${E('¿Vienes con mí?')}</s> → ${E('¿Vienes conmigo?')} · <s>${E('Voy con ti.')}</s> → ${E('Voy contigo.')} Außerdem: <i>quedar</i> (treffen) wird nicht mit <i>encontrar</i> verwechselt. Und nach <i>para</i> kein <i>yo</i>: <s>${E('para yo')}</s> → ${E('para mí')}.</p>`,
  eltern: `<ul>
    <li>Spielen Sie ein kurzes Telefonat: Das Kind ruft an, fragt nach einer Person und vereinbart ein Treffen. Mit <i>¿Quedamos …?</i> und <i>conmigo / contigo</i>.</li>
    <li>Typische Fehler: <i>con mí</i> (richtig: <i>conmigo</i>).</li></ul>`,
  karten: [
    ['¿Vienes con nosotros?', 'Kommst du mit uns mit?'], ['¿Quedamos mañana?', 'Treffen wir uns morgen?'], ['¿Dónde quedamos?', 'Wo treffen wir uns?'], ['Nos vemos allí.', 'Wir sehen uns dort.'], ['quedarse', 'bleiben'], ['¡Vale!', 'Okay!'], ['Me apetece.', 'Ich habe Lust.'], ['No me apetece.', 'Ich habe keine Lust.'], ['Lo siento, no puedo.', 'Leider kann ich nicht.'], ['Mejor otro día.', 'Lieber ein andermal.'],
    ['conmigo', 'mit mir'], ['contigo', 'mit dir'], ['con él', 'mit ihm'], ['con nosotros', 'mit uns'], ['¿Diga?', 'Hallo? (am Telefon)'], ['Un momento, por favor.', 'Einen Moment, bitte.'], ['Te llamo luego.', 'Ich rufe dich später an.'], ['dejar un mensaje', 'eine Nachricht hinterlassen']
  ],
  pool: [
    A('Wie sagst du „mit mir“?', ['conmigo', 'con mí', 'con yo', 'con me'], 0, 'conmigo.'),
    A('Wie sagst du „mit dir“?', ['contigo', 'con ti', 'con tú', 'con te'], 0, 'contigo.'),
    A('Wie fragst du „Treffen wir uns um fünf?“', ['¿Quedamos a las cinco?', '¿Quedamos de cinco?', '¿Quedamos en cinco?', '¿Quedamos por las cinco?'], 0, 'a las cinco.'),
    A('Wie sagst du „Ich habe keine Lust“?', ['No me apetece.', 'No me apeteces.', 'No apetezco.', 'No me apetecen.'], 0, 'apetecer wie gustar.'),
    A('Wie meldest du dich am Telefon?', ['¿Diga?', '¿Dónde?', '¿Quién?', '¿Cuándo?'], 0, '¿Diga? / ¿Dígame?'),
    A('Was bedeutet „Me quedo en casa“?', ['Ich bleibe zu Hause.', 'Ich treffe mich zu Hause.', 'Ich gehe nach Hause.', 'Ich bin zu Hause.'], 0, 'quedarse = bleiben.'),
    A('Wie sagst du „Ohne dich geht es nicht“ (sin + du)?', ['sin ti', 'sin tú', 'sin te', 'sin contigo'], 0, 'nach Präposition: ti.'),
    L('¿Vienes ___? (mit mir)', ['conmigo'], 'conmigo.', 'Schreibe das Wort.'),
    L('Quiero ir ___. (mit dir)', ['contigo'], 'contigo.', 'Schreibe das Wort.'),
    L('Voy con ___. (mit ihr)', ['ella'], 'con ella.', 'Schreibe das Wort.'),
    L('¿A qué hora ___? (wir treffen uns)', ['quedamos'], 'quedar: nosotros quedamos.', 'Setze die Verbform ein.'),
    L('Hoy ___ me apetece. (nicht)', ['no'], 'no me apetece.', 'Welches Wort fehlt?'),
    Z('Zusage oder Absage?', ['Zusage', 'Absage'], [['¡Vale!', 0], ['Me apetece mucho.', 0], ['Lo siento, no puedo.', 1], ['Mejor otro día.', 1]], 'vale und me apetece sagen zu, no puedo und otro día sagen ab.'),
    Z('Ordne das Pronomen zu.', ['mit mir', 'mit dir', 'mit uns', 'mit ihnen'], [['conmigo', 0], ['contigo', 1], ['con nosotros', 2], ['con ellos', 3]], 'conmigo, contigo, con nosotros, con ellos.'),
    K('Klicke alle Wörter mit „mit“ an.', 'voy *conmigo* no pero *contigo* sí y *con* ella', 'conmigo, contigo und con.'),
    K('Klicke alle Formen von quedar an.', 'nosotros *quedamos* a las cinco y ellos *quedan* en la plaza y yo *quedo* con Ana', 'quedamos, quedan, quedo.'),
    S('Ordne die Wörter zu einem Satz.', ['¿Quedamos', 'a', 'las', 'cinco', 'en', 'la', 'plaza?'], '¿Quedamos a las cinco en la plaza?', true),
    S('Ordne das Telefonat.', ['¿Diga?', 'Hola, soy Marta. ¿Está Ana?', 'Un momento, por favor.', 'Hola Marta. ¿Quedamos mañana?', '¡Vale! Hasta luego.'], 'Anruf, Frage, Warten, Verabredung, Verabschiedung.', false),
    H('¿Vienes conmigo al cine?', 'Du hörst eine Frage. Was wird gefragt?', ['Ob du mit ins Kino kommst', 'Wann der Film beginnt', 'Wo das Kino ist', 'Was der Film kostet'], 0, 'conmigo = mit mir.'),
    H('Quedamos a las cinco en la plaza.', 'Du hörst einen Satz. Wann ist das Treffen?', ['um fünf Uhr', 'um vier Uhr', 'um sechs Uhr', 'um zehn Uhr'], 0, 'a las cinco.'),
    H('Lo siento, hoy no puedo.', 'Du hörst einen Satz. Was passiert?', ['Eine Absage', 'Eine Zusage', 'Eine Frage', 'Ein Gruß'], 0, 'no puedo = Absage.'),
    D('¿Vienes conmigo?', ['¿Vienes conmigo?', 'Vienes conmigo'], 'Kommst du mit mir?'),
    D('Quedamos a las cinco.', ['Quedamos a las cinco.'], 'Wir treffen uns um fünf.')
  ]
});
