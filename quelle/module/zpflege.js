/* Wochenpflege: laufend ergänzte Aufgaben und Abfragekarten (eigene Sätze). Lädt nach allen Kapiteln. */
const mehr = (id, aufgaben, karten) => { const t = THEMEN.find(x => x.id === id); t.pool.push(...aufgaben); t.karten.push(...karten); };
/* 21.12.2026 */
mehr('es0', [
  A('Wie klingt das j in „jugar“?', ['wie ch in „Bach“', 'wie j in „ja“', 'wie dsch in „Dschungel“', 'gar nicht'], 0, 'Das spanische j klingt rau, ähnlich wie ch in „Bach“.'),
  A('Welches Wort wird auf der vorletzten Silbe betont?', ['ventana', 'hotel', 'papel', 'profesor'], 0, 'ventana endet auf Vokal, also vorletzte Silbe: ven-TA-na. Die anderen enden auf l oder r: letzte Silbe.'),
  K('Klicke alle Wörter an, in denen das c wie in „casa“ klingt (k-Laut).', '*cama* cine *color* cero *cuatro*', 'c vor a, o, u = k; vor e und i wie englisches „th“.'),
  L('Das Wort „hola“ beginnt mit einem stummen ___ .', 'h', 'Das h wird im Spanischen nie gesprochen.', 'Ergänze den Buchstaben.'),
  H('zapato', 'Du hörst ein Wort. Welches ist es?', ['zapato', 'sábado', 'pato', 'plato'], 0, 'el zapato = der Schuh.')
], [['la ventana', 'das Fenster'], ['el color', 'die Farbe'], ['la cama', 'das Bett'], ['el jamón', 'der Schinken']]);
mehr('es8', [
  A('Wie heißt „zwei blaue Röcke“?', ['dos faldas azules', 'dos faldas azul', 'dos azules faldas', 'dos falda azules'], 0, 'azul endet auf Konsonant: Mehrzahl azules. Die Farbe steht nach dem Nomen.'),
  L('La chaqueta de Marta es ___. (gelb)', 'amarilla', 'chaqueta ist weiblich: amarilla.'),
  L('¿Cuánto ___ los zapatos? (kosten)', 'cuestan', 'los zapatos ist Mehrzahl: cuestan.'),
  S('Ordne die Wörter zu einem Satz.', ['Mis', 'amigos', 'llevan', 'gorras', 'rojas.'], 'Mis amigos llevan gorras rojas. = Meine Freunde tragen rote Kappen.'),
  H('Busco un jersey gris.', 'Du hörst einen Satz. Was sucht die Person?', ['einen grauen Pullover', 'einen grünen Pullover', 'eine graue Jacke', 'ein graues T-Shirt'], 0, 'jersey = Pullover, gris = grau.')
], [['la gorra', 'die Kappe'], ['el abrigo', 'der Mantel'], ['la bufanda', 'der Schal'], ['el vestido', 'das Kleid']]);
mehr('es11', [
  A('Welche Form passt? Nosotros ___ jugar al fútbol. (wollen)', ['queremos', 'quieremos', 'quieren', 'queréis'], 0, 'Bei nosotros bleibt der Stamm unverändert: queremos.'),
  L('Vosotros ___ usar el ordenador. (könnt)', 'podéis', 'Bei vosotros bleibt das o: podéis.'),
  L('No tengo ___ de salir. (Lust)', 'ganas', 'tener ganas de = Lust haben auf / zu.'),
  S('Ordne die Wörter zu einem Satz.', ['Hoy', 'tenemos', 'que', 'ordenar', 'la', 'habitación.'], 'Hoy tenemos que ordenar la habitación. = Heute müssen wir das Zimmer aufräumen.'),
  H('Lo siento, hoy no puedo. ¿Quedamos mañana?', 'Du hörst eine Antwort. Was schlägt die Person vor?', ['sich morgen zu treffen', 'sich heute zu treffen', 'zu Hause zu bleiben', 'morgen zu lernen'], 0, 'hoy no puedo = heute kann ich nicht; mañana = morgen.')
], [['mañana', 'morgen'], ['ayudar', 'helfen'], ['el examen', 'die Prüfung, die Schularbeit'], ['la idea', 'die Idee']]);

