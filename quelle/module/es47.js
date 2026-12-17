/* Kapitel 47 (Band 2, Unidad 4): ¿Vienes o voy? – ir und venir, Fragewörter, Vorschläge und höfliche Wünsche mit dem Condicional. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es47'), {
  inhalt: [
    { h: 'ir oder venir?', html: `
      <p>Beide heißen „gehen / kommen“. Es kommt auf die <b>Blickrichtung</b> an:</p>
      ${tab(['Verb', 'Richtung', 'Beispiel'], [
        [V('venir'), 'zu dem Ort hin, wo ich (oder du) bin / sein werde', V('¿Vienes a mi fiesta? · Vengo a tu casa a las ocho.')],
        [V('ir'), 'von mir weg, an einen anderen Ort', V('Voy al cine. · ¿Vas a la playa?')]
      ])}
      <p>Wenn dich jemand ruft, antwortest du auf Spanisch mit <b>ir</b>: ${V('¡Voy!')} oder ${V('Ya voy.')} = Ich komme gleich! Das unterscheidet sich vom Deutschen und ist sehr häufig.</p>
      <p>${V('ir')}: ${V('voy, vas, va, vamos, vais, van')} · ${V('venir')}: ${V('vengo, vienes, viene, venimos, venís, vienen')}</p>` },
    { h: 'Alle Fragewörter auf einen Blick', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('¿qué?'), 'was', V('¿Qué quieres?')], [V('¿quién? / ¿quiénes?'), 'wer', V('¿Quién viene?')], [V('¿cuál? / ¿cuáles?'), 'welcher', V('¿Cuál es tu favorito?')],
        [V('¿cuándo?'), 'wann', V('¿Cuándo es la fiesta?')], [V('¿dónde?'), 'wo', V('¿Dónde vives?')], [V('¿adónde?'), 'wohin', V('¿Adónde vas?')],
        [V('¿cómo?'), 'wie', V('¿Cómo estás?')], [V('¿cuánto / cuánta / cuántos / cuántas?'), 'wie viel / viele', V('¿Cuántos años tienes?')], [V('¿por qué?'), 'warum', V('¿Por qué llegas tarde?')]
      ])}
      <p>${V('¿Por qué?')} (getrennt, mit Akzent) fragt nach dem Grund. Die Antwort ist ${V('porque')} (zusammen, ohne Akzent): ${V('Porque tengo clase.')}</p>
      <p>${V('¿Qué?')} fragt nach etwas Allgemeinem (<i>¿Qué libro?</i>). ${V('¿Cuál?')} wählt aus einer Gruppe (<i>¿Cuál prefieres?</i>).</p>` },
    { h: 'Vorschläge und Wünsche mit dem Condicional', html: `
      <p>Das <b>Condicional</b> bildest du aus dem <b>ganzen Infinitiv</b> plus <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>. Es klingt freundlich und höflich.</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Me gustaría ir al cine.'), 'Ich würde gern ins Kino gehen.'], [V('¿Podrías ayudarme?'), 'Könntest du mir helfen?'], [V('Podríamos ir a la playa.'), 'Wir könnten an den Strand gehen.'],
        [V('Deberías descansar.'), 'Du solltest dich ausruhen.'], [V('Querría un café, por favor.'), 'Ich hätte gern einen Kaffee.'], [V('Yo en tu lugar iría.'), 'An deiner Stelle würde ich gehen.']
      ])}
      <p>Unregelmäßig sind die Stämme (nur im Stamm, die Endung bleibt): <i>tener → tendría, hacer → haría, poder → podría, querer → querría, venir → vendría, salir → saldría, decir → diría</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>venir</b> = zum Ort des Sprechers / Hörers hin. <b>ir</b> = weg oder zu einem anderen Ort. <b>¡Voy!</b> = Ich komme gleich!</li>
    <li>Fragewörter: <b>qué, quién, cuál, cuándo, dónde, adónde, cómo, cuánto, por qué</b>. Alle mit Akzent und ¿ ? .</li>
    <li><b>¿por qué?</b> (Frage) · <b>porque</b> (weil).</li>
    <li>Condicional = Infinitiv + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <i>me gustaría, podríamos, deberías</i>.</li>
    <li>Unregelmäßig: <b>tendría, haría, podría, querría, vendría, saldría, diría</b>.</li></ul>`,
  fehler: `<p>Beim Rufen sagst du nicht <s>${E('¡Vengo!')}</s>, sondern ${E('¡Voy!')} Und: <s>${E('¿Por qué no vienes? Porqué tengo clase.')}</s> → ${E('Porque tengo clase.')} Die Antwort schreibst du <b>zusammen</b> und <b>ohne Akzent</b>.</p>`,
  eltern: `<ul>
    <li>Rufen Sie das Kind aus dem Nebenzimmer: <i>¡Ven aquí!</i> – <i>¡Voy!</i></li>
    <li>Lassen Sie das Kind freundlich bitten: <i>¿Podrías abrir la ventana?</i> Es hilft, die Form <i>podrías</i> mit „Könntest du …“ zu verbinden.</li></ul>`,
  karten: [
    ['venir', 'kommen (zum Sprecher hin)'], ['ir', 'gehen / fahren'], ['¡Voy!', 'Ich komme gleich!'], ['¿Adónde vas?', 'Wohin gehst du?'], ['¿Dónde estás?', 'Wo bist du?'], ['¿Cuándo?', 'Wann?'], ['¿Quién?', 'Wer?'],
    ['¿Cuál?', 'Welcher?'], ['¿Cuántos?', 'Wie viele?'], ['¿Por qué?', 'Warum?'], ['porque', 'weil'], ['Me gustaría…', 'Ich würde gern …'], ['¿Podrías ayudarme?', 'Könntest du mir helfen?'],
    ['Podríamos…', 'Wir könnten …'], ['Deberías…', 'Du solltest …'], ['Querría…', 'Ich hätte gern …'], ['tendría', 'ich / er hätte'], ['haría', 'ich / er würde machen'], ['vendría', 'ich / er würde kommen'], ['saldría', 'ich / er würde ausgehen']
  ],
  pool: [
    A('Du wirst gerufen. Was antwortest du?', ['¡Voy!', '¡Vengo!', '¡Voy aquí!', '¡Voy a!'], 0, 'Auf Spanisch: ¡Voy!'),
    A('Welches Verb passt? „¿___ a mi fiesta?“ (Kommst du)', ['Vienes', 'Vas', 'Vais', 'Vamos'], 0, 'zum Ort des Sprechers hin: venir.'),
    A('Was bedeutet „¿Adónde vas?“', ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?', 'Wann gehst du?'], 0, 'adónde = wohin.'),
    A('Welches Fragewort fragt nach dem Grund?', ['¿Por qué?', '¿Cómo?', '¿Cuál?', '¿Cuándo?'], 0, 'por qué = warum.'),
    A('Was ist die Antwort auf „¿Por qué?“', ['Porque…', 'Por qué…', 'Porqué…', 'Por que…'], 0, 'Antwort: porque (zusammen, kein Akzent).'),
    A('Wie bildest du das Condicional von „gustar“ (3. Person)?', ['gustaría', 'gustará', 'gustaba', 'gustó'], 0, 'Infinitiv + ía.'),
    A('Was bedeutet „¿Podrías ayudarme?“', ['Könntest du mir helfen?', 'Kannst du mir helfen?', 'Hast du mir geholfen?', 'Hilfst du mir?'], 0, 'podrías = du könntest.'),
    A('Wie heißt „ich hätte“ im Condicional?', ['tendría', 'tenería', 'tendré', 'tuve'], 0, 'tener → tendría (Stamm tendr-).'),
    L('¡___ ! (Ich komme gleich!)', ['Voy', 'voy'], 'ir: voy.', 'Setze die Verbform ein.'),
    L('¿___ vas? (wohin)', ['Adónde', 'adónde', 'Adonde', 'adonde'], 'adónde = wohin.', 'Schreibe das Wort.'),
    L('¿___ años tienes? (wie viele)', ['Cuántos', 'cuántos', 'Cuantos', 'cuantos'], 'cuántos.', 'Schreibe das Wort.'),
    L('Me ___ ir al cine. (gustar, Condicional)', ['gustaría', 'gustaria'], 'me gustaría = ich würde gern.', 'Setze die Verbform ein.'),
    L('Nosotros ___ ir a la playa. (poder, Condicional)', ['podríamos', 'podriamos'], 'podr + íamos.', 'Setze die Verbform ein.'),
    L('No voy ___ tengo clase. (weil)', ['porque'], 'porque = weil.', 'Schreibe das Wort.'),
    Z('Frage oder Antwort?', ['Frage (por qué)', 'Antwort (porque)'], [['¿___ no vienes?', 0], ['___ tengo clase.', 1], ['¿___ llegas tarde?', 0], ['___ estoy cansado.', 1]], 'Frage: por qué, Antwort: porque.'),
    Z('Welche Wörter gehören zusammen?', ['Zeit', 'Ort', 'Person'], [['¿Cuándo?', 0], ['¿Dónde?', 1], ['¿Quién?', 2], ['¿Adónde?', 1]], 'cuándo = Zeit, dónde / adónde = Ort, quién = Person.'),
    K('Klicke die Fragewörter an.', 'Quiero saber *cuándo* es la fiesta y *dónde* vive Ana', 'cuándo und dónde sind Fragewörter, auch in der indirekten Frage mit Akzent.'),
    K('Klicke die Condicional-Formen an.', 'Me *gustaría* ir contigo y *podríamos* ir al cine pero *deberías* descansar', 'gustaría, podríamos, deberías.'),
    S('Ordne die Wörter zu einer Frage.', ['¿Adónde', 'vas', 'el', 'sábado?'], '¿Adónde vas el sábado?', true),
    S('Ordne die Wörter zu einem Satz.', ['Podríamos', 'ir', 'al', 'cine', 'juntos'], 'Podríamos ir al cine juntos.', true),
    H('¿Vienes a mi fiesta el sábado?', 'Du hörst eine Frage. Was will die Person wissen?', ['ob du am Samstag zur Party kommst', 'wo die Party ist', 'wie du heißt', 'wann die Schule beginnt'], 0, 'venir a mi fiesta.'),
    H('Me gustaría un helado de chocolate, por favor.', 'Du hörst einen Satz. Was möchte die Person?', ['ein Schokoladeneis', 'eine Torte', 'einen Kaffee', 'ein Wasser'], 0, 'helado de chocolate.'),
    H('¿Podrías abrir la ventana, por favor?', 'Du hörst eine Bitte. Was soll geschehen?', ['das Fenster öffnen', 'die Tür schließen', 'das Licht ausmachen', 'ein Buch bringen'], 0, 'abrir la ventana.'),
    D('¿Adónde vas?', ['¿Adónde vas?', 'Adónde vas?', 'Adonde vas?'], 'Wohin gehst du?'),
    D('Me gustaría ir al cine.', ['Me gustaría ir al cine.', 'Me gustaria ir al cine.'], 'Ich würde gern ins Kino gehen.')
  ]
});
