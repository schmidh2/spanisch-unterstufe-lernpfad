/* ==========================================================================
   TEIL 10: ELTERN-MODUS (auch ohne Spanisch abfragen), Aussprache-Spickzettel, Vorlesen einstellen
   Die Karten stammen aus den Kapiteln (eigene, erfundene Wörter und Sätze) und aus den eigenen Vokabeln des Kindes.
   ========================================================================== */
const MODI = [['de', 'Ich lese Deutsch vor, mein Kind sagt es auf Spanisch'], ['es', 'Ich spiele Spanisch ab, mein Kind übersetzt'], ['gemischt', 'Gemischt']];
const kartenSchluessel = k => grundform(k.es) + '|' + grundform(k.de);

function elternKarten(ids, mitEigenen, nurSchwer) {
  const karten = [];
  ids.forEach(id => { const t = BY[id]; if (t && t.karten) t.karten.forEach(([es, de]) => karten.push({ es, de, quelle: t.titel })); });
  if (mitEigenen) prog.vokabeln.forEach(v => karten.push({ es: v.es, de: v.de, quelle: 'Eigene Vokabeln' }));
  const schwer = new Set(prog.eltern.schwer || []);
  const uniq = new Map(); karten.forEach(k => { if (!uniq.has(kartenSchluessel(k))) uniq.set(kartenSchluessel(k), k); });
  const alle = [...uniq.values()];
  return nurSchwer ? alle.filter(k => schwer.has(kartenSchluessel(k))) : alle;
}

function elternPage() {
  document.title = 'Eltern-Modus – Spanisch-Lernpfad';
  const verf = THEMEN.filter(verfuegbar);
  const gew = new Set((prog.eltern.kapitel || verf.map(t => t.id)).filter(id => BY[id] && verfuegbar(BY[id])));
  const eig = h('input', { type: 'checkbox', checked: prog.eltern.eigene !== false, id: 'e-eig' });
  const schwer = h('input', { type: 'checkbox', checked: false, id: 'e-schwer' });
  const nr = (prog.eltern.schwer || []).length;
  const modus = h('select', { id: 'e-modus', 'aria-label': 'Art der Abfrage' }, MODI.map(([v, n]) => h('option', { value: v, selected: richtungWahl() === v }, n)));
  const anzahl = h('select', { id: 'e-n', 'aria-label': 'Anzahl der Karten' }, [[10, '10 Karten'], [20, '20 Karten'], [0, 'alle Karten']].map(([v, n]) => h('option', { value: v, selected: (prog.eltern.n ?? 10) === v }, n)));
  const wahl = h('div', { class: 'checks' }, verf.map(t => {
    const cb = h('input', { type: 'checkbox', checked: gew.has(t.id), onchange: () => { if (cb.checked) gew.add(t.id); else gew.delete(t.id); } });
    return h('label', null, cb, h('span', null, `${t.nr === 0 ? 'Einstieg' : 'Kapitel ' + t.nr}: ${t.titel} `, h('span', { class: 'small' }, `(${(t.karten || []).length} Karten)`)));
  }));
  const start = () => {
    prog.eltern.kapitel = [...gew]; prog.eltern.eigene = eig.checked; prog.einst.vokRichtung = modus.value; prog.eltern.n = +anzahl.value; saveProg();
    location.hash = '#/eltern/abfrage?k=' + [...gew].join(',') + '&eig=' + (eig.checked ? 1 : 0) + '&m=' + modus.value + '&n=' + anzahl.value + (schwer.checked ? '&schwer=1' : '');
  };
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Eltern-Modus'),
      h('p', { class: 'lead' }, 'Abfragen ohne Spanisch zu können: Die Seite zeigt dir die Lösung, die deutsche Übersetzung und liest das Spanische vor. Du musst nichts Spanisches selbst aussprechen.')),
    h('section', { class: 'card' }, h('h2', null, 'So geht’s'),
      h('ol', null,
        h('li', null, 'Du wählst, was abgefragt wird, und startest.'),
        h('li', null, 'Du liest das Deutsche vor oder spielst das Spanische mit 🔊 ab. Dein Kind antwortet laut oder schreibt auf.'),
        h('li', null, 'Mit „Lösung zeigen“ siehst du die richtige Antwort und kannst sie dir vorlesen lassen. Danach tippst du auf „Gewusst“ oder „Nochmal“.'),
        h('li', null, 'Nicht gewusste Karten kommen am Ende der Runde noch einmal und werden für später gemerkt.')),
      h('p', { class: 'small' }, 'Keine Spracherkennung, keine Aufnahme: Ob die Aussprache stimmt, entscheidest du nach dem Anhören. Was dein Kind nicht wusste, wird nur in diesem Browser gespeichert.')),
    h('section', { class: 'card' }, h('h2', null, 'Abfrage zusammenstellen'),
      h('div', { class: 'field' }, h('label', { for: 'e-modus' }, 'Art der Abfrage'), modus),
      h('fieldset', { class: 'field' }, h('legend', null, 'Kapitel'), wahl),
      h('div', { class: 'checks' }, h('label', null, eig, h('span', null, `Auch die eigenen Vokabeln meines Kindes (${prog.vokabeln.length} Karten)`)),
        h('label', null, schwer, h('span', null, `Nur Karten, die zuletzt nicht gewusst wurden (${nr})`))),
      h('div', { class: 'field' }, h('label', { for: 'e-n' }, 'Wie viele?'), anzahl),
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: start }, 'Abfrage starten'))),
    h('section', { class: 'card' }, h('h2', null, 'Weitere Hilfen'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn sec', href: '#/eltern/aussprache' }, 'Aussprache-Spickzettel'),
        h('a', { class: 'btn sec', href: '#/vorlesen' }, 'Vorlesen einstellen (Stimme, Tempo)'))),
    h('section', { class: 'card' }, h('h2', null, 'Was lernt mein Kind gerade?'),
      h('p', { class: 'small' }, 'Kurz erklärt, worum es in jedem Kapitel geht und worauf du achten kannst.'),
      verf.map(t => h('details', { class: 'eltern-det' }, h('summary', null, h('strong', null, `${t.nr === 0 ? 'Einstieg' : 'Kapitel ' + t.nr}: ${t.titel}`)),
        h('p', null, t.kurz), t.eltern ? h('div', { html: t.eltern }) : null, h('p', null, h('a', { href: '#/thema/' + t.id }, 'Zum Kapitel'))))));
}

