/* ==========================================================================
   TEIL 7: SEITEN (Lernpfad, Kapitel, Üben, Datenschutz)
   ========================================================================== */
const OFFENLEGUNG_ORT = 'Pressbaum';
const RUNDE = 10;                                            /* Aufgaben je Runde */
const BEGLEITER_BEGRUESSUNG = ['¡Hola!', '¡Buenos días!', '¡Bienvenido!', '¡Vamos!'];

function faelligeVokabeln() { const t = heute(); return prog.vokabeln.filter(v => v.faellig <= t).length; }

/* Startseite ---------------------------------------------------------------------- */
function home() {
  document.title = 'Spanisch-Lernpfad Unterstufe';
  const verf = THEMEN.filter(verfuegbar);
  const fertig = verf.filter(t => done(t.id)).length;
  const emp = empfohlen();
  const fact = (n, d) => h('div', { class: 'fact' }, h('span', { class: 'n' }, n), h('span', { class: 'd' }, d));
  /* Hinweis für das iPad; in der Web-App selbst und in eingebetteten Fenstern (z. B. Teams) entfällt er. */
  if (!navigator.standalone && !matchMedia('(display-mode: standalone)').matches && window.self === window.top)
    app.append(h('p', { class: 'ipadtipp' }, h('strong', null, 'Am iPad als App: '), 'In Safari auf das Teilen-Symbol tippen und „Zum Home-Bildschirm“ wählen. Am besten gleich am Anfang, denn die App speichert deinen Lernstand getrennt von Safari.'));
  app.append(h('section', { class: 'hero' }, h('div', { class: 'hero-grid' },
    h('div', null,
      h('p', { class: 'eyebrow' }, 'Spanisch · Unterstufe · 1. und 2. Lernjahr'),
      h('h1', null, 'Dein Weg durch Spanisch'),
      h('p', { class: 'lead' }, 'Üben, hören, schreiben: Jedes Kapitel hat Erklärungen und Aufgaben, du kannst dir alles vorlesen lassen, und mit dem Vokabeltrainer übst du die Wörter jedes Kapitels.'),
      emp ? h('p', { style: 'margin-top:20px' }, h('a', { class: 'btn', href: '#/thema/' + emp.id }, 'Weiter mit: ' + emp.titel)) : null),
    h('div', { class: 'facts' },
      fact(verf.length, 'Kapitel mit Erklärung und Übungen'),
      fact(VERBEN.length, 'Verbtabellen zum Konjugieren (Präsens und weitere Zeiten), mit vosotros'),
      fact(prog.vokabeln.length, 'Vokabelkarten in Übung' + (prog.vokabeln.length ? `, ${faelligeVokabeln()} heute fällig` : ' (wähle im Trainer ein Kapitel)')),
      fact(`${fertig}`, `Kapitel geschafft (ab 70 %), ${verf.filter(t => stern(t.id)).length} mit ★`)))));

  const cA = avCfg(), gruss = (cA.name ? `¡Hola, ${cA.name} soy yo! ` : '¡Hola! ');
  app.append(begleiter(!prog.avatar ? gruss + 'Ich möchte dich durch den Lernpfad begleiten. Gestalte mich zuerst so, wie ich dir gefalle!'
      : !fertig ? gruss + 'Schön, dass du da bist.' + (emp ? ` Starte am besten mit „${emp.titel}“.` : '')
      : emp ? `Weiter so! Du hast schon ${fertig} Kapitel geschafft. Als Nächstes passt „${emp.titel}“.`
      : '¡Muy bien! Du hast alle Kapitel geschafft. Weitere folgen bald.',
    fertig && prog.avatar ? 'jubel' : null,
    h('div', { class: 'btnrow' }, h('a', { class: 'btn sec', href: '#/avatar' }, prog.avatar ? 'Avatar ändern' : 'Avatar gestalten'))));

  const kachel = (href, titel, text) => h('a', { class: 'kachel', href }, h('strong', null, titel), h('span', null, text));
  const f = faelligeVokabeln();
  app.append(h('div', { class: 'kacheln' },
    kachel('#/vokabeln', '🗂 Vokabeltrainer', prog.vokabeln.length ? (f ? `${f} Karten sind heute fällig` : 'Heute ist nichts fällig. Gut gemacht!') : 'Die Wörter jedes Kapitels sind schon da: auswählen und üben'),
    kachel('#/konjugieren', '✍ Konjugieren', 'Verbformen üben, mit Tabelle und Vorlesen'),
    kachel('#/eltern', '👨‍👩‍👦 Eltern-Modus', 'Abfragen mit Lösung, Übersetzung und Vorlesen, auch ohne Spanisch')));

  const etappeNode = nr => {
    const list = h('ol', { class: 'pfad' });
    THEMEN.filter(t => t.etappe === nr).sort((a, b) => a.nr - b.nr).forEach(t => {
      const st = status(t);
      const txt = { fertig: sterne(t.id) ? 'Geschafft ✓ ' + '★'.repeat(sterne(t.id)) : 'Geschafft ✓', bereit: 'Bereit', bald: 'Kommt bald' }[st] ||
        'Zuerst: ' + t.voraus.map(v => BY[v]).filter(v => verfuegbar(v) && !done(v.id)).map(v => v.titel).join(', ');
      list.append(h('li', { class: 'knoten st-' + st },
        h('span', { class: 'lvl', 'aria-hidden': 'true' }, t.nr),
        h('a', { href: '#/thema/' + t.id },
          h('strong', null, t.titel),
          h('span', { class: 'meta' }, t.nr === 0 ? 'Einstieg' : `Kapitel ${t.nr}`),
          t.voraus.length ? h('span', { class: 'baut' }, 'baut auf: ' + t.voraus.map(v => BY[v].titel).join(', ')) : null,
          h('span', { class: 'stat' }, txt))));
    });
    return h('section', { class: 'lane', id: 'etappe-' + nr }, h('h2', null, ETAPPEN[nr].titel), h('p', { class: 'lane-q' }, ETAPPEN[nr].frage), list, ETAPPEN[nr].bald ? h('p', { class: 'small bald' }, ETAPPEN[nr].bald) : null);
  };
  app.append(h('p', { class: 'small' }, 'Vierzehn Etappen, nach Lernzielen geordnet: Jedes Kapitel baut auf dem auf, was du schon kannst. Alle Texte und Übungen sind eigene.'),
    h('div', { class: 'lanes' }, Object.keys(ETAPPEN).flatMap(j => {
      const k = etappeNode(+j);
      return +j === 1 ? [h('h2', { class: 'jahrtitel' }, 'Erstes Lernjahr'), k]
        : ETAPPEN[j].lernjahr !== ETAPPEN[j - 1].lernjahr ? [h('h2', { class: 'jahrtitel' }, 'Zweites Lernjahr'), k] : [k];
    })));
}

