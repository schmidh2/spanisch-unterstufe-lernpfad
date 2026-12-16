/* Kapitel 36 (Lektion 8): ¿Qué están haciendo? – Gerundium (estar + -ando/-iendo), Ordnungszahlen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es36'), {
  inhalt: [
    { h: 'Was machst du gerade? (estar + Gerundio)', html: `
      <p>Wenn etwas <b>gerade jetzt</b> passiert, nimmst du <b>estar + Gerundio</b>: ${V('Estoy comiendo.')} (Ich esse gerade.) · ${V('¿Qué estás haciendo?')} · ${V('Están jugando al fútbol.')}</p>
      ${tab(['Endung des Infinitivs', 'Gerundio', 'Beispiel'], [
        ['-ar', V('-ando'), V('hablar → hablando')],
        ['-er', V('-iendo'), V('comer → comiendo')],
        ['-ir', V('-iendo'), V('vivir → viviendo')]
      ])}
      <p>Das Gerundio ändert sich nie (kein Geschlecht, keine Zahl). Nur <i>estar</i> wird gebeugt: ${V('estoy, estás, está, estamos, estáis, están')} + <i>hablando</i>.</p>` },
    { h: 'Unregelmäßige Gerundios', html: `
      ${tab(['Infinitiv', 'Gerundio', 'Beispiel'], [
        [V('leer'), V('leyendo'), V('Estoy leyendo un libro.')],
        [V('oír'), V('oyendo'), V('Estoy oyendo música.')],
        [V('dormir'), V('durmiendo'), V('El bebé está durmiendo.')],
        [V('pedir'), V('pidiendo'), V('Estamos pidiendo la cuenta.')],
        [V('decir'), V('diciendo'), V('¿Qué estás diciendo?')],
        [V('ir'), V('yendo'), V('Estamos yendo a casa.')]
      ])}
      <p>Bei Verben mit <b>e → i</b> (pedir, decir, servir) und <b>o → u</b> (dormir, morir) verändert sich der Vokal. Zwischen zwei Vokalen wird aus -iendo ein <b>-yendo</b> (leer → leyendo).</p>` },
    { h: 'Wo stehen die kleinen Pronomen?', html: `
      <p>Bei <b>reflexiven Verben</b> kann das Pronomen vor <i>estar</i> stehen oder am Gerundio hängen: ${V('Me estoy duchando.')} = ${V('Estoy duchándome.')} (Ich dusche gerade.) · ${V('Se está vistiendo.')} = ${V('Está vistiéndose.')} Mit einem Akzent: ${E('duchándome')}.</p>` },
    { h: 'Ordnungszahlen (los ordinales)', html: `
      ${tab(['Zahl', 'Spanisch', 'Zahl', 'Spanisch'], [
        ['1.', V('primero / primera'), '6.', V('sexto')], ['2.', V('segundo'), '7.', V('séptimo')], ['3.', V('tercero'), '8.', V('octavo')], ['4.', V('cuarto'), '9.', V('noveno')], ['5.', V('quinto'), '10.', V('décimo')]
      ])}
      <p>Ordnungszahlen passen sich an: ${V('la primera clase')}, ${V('el segundo piso')}, ${V('mi tercera vez')}. Vor einem männlichen Nomen werden <b>primero</b> und <b>tercero</b> zu <b>primer</b> und <b>tercer</b>: ${V('el primer día')}, ${V('el tercer piso')}. Bei Daten sagst du <b>el primero de mayo</b>, sonst nimmst du Grundzahlen (<i>el dos de mayo</i>).</p>` }
  ],
  merke: `<ul>
    <li><b>estar + Gerundio</b> = gerade jetzt: <b>-ar → -ando</b>, <b>-er / -ir → -iendo</b>.</li>
    <li>Unregelmäßig: <b>leyendo, oyendo, durmiendo, pidiendo, diciendo, yendo</b>.</li>
    <li>Reflexiv: <b>Me estoy duchando</b> = <b>Estoy duchándome</b>.</li>
    <li>Ordnungszahlen: <b>primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo</b>; <b>primer / tercer</b> vor männlichen Nomen.</li></ul>`,
  fehler: `<p>Im Deutschen reicht „ich esse“, im Spanischen kann die Verlaufsform gebraucht werden: ${E('Estoy comiendo')} (gerade jetzt) – <s>${E('Estoy comer.')}</s> → ${E('Estoy comiendo.')} Beim Gerundio gibt es keine Angleichung: <s>${E('Ellos están hablandos.')}</s> → ${E('Ellos están hablando.')} Und: <i>primero</i> heißt vor einem männlichen Nomen <i>primer</i>: ${E('el primer día')}.</p>`,
  eltern: `<ul>
    <li>Spiel „Pantomime“: Das Kind macht etwas vor, Sie fragen auf Deutsch, das Kind sagt auf Spanisch <i>Estoy …ando / …iendo</i>.</li>
    <li>Die Ordnungszahlen gut mit Stockwerken im Haus üben (<i>el primer piso</i>).</li></ul>`,
  karten: [
    ['estoy hablando', 'ich spreche gerade'], ['estás comiendo', 'du isst gerade'], ['está viviendo', 'er wohnt gerade'], ['estamos jugando', 'wir spielen gerade'], ['están leyendo', 'sie lesen gerade'], ['leyendo', 'lesend'], ['durmiendo', 'schlafend'], ['pidiendo', 'bestellend'], ['diciendo', 'sagend'],
    ['primero', 'erster'], ['segundo', 'zweiter'], ['tercero', 'dritter'], ['cuarto', 'vierter'], ['quinto', 'fünfter'], ['sexto', 'sechster'], ['séptimo', 'siebter'], ['octavo', 'achter'], ['noveno', 'neunter'], ['décimo', 'zehnter'], ['el primer día', 'der erste Tag']
  ],
  pool: [
    A('Wie heißt das Gerundio von „hablar“?', ['hablando', 'hablendo', 'hablado', 'hablante'], 0, '-ar → -ando.'),
    A('Wie heißt das Gerundio von „comer“?', ['comiendo', 'comando', 'comido', 'comeendo'], 0, '-er → -iendo.'),
    A('Wie heißt das Gerundio von „leer“?', ['leyendo', 'leiendo', 'leendo', 'lendo'], 0, 'leer → leyendo.'),
    A('Wie heißt das Gerundio von „dormir“?', ['durmiendo', 'dormiendo', 'dormendo', 'durmendo'], 0, 'o → u: durmiendo.'),
    A('Wie sagst du „Ich lese gerade“?', ['Estoy leyendo.', 'Estoy leer.', 'Estoy leído.', 'Estoy leendo.'], 0, 'estar + Gerundio.'),
    A('Wie sagst du „der erste Tag“?', ['el primer día', 'el primero día', 'la primera día', 'el uno día'], 0, 'primer vor männlichem Nomen.'),
    A('Wie heißt „fünfter“?', ['quinto', 'cinco', 'quinte', 'cinto'], 0, 'quinto.'),
    L('Estoy ___ . (hablar)', ['hablando'], 'hablar → hablando.', 'Setze das Gerundio ein.'),
    L('Ellos están ___ . (comer)', ['comiendo'], 'comer → comiendo.', 'Setze das Gerundio ein.'),
    L('Mi hermana está ___ . (dormir)', ['durmiendo'], 'dormir → durmiendo.', 'Setze das Gerundio ein.'),
    L('Estamos ___ la cuenta. (pedir)', ['pidiendo'], 'pedir → pidiendo.', 'Setze das Gerundio ein.'),
    L('El ___ día de clase. (primero)', ['primer'], 'primer vor männlichem Nomen.', 'Schreibe das Wort.'),
    Z('Ordne den Infinitiv dem Gerundio zu.', ['hablando', 'comiendo', 'viviendo', 'leyendo'], [['hablar', 0], ['comer', 1], ['vivir', 2], ['leer', 3]], 'hablar → hablando, comer → comiendo, vivir → viviendo, leer → leyendo.'),
    Z('Ordne die Zahl zu.', ['3.', '6.', '8.', '10.'], [['tercero', 0], ['sexto', 1], ['octavo', 2], ['décimo', 3]], 'tercero = 3., sexto = 6., octavo = 8., décimo = 10.'),
    K('Klicke alle Gerundios an.', 'estoy *comiendo* y tú estás *leyendo* y ellos están *jugando*', 'comiendo, leyendo, jugando.'),
    K('Klicke alle Ordnungszahlen an.', 'el *primer* día y la *segunda* clase y el *tercer* piso', 'primer, segunda, tercer.'),
    S('Ordne die Wörter zu einem Satz.', ['Estoy', 'leyendo', 'un', 'libro', 'muy', 'bueno'], 'Estoy leyendo un libro muy bueno.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'hermano', 'está', 'durmiendo', 'en', 'su', 'cuarto'], 'Mi hermano está durmiendo en su cuarto.', true),
    H('Estoy comiendo una manzana.', 'Du hörst einen Satz. Was macht die Person gerade?', ['Sie isst einen Apfel.', 'Sie kauft einen Apfel.', 'Sie schält einen Apfel.', 'Sie mag keine Äpfel.'], 0, 'comiendo = essend.'),
    H('Los niños están jugando en el parque.', 'Du hörst einen Satz. Wo spielen die Kinder?', ['im Park', 'in der Schule', 'zu Hause', 'im Garten'], 0, 'en el parque.'),
    H('Mi cuarto está en el tercer piso.', 'Du hörst einen Satz. In welchem Stock ist das Zimmer?', ['im dritten', 'im ersten', 'im zweiten', 'im vierten'], 0, 'tercer = dritter.'),
    D('Estoy leyendo un libro.', ['Estoy leyendo un libro.'], 'Ich lese gerade ein Buch.'),
    D('Mi hermano está durmiendo.', ['Mi hermano está durmiendo.'], 'Mein Bruder schläft gerade.')
  ]
});
