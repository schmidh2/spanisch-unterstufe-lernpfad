/* Kapitel 37 (Lektion 8): Buen fin de semana – Freizeitangebote, Karten kaufen, reservieren, saber/poder, todos/algunos. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es37'), {
  inhalt: [
    { h: 'Freizeitangebote', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el cine'), 'das Kino', V('el teatro'), 'das Theater'],
        [V('el concierto'), 'das Konzert', V('el museo'), 'das Museum'],
        [V('la piscina'), 'das Schwimmbad', V('el polideportivo'), 'das Sportzentrum'],
        [V('la exposición'), 'die Ausstellung', V('el zoo'), 'der Zoo'],
        [V('el parque de atracciones'), 'der Vergnügungspark', V('la pista de hielo'), 'die Eislaufbahn']
      ])}
      <p>Fragen und Antworten: ${V('¿Qué hay para hacer este fin de semana?')} – ${V('Hay un concierto en el parque.')} · ${V('¿A qué hora empieza la película?')} – ${V('Empieza a las siete.')}</p>` },
    { h: 'Karten kaufen und reservieren', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('Dos entradas para el concierto, por favor.'), 'Zwei Karten für das Konzert, bitte.'], [V('¿Cuánto cuesta la entrada?'), 'Wie viel kostet die Eintrittskarte?'], [V('Hay descuento para estudiantes.'), 'Es gibt Ermäßigung für Schüler/Studenten.'],
        [V('¿Puedo reservar una mesa?'), 'Kann ich einen Tisch reservieren?'], [V('Quería reservar para cuatro personas.'), 'Ich möchte für vier Personen reservieren.'], [V('A nombre de Pérez.'), 'Auf den Namen Pérez.'], [V('Está completo.'), 'Es ist ausverkauft / voll.']
      ])}` },
    { h: 'saber oder poder?', html: `
      <p>Beide Verben heißen oft „können“, aber sie bedeuten etwas anderes. <b>saber</b> = etwas <b>gelernt haben, wissen</b>: ${V('Sé nadar.')} (Ich kann schwimmen, weil ich es gelernt habe.) · ${V('No sé la respuesta.')} <b>poder</b> = die <b>Möglichkeit</b> oder <b>Erlaubnis</b> haben: ${V('Hoy no puedo nadar, la piscina está cerrada.')} · ${V('¿Puedo salir?')}</p>
      ${tab(['Person', 'saber', 'poder'], [
        ['yo', V('sé'), V('puedo')], ['tú', V('sabes'), V('puedes')], ['él / ella', V('sabe'), V('puede')], ['nosotros', V('sabemos'), V('podemos')], ['vosotros', V('sabéis'), V('podéis')], ['ellos', V('saben'), V('pueden')]
      ])}` },
    { h: 'todos, la mayoría, algunos, ninguno', html: `
      ${tab(['Spanisch', 'Deutsch', 'Beispiel'], [
        [V('todos / todas'), 'alle', V('Todos mis amigos juegan al fútbol.')],
        [V('la mayoría'), 'die meisten', V('La mayoría de la clase tiene móvil.')],
        [V('algunos / algunas'), 'einige', V('Algunos alumnos tocan un instrumento.')],
        [V('pocos / pocas'), 'wenige', V('Pocos chicos hacen ballet.')],
        [V('ninguno / ninguna'), 'keiner / keine', V('Ninguno de mis amigos vive aquí.')]
      ])}
      <p>${V('la mayoría de')} steht mit dem Verb meist in der <b>Einzahl</b> oder Mehrzahl: ${V('La mayoría juega / juegan al fútbol.')}</p>` }
  ],
  merke: `<ul>
    <li>Freizeit: <b>el cine, el concierto, el museo, la piscina, la exposición, el teatro</b>.</li>
    <li>Karten: <b>Dos entradas, por favor.</b> · <b>¿Puedo reservar una mesa?</b> · <b>A nombre de …</b></li>
    <li><b>saber</b> = wissen / gelernt haben (sé, sabes …), <b>poder</b> = Möglichkeit / Erlaubnis (puedo, puedes …).</li>
    <li><b>todos, la mayoría de, algunos, pocos, ninguno</b>.</li></ul>`,
  fehler: `<p><i>saber</i> und <i>poder</i> werden verwechselt: ${E('Sé nadar.')} (ich habe es gelernt) – ${E('Hoy no puedo nadar.')} (heute geht es nicht). Bei <i>saber</i> ist die 1. Person unregelmäßig: <s>${E('yo sabo')}</s> → ${E('yo sé')} (mit Akzent!). Und: <i>la mayoría de</i> braucht <i>de</i>: <s>${E('la mayoría los chicos')}</s> → ${E('la mayoría de los chicos')}.</p>`,
  eltern: `<ul>
    <li>Gemeinsam ein Wochenendprogramm planen: <i>¿Qué hay para hacer? Hay un concierto / cine / piscina.</i> Das Kind erklärt, was es machen möchte (<i>Quiero ir …</i>).</li>
    <li>Rollenspiel „Karten kaufen“ an der Kasse: <i>Dos entradas, por favor.</i></li></ul>`,
  karten: [
    ['el cine', 'das Kino'], ['el teatro', 'das Theater'], ['el concierto', 'das Konzert'], ['el museo', 'das Museum'], ['la piscina', 'das Schwimmbad'], ['la exposición', 'die Ausstellung'], ['el parque de atracciones', 'der Vergnügungspark'], ['la entrada', 'die Eintrittskarte'], ['reservar', 'reservieren'], ['el descuento', 'die Ermäßigung'], ['Está completo.', 'Es ist ausverkauft.'],
    ['saber', 'wissen, können (gelernt)'], ['sé', 'ich weiß / ich kann'], ['poder', 'können, dürfen'], ['puedo', 'ich kann / darf'], ['todos', 'alle'], ['la mayoría', 'die meisten'], ['algunos', 'einige'], ['pocos', 'wenige'], ['ninguno', 'keiner']
  ],
  pool: [
    A('Wie bittest du um zwei Karten?', ['Dos entradas, por favor.', 'Dos cartas, por favor.', 'Dos billetes de cine.', 'Dos entradas de por favor.'], 0, 'la entrada = Eintrittskarte.'),
    A('Welches Verb sagt „ich kann schwimmen (gelernt)“?', ['Sé nadar.', 'Puedo nadar.', 'Conozco nadar.', 'Tengo nadar.'], 0, 'saber für gelernte Fähigkeit.'),
    A('Welches Verb sagt „ich darf heute raus“?', ['Puedo salir hoy.', 'Sé salir hoy.', 'Quiero salir hoy.', 'Conozco salir hoy.'], 0, 'poder für Erlaubnis.'),
    A('Welche Form ist richtig? „Yo ___ la respuesta.“ (wissen)', ['sé', 'sabo', 'sabe', 'sabes'], 0, 'saber: yo sé.'),
    A('Welche Form ist richtig? „Nosotros ___ ir al cine.“ (können)', ['podemos', 'pudemos', 'puedemos', 'podamos'], 0, 'nosotros podemos.'),
    A('Wie sagst du „die meisten Schüler“?', ['la mayoría de los alumnos', 'la mayoría los alumnos', 'mayoría de alumnos los', 'la más de los alumnos'], 0, 'la mayoría de + Nomen.'),
    A('Wie reservierst du einen Tisch?', ['¿Puedo reservar una mesa?', '¿Puedo reservar una carta?', '¿Sé reservar una mesa?', '¿Puedo conocer una mesa?'], 0, 'reservar una mesa.'),
    L('Yo ___ nadar. (saber)', ['sé'], 'yo sé (mit Akzent).', 'Setze die Verbform ein.'),
    L('Tú ___ venir mañana. (poder)', ['puedes'], 'tú puedes.', 'Setze die Verbform ein.'),
    L('Ellos no ___ la respuesta. (saber)', ['saben'], 'ellos saben.', 'Setze die Verbform ein.'),
    L('Dos ___ para el concierto, por favor.', ['entradas'], 'las entradas = Karten.', 'Schreibe das Wort.'),
    L('La mayoría ___ los alumnos tiene móvil.', ['de'], 'la mayoría de + Nomen.', 'Welches Wort fehlt?'),
    Z('saber oder poder?', ['saber', 'poder'], [['Sé nadar.', 0], ['No sé la respuesta.', 0], ['Hoy no puedo.', 1], ['¿Puedo salir?', 1]], 'saber: gelernt / Wissen, poder: Möglichkeit / Erlaubnis.'),
    Z('Ordne die Menge zu.', ['alle', 'die meisten', 'wenige', 'keiner'], [['todos', 0], ['la mayoría', 1], ['pocos', 2], ['ninguno', 3]], 'todos = alle, la mayoría = die meisten, pocos = wenige, ninguno = keiner.'),
    K('Klicke alle Formen von saber an.', 'yo *sé* nadar y tú *sabes* cantar y ellos *saben* bailar', 'sé, sabes, saben.'),
    K('Klicke alle Orte für Freizeit an.', 'voy al *cine* y al *museo* y a la *piscina* y a la tienda', 'cine, museo, piscina.'),
    S('Ordne die Wörter zu einem Satz.', ['Dos', 'entradas', 'para', 'el', 'concierto', 'por', 'favor'], 'Dos entradas para el concierto, por favor.', true),
    S('Ordne die Wörter zu einem Satz.', ['La', 'mayoría', 'de', 'la', 'clase', 'tiene', 'móvil'], 'La mayoría de la clase tiene móvil.', true),
    H('Quería reservar una mesa para cuatro personas.', 'Du hörst einen Satz. Für wie viele Personen?', ['vier', 'zwei', 'drei', 'fünf'], 0, 'cuatro = 4.'),
    H('Hay descuento para estudiantes.', 'Du hörst einen Satz. Was gibt es?', ['eine Ermäßigung', 'ein Geschenk', 'ein Menü', 'eine Führung'], 0, 'descuento = Ermäßigung.'),
    H('No sé nadar, pero mi hermano sí.', 'Du hörst einen Satz. Wer kann schwimmen?', ['der Bruder', 'der Sprecher', 'beide', 'keiner'], 0, 'no sé / mi hermano sí.'),
    D('Dos entradas, por favor.', ['Dos entradas, por favor.', 'Dos entradas por favor'], 'Zwei Karten, bitte.'),
    D('Yo sé nadar.', ['Yo sé nadar.', 'Sé nadar.'], 'Ich kann schwimmen.')
  ]
});