function elternAbfrage(q) {
  document.title = 'Abfragen – Spanisch-Lernpfad';
  const ids = (q.get('k') || '').split(',').filter(id => BY[id] && verfuegbar(BY[id]));
  const modus = q.get('m') || richtungWahl();
  let n = +(q.get('n') || 10);
  let alle = elternKarten(ids, q.get('eig') !== '0', q.get('schwer') === '1');
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Eltern-Modus'));
  if (!alle.length) {
    app.append(head, h('div', { class: 'card' }, h('p', null, q.get('schwer') === '1' ? 'Es gibt noch keine Karten, die nicht gewusst wurden. Starte zuerst eine normale Abfrage.' : 'Für diese Auswahl gibt es keine Karten.'), h('a', { class: 'btn', href: '#/eltern' }, 'Auswahl ändern')));
    return;
  }
  alle = shuffle(alle);
  if (n > 0) alle = alle.slice(0, n);
  const queue = alle.map(k => ({ k, retry: false }));
  const summe = queue.length, gewusst = [], nochmal = [];
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const schwerSet = new Set(prog.eltern.schwer || []);
  function fertig() {
    prog.eltern.schwer = [...schwerSet]; saveProg();
    wrap.replaceChildren(head, h('div', { class: 'card' },
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${gewusst.length} gewusst · ✗ ${nochmal.length} nicht gewusst (von ${summe} Karten).`),
      nochmal.length ? h('div', null, h('p', null, 'Das sollte dein Kind noch einmal anschauen:'),
        h('ul', null, nochmal.map(k => h('li', null, h('span', { lang: 'es' }, k.es), ' = ' + k.de, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + k.es, onclick: () => sprich(k.es) }, '🔊'))))) : h('p', null, '¡Muy bien! Alles gewusst.'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: location.hash, onclick: () => setTimeout(route, 0) }, 'Noch eine Runde'),
        h('a', { class: 'btn sec', href: '#/eltern' }, 'Auswahl ändern'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const { k, retry } = queue[i];
    const richtung = modus === 'gemischt' ? (Math.random() < 0.5 ? 'de' : 'es') : modus;       /* Sprache der Frage */
    const frageDe = richtung === 'de';
    let offen = false;
    const loes = h('div', { class: 'loesung', hidden: true, 'aria-live': 'polite' },
      h('p', { class: 'gross', lang: 'es' }, k.es), h('p', null, 'Deutsch: ', h('strong', null, k.de)), h('p', null, sprechKnoepfe(k.es)));
    const urteil = h('div', { class: 'btnrow', hidden: true },
      h('button', { type: 'button', class: 'btn ok', onclick: () => { schwerSet.delete(kartenSchluessel(k)); if (!retry) gewusst.push(k); i++; step(); } }, '✓ Gewusst'),
      h('button', { type: 'button', class: 'btn sec nok', onclick: () => {
        schwerSet.add(kartenSchluessel(k));
        if (!retry) { nochmal.push(k); queue.push({ k, retry: true }); }
        i++; step();
      } }, '✗ Nochmal'));
    const zeigen = h('button', { type: 'button', class: 'btn', onclick: () => {
      loes.hidden = false; urteil.hidden = false; zeigen.hidden = true; offen = true;
      sprich(k.es);
    } }, 'Lösung zeigen');
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Karte ${Math.min(i + 1, queue.length)} von ${queue.length}`), retry ? h('span', { class: 'small' }, 'noch einmal') : h('span', { class: 'small' }, k.quelle)),
      h('div', { class: 'bar' }, h('span', { style: `width:${(i / queue.length) * 100}%` })),
      h('div', { class: 'ex karte-el' },
        frageDe
          ? [h('p', { class: 'ex-frage' }, 'Lies das laut vor. Dein Kind sagt es auf Spanisch:'), h('p', { class: 'vok-frage' }, k.de)]
          : [h('p', { class: 'ex-frage' }, 'Spiel das Spanische ab. Dein Kind sagt, was es auf Deutsch heißt:'), h('p', null, sprechKnoepfe(k.es))],
        loes),
      h('div', { class: 'btnrow' }, zeigen), urteil);
  }
  step();
}

