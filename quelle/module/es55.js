/* Kapitel 55 (Band 2, Unidad 7): Nuevos horizontes – Reisen, Pilgern, Migration. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es55'), {
  inhalt: [
    { h: 'Reisen und der Jakobsweg', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el camino'), 'der Weg', V('el peregrino / la peregrina'), 'der Pilger / die Pilgerin'],
        [V('caminar'), 'zu Fuß gehen', V('el albergue'), 'die Herberge'],
        [V('la etapa'), 'die Etappe', V('la mochila'), 'der Rucksack'],
        [V('la concha'), 'die Muschel', V('la meta'), 'das Ziel'],
        [V('el paisaje'), 'die Landschaft', V('el cansancio'), 'die Müdigkeit']
      ])}
      <p>${V('El Camino de Santiago es una ruta muy antigua.')} · ${V('Los peregrinos caminan veinte kilómetros al día.')} · ${V('Duermen en albergues.')} · ${V('La meta es la ciudad de Santiago de Compostela.')}</p>` },
    { h: 'Migration: ein neues Land, ein neues Leben', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('emigrar'), 'auswandern', V('inmigrar'), 'einwandern'],
        [V('el inmigrante / la inmigrante'), 'der Zuwanderer', V('el extranjero / la extranjera'), 'der Ausländer / die Ausländerin'],
        [V('el país de origen'), 'das Herkunftsland', V('la frontera'), 'die Grenze'],
        [V('el pasaporte'), 'der Reisepass', V('la nueva vida'), 'das neue Leben'],
        [V('echar de menos'), 'vermissen', V('acostumbrarse a'), 'sich gewöhnen an'],
        [V('adaptarse'), 'sich anpassen', V('integrarse'), 'sich integrieren']
      ])}
      <p>Warum ziehen Menschen in ein anderes Land? ${V('por trabajo')} · ${V('por estudios')} · ${V('por la familia')} · ${V('por una vida mejor')} · ${V('por amor')}</p>` },
    { h: 'Von Erfahrungen erzählen', html: `
      <p class="es">${V('Mis abuelos emigraron a Alemania en los años sesenta. Al principio echaban de menos su pueblo y no entendían el idioma. Poco a poco se acostumbraron y encontraron amigos. Hoy dicen que fue difícil, pero que no se arrepienten.')}</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('al principio'), 'am Anfang'], [V('poco a poco'), 'nach und nach'], [V('con el tiempo'), 'mit der Zeit'], [V('al final'), 'am Ende'], [V('fue difícil'), 'es war schwer'], [V('no se arrepienten'), 'sie bereuen es nicht']
      ])}
      <p>Vorsicht: <i>los años sesenta</i> = die Sechzigerjahre. Hier werden <b>Indefinido</b> (<i>emigraron, encontraron</i>) und <b>Imperfecto</b> (<i>echaban de menos, no entendían</i>) gemischt. Das kennst du aus dem Märchen-Kapitel.</p>` }
  ],
  merke: `<ul>
    <li><b>emigrar</b> (auswandern) · <b>inmigrar</b> (einwandern) · <b>el inmigrante</b>. <b>el país de origen</b> = Herkunftsland.</li>
    <li><b>echar de menos</b> = vermissen · <b>acostumbrarse a</b> = sich gewöhnen an.</li>
    <li>Jakobsweg: <b>el Camino de Santiago, el peregrino, el albergue, la etapa, la meta</b>.</li>
    <li>Erzählen: <b>al principio, poco a poco, con el tiempo, al final</b>.</li></ul>`,
  fehler: `<p><i>echar de menos</i> ist ein fester Ausdruck: ${E('Echo de menos a mi familia.')} (nicht <s>${E('Echo menos mi familia.')}</s>). Und <i>emigrar</i> heißt „aus dem Land weggehen“, <i>inmigrar</i> „ins Land kommen“: Wer von Spanien nach Österreich zieht, <i>emigra</i> aus Spanien und <i>inmigra</i> in Österreich.</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Qué echas de menos de las vacaciones?</i> – <i>Echo de menos la playa / a mis primos.</i></li>
    <li>Falls es in Ihrer Familie Reise- oder Umzugsgeschichten gibt, kann das Kind drei Sätze erzählen: <i>Al principio… Poco a poco… Hoy…</i></li></ul>`,
  karten: [
    ['el camino', 'der Weg'], ['el peregrino', 'der Pilger'], ['el albergue', 'die Herberge'], ['la etapa', 'die Etappe'], ['la meta', 'das Ziel'], ['el paisaje', 'die Landschaft'], ['emigrar', 'auswandern'], ['inmigrar', 'einwandern'],
    ['el extranjero', 'der Ausländer'], ['el país de origen', 'das Herkunftsland'], ['la frontera', 'die Grenze'], ['el pasaporte', 'der Reisepass'], ['echar de menos', 'vermissen'], ['acostumbrarse a', 'sich gewöhnen an'],
    ['integrarse', 'sich integrieren'], ['al principio', 'am Anfang'], ['poco a poco', 'nach und nach'], ['con el tiempo', 'mit der Zeit'], ['por una vida mejor', 'für ein besseres Leben']
  ],
  pool: [
    A('Was bedeutet „el peregrino“?', ['der Pilger', 'der Reisende', 'der Tourist', 'der Wanderer'], 0, 'peregrino = Pilger.'),
    A('Was bedeutet „echar de menos“?', ['vermissen', 'weniger machen', 'wegwerfen', 'verlieren'], 0, 'echar de menos = vermissen.'),
    A('Was bedeutet „emigrar“?', ['auswandern', 'einwandern', 'reisen', 'zurückkehren'], 0, 'emigrar = auswandern.'),
    A('Was bedeutet „poco a poco“?', ['nach und nach', 'sehr wenig', 'ein bisschen', 'plötzlich'], 0, 'poco a poco = nach und nach.'),
    A('Was bedeutet „la meta“?', ['das Ziel', 'der Weg', 'die Karte', 'die Etappe'], 0, 'meta = Ziel.'),
    A('Wie heißt „der Reisepass“?', ['el pasaporte', 'la frontera', 'el visado', 'el albergue'], 0, 'el pasaporte.'),
    A('Was passt? „Al principio no entendía el idioma, pero ___ lo aprendió.“', ['con el tiempo', 'por favor', 'de repente', 'ayer'], 0, 'con el tiempo = mit der Zeit.'),
    A('Wie sagst du „Ich vermisse meine Familie“?', ['Echo de menos a mi familia.', 'Echo menos mi familia.', 'Menos echo familia.', 'Echo a menos mi familia.'], 0, 'echar de menos a + Person.'),
    L('Los peregrinos duermen en ___ . (Herbergen)', ['albergues'], 'el albergue → los albergues.', 'Schreibe das Wort.'),
    L('Mis abuelos ___ a Alemania. (emigrar, Indefinido, sie)', ['emigraron'], 'ellos emigraron.', 'Setze die Verbform ein.'),
    L('Echo de ___ a mis amigos. (vermissen: menos)', ['menos'], 'echar de menos.', 'Schreibe das Wort.'),
    L('Poco a ___ me acostumbré. (poco)', ['poco'], 'poco a poco.', 'Schreibe das Wort.'),
    L('El Camino de Santiago es una ___ muy antigua. (Route)', ['ruta'], 'la ruta.', 'Schreibe das Wort.'),
    L('Me acostumbro ___ vivir aquí. (an)', ['a'], 'acostumbrarse a.', 'Welches Wort fehlt?'),
    Z('Auswandern oder Reisen?', ['Migration', 'Pilgern'], [['emigrar', 0], ['la frontera', 0], ['el albergue', 1], ['la etapa', 1]], 'Grenze und emigrar = Migration; Herberge und Etappe = Pilgern.'),
    Z('Gründe fürs Auswandern', ['Arbeit', 'Familie', 'Studium'], [['por trabajo', 0], ['por la familia', 1], ['por estudios', 2], ['por un empleo mejor', 0]], 'por trabajo = wegen der Arbeit, por la familia = wegen der Familie.'),
    K('Klicke alle Wörter an, die zum Jakobsweg gehören.', 'Los *peregrinos* duermen en un *albergue* y caminan una *etapa* diaria', 'peregrinos, albergue, etapa.'),
    K('Klicke die Wörter an, die zum Thema Migration gehören.', 'Los *inmigrantes* llegan a la *frontera* con su *pasaporte* y una maleta azul', 'inmigrantes, frontera, pasaporte.'),
    S('Ordne die Wörter zu einem Satz.', ['Echo', 'de', 'menos', 'a', 'mi', 'familia'], 'Echo de menos a mi familia.', true),
    S('Ordne die Sätze zu einer Geschichte.', ['Al principio no entendía el idioma.', 'Poco a poco aprendí palabras nuevas.', 'Con el tiempo encontré amigos.', 'Hoy me siento en casa.'], 'Anfang, Mitte, Entwicklung, heute.', false),
    H('Los peregrinos caminan veinte kilómetros al día.', 'Du hörst einen Satz. Wie weit gehen die Pilger täglich?', ['zwanzig Kilometer', 'zehn Kilometer', 'dreißig Kilometer', 'fünf Kilometer'], 0, 'veinte kilómetros.'),
    H('Echo de menos mi pueblo.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie vermisst ihr Dorf.', 'Sie liebt die Stadt.', 'Sie zieht um.', 'Sie lernt Deutsch.'], 0, 'echo de menos = ich vermisse.'),
    H('Mis abuelos emigraron a Alemania.', 'Du hörst einen Satz. Wohin zogen die Großeltern?', ['nach Deutschland', 'nach Spanien', 'nach Italien', 'nach Mexiko'], 0, 'Alemania = Deutschland.'),
    D('Echo de menos a mi familia.', ['Echo de menos a mi familia.'], 'Ich vermisse meine Familie.'),
    D('Poco a poco me acostumbro.', ['Poco a poco me acostumbro.'], 'Nach und nach gewöhne ich mich daran.')
  ]
});
