/* Kapitel 30 (Lektion 5): Me queda bien – indirekte Objektpronomen, Größen, Meinung zur Kleidung. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es30'), {
  inhalt: [
    { h: 'Wie sitzt es? (quedar)', html: `
      <p>Mit <b>quedar</b> sagst du, ob dir etwas <b>passt</b> oder <b>steht</b>: ${V('Me queda bien.')} (Es passt mir.) · ${V('Me queda grande.')} (Es ist mir zu groß.) · ${V('Me queda pequeño.')} (zu klein) · ${V('Me quedan bien los pantalones.')} (Die Hose passt.)</p>
      <p>Das Verb richtet sich nach <b>dem, was passt</b> (Einzahl: <i>queda</i>, Mehrzahl: <i>quedan</i>). Das kleine Wort <b>me</b> sagt, <b>wem</b> es passt.</p>` },
    { h: 'Die indirekten Objektpronomen', html: `
      ${tab(['Person', 'Pronomen', 'Beispiel'], [
        ['mir', V('me'), V('Me queda bien.')],
        ['dir', V('te'), V('Te queda muy bien.')],
        ['ihm / ihr / Ihnen', V('le'), V('Le queda grande.')],
        ['uns', V('nos'), V('Nos quedan pequeños.')],
        ['euch', V('os'), V('Os queda genial.')],
        ['ihnen / Ihnen', V('les'), V('Les queda mal.')]
      ])}
      <p>Das Pronomen steht <b>vor dem Verb</b>. Zur Betonung kommt <b>a mí / a ti / a él / a ella …</b> dazu: ${V('A mí me queda bien, pero a ti te queda grande.')}</p>` },
    { h: 'Gefallen und Meinung (gustar, encantar, parecer)', html: `
      <p>Auch ${V('gustar')} arbeitet mit diesen Pronomen: ${V('Me gusta la camiseta.')} · ${V('Te gustan los zapatos.')} · ${V('Le encanta esta chaqueta.')} Mit ${V('parecer')} gibst du eine Meinung ab: ${V('Me parece bonito.')} · ${V('Me parece caro.')} (Ich finde es schön / teuer.)</p>
      ${tab(['Frage', 'Antwort'], [
        [V('¿Qué te parece?'), V('Me parece muy bonito.')],
        [V('¿Qué talla usas?'), V('Uso la talla M.')],
        [V('¿Qué número calzas?'), V('Calzo el 38.')],
        [V('¿Me puedo probar esta camiseta?'), V('Claro, el probador está allí.')]
      ])}
      <p>${V('la talla')} = Kleidergröße, ${V('el número')} = Schuhgröße, ${V('el probador')} = Umkleidekabine, ${V('probarse')} = anprobieren.</p>` },
    { h: 'Etwas Nahes, weit Entferntes (este, ese)', html: `
      <p>Zur Erinnerung: ${V('este / esta')} = das hier (nah), ${V('ese / esa')} = das da, ${V('aquel / aquella')} = das dort hinten. Ohne Nomen: ${V('esto')} · ${V('eso')} · ${V('aquello')}. Beispiel: ${V('¿Cuánto cuesta esta chaqueta?')} – ${V('¿Y aquella de allí?')}</p>` }
  ],
  merke: `<ul>
    <li><b>me, te, le, nos, os, les</b> = mir, dir, ihm/ihr, uns, euch, ihnen. Stehen vor dem Verb.</li>
    <li><b>Me queda bien / grande / pequeño</b> · Mehrzahl: <b>Me quedan bien los zapatos.</b></li>
    <li><b>a mí me …, a ti te …</b> zur Betonung.</li>
    <li><b>¿Qué te parece?</b> – <b>Me parece bonito.</b></li>
    <li>la talla (Kleidung) · el número (Schuhe) · el probador · probarse.</li></ul>`,
  fehler: `<p>Das Pronomen steht <b>vor</b> dem Verb: <s>${E('queda me bien')}</s> → ${E('me queda bien')}. Und das Verb richtet sich nach dem, was passt: <s>${E('Me queda bien los pantalones.')}</s> → ${E('Me quedan bien los pantalones.')} <i>a mí</i> ersetzt <i>me</i> nicht: ${E('A mí me queda bien.')}</p>`,
  eltern: `<ul>
    <li>Fragen Sie Ihr Kind beim Anprobieren daheim: <i>¿Qué talla usas? ¿Te queda bien?</i></li>
    <li>Die Pronomen me/te/le beschreiben „wem“: Ihr Kind sollte <i>me queda</i> (Einzahl) und <i>me quedan</i> (Mehrzahl) unterscheiden.</li></ul>`,
  karten: [
    ['Me queda bien.', 'Es passt mir.'], ['Me queda grande.', 'Es ist mir zu groß.'], ['Me queda pequeño.', 'Es ist mir zu klein.'], ['me', 'mir'], ['te', 'dir'], ['le', 'ihm / ihr'], ['nos', 'uns'], ['os', 'euch'], ['les', 'ihnen'],
    ['¿Qué te parece?', 'Was hältst du davon?'], ['Me parece bonito.', 'Ich finde es schön.'], ['la talla', 'die Kleidergröße'], ['el número', 'die Schuhgröße'], ['el probador', 'die Umkleidekabine'], ['probarse', 'anprobieren'], ['¿Me puedo probar …?', 'Kann ich … anprobieren?'], ['caro', 'teuer'], ['barato', 'billig']
  ],
  pool: [
    A('Wie sagst du „Es passt mir.“?', ['Me queda bien.', 'Mi queda bien.', 'Yo queda bien.', 'Queda me bien.'], 0, 'me = mir, vor dem Verb.'),
    A('Welches Pronomen gehört zu „dir“?', ['te', 'me', 'le', 'se'], 0, 'te = dir.'),
    A('Welches Pronomen gehört zu „uns“?', ['nos', 'os', 'les', 'me'], 0, 'nos = uns.'),
    A('Welche Form ist richtig? „Me ___ bien los pantalones.“', ['quedan', 'queda', 'quedas', 'quedamos'], 0, 'Mehrzahl: quedan.'),
    A('Welche Form ist richtig? „Me ___ grande la camiseta.“', ['queda', 'quedan', 'quedo', 'quedamos'], 0, 'Einzahl: queda.'),
    A('Wie fragst du „Was hältst du davon?“', ['¿Qué te parece?', '¿Qué te pareces?', '¿Cómo te parece?', '¿Qué tienes?'], 0, 'parecer: me parece, te parece.'),
    A('Was bedeutet „Me queda pequeño“?', ['Es ist mir zu klein.', 'Es ist mir zu groß.', 'Es passt mir gut.', 'Es gefällt mir.'], 0, 'pequeño = klein.'),
    L('A mí ___ queda bien. (mir)', ['me'], 'me = mir.', 'Welches Pronomen fehlt?'),
    L('A ti ___ gustan los zapatos. (dir)', ['te'], 'te = dir.', 'Welches Pronomen fehlt?'),
    L('A nosotros ___ encanta la tienda. (uns)', ['nos'], 'nos = uns.', 'Welches Pronomen fehlt?'),
    L('Me ___ bien los zapatos. (quedar, Mehrzahl)', ['quedan'], 'Mehrzahl: quedan.', 'Setze die Verbform ein.'),
    L('¿Qué ___ usas? (Größe)', ['talla'], 'la talla = Kleidergröße.', 'Schreibe das Wort.'),
    Z('Ordne das Pronomen zu.', ['mir', 'dir', 'ihm/ihr', 'uns'], [['me', 0], ['te', 1], ['le', 2], ['nos', 3]], 'me = mir, te = dir, le = ihm/ihr, nos = uns.'),
    Z('Wo wird das gebraucht?', ['Kleidung', 'Schuhe'], [['la talla', 0], ['el número', 1], ['la camiseta', 0], ['los zapatos', 1]], 'talla bei Kleidung, número bei Schuhen.'),
    K('Klicke alle indirekten Objektpronomen an.', '*me* queda bien y *te* queda grande y a él *le* queda pequeño', 'me, te und le.'),
    K('Klicke alle Wörter zur Größe an.', 'me queda *grande* y me queda *pequeño* y me queda *bien*', 'grande, pequeño und bien.'),
    S('Ordne die Wörter zu einem Satz.', ['Me', 'queda', 'bien', 'esta', 'chaqueta'], 'Me queda bien esta chaqueta.', true),
    S('Ordne das Gespräch beim Anprobieren.', ['¿Me puedo probar esta camiseta?', 'Claro, el probador está allí.', '¿Qué tal te queda?', 'Me queda grande.', 'Pruebo la talla M.'], 'Erst die Bitte, dann die Antwort, dann die Frage, dann die Antwort, dann der neue Versuch.', false),
    H('Me queda pequeño este pantalón.', 'Du hörst einen Satz. Was stimmt?', ['Die Hose ist zu klein.', 'Die Hose ist zu groß.', 'Die Hose passt gut.', 'Die Hose ist teuer.'], 0, 'pequeño = klein.'),
    H('¿Qué talla usas? – Uso la talla M.', 'Du hörst ein kurzes Gespräch. Welche Größe trägt die Person?', ['M', 'S', 'L', 'XL'], 0, 'talla M.'),
    H('A mí me parece muy caro.', 'Du hörst einen Satz. Was findet die Person?', ['Es ist sehr teuer.', 'Es ist sehr schön.', 'Es ist sehr billig.', 'Es ist sehr klein.'], 0, 'caro = teuer.'),
    D('Me queda bien.', ['Me queda bien.', 'Me queda bien'], 'Es passt mir.'),
    D('¿Qué te parece?', ['¿Qué te parece?', 'Qué te parece'], 'Was hältst du davon?')
  ]
});