/* Aussprache-Spickzettel (Spanien) --------------------------------------------------------------- */
const AUSSPRACHE = [
  ['h', 'bleibt stumm', 'hola'],
  ['j, g vor e/i', 'wie das „ch“ in „Bach“ (kratzig)', 'jamón, gente'],
  ['g vor a/o/u', 'wie deutsches „g“', 'gato'],
  ['gu vor e/i', 'wie „g“, das u bleibt stumm', 'guitarra'],
  ['güe, güi', 'hier wird das u gesprochen', 'pingüino'],
  ['qu', 'wie „k“, das u bleibt stumm', 'queso'],
  ['c vor a/o/u', 'wie „k“', 'casa'],
  ['c vor e/i, z', 'in Spanien wie englisches „th“ (Zungenspitze zwischen den Zähnen)', 'cena, zapato'],
  ['ll', 'ähnlich wie „j“ in „Jahr“ (oder „lj“)', 'llamar'],
  ['ñ', 'wie „nj“ in „Champagner“', 'año'],
  ['v', 'wie „b“ (kein deutsches „w“)', 'vivir'],
  ['r am Wortanfang, rr', 'kräftig gerolltes r', 'rojo, perro'],
  ['ch', 'wie „tsch“', 'chocolate'],
  ['y als Konsonant', 'wie „j“', 'yo'],
  ['s', 'immer scharf wie in „Haus“, nie summend', 'mesa'],
  ['x', 'wie „ks“', 'taxi']
];
function ausspracheSeite() {
  document.title = 'Aussprache-Spickzettel – Spanisch-Lernpfad';
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Eltern-Modus')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Aussprache-Spickzettel'),
      h('p', { class: 'lead' }, 'Spanisch wird (fast) so gesprochen, wie es geschrieben ist. Das hier gilt für das Spanisch aus Spanien. Mit 🔊 hörst du jedes Beispiel.')),
    h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
      h('tr', null, h('th', null, 'Buchstabe'), h('th', null, 'Klingt wie'), h('th', null, 'Beispiel')),
      AUSSPRACHE.map(([b, k, bsp]) => h('tr', null, h('td', { lang: 'es' }, b), h('td', null, k),
        h('td', { lang: 'es' }, bsp.split(', ').flatMap((w, ix) => [ix ? ', ' : '', w, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + w, onclick: () => sprich(w) }, '🔊')])))))),
    h('section', { class: 'card' }, h('h2', null, 'Vokale und Betonung'),
      h('ul', { html: [
        `Die Vokale ${E('a e i o u')} klingen immer klar und kurz, nie verschliffen.`,
        `Endet ein Wort auf einen Vokal, auf ${E('n')} oder ${E('s')}, wird die vorletzte Silbe betont: ${V('casa')}, ${V('hablan')}.`,
        `Endet es auf einen anderen Buchstaben, wird die letzte Silbe betont: ${V('hablar')}, ${V('ciudad')}.`,
        `Ein Akzent zeigt die Ausnahme: ${V('café')}, ${V('canción')}. Die betonte Silbe trägt den Akzent.`,
        `Fragen und Ausrufe beginnen mit einem umgedrehten Zeichen: ${E('¿Cómo estás?')} ${E('¡Hola!')}`
      ].map(x => `<li>${x}</li>`).join('') })));
}

