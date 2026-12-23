/* es31: pongo, hago, salgo: wer hilft daheim?. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es31'), {
  inhalt: [
    { h: 'Zu Hause helfen', html: `
      <p>Auch Hausarbeit gehört zum Alltag: ${V('lavar los platos')} (Geschirr abwaschen), ${V('poner la mesa')} (den Tisch decken), ${V('hacer la cama')} (das Bett machen), ${V('sacar la basura')} (den Müll hinausbringen), ${V('pasar la aspiradora')} (staubsaugen), ${V('ayudar en casa')} (zu Hause helfen). ${V('Yo pongo la mesa y mi hermano lava los platos.')}</p>
      <p>Achte auf die <b>1. Person</b> bei diesen Verben: ${V('yo pongo')} (poner), ${V('yo hago')} (hacer), ${V('yo salgo')} (salir), ${V('yo vengo')} (venir), ${V('yo digo')} (decir).</p>` },
    { h: 'Zuerst, dann, am Ende', html: `
      <p>Die Reihenfolge im Tag sagst du mit ${V('primero')} (zuerst), ${V('luego')} (dann), ${V('después de …')} (nach …), ${V('antes de …')} (vor …) und ${V('al final')} (am Ende): ${V('Primero tengo mates, luego tengo inglés y al final tengo música.')}</p>` }
  ],
  merke: `<ul>
    <li>Zeit: <b>primero, luego, después de, antes de, al final</b>.</li>
    <li>1. Person: <b>pongo, hago, salgo, vengo, digo</b> (bei yo unregelmäßig, sonst regelmäßig).</li>
    <li>Hausarbeit: <b>poner la mesa, lavar los platos, hacer la cama, sacar la basura</b>.</li></ul>`,
  fehler: `<p>Bei <i>hacer</i>, <i>poner</i>, <i>salir</i> usw. wird oft die regelmäßige 1. Person versucht: <s>${E('yo hacio')}</s>, <s>${E('yo ponio')}</s> → ${E('yo hago')}, ${E('yo pongo')}, ${E('yo salgo')}. <i>decir</i> wird dazu e → i: ${E('yo digo')}, ${E('tú dices')}. Und <i>mates</i> ist die umgangssprachliche Kurzform von <i>matemáticas</i>.</p>`,
  eltern: `<ul>
    <li>Zum Wiederholen: die Hausarbeit mit den Karten abfragen. Achten Sie auf <i>pongo / hago / salgo</i>.</li></ul>`,
  karten: [
    ['primero', 'zuerst'], ['luego', 'dann'], ['después de', 'nach'], ['antes de', 'vor'], ['al final', 'am Ende'], ['poner la mesa', 'den Tisch decken'], ['lavar los platos', 'Geschirr abwaschen'], ['hacer la cama', 'das Bett machen'],
    ['sacar la basura', 'den Müll hinausbringen'], ['yo pongo', 'ich lege / stelle'], ['yo hago', 'ich mache'], ['yo salgo', 'ich gehe hinaus'], ['yo vengo', 'ich komme'], ['yo digo', 'ich sage']
  ],
  pool: [
    A('Welche Form ist richtig? „Yo ___ la mesa.“', ['pongo', 'pono', 'pongó', 'poneo'], 0, 'poner: yo pongo.'),
    A('Welche Form ist richtig? „Yo ___ los deberes.“', ['hago', 'hacio', 'hacó', 'hace'], 0, 'hacer: yo hago.'),
    A('Welche Form ist richtig? „Yo ___ de casa a las ocho.“', ['salgo', 'salo', 'saleo', 'sale'], 0, 'salir: yo salgo.'),
    A('Welche Form ist richtig? „Yo ___ que sí.“', ['digo', 'dico', 'diço', 'dijo'], 0, 'decir: yo digo.'),
    A('Welches Wort sagt „am Ende“?', ['al final', 'después', 'primero', 'luego'], 0, 'al final = am Ende.'),
    L('Yo ___ la cama. (hacer)', ['hago'], 'yo hago.', 'Setze die Verbform ein.'),
    L('Yo ___ la mesa. (poner)', ['pongo'], 'yo pongo.', 'Setze die Verbform ein.'),
    L('Yo ___ muy tarde. (salir)', ['salgo'], 'yo salgo.', 'Setze die Verbform ein.'),
    L('Yo ___ al colegio en bici. (venir)', ['vengo'], 'yo vengo.', 'Setze die Verbform ein.'),
    L('___ tengo matemáticas, luego tengo inglés.', ['primero'], 'primero = zuerst.', 'Welches Wort fehlt?'),
    Z('Ordne die Hausarbeit zu.', ['Tisch', 'Geschirr', 'Bett', 'Müll'], [['poner la mesa', 0], ['lavar los platos', 1], ['hacer la cama', 2], ['sacar la basura', 3]], 'mesa = Tisch, platos = Geschirr, cama = Bett, basura = Müll.'),
    K('Klicke alle Verben mit unregelmäßiger yo-Form an.', 'yo *hago* los deberes y *pongo* la mesa y *salgo* a las tres', 'hago, pongo und salgo.'),
    S('Ordne die Wörter zu einem Satz.', ['Primero', 'tengo', 'mates', 'y', 'luego', 'inglés'], 'Primero tengo mates y luego inglés.', true),
    S('Ordne den Tag.', ['Primero me levanto.', 'Luego desayuno.', 'Después voy al colegio.', 'Al final hago los deberes.'], 'Der Tag von früh bis spät.', false),
    H('Yo pongo la mesa y mi hermano lava los platos.', 'Du hörst einen Satz. Was macht der Bruder?', ['Er wäscht das Geschirr ab.', 'Er deckt den Tisch im Garten.', 'Er kocht.', 'Er räumt auf.'], 0, 'lava los platos = wäscht ab.'),
    D('Yo pongo la mesa.', ['Yo pongo la mesa.', 'Pongo la mesa.'], 'Ich decke den Tisch.'),
    A('Welche Form ist richtig? „Yo ___ a las dos.“ (venir)', ['vengo', 'veno', 'viengo', 'viene'], 0, 'venir: yo vengo.'),
    Z('Welcher Infinitiv gehört dazu?', ['poner', 'salir', 'decir', 'venir'], [['pongo', 0], ['salgo', 1], ['digo', 2], ['vengo', 3]], 'Alle vier enden bei yo auf -go.')
  ]
});
