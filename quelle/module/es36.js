/* es36: Was passiert gerade? Das Gerundio. Alle Beispiele und Aufgaben sind eigene. */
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
      <p>Bei <b>reflexiven Verben</b> kann das Pronomen vor <i>estar</i> stehen oder am Gerundio hängen: ${V('Me estoy duchando.')} = ${V('Estoy duchándome.')} (Ich dusche gerade.) · ${V('Se está vistiendo.')} = ${V('Está vistiéndose.')} Mit einem Akzent: ${E('duchándome')}.</p>` }
  ],
  merke: `<ul>
    <li><b>estar + Gerundio</b> = gerade jetzt: <b>-ar → -ando</b>, <b>-er / -ir → -iendo</b>.</li>
    <li>Unregelmäßig: <b>leyendo, oyendo, durmiendo, pidiendo, diciendo, yendo</b>.</li>
    <li>Reflexiv: <b>Me estoy duchando</b> = <b>Estoy duchándome</b>.</li></ul>`,
  fehler: `<p>Im Deutschen reicht „ich esse“, im Spanischen kann die Verlaufsform gebraucht werden: ${E('Estoy comiendo')} (gerade jetzt) – <s>${E('Estoy comer.')}</s> → ${E('Estoy comiendo.')} Beim Gerundio gibt es keine Angleichung: <s>${E('Ellos están hablandos.')}</s> → ${E('Ellos están hablando.')}</p>`,
  eltern: `<ul>
    <li>Spiel „Pantomime“: Das Kind macht etwas vor, Sie fragen auf Deutsch, das Kind sagt auf Spanisch <i>Estoy …ando / …iendo</i>.</li></ul>`,
  karten: [
    ['estoy hablando', 'ich spreche gerade'], ['estás comiendo', 'du isst gerade'], ['está viviendo', 'er wohnt gerade'], ['estamos jugando', 'wir spielen gerade'], ['están leyendo', 'sie lesen gerade'], ['leyendo', 'lesend'],
    ['durmiendo', 'schlafend'], ['pidiendo', 'bestellend'], ['diciendo', 'sagend']
  ],
  pool: [
    A('Wie heißt das Gerundio von „hablar“?', ['hablando', 'hablendo', 'hablado', 'hablante'], 0, '-ar → -ando.'),
    A('Wie heißt das Gerundio von „comer“?', ['comiendo', 'comando', 'comido', 'comeendo'], 0, '-er → -iendo.'),
    A('Wie heißt das Gerundio von „leer“?', ['leyendo', 'leiendo', 'leendo', 'lendo'], 0, 'leer → leyendo.'),
    A('Wie heißt das Gerundio von „dormir“?', ['durmiendo', 'dormiendo', 'dormendo', 'durmendo'], 0, 'o → u: durmiendo.'),
    A('Wie sagst du „Ich lese gerade“?', ['Estoy leyendo.', 'Estoy leer.', 'Estoy leído.', 'Estoy leendo.'], 0, 'estar + Gerundio.'),
    L('Estoy ___ . (hablar)', ['hablando'], 'hablar → hablando.', 'Setze das Gerundio ein.'),
    L('Ellos están ___ . (comer)', ['comiendo'], 'comer → comiendo.', 'Setze das Gerundio ein.'),
    L('Mi hermana está ___ . (dormir)', ['durmiendo'], 'dormir → durmiendo.', 'Setze das Gerundio ein.'),
    L('Estamos ___ la cuenta. (pedir)', ['pidiendo'], 'pedir → pidiendo.', 'Setze das Gerundio ein.'),
    Z('Ordne den Infinitiv dem Gerundio zu.', ['hablando', 'comiendo', 'viviendo', 'leyendo'], [['hablar', 0], ['comer', 1], ['vivir', 2], ['leer', 3]], 'hablar → hablando, comer → comiendo, vivir → viviendo, leer → leyendo.'),
    K('Klicke alle Gerundios an.', 'estoy *comiendo* y tú estás *leyendo* y ellos están *jugando*', 'comiendo, leyendo, jugando.'),
    S('Ordne die Wörter zu einem Satz.', ['Estoy', 'leyendo', 'un', 'libro', 'muy', 'bueno'], 'Estoy leyendo un libro muy bueno.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'hermano', 'está', 'durmiendo', 'en', 'su', 'cuarto'], 'Mi hermano está durmiendo en su cuarto.', true),
    H('Estoy comiendo una manzana.', 'Du hörst einen Satz. Was macht die Person gerade?', ['Sie isst einen Apfel.', 'Sie kauft einen Apfel.', 'Sie schält einen Apfel.', 'Sie mag keine Äpfel.'], 0, 'comiendo = essend.'),
    H('Los niños están jugando en el parque.', 'Du hörst einen Satz. Wo spielen die Kinder?', ['im Park', 'in der Schule', 'zu Hause', 'im Garten'], 0, 'en el parque.'),
    D('Estoy leyendo un libro.', ['Estoy leyendo un libro.'], 'Ich lese gerade ein Buch.'),
    D('Mi hermano está durmiendo.', ['Mi hermano está durmiendo.'], 'Mein Bruder schläft gerade.')
  ]
});
