/* Kapitel 31 (Lektion 6): La vida escolar – Schulalltag, Fächer, Stundenplan, Prozent, Haushalt. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es31'), {
  inhalt: [
    { h: 'Schulfächer (las asignaturas)', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('las matemáticas'), 'Mathematik', V('la lengua'), 'Spanisch / Deutsch (Muttersprache)'],
        [V('el inglés'), 'Englisch', V('la historia'), 'Geschichte'],
        [V('la geografía'), 'Geografie', V('la biología'), 'Biologie'],
        [V('la física'), 'Physik', V('la química'), 'Chemie'],
        [V('la educación física'), 'Turnen', V('la música'), 'Musik'],
        [V('el arte'), 'Zeichnen', V('la informática'), 'Informatik'],
        [V('la religión'), 'Religion', V('el recreo'), 'große Pause']
      ])}
      <p>Mit ${V('me gusta')} oder ${V('mi asignatura favorita es …')} sagst du, was du magst: ${V('Mi asignatura favorita es la música.')}</p>` },
    { h: 'Stundenplan und Zeit', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('el horario'), 'der Stundenplan'], [V('la clase'), 'die Unterrichtsstunde'], [V('la hora'), 'die Stunde'], [V('los deberes'), 'die Hausübung'],
        [V('El lunes tengo matemáticas.'), 'Am Montag habe ich Mathematik.'], [V('Tengo clase de inglés a las nueve.'), 'Ich habe um neun Englisch.'],
        [V('Las clases empiezan a las ocho.'), 'Der Unterricht beginnt um acht.'], [V('Termino a la una y media.'), 'Ich bin um halb zwei fertig.']
      ])}
      <p>Die Reihenfolge im Tag sagst du mit ${V('primero')} (zuerst), ${V('luego')} (dann), ${V('después de …')} (nach …), ${V('antes de …')} (vor …) und ${V('al final')} (am Ende): ${V('Primero tengo mates, luego tengo inglés y al final tengo música.')}</p>` },
    { h: 'Schule in Österreich und Spanien', html: `
      <p>In Spanien gibt es oft eine <b>lange Mittagspause</b> oder ein <b>Mittagessen in der Schule</b>; viele Schulen haben <b>Schuluniform</b> oder einen Kittel. ${V('En España las clases empiezan a las ocho y media.')} Du kannst vergleichen: ${V('En Austria las clases empiezan a las ocho.')} ${V('En mi colegio hay muchos alumnos.')}</p>` },
    { h: 'Prozent und Mengen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('el cincuenta por ciento'), '50 Prozent'], [V('la mitad'), 'die Hälfte'], [V('un cuarto'), 'ein Viertel'], [V('la mayoría'), 'die Mehrheit'], [V('muchos / pocos'), 'viele / wenige'],
        [V('El veinte por ciento de la clase tiene mascota.'), '20 Prozent der Klasse haben ein Haustier.']
      ])}` },
    { h: 'Zu Hause helfen', html: `
      <p>Auch Hausarbeit gehört zum Alltag: ${V('lavar los platos')} (Geschirr abwaschen), ${V('poner la mesa')} (den Tisch decken), ${V('hacer la cama')} (das Bett machen), ${V('sacar la basura')} (den Müll hinausbringen), ${V('pasar la aspiradora')} (staubsaugen), ${V('ayudar en casa')} (zu Hause helfen). ${V('Yo pongo la mesa y mi hermano lava los platos.')}</p>
      <p>Achte auf die <b>1. Person</b> bei diesen Verben: ${V('yo pongo')} (poner), ${V('yo hago')} (hacer), ${V('yo salgo')} (salir), ${V('yo vengo')} (venir), ${V('yo digo')} (decir).</p>` }
  ],
  merke: `<ul>
    <li>Fächer: <b>las matemáticas, el inglés, la historia, la música, la educación física …</b></li>
    <li>Zeit: <b>primero, luego, después de, antes de, al final</b>.</li>
    <li>1. Person: <b>pongo, hago, salgo, vengo, digo</b> (bei yo unregelmäßig, sonst regelmäßig).</li>
    <li>Prozent: <b>el cincuenta por ciento</b> · <b>la mitad</b> · <b>la mayoría</b>.</li>
    <li>Hausarbeit: <b>poner la mesa, lavar los platos, hacer la cama, sacar la basura</b>.</li></ul>`,
  fehler: `<p>Bei <i>hacer</i>, <i>poner</i>, <i>salir</i> usw. wird oft die regelmäßige 1. Person versucht: <s>${E('yo hacio')}</s>, <s>${E('yo ponio')}</s> → ${E('yo hago')}, ${E('yo pongo')}, ${E('yo salgo')}. <i>decir</i> wird dazu e → i: ${E('yo digo')}, ${E('tú dices')}. Und <i>mates</i> ist die umgangssprachliche Kurzform von <i>matemáticas</i>.</p>`,
  eltern: `<ul>
    <li>Bitten Sie Ihr Kind, den Stundenplan auf Spanisch vorzulesen: <i>El lunes tengo …</i></li>
    <li>Zum Wiederholen: die Fächer und die Hausarbeit mit den Karten abfragen. Achten Sie auf <i>pongo / hago / salgo</i>.</li></ul>`,
  karten: [
    ['las matemáticas', 'Mathematik'], ['la lengua', 'Muttersprache, Sprache'], ['el inglés', 'Englisch'], ['la historia', 'Geschichte'], ['la geografía', 'Geografie'], ['la biología', 'Biologie'], ['la educación física', 'Turnen'], ['el arte', 'Zeichnen'], ['la informática', 'Informatik'],
    ['el horario', 'der Stundenplan'], ['el recreo', 'die große Pause'], ['los deberes', 'die Hausübung'], ['primero', 'zuerst'], ['luego', 'dann'], ['después de', 'nach'], ['antes de', 'vor'], ['al final', 'am Ende'],
    ['la mitad', 'die Hälfte'], ['la mayoría', 'die Mehrheit'], ['poner la mesa', 'den Tisch decken'], ['lavar los platos', 'Geschirr abwaschen'], ['hacer la cama', 'das Bett machen'], ['sacar la basura', 'den Müll hinausbringen'],
    ['yo pongo', 'ich lege / stelle'], ['yo hago', 'ich mache'], ['yo salgo', 'ich gehe hinaus'], ['yo vengo', 'ich komme'], ['yo digo', 'ich sage']
  ],
  pool: [
    A('Wie heißt „Stundenplan“?', ['el horario', 'la hora', 'el recreo', 'la clase'], 0, 'el horario = Stundenplan.'),
    A('Welche Form ist richtig? „Yo ___ la mesa.“', ['pongo', 'pono', 'pongó', 'poneo'], 0, 'poner: yo pongo.'),
    A('Welche Form ist richtig? „Yo ___ los deberes.“', ['hago', 'hacio', 'hacó', 'hace'], 0, 'hacer: yo hago.'),
    A('Welche Form ist richtig? „Yo ___ de casa a las ocho.“', ['salgo', 'salo', 'saleo', 'sale'], 0, 'salir: yo salgo.'),
    A('Welche Form ist richtig? „Yo ___ que sí.“', ['digo', 'dico', 'diço', 'dijo'], 0, 'decir: yo digo.'),
    A('Welches Wort sagt „am Ende“?', ['al final', 'después', 'primero', 'luego'], 0, 'al final = am Ende.'),
    A('Was bedeutet „la mayoría“?', ['die Mehrheit', 'die Hälfte', 'ein Viertel', 'die Minderheit'], 0, 'la mayoría = die Mehrheit.'),
    L('Yo ___ la cama. (hacer)', ['hago'], 'yo hago.', 'Setze die Verbform ein.'),
    L('Yo ___ la mesa. (poner)', ['pongo'], 'yo pongo.', 'Setze die Verbform ein.'),
    L('Yo ___ muy tarde. (salir)', ['salgo'], 'yo salgo.', 'Setze die Verbform ein.'),
    L('Yo ___ al colegio en bici. (venir)', ['vengo'], 'yo vengo.', 'Setze die Verbform ein.'),
    L('___ tengo matemáticas, luego tengo inglés.', ['primero'], 'primero = zuerst.', 'Welches Wort fehlt?'),
    Z('Ordne die Fächer zu.', ['Sprache', 'Zahlen', 'Bewegung', 'Kunst'], [['la lengua', 0], ['las matemáticas', 1], ['la educación física', 2], ['el arte', 3]], 'lengua = Sprache, matemáticas = Zahlen, educación física = Bewegung, arte = Kunst.'),
    Z('Ordne die Hausarbeit zu.', ['Tisch', 'Geschirr', 'Bett', 'Müll'], [['poner la mesa', 0], ['lavar los platos', 1], ['hacer la cama', 2], ['sacar la basura', 3]], 'mesa = Tisch, platos = Geschirr, cama = Bett, basura = Müll.'),
    K('Klicke alle Schulfächer an.', 'hoy tengo *matemáticas* y *historia* y luego *música*', 'matemáticas, historia, música.'),
    K('Klicke alle Verben mit unregelmäßiger yo-Form an.', 'yo *hago* los deberes y *pongo* la mesa y *salgo* a las tres', 'hago, pongo und salgo.'),
    S('Ordne die Wörter zu einem Satz.', ['Primero', 'tengo', 'mates', 'y', 'luego', 'inglés'], 'Primero tengo mates y luego inglés.', true),
    S('Ordne den Tag.', ['Primero me levanto.', 'Luego desayuno.', 'Después voy al colegio.', 'Al final hago los deberes.'], 'Der Tag von früh bis spät.', false),
    H('Yo pongo la mesa y mi hermano lava los platos.', 'Du hörst einen Satz. Was macht der Bruder?', ['Er wäscht das Geschirr ab.', 'Er deckt den Tisch.', 'Er kocht.', 'Er räumt auf.'], 0, 'lava los platos = wäscht ab.'),
    H('El lunes tengo clase de matemáticas a las nueve.', 'Du hörst einen Satz. Wann ist Mathematik?', ['Montag, 9 Uhr', 'Montag, 8 Uhr', 'Dienstag, 9 Uhr', 'Mittwoch, 9 Uhr'], 0, 'lunes, nueve.'),
    H('La mitad de la clase tiene un perro.', 'Du hörst einen Satz. Wie viele haben einen Hund?', ['die Hälfte', 'alle', 'niemand', 'ein Viertel'], 0, 'la mitad = die Hälfte.'),
    D('Yo pongo la mesa.', ['Yo pongo la mesa.', 'Pongo la mesa.'], 'Ich decke den Tisch.'),
    D('Mi asignatura favorita es la música.', ['Mi asignatura favorita es la música.'], 'Mein Lieblingsfach ist Musik.')
  ]
});
