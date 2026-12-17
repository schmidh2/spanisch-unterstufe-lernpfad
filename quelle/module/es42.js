/* Kapitel 42 (Band 2, Unidad 2): Cuando éramos pequeños – Kindheit, Spiele, Märchen, Erzählwörter. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es42'), {
  inhalt: [
    { h: 'Spiele und Kindheit', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el juguete'), 'das Spielzeug', V('la muñeca'), 'die Puppe'],
        [V('el patio'), 'der Hof / Schulhof', V('el columpio'), 'die Schaukel'],
        [V('el escondite'), 'das Versteckspiel', V('la comba'), 'das Seilspringen'],
        [V('el cumpleaños'), 'der Geburtstag', V('los abuelos'), 'die Großeltern'],
        [V('de pequeño / de pequeña'), 'als Kind', V('antes'), 'früher']
      ])}
      <p>${V('De pequeño, jugaba mucho en el patio.')} · ${V('Mis abuelos vivían en un pueblo.')} · ${V('Nos encantaba el escondite.')}</p>` },
    { h: 'Märchen: ein Märchen erzählen', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el cuento'), 'das Märchen / die Geschichte', V('el bosque'), 'der Wald'],
        [V('el lobo'), 'der Wolf', V('la bruja'), 'die Hexe'],
        [V('el príncipe / la princesa'), 'Prinz / Prinzessin', V('el dragón'), 'der Drache'],
        [V('el rey / la reina'), 'König / Königin', V('el castillo'), 'das Schloss']
      ])}
      <p>${V('Érase una vez una niña que se llamaba Caperucita Roja.')} <i>(Es war einmal …; Caperucita Roja = Rotkäppchen.)</i></p>
      <p>Märchen beginnen mit dem <b>Imperfecto</b> (<i>vivía, era, tenía</i>): so beschreibst du die Ausgangslage. Wenn etwas Neues <b>passiert</b>, folgt das <b>Indefinido</b> (<i>llegó, vio, dijo</i>).</p>` },
    { h: 'Erzählwörter', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('un día'), 'eines Tages', V('de repente'), 'plötzlich'],
        [V('entonces'), 'dann, da', V('después'), 'danach'],
        [V('al final'), 'am Ende', V('mientras'), 'während'],
        [V('primero'), 'zuerst', V('por fin'), 'endlich']
      ])}
      <p>${V('Un día, la niña caminaba por el bosque. De repente apareció un lobo.')} <i>(Hintergrund: caminaba, Ereignis: apareció.)</i></p>
      <p>Ende: ${V('Y vivieron felices.')} oder ${V('Y colorín colorado, este cuento se ha acabado.')} (so enden spanische Märchen).</p>` }
  ],
  merke: `<ul>
    <li><b>De pequeño</b> / <b>de pequeña</b> = als Kind. <b>Antes</b> = früher. <b>Érase una vez</b> = es war einmal.</li>
    <li>Ausgangslage und Beschreibung: <b>Imperfecto</b> (<i>vivía, era, tenía, hacía frío</i>).</li>
    <li>Ereignisse nacheinander: <b>Indefinido</b> (<i>llegó, vio, dijo, entró</i>).</li>
    <li>Erzählwörter: <b>un día, de repente, entonces, después, al final, por fin</b>.</li></ul>`,
  fehler: `<p>Nicht alles in einer Zeit erzählen! <s>${E('Era un día y llegó un lobo.')}</s> → ${E('Un día llegó un lobo.')} <i>un día</i> kündigt ein Ereignis an, also Indefinido. Beschreibungen (<i>hacía frío, estaba oscuro</i>) bleiben im Imperfecto.</p>`,
  eltern: `<ul>
    <li>Erzählen Sie gemeinsam ein bekanntes Märchen auf Deutsch und lassen Sie das Kind jeden Satz mit einem der Erzählwörter einleiten: <i>Un día … De repente … Al final …</i></li>
    <li>Fragen Sie: <i>¿Con qué jugabas de pequeño?</i> Mögliche Antwort: <i>Jugaba con …</i></li></ul>`,
  karten: [
    ['el juguete', 'das Spielzeug'], ['la muñeca', 'die Puppe'], ['el patio', 'der Hof'], ['el columpio', 'die Schaukel'], ['el escondite', 'das Versteckspiel'], ['de pequeño', 'als Kind'], ['antes', 'früher'],
    ['el cuento', 'das Märchen'], ['el bosque', 'der Wald'], ['el lobo', 'der Wolf'], ['la bruja', 'die Hexe'], ['el dragón', 'der Drache'], ['el castillo', 'das Schloss'], ['Érase una vez', 'Es war einmal'],
    ['un día', 'eines Tages'], ['de repente', 'plötzlich'], ['entonces', 'dann / da'], ['después', 'danach'], ['al final', 'am Ende'], ['por fin', 'endlich'], ['mientras', 'während']
  ],
  pool: [
    A('Was bedeutet „Érase una vez“?', ['Es war einmal', 'Noch einmal', 'Eines Tages', 'Am Ende'], 0, 'So beginnen Märchen.'),
    A('Was bedeutet „de repente“?', ['plötzlich', 'endlich', 'danach', 'früher'], 0, 'de repente = plötzlich.'),
    A('Wie sagst du „als Kind“?', ['de pequeño', 'de repente', 'por fin', 'al final'], 0, 'de pequeño / de pequeña.'),
    A('Welche Zeit passt für die Ausgangslage? „Una niña ___ en un pueblo.“', ['vivía', 'vivió', 'ha vivido', 'vive'], 0, 'Beschreibung → Imperfecto: vivía.'),
    A('Welche Zeit passt für ein Ereignis? „De repente, el lobo ___.“ (aparecer)', ['apareció', 'aparecía', 'aparece', 'ha aparecido'], 0, 'Ereignis → Indefinido.'),
    A('Wie heißt „die Hexe“?', ['la bruja', 'la reina', 'la princesa', 'la muñeca'], 0, 'la bruja = Hexe.'),
    A('Wie heißt „das Versteckspiel“?', ['el escondite', 'el columpio', 'el patio', 'el juguete'], 0, 'el escondite.'),
    A('Welches Wort passt? „___ jugaba con mis primos.“ (früher)', ['Antes', 'Entonces', 'Mientras', 'Por fin'], 0, 'antes = früher.'),
    L('De ___ jugaba en el patio. (als Kind)', ['pequeño', 'pequena'], 'de pequeño.', 'Schreibe das Wort.'),
    L('Mis abuelos ___ en un pueblo. (vivir, Imperfecto)', ['vivían', 'vivian'], 'ellos vivían.', 'Setze die Verbform ein.'),
    L('Yo ___ muchas muñecas. (tener, Imperfecto)', ['tenía', 'tenia'], 'yo tenía.', 'Setze die Verbform ein.'),
    L('Un día, el príncipe ___ al castillo. (llegar, Indefinido)', ['llegó', 'llego'], 'él llegó.', 'Setze die Verbform ein.'),
    L('Después de mucho tiempo, ___ fin, llegó la princesa. (endlich)', ['por'], 'por fin.', 'Welches Wort fehlt?'),
    Z('Imperfecto oder Indefinido?', ['Imperfecto (Beschreibung)', 'Indefinido (Ereignis)'], [['era grande', 0], ['hacía frío', 0], ['llegó', 1], ['abrió la puerta', 1]], 'Beschreibung und Zustand: Imperfecto, einzelne Handlung: Indefinido.'),
    Z('Ordne die Erzählwörter.', ['Anfang', 'Mitte', 'Ende'], [['érase una vez', 0], ['de repente', 1], ['entonces', 1], ['por fin', 2], ['al final', 2]], 'Anfang, Wendepunkt, Schluss.'),
    K('Klicke die Erzählwörter an.', '*Entonces* el lobo salió corriendo y *después* volvió al bosque', 'entonces und después sind Erzählwörter.'),
    K('Klicke die Märchenfiguren an.', 'En el castillo vivían una *princesa* y un *dragón* muy grande', 'princesa und dragón.'),
    S('Ordne die Wörter zu einem Satz.', ['De', 'pequeño', 'jugaba', 'en', 'el', 'patio'], 'De pequeño jugaba en el patio.', true),
    S('Ordne die Sätze zu einer kurzen Geschichte.', ['Érase una vez una princesa.', 'Un día apareció un dragón.', 'Entonces llegó un príncipe.', 'Al final todos vivieron felices.'], 'Anfang, Ereignis, Wendung, Schluss.', false),
    H('Érase una vez un rey que vivía en un castillo.', 'Du hörst einen Märchenanfang. Wer lebte im Schloss?', ['ein König', 'eine Hexe', 'ein Wolf', 'ein Drache'], 0, 'rey = König.'),
    H('De repente apareció un lobo en el bosque.', 'Du hörst einen Satz. Was passierte?', ['Ein Wolf erschien.', 'Es regnete.', 'Ein Drache schlief.', 'Die Prinzessin lachte.'], 0, 'apareció un lobo = ein Wolf erschien.'),
    H('Antes jugaba con mis primos en el patio.', 'Du hörst einen Satz. Mit wem spielte die Person?', ['mit den Cousins', 'mit den Großeltern', 'mit der Schwester', 'allein'], 0, 'primos = Cousins.'),
    D('Érase una vez una niña.', ['Érase una vez una niña.', 'Erase una vez una niña.'], 'Es war einmal ein Mädchen.'),
    D('De pequeño jugaba mucho.', ['De pequeño jugaba mucho.', 'De pequeña jugaba mucho.'], 'Als Kind spielte ich viel.')
  ]
});
