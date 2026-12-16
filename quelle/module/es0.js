/* Kapitel 0: Sonidos y letras (Aussprache, Alphabet, Betonung). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es0'), {
  inhalt: [
    { h: 'Spanisch liest man, wie man es schreibt', html: `
      <p>Auf Spanisch gibt es kaum Überraschungen: Jeder Buchstabe klingt fast immer gleich. Wenn du die Regeln einmal kennst, kannst du <b>jedes Wort</b> richtig lesen, auch wenn du es noch nie gesehen hast.</p>
      <p>Die fünf Vokale ${E('a e i o u')} klingen immer klar und kurz, nie verschliffen. Hör dir die Wörter an:</p>
      <p>${V('casa')} · ${V('mesa')} · ${V('libro')} · ${V('uno')} · ${V('amigo')}</p>
      <p class="small">Das gilt für das Spanisch aus Spanien. Dort spricht man <b>c</b> vor e/i und <b>z</b> wie ein englisches „th“. In Lateinamerika klingen sie wie „s“.</p>` },
    { h: 'Das Alphabet (el alfabeto)', html: `
      <p>Das spanische Alphabet hat <b>27 Buchstaben</b>: die 26 des deutschen Alphabets plus das ${E('ñ')}. Die Buchstaben ${E('ch')} und ${E('ll')} gelten heute nicht mehr als eigene Buchstaben, auch wenn sie eigene Laute haben. Tippe auf 🔊, um die Buchstabennamen zu hören.</p>
      ${tab(['Buchstabe', 'Name', 'Buchstabe', 'Name', 'Buchstabe', 'Name'], [
        [E('a'), V('a'), E('j'), V('jota', 'jota'), E('r'), V('erre', 'erre')],
        [E('b'), V('be', 'be'), E('k'), V('ka', 'ka'), E('s'), V('ese', 'ese')],
        [E('c'), V('ce', 'ce'), E('l'), V('ele', 'ele'), E('t'), V('te', 'te')],
        [E('d'), V('de', 'de'), E('m'), V('eme', 'eme'), E('u'), V('u', 'u')],
        [E('e'), V('e', 'e'), E('n'), V('ene', 'ene'), E('v'), V('uve', 'uve')],
        [E('f'), V('efe', 'efe'), E('ñ'), V('eñe', 'eñe'), E('w'), V('uve doble', 'uve doble')],
        [E('g'), V('ge', 'ge'), E('o'), V('o', 'o'), E('x'), V('equis', 'equis')],
        [E('h'), V('hache', 'hache'), E('p'), V('pe', 'pe'), E('y'), V('ye', 'ye')],
        [E('i'), V('i', 'i'), E('q'), V('cu', 'cu'), E('z'), V('zeta', 'zeta')]
      ])}
      <p class="small">Zum Buchstabieren eines Namens sagst du die Buchstabennamen nacheinander, zum Beispiel für „Ana“: ${E('a – ene – a')}.</p>` },
    { h: 'Die wichtigsten Laute, die anders sind als im Deutschen', html: `
      ${tab(['Schreibung', 'So klingt es', 'Beispiel'], [
        [E('h'), 'bleibt stumm', V('hola') + ' · ' + V('hotel')],
        [E('j') + ', ' + E('g') + ' vor e/i', 'wie „ch“ in „Bach“, ein kratziger Laut', V('jamón') + ' · ' + V('gente')],
        [E('g') + ' vor a/o/u', 'wie deutsches „g“', V('gato') + ' · ' + V('gusto')],
        [E('gu') + ' vor e/i', 'wie „g“, das u bleibt stumm', V('guitarra') + ' · ' + V('guerra')],
        [E('qu'), 'wie „k“, das u bleibt stumm', V('queso') + ' · ' + V('quince')],
        [E('c') + ' vor a/o/u', 'wie „k“', V('casa') + ' · ' + V('color')],
        [E('c') + ' vor e/i, ' + E('z'), 'in Spanien wie englisches „th“ (Zungenspitze zwischen den Zähnen)', V('cena') + ' · ' + V('zapato')],
        [E('ll'), 'ähnlich wie „j“ in „Jahr“', V('llamar') + ' · ' + V('calle')],
        [E('ñ'), 'wie „nj“ in „Champagner“', V('año') + ' · ' + V('España')],
        [E('v'), 'wie „b“, kein deutsches „w“', V('vivir') + ' · ' + V('vaca')],
        [E('r') + ' am Wortanfang, ' + E('rr'), 'kräftig gerolltes r', V('rojo') + ' · ' + V('perro')],
        [E('ch'), 'wie „tsch“', V('chocolate') + ' · ' + V('mucho')],
        [E('y'), 'wie „j“; als einzelnes Wort ' + E('y') + ' (= und) wie „i“', V('yo') + ' · ' + V('playa')]
      ])}` },
    { h: 'Betonung und Akzente', html: `
      <p>Drei Regeln genügen, damit du weißt, welche Silbe betont wird:</p>
      ${ul([
        `Das Wort endet auf einen <b>Vokal</b>, auf <b>n</b> oder auf <b>s</b>: Die <b>vorletzte</b> Silbe wird betont: ${V('CA-sa', 'casa')}, ${V('HA-blan', 'hablan')}, ${V('a-MI-gos', 'amigos')}.`,
        `Das Wort endet auf einen <b>anderen Buchstaben</b>: Die <b>letzte</b> Silbe wird betont: ${V('ha-BLAR', 'hablar')}, ${V('ciu-DAD', 'ciudad')}.`,
        `Ein <b>Akzent</b> (${E('á é í ó ú')}) zeigt eine Ausnahme: Die Silbe mit dem Akzent wird betont: ${V('ca-FÉ', 'café')}, ${V('can-CIÓN', 'canción')}.`
      ])}
      <p>Der Akzent kann auch zwei Wörter unterscheiden: ${V('él')} (= er) und ${V('el')} (= der), ${V('tú')} (= du) und ${V('tu')} (= dein).</p>` },
    { h: 'Fragen und Ausrufe', html: `
      <p>Spanische Fragen und Ausrufe haben <b>zwei</b> Zeichen: eines am Anfang (auf dem Kopf) und eines am Ende.</p>
      <p class="sat">${V('¿Cómo estás?')} &nbsp; ${V('¡Hola!')}</p>
      <p>Mit der Sonderzeichenleiste unter den Eingabefeldern tippst du ${E('¿')}, ${E('¡')}, ${E('ñ')} und die Akzente ganz leicht.</p>` }
  ],
  merke: `<ul>
    <li><b>h</b> bleibt stumm, <b>v</b> klingt wie <b>b</b>, <b>qu</b> ist ein <b>k</b>.</li>
    <li><b>j</b> und <b>g</b> vor e/i klingen kratzig wie „ch“ in „Bach“.</li>
    <li><b>ñ</b> ist „nj“, <b>ll</b> ähnelt „j“, <b>ch</b> ist „tsch“.</li>
    <li>In Spanien klingen <b>c</b> vor e/i und <b>z</b> wie englisches „th“.</li>
    <li>Betonung: Vokal, n, s → vorletzte Silbe; sonst letzte. Ein Akzent zeigt die Ausnahme.</li>
    <li>Fragen und Ausrufe: <b>¿ … ?</b> und <b>¡ … !</b></li></ul>`,
  fehler: `<p>Viele sprechen <b>v</b> wie ein deutsches „w“ (<i>„wiwir“</i> statt <i>„bibir“</i>) und <b>h</b> wie ein deutsches „h“. Auf Spanisch ist das <b>h</b> stumm: ${E('hola')} klingt wie „ola“. Und das <b>j</b> ist kein „dsch“ und kein deutsches „j“, sondern der kratzige Laut aus „Bach“.</p>`,
  eltern: `<ul>
    <li>Hier geht es nur um Aussprache und Lesen. Mit 🔊 kann Ihr Kind jedes Wort anhören; im Eltern-Modus gibt es außerdem den Aussprache-Spickzettel.</li>
    <li>Hilfreich: Ihr Kind liest Ihnen Wörter laut vor, und Sie vergleichen mit dem Vorlesen. Ob es passt, hören Sie sofort, auch ohne Spanisch zu können.</li>
    <li>Die Akzente zu schreiben gehört von Anfang an dazu. Fehlt einer, zeigt die Seite „fast richtig“.</li></ul>`,
  karten: [
    ['hola', 'hallo'], ['adiós', 'auf Wiedersehen, tschüss'], ['gracias', 'danke'], ['por favor', 'bitte'], ['sí', 'ja'], ['no', 'nein'],
    ['la casa', 'das Haus'], ['el gato', 'die Katze, der Kater'], ['el perro', 'der Hund'], ['el queso', 'der Käse'], ['la guitarra', 'die Gitarre'],
    ['el año', 'das Jahr'], ['la llave', 'der Schlüssel'], ['el zapato', 'der Schuh'], ['la ciudad', 'die Stadt'], ['el chocolate', 'die Schokolade']
  ],
  pool: [
    A('Wie klingt der Buchstabe h in „hola“?', ['Er bleibt stumm.', 'Wie ein deutsches h.', 'Wie „ch“ in „Bach“.', 'Wie ein k.'], 0, 'Das spanische h ist stumm: hola klingt wie „ola“.'),
    A('In welchem Wort hörst du den Laut „nj“ (wie in Champagner)?', ['año', 'llave', 'gato', 'queso'], 0, 'ñ klingt wie „nj“: año.'),
    A('Wie klingt das v in „vivir“?', ['wie ein b', 'wie ein deutsches w', 'wie ein f', 'wie „ch“'], 0, 'Spanisches v und b klingen gleich: „bibir“.'),
    A('Wie beginnt eine spanische Frage?', ['mit einem umgedrehten Fragezeichen ¿', 'mit einem normalen Fragezeichen ?', 'mit einem umgedrehten Rufzeichen ¡', 'mit einem Doppelpunkt'], 0, 'Fragen beginnen mit ¿ und enden mit ?.'),
    A('Welche Regel gilt für „hablan“ (endet auf n)?', ['vorletzte Silbe betont: HA-blan', 'letzte Silbe betont: ha-BLAN', 'erste und letzte Silbe gleich stark', 'es muss einen Akzent haben'], 0, 'Wörter auf Vokal, n oder s betont man auf der vorletzten Silbe.'),
    A('Auf welcher Silbe wird „ciudad“ betont?', ['auf der letzten: ciu-DAD', 'auf der ersten: CIU-dad', 'auf allen gleich', 'das Wort hat drei Silben'], 0, 'ciudad endet auf d, also wird die letzte Silbe betont.'),
    Z('Wie klingt das c? Ordne zu.', ['wie „k“', 'wie „th“ (Spanien)'], [['casa', 0], ['cena', 1], ['color', 0], ['cinco', 1], ['cosa', 0], ['cine', 1]], 'Vor a, o, u klingt c wie k; vor e und i wie englisches „th“ (in Spanien).'),
    Z('Welcher Laut steckt im Wort?', ['kratziger Laut wie in „Bach“', 'deutsches „g“'], [['jamón', 0], ['gato', 1], ['gente', 0], ['guitarra', 1], ['jugar', 0], ['gusto', 1]], 'j und g vor e/i sind kratzig. g vor a/o/u und gu vor e/i klingen wie deutsches g.'),
    K('Klicke alle Wörter an, die mit einem stummen Buchstaben beginnen.', '*hola* casa *hotel* gato *hermano* perro', 'Das h am Wortanfang bleibt immer stumm.'),
    K('Klicke alle Wörter an, die auf der letzten Silbe betont werden.', '*hablar* casa *ciudad* mesa *español* libro', 'Wörter, die nicht auf Vokal, n oder s enden, betont man hinten: hablar, ciudad, español.'),
    S('Setze das Wort aus den Silben zusammen (Betonung: ña).', ['es', 'pa', 'ñol'], 'es-pa-ñol: español heißt „spanisch“ oder „Spanier“.', true),
    L('Das Alphabet hat ___ Buchstaben.', ['27'], 'Die 26 Buchstaben des deutschen Alphabets plus ñ.', 'Wie viele Buchstaben hat das spanische Alphabet (mit ñ)?'),
    L('Das Wort „gracias“ heißt auf Deutsch: ___', ['danke'], 'gracias = danke.', 'Ergänze die deutsche Übersetzung.'),
    H('gracias', 'Du hörst ein Wort. Welches ist es?', ['gracias', 'hola', 'adiós', 'por favor'], 0, 'Du hast „gracias“ (= danke) gehört.'),
    H('perro', 'Du hörst ein Wort. Achte auf das gerollte rr. Welches ist es?', ['perro', 'pero', 'pelo', 'peso'], 0, 'perro = Hund. pero (nur ein r) heißt „aber“.'),
    H('queso', 'Du hörst ein Wort. Welches ist es?', ['queso', 'casa', 'cena', 'gato'], 0, 'queso = Käse. qu klingt wie k.'),
    D('buenos días', ['buenos días'], 'buenos días = guten Morgen, guten Tag. Das í trägt einen Akzent.'),
    D('la guitarra', ['la guitarra'], 'la guitarra: gu vor i klingt wie g, das u bleibt stumm.')
  ]
});
