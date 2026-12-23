/* es37: saber oder poder? Können in der Freizeit. Alle Beispiele und Aufgaben sind eigene. */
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
    { h: 'saber oder poder?', html: `
      <p>Beide Verben heißen oft „können“, aber sie bedeuten etwas anderes. <b>saber</b> = etwas <b>gelernt haben, wissen</b>: ${V('Sé nadar.')} (Ich kann schwimmen, weil ich es gelernt habe.) · ${V('No sé la respuesta.')} <b>poder</b> = die <b>Möglichkeit</b> oder <b>Erlaubnis</b> haben: ${V('Hoy no puedo nadar, la piscina está cerrada.')} · ${V('¿Puedo salir?')}</p>
      ${tab(['Person', 'saber', 'poder'], [
        ['yo', V('sé'), V('puedo')], ['tú', V('sabes'), V('puedes')], ['él / ella', V('sabe'), V('puede')], ['nosotros', V('sabemos'), V('podemos')], ['vosotros', V('sabéis'), V('podéis')], ['ellos', V('saben'), V('pueden')]
      ])}` }
  ],
  merke: `<ul>
    <li>Freizeit: <b>el cine, el concierto, el museo, la piscina, la exposición, el teatro</b>.</li>
    <li><b>saber</b> = wissen / gelernt haben (sé, sabes …), <b>poder</b> = Möglichkeit / Erlaubnis (puedo, puedes …).</li></ul>`,
  fehler: `<p><i>saber</i> und <i>poder</i> werden verwechselt: ${E('Sé nadar.')} (ich habe es gelernt) – ${E('Hoy no puedo nadar.')} (heute geht es nicht). Bei <i>saber</i> ist die 1. Person unregelmäßig: <s>${E('yo sabo')}</s> → ${E('yo sé')} (mit Akzent!).</p>`,
  eltern: `<ul>
    <li>Gemeinsam ein Wochenendprogramm planen: <i>¿Qué hay para hacer? Hay un concierto / cine / piscina.</i> Das Kind erklärt, was es machen möchte (<i>Quiero ir …</i>).</li></ul>`,
  karten: [
    ['el cine', 'das Kino'], ['el teatro', 'das Theater'], ['el concierto', 'das Konzert'], ['el museo', 'das Museum'], ['la piscina', 'das Schwimmbad'], ['la exposición', 'die Ausstellung'],
    ['el parque de atracciones', 'der Vergnügungspark'], ['saber', 'wissen, können (gelernt)'], ['sé', 'ich weiß / ich kann'], ['poder', 'können, dürfen'], ['puedo', 'ich kann / darf']
  ],
  pool: [
    A('Welches Verb sagt „ich kann schwimmen (gelernt)“?', ['Sé nadar.', 'Puedo nadar.', 'Conozco nadar.', 'Tengo nadar.'], 0, 'saber für gelernte Fähigkeit.'),
    A('Welches Verb sagt „ich darf heute raus“?', ['Puedo salir hoy.', 'Sé salir hoy.', 'Quiero salir hoy.', 'Conozco salir hoy.'], 0, 'poder für Erlaubnis.'),
    A('Welche Form ist richtig? „Yo ___ la respuesta.“ (wissen)', ['sé', 'sabo', 'sabe', 'sabes'], 0, 'saber: yo sé.'),
    A('Welche Form ist richtig? „Nosotros ___ ir al cine.“ (können)', ['podemos', 'pudemos', 'puedemos', 'podamos'], 0, 'nosotros podemos.'),
    L('Yo ___ nadar. (saber)', ['sé'], 'yo sé (mit Akzent).', 'Setze die Verbform ein.'),
    L('Tú ___ venir mañana. (poder)', ['puedes'], 'tú puedes.', 'Setze die Verbform ein.'),
    L('Ellos no ___ la respuesta. (saber)', ['saben'], 'ellos saben.', 'Setze die Verbform ein.'),
    Z('saber oder poder?', ['saber', 'poder'], [['Sé nadar.', 0], ['No sé la respuesta.', 0], ['Hoy no puedo.', 1], ['¿Puedo salir?', 1]], 'saber: gelernt / Wissen, poder: Möglichkeit / Erlaubnis.'),
    K('Klicke alle Formen von saber an.', 'yo *sé* nadar y tú *sabes* cantar y ellos *saben* bailar', 'sé, sabes, saben.'),
    K('Klicke alle Orte für Freizeit an.', 'voy al *cine* y al *museo* y a la *piscina* y a la tienda', 'cine, museo, piscina.'),
    H('No sé nadar, pero mi hermano sí.', 'Du hörst einen Satz. Wer kann schwimmen?', ['der Bruder', 'der Sprecher', 'beide', 'keiner'], 0, 'no sé / mi hermano sí.'),
    D('Yo sé nadar.', ['Yo sé nadar.', 'Sé nadar.'], 'Ich kann schwimmen.'),
    A('Du hast nie Klavier gelernt. Was sagst du?', ['No sé tocar el piano.', 'No puedo tocar el piano.', 'No conozco tocar el piano.', 'No tengo tocar el piano.'], 0, 'Nicht gelernt: no sé + Infinitiv.'),
    L('¿___ cocinar? (saber, tú)', ['Sabes', 'sabes'], 'tú sabes.', 'Setze die Verbform ein.'),
    S('Ordne die Wörter zu einem Satz.', ['Hoy', 'no', 'puedo', 'ir', 'al', 'museo'], 'Hoy no puedo ir al museo.', true),
    S('Ordne die Wörter zu einer Frage.', ['¿Sabes', 'tocar', 'la', 'guitarra?'], '¿Sabes tocar la guitarra?', true),
    H('Sé cocinar, pero hoy no puedo.', 'Du hörst einen Satz. Was stimmt?', ['Die Person kann kochen, hat aber heute keine Möglichkeit.', 'Die Person hat in ihrem ganzen Leben nie kochen gelernt.', 'Die Person kocht gerade.', 'Die Person mag kein Essen.'], 0, 'sé = gelernt, no puedo = heute geht es nicht.')
  ]
});