/* Kapitelseite -------------------------------------------------------------------- */
function wortTabelle(karten) {
  return h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
    h('tr', null, h('th', null, 'Spanisch'), h('th', null, 'Deutsch'), h('th', { 'aria-label': 'Vorlesen' }, '🔊')),
    karten.map(k => h('tr', null, h('td', { lang: 'es' }, k[0]), h('td', null, k[1]), h('td', null, h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + k[0], onclick: () => sprich(k[0]) }, '🔊'))))));
}
function themaPage(id) {
  const t = BY[id];
  if (!t) return home();
  document.title = t.titel + ' – Spanisch-Lernpfad';
  const wrap = h('div', { class: 'b-sp' });
  const p = prog.themen[id];
  wrap.append(
    h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' },
      h('div', { class: 'badges' },
        h('span', { class: 'badge' }, t.nr === 0 ? 'Einstieg' : `Kapitel ${t.nr}`),
        h('span', { class: 'badge grau' }, `Etappe ${t.etappe}`),
        p ? h('span', { class: 'badge grau' }, `Bestes Ergebnis: ${pct(p.best)} %`) : null),
      h('h1', null, t.titel),
      h('p', { class: 'lead' }, t.kurz)));
  if (t.voraus.length) wrap.append(h('div', { class: 'abschnitt' }, h('h3', null, 'Das solltest du schon können'), h('div', { class: 'chips' }, t.voraus.map(chip))));
  if (!verfuegbar(t)) {
    wrap.append(h('div', { class: 'bald-box' }, h('strong', null, 'Dieses Kapitel ist noch in Vorbereitung. '), 'Auf der Lernlandkarte siehst du aber schon, wo es im Lernpfad steht.'));
  } else {
    t.inhalt.forEach(s => wrap.append(h('section', { class: 'abschnitt' }, h('h2', null, s.h), h('div', { html: s.html }))));
    if (t.karten && t.karten.length) wrap.append(h('section', { class: 'abschnitt' }, h('h2', null, 'Wörter und Sätze zum Anhören'),
      h('p', { class: 'small' }, 'Tippe auf 🔊 und hör zu. Sprich es laut nach, das hilft beim Merken. Mit 🐢 wird langsamer gesprochen. Stimme und Tempo stellst du unter „Vorlesen einstellen“ ein (Link unten auf jeder Seite).'), wortTabelle(t.karten),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn sec', href: '#/vokabeln/ueben?k=' + t.id }, 'Diese Wörter im Vokabeltrainer üben'))));
    if (t.merke) wrap.append(h('div', { class: 'merke' }, h('h3', null, 'Merke'), h('div', { html: t.merke })));
    if (t.fehler) wrap.append(h('div', { class: 'fehler' }, h('h3', null, 'Typischer Fehler'), h('div', { html: t.fehler })));
    const n = Math.min(RUNDE, t.pool.length);
    wrap.append(h('section', { class: 'abschnitt' }, h('h2', null, 'Jetzt bist du dran'),
      begleiter(BEGLEITER_TIPPS[hashStr(id) % BEGLEITER_TIPPS.length]),
      h('p', null, `${n} Aufgaben aus einem Vorrat von ${t.pool.length} (darunter Übersetzungen aus den Wörtern des Kapitels), jedes Mal neu gemischt. Ab 70 % hast du das Kapitel geschafft.`),
      richtungFeld(),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: '#/ueben/' + id }, p ? 'Nochmal üben' : 'Üben starten'),
        h('a', { class: 'btn sec', href: '#/eltern/abfrage?k=' + id }, 'Abfragen (Eltern-Modus)'))));
    const sp = spielHinweis(id); if (sp) wrap.append(sp);
    if (VERBEN.some(v => v.ab === t.id))
      wrap.append(h('p', null, h('a', { class: 'btn sec', href: '#/konjugieren' }, '✍ Verben aus diesem Kapitel konjugieren')));
  }
  const folge = FOLGE[id] || [];
  if (folge.length) wrap.append(h('div', { class: 'abschnitt' }, h('h3', null, 'Weiter geht’s mit'), h('div', { class: 'chips' }, folge.map(chip))));
  app.append(wrap);
}

