/* es45: Zwei Verben im Team: müssen, anfangen, aufhören. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es45'), {
  inhalt: [
    { h: 'Verb + Infinitiv: Pflicht und Rat', html: `
      ${tab(['Spanisch', 'Bedeutung', 'Beispiel'], [
        [V('tener que + Infinitiv'), 'müssen (persönlich)', V('Tengo que estudiar.')],
        [V('hay que + Infinitiv'), 'man muss (allgemein)', V('Hay que dormir ocho horas.')],
        [V('deber + Infinitiv'), 'sollen', V('Debes beber más agua.')],
        [V('poder + Infinitiv'), 'können, dürfen', V('¿Puedo salir?')],
        [V('ir a + Infinitiv'), 'etwas vorhaben', V('Voy a correr.')]
      ])}
      <p>Merke: <b>tener que</b> bekommt die Endung zur Person (<i>tengo, tienes, …</i>), <b>hay que</b> bleibt immer gleich.</p>` },
    { h: 'Verb + a + Infinitiv: anfangen, wiederholen', html: `
      ${tab(['Spanisch', 'Bedeutung', 'Beispiel'], [
        [V('empezar a + Infinitiv'), 'anfangen zu', V('Empiezo a trabajar a las ocho.')],
        [V('ponerse a + Infinitiv'), 'losgehen mit, sich daran machen', V('Me pongo a estudiar.')],
        [V('volver a + Infinitiv'), 'wieder tun', V('Vuelvo a leer el libro.')],
        [V('acabar de + Infinitiv'), 'gerade eben getan haben', V('Acabo de llegar.')],
        [V('dejar de + Infinitiv'), 'aufhören zu', V('Dejo de fumar. · Deja de llover.')]
      ])}
      <p><b>Wichtig:</b> ${V('acabar de + Infinitiv')} heißt „gerade eben getan“. ${V('Acabo de comer.')} = Ich habe gerade gegessen.</p>` },
    { h: 'Verb + Gerundio: andauern', html: `
      ${tab(['Spanisch', 'Bedeutung', 'Beispiel'], [
        [V('estar + Gerundio'), 'gerade dabei sein', V('Estoy comiendo.')],
        [V('seguir + Gerundio'), 'weiterhin tun', V('Sigo estudiando español.')],
        [V('llevar + Zeit + Gerundio'), 'seit … etwas tun', V('Llevo dos años estudiando español.')],
        [V('estar a punto de + Infinitiv'), 'kurz davor sein', V('Estoy a punto de salir.')]
      ])}
      <p>Das Gerundio kennst du aus <i>estar</i> (Kapitel „Was passiert gerade? Das Gerundio“): -ar → <b>-ando</b>, -er / -ir → <b>-iendo</b>.</p>` }
  ],
  merke: `<ul>
    <li><b>tener que</b> (ich muss) · <b>hay que</b> (man muss) · <b>deber</b> (sollen) + Infinitiv.</li>
    <li><b>empezar a, ponerse a, volver a</b> + Infinitiv: anfangen, loslegen, wieder tun.</li>
    <li><b>acabar de</b> + Infinitiv = gerade eben getan. <b>dejar de</b> = aufhören zu.</li>
    <li><b>seguir</b> + Gerundio = weiterhin. <b>llevar</b> + Zeit + Gerundio = seit … tun.</li>
    <li>Nur das <b>erste</b> Verb wird gebeugt, das zweite bleibt Infinitiv bzw. Gerundio.</li></ul>`,
  fehler: `<p><s>${E('Acabo de comí.')}</s> → ${E('Acabo de comer.')} Nach <i>acabar de</i> kommt der <b>Infinitiv</b>. Und <s>${E('Tengo estudiar.')}</s> → ${E('Tengo que estudiar.')} Das <i>que</i> darf bei <i>tener que</i> nicht fehlen. Bei <i>hay que</i> gibt es keine Personen (es heißt nie <i>hayo que</i>): <i>tienes que</i> bedeutet „du musst“, <i>hay que</i> „man muss“.</p>`,
  eltern: `<ul>
    <li>Stellen Sie Fragen im Alltag: <i>¿Qué tienes que hacer hoy?</i> – <i>Tengo que estudiar / recoger mi habitación.</i></li>
    <li>Spielen Sie „gerade eben“: Sie sagen <i>¿Has comido?</i>, das Kind antwortet <i>Sí, acabo de comer.</i></li></ul>`,
  karten: [
    ['tener que', 'müssen'], ['hay que', 'man muss'], ['deber', 'sollen'], ['empezar a', 'anfangen zu'], ['ponerse a', 'sich daranmachen'], ['volver a', 'wieder tun'], ['acabar de', 'gerade eben getan haben'],
    ['dejar de', 'aufhören zu'], ['seguir + Gerundio', 'weiterhin tun'], ['llevar + Zeit + Gerundio', 'seit … tun'], ['estar a punto de', 'kurz davor sein'], ['Acabo de llegar.', 'Ich bin gerade angekommen.'],
    ['Tengo que estudiar.', 'Ich muss lernen.'], ['Hay que dormir ocho horas.', 'Man muss acht Stunden schlafen.'], ['Sigo estudiando.', 'Ich lerne weiter.'], ['Vuelvo a intentarlo.', 'Ich versuche es wieder.'],
    ['Deja de llover.', 'Es hört auf zu regnen.'], ['Llevo dos años estudiando.', 'Ich lerne seit zwei Jahren.']
  ],
  pool: [
    A('Was bedeutet „Acabo de llegar“?', ['Ich bin gerade angekommen.', 'Ich komme gleich an.', 'Ich will ankommen.', 'Ich komme nie an.'], 0, 'acabar de = gerade eben.'),
    A('Wie sagst du „Ich muss lernen“?', ['Tengo que estudiar.', 'Tengo estudiar.', 'Hay estudiar.', 'Debo de estudiar.'], 0, 'tener que + Infinitiv.'),
    A('Was passt für „man muss“?', ['hay que', 'tienes que', 'tengo que', 'tenemos'], 0, 'hay que = man muss.'),
    A('Was bedeutet „volver a leer“?', ['wieder lesen', 'zurückgeben', 'zu Ende lesen', 'vorlesen'], 0, 'volver a = wieder.'),
    A('Was bedeutet „dejar de fumar“?', ['mit dem Rauchen aufhören', 'zu rauchen anfangen', 'weiter rauchen', 'wieder rauchen'], 0, 'dejar de = aufhören.'),
    A('Was bedeutet „seguir estudiando“?', ['weiter lernen', 'wieder lernen', 'aufhören zu lernen', 'gleich lernen'], 0, 'seguir + Gerundio = weiterhin.'),
    A('Was bedeutet „Estoy a punto de salir“?', ['Ich bin kurz davor wegzugehen.', 'Ich bin gerade zurückgekommen.', 'Ich gehe nie aus.', 'Ich gehe nicht weg.'], 0, 'estar a punto de = kurz davor.'),
    A('Was ist richtig?', ['Acabo de comer.', 'Acabo de comí.', 'Acabo comer.', 'Acabo de comiendo.'], 0, 'acabar de + Infinitiv.'),
    L('___ que dormir ocho horas. (man muss)', ['hay', 'Hay'], 'Hay que = man muss.', 'Welches Wort fehlt?'),
    L('Tengo ___ estudiar para el examen. (müssen)', ['que'], 'tener que.', 'Welches Wort fehlt?'),
    L('Acabo ___ salir de casa. (gerade eben)', ['de'], 'acabar de.', 'Welches Wort fehlt?'),
    L('Empiezo ___ trabajar a las ocho. (zu)', ['a'], 'empezar a.', 'Welches Wort fehlt?'),
    L('Sigo ___ español. (weiter lernen, estudiar)', ['estudiando'], 'seguir + Gerundio.', 'Setze die Verbform ein.'),
    L('Llevo dos años ___ español. (lernend, estudiar)', ['estudiando'], 'llevar + Zeit + Gerundio.', 'Setze die Verbform ein.'),
    Z('Pflicht oder Plan?', ['Pflicht', 'Plan'], [['tener que estudiar', 0], ['hay que ir al médico', 0], ['ir a viajar', 1], ['querer salir', 1]], 'tener que und hay que = Pflicht; ir a und querer = Plan oder Wunsch.'),
    Z('Anfang, Ende oder Wiederholung?', ['Anfang', 'Ende', 'Wiederholung'], [['empezar a', 0], ['ponerse a', 0], ['dejar de', 1], ['volver a', 2]], 'Anfang: empezar a, ponerse a. Ende: dejar de. Wiederholung: volver a.'),
    K('Klicke die Verben der Pflicht an.', 'Hoy *tengo* que ir al médico y *hay* que comprar leche', 'tengo que und hay que drücken Pflicht aus.'),
    K('Klicke das Gerundio an.', 'Mi hermana sigue *durmiendo* y yo estoy leyendo', 'durmiendo ist das Gerundio.'),
    S('Ordne die Wörter zu einem Satz.', ['Acabo', 'de', 'llegar', 'a', 'casa'], 'Acabo de llegar a casa.', true),
    S('Ordne die Wörter zu einem Satz.', ['Hay', 'que', 'beber', 'mucha', 'agua'], 'Hay que beber mucha agua.', true),
    H('Tengo que estudiar para el examen.', 'Du hörst einen Satz. Was muss die Person?', ['lernen', 'schlafen', 'kochen', 'einkaufen'], 0, 'estudiar = lernen.'),
    H('Acabo de comer, no tengo hambre.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie hat gerade gegessen.', 'Sie will gleich etwas essen.', 'Sie isst nie.', 'Sie hat Hunger.'], 0, 'acabo de comer = gerade gegessen.'),
    H('Llevo tres años estudiando español.', 'Du hörst einen Satz. Wie lange lernt die Person Spanisch?', ['seit drei Jahren', 'seit drei Monaten', 'seit drei Wochen', 'seit drei Tagen'], 0, 'tres años.'),
    D('Tengo que estudiar.', ['Tengo que estudiar.'], 'Ich muss lernen.'),
    D('Acabo de llegar.', ['Acabo de llegar.'], 'Ich bin gerade angekommen.')
  ]
});
