/* es48: Zwei Pronomen hintereinander: aus le wird se. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es48'), {
  inhalt: [
    { h: 'Zwei Pronomen im Satz', html: `
      <p>Viele Verben haben zwei Ergänzungen: <b>was</b> (direktes Objekt) und <b>wem</b> (indirektes Objekt). Beide kannst du durch kleine Wörter ersetzen.</p>
      ${tab(['wem? (indirekt)', 'was? (direkt)'], [
        [V('me, te, le, nos, os, les'), V('lo, la, los, las')]
      ])}
      <p>${V('Doy el regalo a mi madre.')} → ${V('Se lo doy.')} (Ich gebe es ihr.)<br>${V('Te regalo un libro.')} → ${V('Te lo regalo.')} (Ich schenke es dir.)</p>
      <p><b>Reihenfolge:</b> immer zuerst das <b>indirekte</b> (wem), dann das <b>direkte</b> (was), beide <b>vor</b> dem Verb: <i>me lo da, te la trae, nos los explica</i>.</p>` },
    { h: 'le / les werden zu se', html: `
      <p>Vor <i>lo, la, los, las</i> darf nie <i>le / les</i> stehen. Dort wird daraus <b>se</b>:</p>
      ${tab(['Statt', 'sagst du', 'Deutsch'], [
        [E('<s>le lo doy</s>'), V('se lo doy'), 'ich gebe es ihm / ihr / Ihnen'], [E('<s>les la explico</s>'), V('se la explico'), 'ich erkläre sie ihnen / Ihnen'],
        [V('Le regalo flores a Ana.'), V('Se las regalo.'), 'Ich schenke sie ihr.']
      ])}
      <p>Weil <i>se</i> vieles heißen kann (ihm, ihr, ihnen, Ihnen), setzt man oft zur Klärung dazu: ${V('Se lo doy a Ana.')} · ${V('Se lo doy a ellos.')}</p>` },
    { h: 'Mit Infinitiv und Gerundio', html: `
      <p>Bei Infinitiv und Gerundio hast du zwei Möglichkeiten: <b>vor</b> dem konjugierten Verb oder <b>angehängt</b> (zusammengeschrieben, mit Akzent):</p>
      ${tab(['vor dem Verb', 'angehängt'], [
        [V('Te lo voy a dar.'), V('Voy a dártelo.')], [V('Se lo estoy explicando.'), V('Estoy explicándoselo.')], [V('Me lo quiero comprar.'), V('Quiero comprármelo.')]
      ])}
      <p>Beim Anhängen entsteht ein Akzent, damit die Betonung bleibt: <i>dar → dármelo, explicando → explicándomelo</i>.</p>` }
  ],
  merke: `<ul>
    <li>Reihenfolge: <b>wem</b> (me, te, le, nos, os, les) vor <b>was</b> (lo, la, los, las): <i>me lo da</i>.</li>
    <li><b>le / les + lo / la / los / las → se lo / se la / se los / se las</b>.</li>
    <li>Bei Infinitiv: <b>te lo voy a dar</b> oder <b>voy a dártelo</b> (angehängt, mit Akzent).</li>
    <li>Zur Klärung: <b>Se lo doy a Ana.</b> / <b>a ellos</b>.</li></ul>`,
  fehler: `<p><s>${E('Le lo doy.')}</s> → ${E('Se lo doy.')} <s>${E('Lo me da.')}</s> → ${E('Me lo da.')} Zwei Regeln: <b>nie</b> <i>le lo</i>, und das <b>indirekte</b> Pronomen steht immer <b>vor</b> dem direkten.</p>`,
  eltern: `<ul>
    <li>Das Kind sagt einen Satz, Sie fragen nach: <i>¿Quién te da el regalo?</i> – <i>Mi tía me lo da.</i></li>
    <li>Spiel „Wer hat was?“: Sie zeigen auf einen Gegenstand und fragen <i>¿Me lo das?</i> Das Kind antwortet <i>Te lo doy / Se lo doy a …</i></li></ul>`,
  karten: [
    ['me lo da', 'er / sie gibt es mir'], ['te lo doy', 'ich gebe es dir'], ['se lo doy', 'ich gebe es ihm / ihr / Ihnen'], ['nos lo explica', 'er erklärt es uns'], ['os lo regalo', 'ich schenke es euch'],
    ['se la explico', 'ich erkläre sie ihm / ihr'], ['se los traigo', 'ich bringe sie ihm / ihr'], ['se las compro', 'ich kaufe sie ihm / ihr'], ['dar', 'geben'], ['regalar', 'schenken'], ['enseñar', 'zeigen / beibringen'],
    ['explicar', 'erklären'], ['traer', 'bringen'], ['prestar', 'leihen'], ['mandar', 'schicken'], ['decir', 'sagen'], ['Voy a dártelo.', 'Ich werde es dir geben.'], ['Te lo voy a dar.', 'Ich werde es dir geben.']
  ],
  pool: [
    A('Wie ersetzt du „Doy el libro a Ana“?', ['Se lo doy.', 'Le lo doy.', 'Lo le doy.', 'Se doy lo.'], 0, 'le + lo = se lo.'),
    A('Welche Reihenfolge stimmt?', ['Me lo da.', 'Lo me da.', 'Da me lo.', 'Me da lo.'], 0, 'indirekt (me) vor direkt (lo).'),
    A('Was bedeutet „Te lo regalo“?', ['Ich schenke es dir.', 'Du schenkst es mir.', 'Ich schenke dir nichts.', 'Er schenkt es dir.'], 0, 'te = dir, lo = es.'),
    A('Was ersetzt „la“ in „Se la explico“?', ['die Lektion (weiblich)', 'das Buch (männlich)', 'die Bücher', 'die Person'], 0, 'la = weiblich, Einzahl.'),
    A('Was ersetzt „los“ in „Se los traigo“?', ['männliche Dinge (Mehrzahl)', 'weibliche Dinge (Mehrzahl)', 'ein Ding (männlich)', 'die Person'], 0, 'los = männlich, Mehrzahl.'),
    A('Welche Form ist richtig?', ['Voy a dártelo.', 'Voy a darlote.', 'Voy a dar telo.', 'Voy a dárlote.'], 0, 'angehängt: dártelo (mit Akzent).'),
    A('Wie sagst du „Ich zeige sie dir“ (die Fotos)?', ['Te las enseño.', 'Te los enseño.', 'Las te enseño.', 'Se las enseño.'], 0, 'fotos → las; wem = te.'),
    A('Wie sagst du „Er erklärt es uns“ (el problema)?', ['Nos lo explica.', 'Lo nos explica.', 'Se lo explica.', 'Nos la explica.'], 0, 'wem = nos, was = lo.'),
    L('Mi madre ___ da. (es mir)', ['me lo'], 'me lo da.', 'Ergänze die beiden Pronomen.'),
    L('Yo ___ doy. (es dir)', ['te lo'], 'te lo doy.', 'Ergänze die beiden Pronomen.'),
    L('Yo ___ regalo a Ana. (sie, die Blumen)', ['se las'], 'las = Blumen, se = ihr.', 'Ergänze die beiden Pronomen.'),
    L('Yo ___ explico a mis amigos. (sie, die Regel)', ['se la'], 'se la explico.', 'Ergänze die beiden Pronomen.'),
    L('Voy a ___ . (dir geben, Infinitiv angehängt; lo = es)', ['dártelo', 'dartelo'], 'dar + te + lo = dártelo.', 'Schreibe das Wort.'),
    L('___ lo doy a Pablo. (ihm)', ['Se', 'se'], 'le lo → se lo.', 'Welches Wort fehlt?'),
    Z('Welches Pronomen steht für „wem“, welches für „was“?', ['wem (indirekt)', 'was (direkt)'], [['me', 0], ['te', 0], ['lo', 1], ['las', 1]], 'me, te, le, nos, os, les = wem; lo, la, los, las = was.'),
    Z('Ordne zu: le / se?', ['le / les', 'se'], [['Le doy un libro.', 0], ['Se lo doy.', 1], ['Les explico la regla.', 0], ['Se la explico.', 1]], 'Vor lo, la, los, las wird le zu se.'),
    K('Klicke die Wörter an, die „le“ ersetzen.', 'Yo *se* lo doy a Ana y tú *se* lo das a Pablo', 'Vor lo wird le zu se.'),
    K('Klicke das Pronomen an, das „es“ ersetzt.', 'Mi padre me *lo* regala el sábado', 'lo = es.'),
    S('Ordne die Wörter zu einem Satz.', ['Mi', 'madre', 'me', 'lo', 'da'], 'Mi madre me lo da.', true),
    S('Ordne die Wörter zu einem Satz.', ['Se', 'lo', 'doy', 'a', 'Pablo'], 'Se lo doy a Pablo.', true),
    H('Te lo regalo por tu cumpleaños.', 'Du hörst einen Satz. Was geschieht?', ['Etwas wird dir zum Geburtstag geschenkt.', 'Etwas wird im Geschäft an dich verkauft.', 'Etwas wird irgendwo verloren.', 'Etwas wird geliehen.'], 0, 'regalar = schenken.'),
    H('Se lo explico a mi hermana.', 'Du hörst einen Satz. Wem wird etwas erklärt?', ['der Schwester', 'dem Bruder', 'den Eltern', 'dir'], 0, 'a mi hermana.'),
    H('Voy a dártelo mañana.', 'Du hörst einen Satz. Wann?', ['morgen', 'heute', 'gestern', 'nächste Woche'], 0, 'mañana = morgen.'),
    D('Me lo da mi tía.', ['Me lo da mi tía.', 'Me lo da mi tia.'], 'Meine Tante gibt es mir.'),
    D('Se lo doy a Ana.', ['Se lo doy a Ana.'], 'Ich gebe es Ana.')
  ]
});