/* Vorlesen einstellen ------------------------------------------------------------------------------ */
async function vorlesenPage() {
  document.title = 'Vorlesen einstellen – Spanisch-Lernpfad';
  await ttsWarten(1200);
  const test = 'Hola, me llamo Pablo. ¿Cómo te llamas?';
  const wrap = h('div');
  const lang = h('input', { type: 'checkbox', id: 'v-lang', checked: !!prog.einst.langsam, onchange: e => { prog.einst.langsam = e.target.checked; saveProg(); } });
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Vorlesen einstellen'),
      h('p', { class: 'lead' }, 'Das Vorlesen läuft ganz auf diesem Gerät. Dafür braucht es eine installierte spanische Stimme (am besten für Spanien, „es-ES“).')));
  if (!hatSynth) wrap.append(h('div', { class: 'bald-box' }, 'Dieser Browser kann nicht vorlesen. Probiere Safari am iPad oder einen aktuellen Browser am Computer.'));
  else if (!TTS.bereit) wrap.append(h('div', { class: 'bald-box' }, h('strong', null, 'Keine spanische Stimme gefunden. '),
    TTS.fremde ? `Es gibt ${TTS.fremde} spanische Online-Stimme(n), die diese Seite aus Datenschutzgründen nicht benutzt. ` : '',
    'So installierst du eine: iPad oder iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch → eine Stimme laden. Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → Stimmen verwalten → Spanisch. Danach diese Seite neu laden.'));
  else {
    const v = gewaehlteStimme();
    const sel = h('select', { id: 'v-sel', 'aria-label': 'Stimme', onchange: e => { prog.einst.stimme = e.target.value; saveProg(); } },
      TTS.stimmen.map(s => h('option', { value: s.voiceURI, selected: s === v }, `${s.name} (${s.lang})`)));
    wrap.append(h('section', { class: 'card' }, h('h2', null, 'Stimme'),
      h('div', { class: 'field' }, h('label', { for: 'v-sel' }, 'Spanische Stimme auf diesem Gerät'), sel),
      TTS.stimmen.some(s => spLang(s) === 'es-es') ? null : h('p', { class: 'small' }, 'Tipp: Eine Stimme für Spanien (es-ES) passt am besten zur Aussprache auf dieser Seite. Du kannst eine nachladen (siehe oben).'),
      h('div', { class: 'checks' }, h('label', null, lang, h('span', null, 'Immer langsam sprechen'))),
      h('p', null, sprechKnoepfe(test)),
      h('p', { class: 'small' }, TTS.fremde ? `Nicht benutzt: ${TTS.fremde} Online-Stimme(n) (Datenschutz).` : 'Es werden nur Stimmen benutzt, die auf dem Gerät installiert sind.')));
  }
  wrap.append(h('p', { class: 'small' }, 'Hörst du nichts? Am iPad: Lautstärke prüfen und den Stummschalter (oder im Kontrollzentrum die Stummschaltung) ausschalten. Das Vorlesen braucht kein Internet.'),
    h('p', null, h('a', { class: 'btn sec', href: '#/eltern' }, 'Zum Eltern-Modus')));
  app.append(wrap);
}