/* Üben -------------------------------------------------------------------------------- */
async function ueben(id) {
  const t = BY[id];
  if (!verfuegbar(t)) return themaPage(id);
  await ttsWarten();
  document.title = 'Üben: ' + t.titel;
  /* Aufgaben mit Ton nur, wenn eine lokale spanische Stimme da ist */
  const vorrat = t.pool.filter(ex => !ex.audio || TTS.bereit);
  const ohneTon = vorrat.length < t.pool.length;
  const uebers = uebersetzAufgaben(t, 4);
  const tasks = shuffle(shuffle(vorrat).slice(0, Math.min(RUNDE, vorrat.length) - uebers.length).concat(uebers)).map(ex => ({ tid: id, ex }));
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/thema/' + id }, '← ' + t.titel));
  if (ohneTon) app.append(h('p', { class: 'hint-box' }, 'Auf diesem Gerät ist keine spanische Stimme installiert, deshalb fehlen die Hör-Aufgaben. Wie du eine Stimme installierst, steht unter „Vorlesen einstellen“ (Link unten auf jeder Seite).'));
  runner(tasks, res => {
    const sum = res.reduce((a, r) => a + r.s, 0), p = sum / res.length;
    const alt = (prog.themen[id] || {}).best || 0;
    const sternVor = sternSumme();
    prog.themen[id] = { best: Math.max(alt, p), versuche: ((prog.themen[id] || {}).versuche || 0) + 1, datum: new Date().toISOString().slice(0, 10) };
    saveProg();
    const neuAv = avNeu(sternVor, sternSumme());
    const spielNeu = res.every(r => r.s === 1) && spielMoeglich(t);
    if (spielNeu) spielFreischalten(id);
    const schaffe = p >= 0.7;
    const vor = t.voraus.filter(v => !done(v) && verfuegbar(BY[v]));
    const folge = FOLGE[id] || [];
    app.replaceChildren(h('div', { class: 'runner' }, head,
      h('div', { class: 'card' },
        begleiter(p >= GOLD_AB ? '¡Perfecto! 100 %, das ist ein Goldstern!' : p >= STERN_AB ? '¡Fantástico! Du hast dir einen Stern verdient.' : schaffe ? '¡Muy bien! Das Kapitel ist geschafft.' : 'Noch nicht ganz, aber du schaffst das! Lies die Regeln noch einmal und versuche es dann erneut.', p >= 0.7 ? 'jubel' : 'denk'),
        neuAv.length ? h('div', { class: 'zusatz', style: 'margin:0 0 12px' }, h('p', null, '🎁 ', h('strong', null, 'Neu für deinen Avatar: '), neuAv.join(', ') + '.'), h('div', { class: 'btnrow' }, h('a', { class: 'btn sec', href: '#/avatar' }, 'Avatar ändern'))) : null,
        h('div', { class: 'score' }, `${pct(p)} %`),
        h('p', null, h('strong', null, p >= 0.9 ? 'Ausgezeichnet!' : schaffe ? 'Gut gemacht, Kapitel geschafft!' : 'Noch nicht ganz.'),
          ` Du hast ${round2(sum)} von ${res.length} Punkten erreicht.`, p >= STERN_AB ? h('span', { class: 'stern' }, ' ' + '★'.repeat(p >= GOLD_AB ? 2 : 1)) : ''),
        h('div', { class: 'dots', 'aria-label': 'Ergebnis pro Aufgabe' }, res.map((r, k) => h('span', { class: 'dot ' + (r.s === 1 ? 'ok' : r.s > 0 ? 'part' : 'bad') }, k + 1, h('span', { class: 'sr' }, r.s === 1 ? ' richtig' : r.s > 0 ? ' teilweise' : ' falsch')))),
        spielNeu ? h('div', { class: 'zusatz', style: 'margin:0 0 12px' }, h('p', null, '🎮 ', h('strong', null, 'Lernspiel freigeschaltet! '), `Alle Aufgaben richtig: Du darfst ${SPIEL_MINUTEN} Minuten ein kleines Spiel zu diesem Thema spielen. Die Zeit startet erst, wenn du auf „Spiel starten“ drückst.`), h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/spiel/' + id }, 'Zum Lernspiel'))) : (spielMoeglich(t) ? h('p', { class: 'small' }, `🎮 Mit 100 % (alle Aufgaben richtig) schaltest du ein Lernspiel frei: ${SPIEL_MINUTEN} Minuten.`) : null),
        !schaffe && vor.length ? h('div', null, h('p', null, 'Vielleicht hilft dir zuerst:'), h('div', { class: 'chips' }, vor.map(chip))) : null,
        schaffe && folge.length ? h('div', null, h('p', null, 'Weiter geht’s mit:'), h('div', { class: 'chips' }, folge.map(chip))) : null,
        h('div', { class: 'btnrow' },
          h('a', { class: 'btn', href: '#/ueben/' + id, onclick: () => setTimeout(route, 0) }, 'Nochmal üben'),
          h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zum Kapitel'),
          h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad')))));
  }, head);
}

/* Datenschutz ------------------------------------------------------------------------- */
function datenschutzPage() {
  document.title = 'Datenschutz und Offenlegung – Spanisch-Lernpfad';
  const d = document.createElement('div');
  d.className = 'card';
  d.style.maxWidth = '760px';
  d.style.margin = '0 auto';
  d.innerHTML = `
    <h1>Datenschutz und Offenlegung</h1>
    <p><b>Kurz gesagt:</b> Es gibt keine Konten, keine Cookies, keine Werbung und kein Tracking. Was du hier lernst und eintippst, bleibt in deinem Browser.</p>
    <h2>Was auf deinem Gerät gespeichert wird</h2>
    <ul>
      <li>Dein Lernfortschritt, deine Sterne, dein Avatar und die Einstellungen zum Vorlesen, im Speicher deines Browsers (<code>localStorage</code>, Schlüssel <code>esp.v1</code>). Diese Daten verlassen dein Gerät nicht.</li>
      <li>Deine <b>Vokabelkarten</b> (geübte Kapitelwörter und selbst eingetippte) und der Stand der Wiederholung, ebenfalls nur im Browser. Wenn du sie auf ein anderes Gerät mitnehmen willst, kopierst du sie als Text und fügst sie dort ein (Vokabeltrainer, „Sichern und mitnehmen“). Es gibt keinen Abgleich über das Internet.</li>
      <li>Ein Name wird nur gespeichert, wenn du ihn selbst bei deinem Avatar einträgst (freiwillig, höchstens 14 Zeichen). Sonst fragt diese Seite nirgends nach einem Namen.</li>
      <li>Löschen kannst du alles mit „Fortschritt in diesem Browser löschen“ unten auf der Seite oder über die Browser-Einstellungen.</li>
    </ul>
    <h2>Vorlesen</h2>
    <p>Das Vorlesen benutzt die eingebaute Sprachausgabe deines Geräts (<code>speechSynthesis</code>) mit einer <b>auf dem Gerät installierten</b> spanischen Stimme. Es werden keine Texte an einen Server geschickt. Stimmen, die über das Internet arbeiten, benutzt diese Seite nicht. Es gibt <b>keine Spracherkennung und keine Aufnahme</b>: Die Seite greift nie auf das Mikrofon zu.</p>
    <h2>Hosting</h2>
    <p>Die Seite liegt bei GitHub Pages (GitHub Inc., USA, ein Unternehmen von Microsoft). Beim Aufruf verarbeitet GitHub technisch nötige Daten wie die IP-Adresse in Server-Protokollen. Mehr dazu in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>. Die Schriften sind in die Seite eingebettet, es gibt keine Anfrage an Google oder andere Dienste.</p>
    <h2>Links</h2>
    <p>Links zu anderen Seiten öffnen sich erst, wenn du sie antippst. Dort gelten die Regeln dieser Seiten.</p>
    <h2>Deine Rechte</h2>
    <p>Der Betreiber dieser Seite bekommt keine Daten von dir. Für die Server-Protokolle ist GitHub zuständig. Beschweren kannst du dich bei der <a href="https://www.dsb.gv.at/" target="_blank" rel="noopener noreferrer">Österreichischen Datenschutzbehörde</a>.</p>
    <h2>Inhalte</h2>
    <p>Alle Texte, Sätze und Übungen sind eigene, erfundene Beispiele. Sie enthalten keine Texte, Dialoge, Bilder oder Wortlisten aus Schulbüchern. Die Inhalte sind mit Unterstützung von Claude (Anthropic) entstanden und sollen von einer Spanisch-Lehrkraft fachlich geprüft werden. Fehler bitte melden.</p>
    <p>Diese Seite ist ein privates Angebot. Gliederung, Texte und Übungen sind eigene Arbeit.</p>
    <h2>Schriften</h2>
    <p>Fira Sans (The Mozilla Foundation und Telefonica S.A.) und Ubuntu (Canonical Ltd.) sind in die Seite eingebaut; dafür wird nichts von einem fremden Server geladen. Hier stehen die Lizenztexte:</p>
    <div id="lizenzen"></div>
    <h2>Offenlegung nach § 25 Mediengesetz</h2>
    <p>Medieninhaber: Mag. Harald Schmidt, ${OFFENLEGUNG_ORT}.<br>Nichtkommerzielles Lernangebot, privat erstellt (kein Angebot der Schule).</p>`;
  d.querySelector('#lizenzen').append(...LIZENZEN.map(([titel, text]) => h('details', { class: 'lizenz' }, h('summary', null, titel), h('pre', null, text))));
  app.append(d);
}
