/* Kapitel 51 (Band 2, Unidad 5): Está roto, está cerrado – das Partizip als Adjektiv, estar + Partizip. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es51'), {
  inhalt: [
    { h: 'Das Partizip als Eigenschaftswort', html: `
      <p>Das Partizip (<i>hablado, comido, vivido</i>) kennst du vom Perfecto (<i>he comido</i>). Es kann aber auch wie ein <b>Adjektiv</b> gebraucht werden. Dann <b>richtet es sich nach dem Nomen</b> in Geschlecht und Zahl: -o / -a / -os / -as.</p>
      ${tab(['Infinitiv', 'Partizip', 'als Adjektiv', 'Deutsch'], [
        [V('cerrar'), V('cerrado'), V('la tienda cerrada'), 'das geschlossene Geschäft'], [V('abrir'), V('abierto'), V('la puerta abierta'), 'die offene Tür'],
        [V('romper'), V('roto'), V('los platos rotos'), 'die kaputten Teller'], [V('cansar'), V('cansado'), V('Estoy cansada.'), 'Ich bin müde.'],
        [V('perder'), V('perdido'), V('una llave perdida'), 'ein verlorener Schlüssel'], [V('preocupar'), V('preocupado'), V('Está preocupado.'), 'Er macht sich Sorgen.']
      ])}` },
    { h: 'estar + Partizip: ein Zustand', html: `
      <p>Mit <b>estar</b> beschreibst du einen <b>Zustand als Ergebnis</b>. Die Handlung ist abgeschlossen, der Zustand bleibt:</p>
      ${tab(['Handlung', 'Zustand'], [
        [V('Cierran la tienda a las ocho.'), V('A las nueve la tienda está cerrada.')], [V('Abro la ventana.'), V('La ventana está abierta.')], [V('Rompo un vaso.'), V('El vaso está roto.')],
        [V('Termino el trabajo.'), V('El trabajo está terminado.')], [V('Apago la luz.'), V('La luz está apagada.')]
      ])}
      <p>Vergleiche: ${V('He abierto la ventana.')} (Perfecto, <i>abierto</i> bleibt immer gleich) – ${V('La ventana está abierta.')} (Zustand, <i>abierta</i> richtet sich nach <i>ventana</i>).</p>` },
    { h: 'Unregelmäßige Partizipien', html: `
      ${tab(['Infinitiv', 'Partizip', 'Infinitiv', 'Partizip'], [
        [V('abrir'), V('abierto'), V('escribir'), V('escrito')], [V('romper'), V('roto'), V('hacer'), V('hecho')],
        [V('ver'), V('visto'), V('poner'), V('puesto')], [V('decir'), V('dicho'), V('volver'), V('vuelto')]
      ])}
      <p>${V('La mesa está puesta.')} (gedeckt) · ${V('La tarea está hecha.')} (erledigt) · ${V('El libro está escrito en español.')} · ${V('Está todo dicho.')}</p>` }
  ],
  merke: `<ul>
    <li>Partizip als Adjektiv: <b>-o / -a / -os / -as</b>, es richtet sich nach dem Nomen: <i>la puerta abierta, los platos rotos</i>.</li>
    <li><b>estar + Partizip</b> = Zustand (Ergebnis): <i>La tienda está cerrada.</i></li>
    <li>Perfecto: <b>haber + Partizip</b>, das Partizip bleibt unverändert: <i>he abierto</i>.</li>
    <li>Unregelmäßig: <b>abierto, roto, escrito, hecho, visto, puesto, dicho, vuelto</b>.</li></ul>`,
  fehler: `<p><s>${E('La ventana está abierto.')}</s> → ${E('La ventana está abierta.')} Das Partizip als Adjektiv richtet sich nach dem Nomen. Aber im Perfecto nicht: <s>${E('He abierta la ventana.')}</s> → ${E('He abierto la ventana.')}</p>`,
  eltern: `<ul>
    <li>Gehen Sie durchs Zimmer und fragen Sie: <i>¿Cómo está la ventana?</i> – <i>Está abierta / cerrada.</i> Das Kind benutzt die passende Endung.</li>
    <li>Sie sagen eine Handlung (<i>Apago la luz</i>), das Kind nennt den Zustand: <i>La luz está apagada.</i></li></ul>`,
  karten: [
    ['cerrado', 'geschlossen'], ['abierto', 'offen'], ['roto', 'kaputt'], ['cansado', 'müde'], ['perdido', 'verloren'], ['preocupado', 'besorgt'], ['terminado', 'beendet'], ['apagado', 'ausgeschaltet'],
    ['encendido', 'eingeschaltet'], ['hecho', 'gemacht / erledigt'], ['escrito', 'geschrieben'], ['puesto', 'gestellt / gedeckt'], ['visto', 'gesehen'], ['dicho', 'gesagt'], ['vuelto', 'zurückgekehrt'],
    ['La tienda está cerrada.', 'Das Geschäft ist geschlossen.'], ['La ventana está abierta.', 'Das Fenster ist offen.'], ['El vaso está roto.', 'Das Glas ist kaputt.'], ['La mesa está puesta.', 'Der Tisch ist gedeckt.']
  ],
  pool: [
    A('Welche Form ist richtig? „La puerta está ___ .“ (offen)', ['abierta', 'abierto', 'abiertos', 'abrida'], 0, 'puerta ist weiblich: abierta.'),
    A('Welche Form ist richtig? „Los platos están ___ .“ (kaputt)', ['rotos', 'roto', 'rota', 'rotas'], 0, 'platos: männlich Mehrzahl.'),
    A('Wie heißt das Partizip von „hacer“?', ['hecho', 'hacido', 'hachado', 'hazado'], 0, 'hacer → hecho.'),
    A('Wie heißt das Partizip von „escribir“?', ['escrito', 'escribido', 'escribado', 'escrebido'], 0, 'escribir → escrito.'),
    A('Wie heißt das Partizip von „poner“?', ['puesto', 'ponido', 'ponado', 'posto'], 0, 'poner → puesto.'),
    A('Was bedeutet „La mesa está puesta“?', ['Der Tisch ist gedeckt.', 'Der Tisch ist neu.', 'Der Tisch ist kaputt.', 'Der Tisch ist umgestellt.'], 0, 'puesto = gestellt, gedeckt.'),
    A('Was ist richtig?', ['He abierto la ventana.', 'He abierta la ventana.', 'He abiertos la ventana.', 'Estoy abierto la ventana.'], 0, 'Im Perfecto bleibt das Partizip gleich.'),
    A('Was bedeutet „La tienda está cerrada“?', ['Das Geschäft ist geschlossen.', 'Das Geschäft wird geschlossen.', 'Das Geschäft ist nah.', 'Das Geschäft ist offen.'], 0, 'cerrada = geschlossen.'),
    L('La ventana está ___ . (offen, abrir)', ['abierta'], 'ventana weiblich.', 'Schreibe das Wort.'),
    L('Mis hermanos están ___ . (müde, männlich Mehrzahl)', ['cansados'], 'Mehrzahl: cansados.', 'Schreibe das Wort.'),
    L('El vaso está ___ . (kaputt)', ['roto'], 'vaso männlich.', 'Schreibe das Wort.'),
    L('La tarea ya está ___ . (erledigt, hacer)', ['hecha'], 'tarea weiblich: hecha.', 'Schreibe das Wort.'),
    L('Mi madre está ___ . (besorgt, preocupar)', ['preocupada'], 'weiblich: preocupada.', 'Schreibe das Wort.'),
    L('La luz está ___ . (ausgeschaltet, apagar)', ['apagada'], 'apagada.', 'Schreibe das Wort.'),
    Z('Wie endet das Partizip?', ['-o', '-a', '-os', '-as'], [['el libro abiert_', 0], ['la tienda cerrad_', 1], ['los vasos rot_', 2], ['las puertas abiert_', 3]], 'Das Partizip richtet sich nach dem Nomen.'),
    Z('Handlung oder Zustand?', ['Handlung', 'Zustand'], [['Abro la ventana.', 0], ['La ventana está abierta.', 1], ['Apago la luz.', 0], ['La luz está apagada.', 1]], 'Handlung: Präsens; Zustand: estar + Partizip.'),
    K('Klicke die Partizipien an.', 'La puerta está *cerrada* y las ventanas están *abiertas* y hace frío', 'cerrada und abiertas sind Partizipien.'),
    K('Klicke das Partizip an, das sich nach dem Nomen richtet.', 'Los platos están *rotos* y la mesa está puesta', 'rotos passt zu platos.'),
    S('Ordne die Wörter zu einem Satz.', ['La', 'tienda', 'está', 'cerrada', 'los', 'domingos'], 'La tienda está cerrada los domingos.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mis', 'padres', 'están', 'muy', 'cansados'], 'Mis padres están muy cansados.', true),
    H('La ventana está abierta y hace frío.', 'Du hörst einen Satz. Was ist los?', ['Das Fenster ist offen und es ist kalt.', 'Das Fenster ist kaputt.', 'Die Tür ist zu.', 'Es ist heiß.'], 0, 'abierta = offen.'),
    H('Los platos están rotos.', 'Du hörst einen Satz. Was ist mit den Tellern?', ['Sie sind kaputt.', 'Sie sind sauber.', 'Sie sind neu.', 'Sie sind weg.'], 0, 'rotos = kaputt.'),
    H('La tienda está cerrada hasta las cinco.', 'Du hörst einen Satz. Bis wann ist das Geschäft zu?', ['bis fünf Uhr', 'bis vier Uhr', 'bis sechs Uhr', 'bis Mitternacht'], 0, 'hasta las cinco.'),
    D('La puerta está abierta.', ['La puerta está abierta.', 'La puerta esta abierta.'], 'Die Tür ist offen.'),
    D('Estoy muy cansada.', ['Estoy muy cansada.', 'Estoy muy cansado.'], 'Ich bin sehr müde.')
  ]
});
