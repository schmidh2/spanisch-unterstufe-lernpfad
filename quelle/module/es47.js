/* es47: Höflicher fragen mit dem Condicional. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es47'), {
  inhalt: [
    { h: 'Vorschläge und Wünsche mit dem Condicional', html: `
      <p>Das <b>Condicional</b> bildest du aus dem <b>ganzen Infinitiv</b> plus <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>. Es klingt freundlich und höflich.</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Me gustaría ir al cine.'), 'Ich würde gern ins Kino gehen.'], [V('¿Podrías ayudarme?'), 'Könntest du mir helfen?'], [V('Podríamos ir a la playa.'), 'Wir könnten an den Strand gehen.'],
        [V('Deberías descansar.'), 'Du solltest dich ausruhen.'], [V('Querría un café, por favor.'), 'Ich hätte gern einen Kaffee.'], [V('Yo en tu lugar iría.'), 'An deiner Stelle würde ich gehen.']
      ])}
      <p>Unregelmäßig sind die Stämme (nur im Stamm, die Endung bleibt): <i>tener → tendría, hacer → haría, poder → podría, querer → querría, venir → vendría, salir → saldría, decir → diría</i>.</p>` }
  ],
  merke: `<ul>
    <li>Condicional = Infinitiv + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <i>me gustaría, podríamos, deberías</i>.</li>
    <li>Unregelmäßig: <b>tendría, haría, podría, querría, vendría, saldría, diría</b>.</li></ul>`,
  fehler: `<p>Die Endung kommt an den <b>ganzen Infinitiv</b>: <s>${E('gustía')}</s> → ${E('gustaría')}. Bei einigen Verben ändert sich davor der Stamm: <s>${E('poderías')}</s> → ${E('podrías')}. Und das <b>í</b> hat in allen Formen einen Akzent.</p>`,
  eltern: `<ul>
    <li>Lassen Sie das Kind freundlich bitten: <i>¿Podrías abrir la ventana?</i> Es hilft, die Form <i>podrías</i> mit „Könntest du …“ zu verbinden.</li></ul>`,
  karten: [
    ['Me gustaría…', 'Ich würde gern …'], ['¿Podrías ayudarme?', 'Könntest du mir helfen?'], ['Podríamos…', 'Wir könnten …'], ['Deberías…', 'Du solltest …'], ['Querría…', 'Ich hätte gern …'], ['tendría', 'ich / er hätte'],
    ['haría', 'ich / er würde machen'], ['vendría', 'ich / er würde kommen'], ['saldría', 'ich / er würde ausgehen'], ['¿Podrías abrir la ventana?', 'Könntest du das Fenster öffnen?'], ['diría', 'ich / er würde sagen']
  ],
  pool: [
    A('Wie bildest du das Condicional von „gustar“ (3. Person)?', ['gustaría', 'gustará', 'gustaba', 'gustó'], 0, 'Infinitiv + ía.'),
    A('Was bedeutet „¿Podrías ayudarme?“', ['Könntest du mir helfen?', 'Kannst du mir helfen?', 'Hast du mir geholfen?', 'Hilfst du mir?'], 0, 'podrías = du könntest.'),
    A('Wie heißt „ich hätte“ im Condicional?', ['tendría', 'tenería', 'tendré', 'tuve'], 0, 'tener → tendría (Stamm tendr-).'),
    L('Me ___ ir al cine. (gustar, Condicional)', ['gustaría', 'gustaria'], 'me gustaría = ich würde gern.', 'Setze die Verbform ein.'),
    L('Nosotros ___ ir a la playa. (poder, Condicional)', ['podríamos', 'podriamos'], 'podr + íamos.', 'Setze die Verbform ein.'),
    K('Klicke die Condicional-Formen an.', 'Me *gustaría* ir contigo y *podríamos* ir al cine pero *deberías* descansar', 'gustaría, podríamos, deberías.'),
    S('Ordne die Wörter zu einem Satz.', ['Podríamos', 'ir', 'al', 'cine', 'juntos'], 'Podríamos ir al cine juntos.', true),
    H('Me gustaría un helado de chocolate, por favor.', 'Du hörst einen Satz. Was möchte die Person?', ['ein Schokoladeneis', 'eine große Torte', 'einen Kaffee', 'ein Wasser'], 0, 'helado de chocolate.'),
    H('¿Podrías abrir la ventana, por favor?', 'Du hörst eine Bitte. Was soll geschehen?', ['das Fenster öffnen', 'die Tür schließen', 'das Licht ausmachen', 'ein Buch bringen'], 0, 'abrir la ventana.'),
    D('Me gustaría ir al cine.', ['Me gustaría ir al cine.', 'Me gustaria ir al cine.'], 'Ich würde gern ins Kino gehen.'),
    A('Was bedeutet „Deberías descansar“?', ['Du solltest dich ausruhen.', 'Du hast dich ausgeruht.', 'Ruh dich aus!', 'Du ruhst dich gerade aus.'], 0, 'deberías = du solltest.'),
    A('Welche Bitte klingt am höflichsten?', ['¿Podrías bajar la música?', '¡Baja la música!', 'Bajas la música.', 'Quiero menos música.'], 0, 'Mit podrías bittest du freundlich.'),
    L('Tú ___ dormir más. (deber, Condicional)', ['deberías', 'deberias'], 'deber + ías: deberías.', 'Setze die Verbform ein.'),
    L('¿___ cerrar la puerta, por favor? (poder, tú)', ['Podrías', 'podrías', 'Podrias', 'podrias'], 'podr + ías: podrías.', 'Setze die Verbform ein.'),
    Z('Welcher Infinitiv steckt dahinter?', ['tener', 'hacer', 'venir', 'salir'], [['tendría', 0], ['haría', 1], ['vendría', 2], ['saldría', 3]], 'tendr-, har-, vendr-, saldr-: Der Stamm ändert sich, die Endung bleibt.'),
    Z('Befehl oder höfliche Bitte?', ['Befehl', 'höfliche Bitte'], [['¡Abre la ventana!', 0], ['¿Podrías abrir la ventana?', 1], ['¡Ven!', 0], ['¿Te gustaría venir?', 1]], 'Das Condicional macht aus dem Befehl eine Bitte.'),
    S('Ordne die Wörter zu einer Bitte.', ['¿Podrías', 'pasarme', 'la', 'sal?'], '¿Podrías pasarme la sal?', true),
    H('Deberías beber más agua.', 'Du hörst einen Rat. Was solltest du tun?', ['mehr Wasser trinken', 'mehr Obst essen', 'früher schlafen gehen', 'weniger reden'], 0, 'beber más agua = mehr Wasser trinken.')
  ]
});
