/* Kapitel 23: El imperativo – Befehle, Bitten, Ratschläge. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es23'), {
  inhalt: [
    { h: 'Der bejahte Imperativ: tú und vosotros', html: `
      <p>Mit dem Imperativ gibst du <b>Befehle, Bitten und Ratschläge</b>. Für <b>tú</b> (du) nimmst du die Form von <b>él / ella</b> im Präsens:</p>
      ${tab(['Infinitiv', 'tú (du)', 'vosotros (ihr)', 'Beispiel'], [
        [V('hablar'), V('habla'), V('hablad'), V('¡Habla más despacio!')],
        [V('comer'), V('come'), V('comed'), V('¡Come la verdura!')],
        [V('escribir'), V('escribe'), V('escribid'), V('¡Escribe tu nombre!')],
        [V('abrir'), V('abre'), V('abrid'), V('¡Abre la ventana!')]
      ])}
      <p>Für <b>vosotros</b> ersetzt du das <b>-r</b> des Infinitivs durch <b>-d</b>: ${E('hablar → hablad')}. Der Imperativ steht mit Ausrufezeichen am Anfang und am Ende (${E('¡…!')}).</p>` },
    { h: 'Unregelmäßige Imperative (tú)', html: `
      ${tab(['Infinitiv', 'tú', 'Beispiel'], [
        [V('hacer'), V('haz'), V('¡Haz los deberes!')],
        [V('decir'), V('di'), V('¡Di la verdad!')],
        [V('ir'), V('ve'), V('¡Ve al colegio!')],
        [V('poner'), V('pon'), V('¡Pon la mesa!')],
        [V('salir'), V('sal'), V('¡Sal de aquí!')],
        [V('ser'), V('sé'), V('¡Sé amable!')],
        [V('tener'), V('ten'), V('¡Ten cuidado!')],
        [V('venir'), V('ven'), V('¡Ven aquí!')]
      ])}
      <p>Merke: <b>haz, di, ve, pon, sal, sé, ten, ven</b> sind kurze Formen.</p>` },
    { h: 'Verneinte Befehle: no + Konjunktivform', html: `
      <p>Beim <b>Verbot</b> ändern sich die Formen: <b>no</b> + eine besondere Form (Vorgriff auf den Subjuntivo). Aus <b>-ar</b> wird <b>-es</b>, aus <b>-er/-ir</b> wird <b>-as</b>:</p>
      ${tab(['Bejaht (tú)', 'Verneint (tú)', 'Bedeutung'], [
        [V('¡Habla!'), V('¡No hables!'), 'Sprich! / Sprich nicht!'],
        [V('¡Come!'), V('¡No comas!'), 'Iss! / Iss nicht!'],
        [V('¡Escribe!'), V('¡No escribas!'), 'Schreib! / Schreib nicht!'],
        [V('¡Haz!'), V('¡No hagas!'), 'Mach! / Mach nicht!'],
        [V('¡Ve!'), V('¡No vayas!'), 'Geh! / Geh nicht!']
      ])}
      <p>Mit Pronomen: ${V('¡Cómelo!')} (iss es, hinten dran) aber ${V('¡No lo comas!')} (vorne). Beispiele für den Alltag: ${V('¡Escucha!')} · ${V('¡Mira!')} · ${V('Abrid el libro, por favor.')} · ${V('No hables en clase.')}</p>` },
    { h: 'Höfliche Form: usted und ustedes', html: `
      <p>Zu Erwachsenen sagst du ${V('Perdone, ¿puede ayudarme?')} Der Imperativ in der Höflichkeitsform sieht so aus: ${V('Hable')}, ${V('coma')}, ${V('escriba')} (mit <b>usted</b>) und ${V('hablen')}, ${V('coman')}, ${V('escriban')} (mit <b>ustedes</b>): ${V('Escriba su nombre, por favor.')}</p>` }
  ],
  merke: `<ul>
    <li><b>tú</b>: Form von él/ella (<b>habla, come, escribe</b>). <b>vosotros</b>: Infinitiv ohne -r + <b>-d</b> (<b>hablad, comed, escribid</b>).</li>
    <li>Unregelmäßig (tú): <b>haz, di, ve, pon, sal, sé, ten, ven</b>.</li>
    <li>Verneint: <b>no hables, no comas, no escribas</b> (-ar → -es, -er/-ir → -as).</li>
    <li>Pronomen: bejaht <b>hinten</b> dran (cómelo), verneint <b>davor</b> (no lo comas).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('¡No habla!')}</s> als Verbot, richtig ist ${E('¡No hables!')}. Und die kurzen Formen vergessen: <s>${E('¡Haces los deberes!')}</s> → ${E('¡Haz los deberes!')} Beim Pronomen: <s>${E('¡Lo come!')}</s> → ${E('¡Cómelo!')} (mit Akzent, damit die Betonung gleich bleibt).</p>`,
  eltern: `<ul>
    <li>Ein beliebtes Spiel: „Simon sagt …“ auf Spanisch (<i>¡Abre la puerta! ¡Pon el libro en la mesa! ¡No hables!</i>).</li>
    <li>Wichtig: Der verneinte Imperativ hat <b>eigene</b> Formen (<i>no hables</i>), nicht die bejahte Form mit „no“.</li></ul>`,
  karten: [
    ['¡Habla!', 'Sprich!'], ['¡No hables!', 'Sprich nicht!'], ['¡Come!', 'Iss!'], ['¡No comas!', 'Iss nicht!'], ['¡Escucha!', 'Hör zu!'], ['¡Mira!', 'Schau!'],
    ['¡Haz!', 'Mach!'], ['¡Di!', 'Sag!'], ['¡Ve!', 'Geh!'], ['¡Pon!', 'Leg, stell!'], ['¡Sal!', 'Geh hinaus!'], ['¡Sé!', 'Sei!'], ['¡Ten!', 'Hab!'], ['¡Ven!', 'Komm!'],
    ['¡Abrid el libro!', 'Macht das Buch auf!'], ['¡Ten cuidado!', 'Sei vorsichtig!'], ['Por favor', 'bitte']
  ],
  pool: [
    A('Wie heißt „Sprich langsam!“ (tú)?', ['¡Habla despacio!', '¡Hablas despacio!', '¡Hablar despacio!', '¡Hable despacio!'], 0, 'tú-Imperativ: habla.'),
    A('Wie heißt „Mach die Hausübung!“ (tú)?', ['¡Haz los deberes!', '¡Haces los deberes!', '¡Hace los deberes!', '¡Hagas los deberes!'], 0, 'hacer: haz.'),
    A('Wie heißt „Sprich nicht!“ (tú)?', ['¡No hables!', '¡No habla!', '¡No hablas!', '¡No hablar!'], 0, 'Verneint: no hables.'),
    A('Wie heißt „Iss nicht!“ (tú)?', ['¡No comas!', '¡No come!', '¡No comes!', '¡No comer!'], 0, 'no comas.'),
    A('Wie heißt „Macht das Buch auf!“ (vosotros)?', ['¡Abrid el libro!', '¡Abrir el libro!', '¡Abrís el libro!', '¡Abre el libro!'], 0, 'vosotros: abrid.'),
    A('Wie heißt „Komm hierher!“ (tú)?', ['¡Ven aquí!', '¡Vienes aquí!', '¡Viene aquí!', '¡Vengas aquí!'], 0, 'venir: ven.'),
    L('¡___ la ventana! (abrir, tú)', ['abre'], 'tú: abre.', 'Setze den Imperativ ein.'),
    L('¡___ cuidado! (tener, tú)', ['ten'], 'tener: ten.', 'Setze den Imperativ ein.'),
    L('¡No ___ en clase! (hablar, tú)', ['hables'], 'Verneint: hables.', 'Setze den Imperativ ein.'),
    L('¡___ la verdad! (decir, tú)', ['di'], 'decir: di.', 'Setze den Imperativ ein.'),
    L('¡___ la mesa, por favor! (poner, tú)', ['pon'], 'poner: pon.', 'Setze den Imperativ ein.'),
    L('¡___ el libro, chicos! (abrir, vosotros)', ['abrid'], 'vosotros: abrid.', 'Setze den Imperativ ein.'),
    Z('Bejaht oder verneint?', ['bejaht', 'verneint'], [['¡Habla!', 0], ['¡No hables!', 1], ['¡Come!', 0], ['¡No comas!', 1]], 'Mit no + hables/comas wird verneint.'),
    Z('Ordne dem Infinitiv den Imperativ (tú) zu.', ['haz', 'di', 'pon', 'ven'], [['hacer', 0], ['decir', 1], ['poner', 2], ['venir', 3]], 'hacer: haz, decir: di, poner: pon, venir: ven.'),
    K('Klicke alle Imperative an.', 'primero *abre* la puerta y después *ven* aquí y yo hablo contigo', 'abre und ven sind Imperative (hablo ist Präsens).'),
    K('Klicke die Verbformen der verneinten Befehle an.', 'no *hables* ahora y no *comas* aquí pero habla más despacio', 'hables und comas gehören zu den Verboten (habla ist bejaht).'),
    S('Ordne die Wörter zu einem Satz.', ['¡Haz', 'los', 'deberes,', 'por', 'favor!'], '¡Haz los deberes, por favor!', true),
    S('Ordne die Wörter zu einem Satz.', ['¡No', 'hables', 'en', 'clase!'], '¡No hables en clase!', true),
    H('¡Abre la ventana, por favor!', 'Du hörst einen Befehl. Was sollst du tun?', ['das Fenster öffnen', 'die Tür schließen', 'das Licht ausmachen', 'das Buch aufschlagen'], 0, 'abre = öffne; ventana = Fenster.'),
    H('¡No hables en clase!', 'Du hörst einen Befehl. Was sollst du tun?', ['nicht reden', 'lauter reden', 'zuhören', 'schreiben'], 0, 'no hables = sprich nicht.'),
    H('¡Ven aquí y pon la mesa!', 'Du hörst einen Befehl. Was sollst du tun?', ['herkommen und den Tisch decken', 'weggehen und essen', 'sitzen bleiben', 'Hausübung machen'], 0, 'ven aquí = komm her; pon la mesa = deck den Tisch.'),
    D('¡Abre la ventana!', ['¡Abre la ventana!', 'Abre la ventana'], 'Öffne das Fenster!'),
    D('¡No hables en clase!', ['¡No hables en clase!', 'No hables en clase'], 'Sprich nicht im Unterricht!')
  ]
});