/* 23.12.2026 */
mehr('es12', [
  A('Du suchst die Apotheke. Wie fragst du?', ['¿Dónde está la farmacia?', '¿Dónde es la farmacia?', '¿Qué está la farmacia?', '¿Cuándo está la farmacia?'], 0, 'Ort: estar. Dónde = wo.'),
  L('El museo está ___ lado del parque. (neben)', 'al', 'al lado de = neben; a + el = al.'),
  L('Sigue todo ___ y luego gira a la derecha. (geradeaus)', 'recto', 'todo recto = geradeaus.'),
  S('Ordne die Wörter zu einem Satz.', ['La', 'biblioteca', 'está', 'enfrente', 'de', 'la', 'estación.'], 'La biblioteca está enfrente de la estación.'),
  H('El supermercado está a la izquierda.', 'Du hörst einen Satz. Wo ist der Supermarkt?', ['links', 'rechts', 'geradeaus', 'hinter der Schule'], 0, 'a la izquierda = links.')
], [['la gasolinera', 'die Tankstelle'], ['la esquina', 'die Ecke'], ['el puente', 'die Brücke'], ['el ayuntamiento', 'das Rathaus']]);
mehr('es15', [
  L('Hoy ___ he levantado tarde. (ich habe mich)', 'me', 'Reflexiv: me he levantado. Das Pronomen steht vor haber.'),
  L('¿Tú ___ estado alguna vez en Madrid?', 'has', 'haber bei tú: has.'),
  L('Esta semana nosotros ___ (ver) dos películas.', 'hemos visto', 'ver hat das unregelmäßige Partizip visto.'),
  A('Welches Partizip ist richtig? He ___ la puerta.', ['abierto', 'abrido', 'abrito', 'abrado'], 0, 'abrir → abierto.'),
  S('Ordne die Wörter zu einem Satz.', ['Todavía', 'no', 'he', 'hecho', 'los', 'deberes.'], 'Todavía no he hecho los deberes. = Ich habe die Hausübung noch nicht gemacht.')
], [['últimamente', 'in letzter Zeit'], ['hace poco', 'vor Kurzem'], ['este año', 'dieses Jahr'], ['el partido', 'das Spiel, das Match']]);
mehr('es16', [
  L('Ayer yo ___ (hablar) con mi abuela.', 'hablé', 'Indefinido, yo bei -ar: -é.'),
  L('El sábado mis primos ___ (comer) pizza.', 'comieron', 'ellos bei -er: -ieron.'),
  A('Welche Form ist Vergangenheit (indefinido)?', ['él cantó', 'él canta', 'yo canto', 'él cantará'], 0, 'cantó mit Akzent: er sang.'),
  Z('Heute oder gestern?', ['Präsens', 'Indefinido'], [['escribo', 0], ['escribí', 1], ['bailas', 0], ['bailaste', 1], ['vivió', 1]], 'Die Endungen -í, -aste, -ió zeigen die abgeschlossene Vergangenheit.'),
  S('Ordne die Wörter zu einem Satz.', ['Anoche', 'vimos', 'una', 'serie', 'muy', 'divertida.'], 'Anoche vimos una serie muy divertida.')
], [['anoche', 'gestern Abend'], ['entonces', 'damals, dann'], ['luego', 'danach, später'], ['el verano pasado', 'letzten Sommer']]);
mehr('es17', [
  L('El domingo yo ___ (ir) al cine.', 'fui', 'ir und ser haben dieselben Formen: fui, fuiste, fue …'),
  L('¿Qué ___ (hacer, tú) ayer?', 'hiciste', 'hacer → hice, hiciste, hizo.'),
  L('Ella ___ (estar) enferma la semana pasada.', 'estuvo', 'estar → estuve, estuviste, estuvo.'),
  A('Was heißt „Ellos tuvieron un examen“?', ['Sie hatten eine Prüfung.', 'Sie haben eine Prüfung.', 'Sie werden eine Prüfung haben.', 'Sie waren eine Prüfung.'], 0, 'tuvieron ist indefinido von tener.'),
  Z('Zu welchem Infinitiv gehört die Form?', ['ir/ser', 'tener', 'hacer'], [['fuimos', 0], ['tuve', 1], ['hizo', 2], ['fueron', 0], ['tuviste', 1]], 'fui…, tuv…, hic…/hiz… erkennt man am Stamm.')
], [['la excursión', 'der Ausflug'], ['el concierto', 'das Konzert'], ['el regalo', 'das Geschenk'], ['la fiesta', 'das Fest']]);
mehr('es18', [
  L('¿Ves el coche? Sí, ___ veo.', 'lo', 'el coche → lo.'),
  L('¿Tienes las llaves? No, no ___ tengo.', 'las', 'las llaves → las. Das Pronomen steht vor dem Verb.'),
  A('Welche Antwort passt? ¿Conoces a Lucía?', ['Sí, la conozco.', 'Sí, lo conozco.', 'Sí, las conozco.', 'Sí, conozco la.'], 0, 'Lucía ist eine Person, weiblich: la, vor dem Verb.'),
  L('A mi madre ___ regalo flores. (ihr)', 'le', 'Indirektes Objekt (wem?): le.'),
  S('Ordne die Wörter zu einem Satz.', ['El', 'libro', 'lo', 'leo', 'por', 'la', 'noche.'], 'El libro lo leo por la noche.')
], [['la llave', 'der Schlüssel'], ['la carta', 'der Brief'], ['prestar', 'verleihen, borgen'], ['devolver', 'zurückgeben']]);
mehr('es19', [
  L('En verano voy ___ visitar a mis tíos.', 'a', 'ir a + Infinitiv.'),
  L('Nosotros ___ a viajar en tren. (wir werden)', 'vamos', 'ir: voy, vas, va, vamos, vais, van.'),
  A('Was heißt „¿Vas a nadar?“', ['Wirst du schwimmen?', 'Bist du geschwommen?', 'Kannst du schwimmen?', 'Magst du schwimmen?'], 0, 'vas a + Infinitiv drückt ein Vorhaben aus.'),
  S('Ordne die Wörter zu einem Satz.', ['Mañana', 'mis', 'padres', 'van', 'a', 'comprar', 'los', 'billetes.'], 'Mañana mis padres van a comprar los billetes.'),
  H('Voy a hacer la maleta.', 'Du hörst einen Satz. Was hat die Person vor?', ['den Koffer packen', 'den Koffer kaufen', 'die Fahrkarte suchen', 'ins Meer gehen'], 0, 'hacer la maleta = den Koffer packen.')
], [['el equipaje', 'das Gepäck'], ['la piscina', 'das Schwimmbad'], ['el campamento', 'das Ferienlager'], ['la mochila', 'der Rucksack']]);
mehr('es21', [
  L('De niño, yo ___ (jugar) mucho en el jardín.', 'jugaba', 'Imperfecto bei -ar: -aba.'),
  L('Mi abuelo siempre ___ (tener) caramelos.', 'tenía', 'Imperfecto bei -er: -ía.'),
  L('Cuando ___ pequeños, vivíamos en un pueblo. (wir waren)', 'éramos', 'ser ist unregelmäßig: era, eras, era, éramos …'),
  A('Welcher Ausdruck passt typisch zum imperfecto?', ['todos los días', 'ayer a las tres', 'el lunes pasado', 'de repente'], 0, 'Gewohnheiten: imperfecto.'),
  S('Ordne die Wörter zu einem Satz.', ['Antes', 'no', 'había', 'móviles', 'en', 'mi', 'casa.'], 'Antes no había móviles en mi casa.')
], [['la infancia', 'die Kindheit'], ['el juguete', 'das Spielzeug'], ['el pueblo', 'das Dorf'], ['el columpio', 'die Schaukel']]);
mehr('es22', [
  A('Welche Form passt? ___ las ocho cuando llegamos. (ser)', ['Eran', 'Fueron', 'Son', 'Serán'], 0, 'Uhrzeit und Hintergrund in der Vergangenheit: imperfecto.'),
  L('Yo ___ (leer) cuando sonó el teléfono.', 'leía', 'Die laufende Handlung steht im imperfecto, das Ereignis im indefinido.'),
  L('Ayer mi hermano ___ (romper) un vaso.', 'rompió', 'Einmaliges, abgeschlossenes Ereignis: indefinido.'),
  Z('Hintergrund oder Ereignis?', ['imperfecto (Hintergrund)', 'indefinido (Ereignis)'], [['hacía sol', 0], ['llegó el autobús', 1], ['la calle estaba vacía', 0], ['se cayó la bicicleta', 1]], 'Beschreibungen stehen im imperfecto, neue Ereignisse im indefinido.'),
  S('Ordne die Wörter zu einem Satz.', ['Mientras', 'comíamos,', 'empezó', 'a', 'llover.'], 'Mientras comíamos, empezó a llover.')
], [['la niebla', 'der Nebel'], ['de pronto', 'auf einmal'], ['la tormenta', 'das Gewitter'], ['el ruido', 'der Lärm']]);
mehr('es24', [
  L('Mañana ___ (llover) en el norte.', 'lloverá', 'Futuro: Infinitiv + á (er/sie/es).'),
  L('El año que viene yo ___ (estudiar) más.', 'estudiaré', 'yo: Infinitiv + é.'),
  L('¿Me ___ (poder, tú) ayudar, por favor? (Könntest du)', 'podrías', 'Höfliche Bitte im condicional: poder → podr- + ías.'),
  A('Welche Form ist unregelmäßig richtig? Yo ___ la verdad. (decir, Zukunft)', ['diré', 'deciré', 'digaré', 'diceré'], 0, 'decir → diré.'),
  Z('Futuro oder condicional?', ['futuro', 'condicional'], [['hablaré', 0], ['hablaría', 1], ['tendrás', 0], ['tendrías', 1], ['haremos', 0]], '-é, -ás, -emos: futuro. -ía, -ías: condicional.')
], [['el futuro', 'die Zukunft'], ['quizás', 'vielleicht'], ['algún día', 'eines Tages'], ['el proyecto', 'das Projekt']]);
mehr('es25', [
  L('Quiero que ___ (venir, tú) a mi fiesta.', 'vengas', 'Nach quiero que steht der Subjuntivo: venir → venga, vengas …'),
  L('Espero que ___ (tener, vosotros) un buen viaje.', 'tengáis', 'tener → tenga, tengas, …, tengáis.'),
  A('Welcher Satz braucht den Subjuntivo?', ['Ojalá haga sol mañana.', 'Creo que hace sol.', 'Hoy hace sol.', 'Sé que hace sol.'], 0, 'Nach ojalá steht der Subjuntivo (haga).'),
  Z('Indikativ oder Subjuntivo?', ['Indikativo', 'Subjuntivo'], [['hablas', 0], ['hables', 1], ['come', 0], ['coma', 1], ['vivan', 1]], 'Im Subjuntivo tauschen -ar und -er/-ir die Endungsvokale.'),
  S('Ordne die Wörter zu einem Satz.', ['Mis', 'padres', 'quieren', 'que', 'estudie', 'más.'], 'Mis padres quieren que estudie más.')
], [['la esperanza', 'die Hoffnung'], ['esperar', 'hoffen, warten'], ['desear', 'wünschen'], ['la suerte', 'das Glück']]);
