/* es60: Bräuche und Umgangsformen vergleichen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es60'), {
  inhalt: [
    { h: 'Fiestas en España', html: `
      ${tab(['Fest', 'Wann', 'Was passiert'], [
        [V('Nochebuena y Navidad'), '24. und 25. Dezember', 'Die Familie isst am 24. Abend zusammen. Man singt Weihnachtslieder (<i>villancicos</i>).'],
        [V('Nochevieja'), '31. Dezember', 'Um Mitternacht isst man zwölf Trauben (<i>las doce uvas</i>), eine bei jedem Glockenschlag.'],
        [V('el Día de Reyes'), '6. Jänner', 'Die Heiligen Drei Könige (<i>los Reyes Magos</i>) bringen Geschenke. Man isst <i>el roscón de Reyes</i>.'],
        [V('las Fallas'), 'März, Valencia', 'Riesige Figuren aus Pappe und Holz werden am Ende verbrannt.'],
        [V('la Semana Santa'), 'Karwoche', 'Prozessionen (<i>procesiones</i>) ziehen durch die Straßen, vor allem in Südspanien.'],
        [V('la Tomatina'), 'August, Buñol', 'Eine große „Tomatenschlacht“ im Städtchen Buñol.']
      ])}` },
    { h: 'Fiestas en Latinoamérica', html: `
      <p>${V('El Día de los Muertos')} (<b>Tag der Toten</b>) wird vor allem in Mexiko am <b>1. und 2. November</b> gefeiert. Die Familien erinnern sich an ihre Verstorbenen: Sie schmücken <b>Altäre</b> (${V('los altares')}) mit Fotos, Blumen (${V('las flores de cempasúchil')}), Kerzen und dem Lieblingsessen. Es ist ein buntes, fröhliches Fest, kein trauriges.</p>
      ${tab(['Spanisch', 'Deutsch'], [
        [V('la calavera'), 'der Totenkopf (aus Zucker, bemalt)'], [V('el altar'), 'der Altar'], [V('las velas'), 'die Kerzen'], [V('los antepasados'), 'die Vorfahren'], [V('recordar'), 'sich erinnern / gedenken']
      ])}
      <p>Noch ein Fest: ${V('el Carnaval')} (Karneval) in vielen Ländern, mit Musik, Masken und Umzügen.</p>` },
    { h: 'Vergleichen und erzählen', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('En España, la Navidad se celebra con la familia.'), 'In Spanien feiert man Weihnachten mit der Familie.'],
        [V('En mi país, los niños reciben regalos el 24 de diciembre.'), 'In meinem Land bekommen die Kinder die Geschenke am 24. Dezember.'],
        [V('En Austria, el Niño Jesús trae los regalos.'), 'In Österreich bringt das Christkind die Geschenke.'],
        [V('Lo que más me gusta es la comida.'), 'Was mir am besten gefällt, ist das Essen.'],
        [V('Es parecido, pero también diferente.'), 'Es ist ähnlich, aber auch anders.']
      ])}
      <p>Mit <b>se</b> beschreibst du, was „man“ tut: ${V('Se come, se canta, se baila.')} (Man isst, man singt, man tanzt.) · ${V('Se celebra el 6 de enero.')}</p>` },
    { h: 'Gesten und Höflichkeit', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('dar dos besos'), 'zwei Küsschen geben (Begrüßung in Spanien)'], [V('dar la mano'), 'die Hand geben'], [V('saludar'), 'grüßen'],
        [V('hablar cerca'), 'nah beieinander sprechen (in Spanien üblich)'], [V('la sobremesa'), 'das Sitzenbleiben nach dem Essen'], [V('tutear'), 'duzen'], [V('tratar de usted'), 'siezen']
      ])}
      <p>In Spanien gibt man sich zur Begrüßung unter Freunden und Familie oft <b>zwei Küsschen</b> (${V('dos besos')}), erst auf die rechte, dann auf die linke Wange. Frauen und Männer tun das häufig; Männer geben sich oft die Hand.</p>` }
  ],
  merke: `<ul>
    <li><b>Nochebuena</b> (24.12.), <b>Navidad</b>, <b>Nochevieja</b> (31.12.), <b>el Día de Reyes</b> (6.1.), <b>la Semana Santa</b>, <b>el Carnaval</b>.</li>
    <li><b>las doce uvas</b> zu Silvester. <b>Los Reyes Magos</b> bringen am 6. Jänner Geschenke.</li>
    <li><b>El Día de los Muertos</b>: Mexiko, 1. und 2. November, Altäre, Blumen, Erinnerung (ein fröhliches Fest).</li>
    <li><b>Se + 3. Person</b> = man: <b>se celebra, se come, se canta</b>.</li>
    <li>Umgangsformen: <b>dar dos besos, dar la mano, tutear</b> (duzen), <b>tratar de usted</b> (siezen).</li></ul>`,
  fehler: `<p>Verwechsle <i>Nochebuena</i> (24. Dezember, Abend) nicht mit <i>Navidad</i> (25. Dezember, Weihnachten selbst) und <i>Nochevieja</i> (31. Dezember). Und <i>El Día de los Muertos</i> ist nicht <i>Halloween</i>: Es ist ein Erinnerungsfest, kein Gruselfest.</p>`,
  eltern: `<ul>
    <li>Fragen Sie: <i>¿Cómo celebramos la Navidad en casa?</i> – <i>Nosotros cantamos, comemos…</i> Das Kind benutzt <i>se</i>-Sätze: <i>Se canta, se come…</i></li>
    <li>Recherchieren Sie gemeinsam ein Fest (z. B. <i>las Fallas</i>) und lassen Sie das Kind drei Dinge auf Spanisch erzählen.</li></ul>`,
  karten: [
    ['la Nochebuena', 'der Heilige Abend'], ['la Navidad', 'Weihnachten'], ['la Nochevieja', 'Silvester'], ['las doce uvas', 'die zwölf Trauben'], ['los Reyes Magos', 'die Heiligen Drei Könige'],
    ['el roscón de Reyes', 'der Dreikönigskuchen'], ['la Semana Santa', 'die Karwoche'], ['la procesión', 'die Prozession'], ['las Fallas', 'Valencianisches Frühlingsfest'], ['el Carnaval', 'Karneval'],
    ['el Día de los Muertos', 'der Tag der Toten'], ['el altar', 'der Altar'], ['la calavera', 'der Totenkopf'], ['recordar', 'sich erinnern'], ['los antepasados', 'die Vorfahren'], ['el villancico', 'das Weihnachtslied'],
    ['se celebra', 'man feiert'], ['el regalo', 'das Geschenk'], ['parecido', 'ähnlich'], ['diferente', 'anders'], ['dar dos besos', 'zwei Küsschen geben'], ['dar la mano', 'die Hand geben'], ['tutear', 'duzen'],
    ['tratar de usted', 'siezen'], ['la sobremesa', 'das Sitzenbleiben nach dem Essen']
  ],
  pool: [
    A('Was isst man in Spanien um Mitternacht an Silvester?', ['zwölf Trauben', 'zwölf Kekse', 'eine Torte', 'Pommes'], 0, 'las doce uvas.'),
    A('Wann bringen die Reyes Magos Geschenke?', ['am 6. Jänner', 'am 24. Dezember', 'am 1. Jänner', 'am 6. Dezember'], 0, 'Día de Reyes = 6. Jänner.'),
    A('Wann ist „Nochevieja“?', ['am 31. Dezember', 'am 24. Dezember', 'am 1. Jänner', 'am 6. Jänner'], 0, 'Nochevieja = Silvester.'),
    A('Wo wird der Día de los Muertos vor allem gefeiert?', ['in Mexiko', 'in Argentinien', 'in Spanien', 'in Chile'], 0, 'Mexiko.'),
    A('Was bedeutet „se celebra“?', ['man feiert', 'er feiert sich', 'wir feiern', 'ich feiere'], 0, 'se + 3. Person = man.'),
    A('Was bedeutet „el Carnaval“?', ['der Karneval', 'die Weihnacht', 'die Hochzeit', 'der Geburtstag'], 0, 'el Carnaval.'),
    A('Was ist „el roscón de Reyes“?', ['ein Kuchen zum 6. Jänner', 'ein Lied', 'ein Geschenk', 'ein Umzug durch die Stadt'], 0, 'Dreikönigskuchen.'),
    A('Was bedeutet „Es parecido“?', ['Es ist ähnlich.', 'Es ist anders.', 'Es ist falsch.', 'Es ist alt.'], 0, 'parecido = ähnlich.'),
    L('Se come ___ doce uvas. (die)', ['las'], 'las doce uvas.', 'Welches Wort fehlt?'),
    L('Los ___ Magos traen regalos. (Reyes)', ['Reyes'], 'los Reyes Magos.', 'Schreibe das Wort.'),
    L('La ___ es el 24 de diciembre. (Heiliger Abend)', ['Nochebuena', 'nochebuena'], 'Nochebuena.', 'Schreibe das Wort.'),
    L('En Valencia se celebran las ___ . (Fallas)', ['Fallas', 'fallas'], 'las Fallas.', 'Schreibe das Wort.'),
    L('Se ___ en familia. (feiern, man)', ['celebra'], 'se celebra.', 'Setze die Verbform ein.'),
    L('Los mexicanos ___ a sus antepasados. (sich erinnern)', ['recuerdan'], 'ellos recuerdan.', 'Setze die Verbform ein.'),
    Z('Welches Fest ist wann?', ['Dezember', 'Jänner', 'November'], [['Nochebuena', 0], ['Día de Reyes', 1], ['Día de los Muertos', 2], ['Nochevieja', 0]], 'Nochebuena und Nochevieja: Dezember; Reyes: 6. Jänner; Muertos: 1.–2. November.'),
    Z('Spanien oder Mexiko?', ['Spanien', 'Mexiko'], [['las doce uvas', 0], ['la Tomatina', 0], ['el altar de muertos', 1], ['las calaveras', 1]], 'Trauben und Tomatina: Spanien; Altar und Calaveras: Mexiko.'),
    K('Klicke die Feste an.', 'En diciembre celebramos la *Navidad* y en enero el Día de *Reyes* y en marzo las *Fallas*', 'Navidad, Reyes, Fallas.'),
    K('Klicke die Wörter an, die zum Día de los Muertos gehören.', 'Las familias ponen un *altar* con *velas* y *flores* para recordar a sus antepasados', 'altar, velas, flores.'),
    S('Ordne die Wörter zu einem Satz.', ['En', 'España', 'se', 'comen', 'doce', 'uvas'], 'En España se comen doce uvas.', true),
    S('Ordne die Wörter zu einem Satz.', ['Los', 'Reyes', 'Magos', 'traen', 'regalos'], 'Los Reyes Magos traen regalos.', true),
    H('En Nochevieja se comen doce uvas a medianoche.', 'Du hörst einen Satz. Was tut man an Silvester?', ['zwölf Trauben essen', 'Geschenke öffnen', 'eine Torte backen', 'einen Umzug machen'], 0, 'doce uvas.'),
    H('El Día de los Muertos las familias recuerdan a sus antepasados.', 'Du hörst einen Satz. Woran erinnern sich die Familien?', ['an ihre Vorfahren', 'an den Sommer', 'an ihre Reisen', 'an die Schule'], 0, 'antepasados = Vorfahren.'),
    H('Los Reyes Magos traen regalos el seis de enero.', 'Du hörst einen Satz. Wer bringt Geschenke?', ['die Heiligen Drei Könige', 'das Christkind', 'der Nikolaus', 'die Großeltern aus dem Dorf'], 0, 'Reyes Magos.'),
    D('Se celebra con la familia.', ['Se celebra con la familia.'], 'Man feiert mit der Familie.'),
    D('Feliz Año Nuevo.', ['Feliz Año Nuevo.', 'Feliz año nuevo.', '¡Feliz Año Nuevo!', 'Feliz Ano Nuevo.'], 'Ein glückliches neues Jahr.'),
    A('Was bedeutet „dar dos besos“?', ['zwei Küsschen geben', 'zweimal anrufen', 'zwei Geschenke geben', 'zweimal grüßen'], 0, 'besos = Küsse.'),
    Z('tutear oder usted?', ['duzen (tú)', 'siezen (usted)'], [['¿Cómo te llamas?', 0], ['¿Cómo se llama usted?', 1], ['¿Puedes ayudarme?', 0], ['¿Puede ayudarme?', 1]], 'Mit tú sagst du te / -s, mit usted se / -.')
  ]
});
