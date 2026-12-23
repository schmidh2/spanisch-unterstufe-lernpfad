/* ==========================================================================
   TEIL 8: VOKABELTRAINER mit Wiederholung in Abständen (Leitner-Fächer)
   Karten aus den Kapiteln, dazu eigene, selbst eingetippte Wörter. Gespeichert wird nur im localStorage (prog.vokabeln).
   Karte: { id, es, de, lekt, box (0–5), faellig (Tag, siehe heute()), ok, fa }
   ========================================================================== */
const INTERVALL = [0, 1, 3, 7, 14, 30];                 /* Tage bis zur nächsten Wiederholung je Fach */
const FACH_NAMEN = ['neu', '1 Tag', '3 Tage', '1 Woche', '2 Wochen', '1 Monat'];
const vokSchluessel = v => grundform(v.es) + '|' + grundform(v.de);
function vokId() { return 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function vokHinzu(es, de, lekt) {
  es = String(es).trim(); de = String(de).trim(); lekt = String(lekt || '').trim().slice(0, 24);
  if (!es || !de) return 'leer';
  const neu = { id: vokId(), es: es.slice(0, 80), de: de.slice(0, 120), lekt, box: 0, faellig: heute(), ok: 0, fa: 0 };
  if (prog.vokabeln.some(v => vokSchluessel(v) === vokSchluessel(neu))) return 'doppelt';
  prog.vokabeln.push(neu); saveProg();
  return 'ok';
}
/* Mehrere Zeilen „spanisch = deutsch“ (auch mit Tab, Semikolon oder Gedankenstrich); optional „ | Gruppe“ am Ende */
function vokMehrere(text) {
  let neu = 0, doppelt = 0, fehler = 0;
  for (const zeile of String(text).split(/\r?\n/)) {
    if (!zeile.trim()) continue;
    const [kern, lekt] = zeile.split(/\s*\|\s*/);
    const m = /^(.+?)\s*(?:=|\t|;|\s[–—-]\s)\s*(.+)$/.exec(kern.trim());
    if (!m) { fehler++; continue; }
    const r = vokHinzu(m[1], m[2], lekt);
    if (r === 'ok') neu++; else if (r === 'doppelt') doppelt++; else fehler++;
  }
  return { neu, doppelt, fehler };
}
const vokExport = () => 'ESPV1:' + JSON.stringify(prog.vokabeln.map(v => ({ es: v.es, de: v.de, l: v.lekt, b: v.box, f: v.faellig - heute(), o: v.ok, x: v.fa })));
function vokImport(text) {
  text = String(text).trim();
  if (!text.startsWith('ESPV1:')) return vokMehrere(text);
  let arr; try { arr = JSON.parse(text.slice(6)); } catch (e) { return { neu: 0, doppelt: 0, fehler: 1 }; }
  if (!Array.isArray(arr)) return { neu: 0, doppelt: 0, fehler: 1 };
  let neu = 0, doppelt = 0, fehler = 0;
  for (const o of arr) {
    if (!o || typeof o.es !== 'string' || typeof o.de !== 'string') { fehler++; continue; }
    const r = vokHinzu(o.es, o.de, o.l);
    if (r === 'ok') {
      const v = prog.vokabeln[prog.vokabeln.length - 1];
      v.box = Math.min(5, Math.max(0, +o.b || 0)); v.faellig = heute() + Math.round(+o.f || 0); v.ok = +o.o || 0; v.fa = +o.x || 0;
      neu++;
    } else if (r === 'doppelt') doppelt++; else fehler++;
  }
  saveProg();
  return { neu, doppelt, fehler };
}
const meldeImport = r => `${r.neu} neu${r.doppelt ? `, ${r.doppelt} schon vorhanden` : ''}${r.fehler ? `, ${r.fehler} Zeile(n) nicht verstanden (Form: spanisch = deutsch)` : ''}.`;

/* Kapitelwortschatz: die Abfragekarten der Kapitel stehen fertig bereit. In die Karteikästen kommt eine Karte erst, wenn sie beantwortet wurde. */
const lektName = th => `Etappe ${th.etappe}`;
const lektTitel = th => th.titel;
function kapitelKarten(th) {
  const da = new Map(prog.vokabeln.map(v => [vokSchluessel(v), v])), gesehen = new Set(), out = [];
  for (const [es, de] of kartenEinzeln(th.karten)) {
    const s = vokSchluessel({ es, de });
    if (gesehen.has(s)) continue;
    gesehen.add(s);
    const alt = da.get(s);
    if (alt && /^Lektion \d+$/.test(alt.lekt)) alt.lekt = lektName(th);   /* frühere Gruppennamen auffrischen */
    out.push(alt || { id: vokId(), es, de, lekt: lektName(th), box: 0, faellig: heute(), ok: 0, fa: 0 });
  }
  return out;
}

function vokabelnPage() {
  document.title = 'Vokabeltrainer – Spanisch-Lernpfad';
  const wrap = h('div', { class: 'voks' });
  const status = h('div'), liste = h('div'), msg = h('p', { class: 'hint', 'aria-live': 'polite' });
  const kapitelListe = h('div'), offen = new Set([prog.einst.vokGruppe]);
  function zeichneKapitel() {
    const gruppen = Object.keys(ETAPPEN).map(j => [j, THEMEN.filter(th => String(th.etappe) === j && verfuegbar(th) && th.karten && th.karten.length)]).filter(g => g[1].length);
    kapitelListe.replaceChildren(h('section', { class: 'card' }, h('h2', null, 'Wortschatz aus den Kapiteln'),
      h('p', { class: 'small' }, 'Die wichtigsten Wörter und Sätze jedes Kapitels sind schon da. Öffne eine Etappe und tippe auf „Üben“. Was du beantwortet hast, wandert in deine Karteikästen und kommt zur Wiederholung wieder.'),
      gruppen.map(([j, themen]) => h('details', { class: 'vok-lekt', open: offen.has(j), ontoggle: e => { if (e.target.open) { offen.add(j); prog.einst.vokGruppe = j; saveProg(); } else offen.delete(j); } },
        h('summary', null, ETAPPEN[j].titel),
        h('ul', null, themen.map(th => {
          const karten = kapitelKarten(th), geuebt = karten.filter(v => prog.vokabeln.includes(v)).length;
          return h('li', null,
            h('div', null, h('a', { href: '#/thema/' + th.id }, lektTitel(th)), h('span', { class: 'small' }, karten.length + ' Karten' + (geuebt ? ', ' + geuebt + ' schon geübt' : ''))),
            h('a', { class: 'btn klein', href: '#/vokabeln/ueben?k=' + th.id, 'aria-label': 'Üben: ' + th.titel }, 'Üben'));
        }))))));
  }
  function zeichneStatus() {
    zeichneKapitel();
    const t = heute(), faellig = prog.vokabeln.filter(v => v.faellig <= t).length;
    const faecher = FACH_NAMEN.map((n, i) => prog.vokabeln.filter(v => v.box === i).length);
    const max = Math.max(1, ...faecher);
    status.replaceChildren(h('div', { class: 'card' },
      h('h2', null, 'Dein Stand'),
      h('p', null, prog.vokabeln.length ? h('span', null, h('strong', null, String(prog.vokabeln.length)), ' Karten, ', h('strong', null, String(faellig)), ' davon heute fällig.') : 'Du hast noch nichts geübt. Wähle unten ein Kapitel und tippe auf „Üben“.'),
      prog.vokabeln.length ? h('div', { class: 'faecher', role: 'img', 'aria-label': 'Karten pro Fach: ' + faecher.map((n, i) => FACH_NAMEN[i] + ' ' + n).join(', ') }, faecher.map((n, i) =>
        h('div', { class: 'fach' }, h('span', { class: 'fach-n' }, String(n)), h('span', { class: 'fach-bar', style: `height:${Math.round(10 + 50 * n / max)}px` }), h('span', { class: 'fach-t' }, FACH_NAMEN[i])))) : null,
      h('div', { class: 'btnrow' },
        prog.vokabeln.length ? h('a', { class: 'btn', href: '#/vokabeln/ueben' }, faellig ? `Üben (${faellig} fällig)` : 'Heute nichts fällig – trotzdem üben') : null),
      h('p', { class: 'small' }, 'So funktioniert es: Richtig beantwortete Karten kommen nach 1, 3, 7, 14 und 30 Tagen wieder. Eine falsche Karte kommt gleich wieder und beginnt von vorn. Kurze Runden an vielen Tagen sind besser als eine lange Runde.'),
      prog.vokabeln.length ? h('div', { class: 'optionen' },
        h('label', null, 'Abfragerichtung: ',
          h('select', { onchange: e => { prog.einst.vokRichtung = e.target.value; saveProg(); } },
            [['gemischt', 'gemischt'], ['es', 'Spanisch → Deutsch'], ['de', 'Deutsch → Spanisch']].map(([v, n]) => h('option', { value: v, selected: (prog.einst.vokRichtung || 'gemischt') === v }, n))))) : null));
  }
  const filter = h('input', { type: 'search', placeholder: 'Karten suchen …', 'aria-label': 'Karten suchen', oninput: () => zeichneListe() });
  function zeichneListe() {
    const q = grundform(filter.value || '');
    const zeilen = prog.vokabeln.filter(v => !q || grundform(v.es + ' ' + v.de + ' ' + v.lekt).includes(q));
    liste.replaceChildren(prog.vokabeln.length ? h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
      h('tr', null, h('th', null, 'Spanisch'), h('th', null, 'Deutsch'), h('th', null, 'Gruppe'), h('th', null, 'Fach'), h('th', null, 'Aktion')),
      zeilen.map(v => zeile(v)))) : null);
  }
  function zeile(v) {
    const tr = h('tr', null);
    const normal = () => {
      tr.replaceChildren(h('td', { lang: 'es' }, v.es, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + v.es, onclick: () => sprich(v.es) }, '🔊')),
        h('td', null, v.de), h('td', null, v.lekt), h('td', null, FACH_NAMEN[v.box]),
        h('td', { class: 'aktion' },
          h('button', { type: 'button', class: 'btn sec klein', 'aria-label': 'Ändern: ' + v.es, onclick: bearbeiten }, '✎'),
          h('button', { type: 'button', class: 'btn sec klein', 'aria-label': 'Löschen: ' + v.es, onclick: () => {
            prog.vokabeln = prog.vokabeln.filter(x => x !== v); saveProg(); zeichneStatus(); zeichneListe();
          } }, '✕')));
    };
    const bearbeiten = () => {
      const ie = h('input', { type: 'text', value: v.es, lang: 'es', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Spanisch' });
      const id_ = h('input', { type: 'text', value: v.de, 'aria-label': 'Deutsch' });
      const il = h('input', { type: 'text', value: v.lekt, size: 6, 'aria-label': 'Gruppe' });
      tr.replaceChildren(h('td', null, ie, sonderleiste(ie)), h('td', null, id_), h('td', null, il), h('td', null),
        h('td', { class: 'aktion' },
          h('button', { type: 'button', class: 'btn klein', onclick: () => {
            if (ie.value.trim() && id_.value.trim()) { v.es = ie.value.trim(); v.de = id_.value.trim(); v.lekt = il.value.trim().slice(0, 24); saveProg(); }
            normal();
          } }, 'OK'),
          h('button', { type: 'button', class: 'btn sec klein', onclick: normal }, 'Abbrechen')));
    };
    normal();
    return tr;
  }
  /* Neue Karte */
  const fe = esFeld({ label: 'Spanisches Wort', klasse: 'gap breit', size: 22 }), fd = h('input', { type: 'text', class: 'gap breit', 'aria-label': 'Deutsche Übersetzung', autocomplete: 'off', size: 22 });
  const fl = h('input', { type: 'text', class: 'gap kurz', 'aria-label': 'Gruppe (freiwillig)', placeholder: 'z. B. Tiere', maxlength: 24, size: 6, autocomplete: 'off' });
  const hinzu = () => {
    const r = vokHinzu(fe.inp.value, fd.value, fl.value);
    msg.textContent = r === 'ok' ? '✓ Gespeichert.' : r === 'doppelt' ? 'Diese Karte hast du schon.' : 'Bitte beides eintragen: Spanisch und Deutsch.';
    if (r === 'ok') { fe.inp.value = ''; fd.value = ''; fe.inp.focus(); }
    zeichneStatus(); zeichneListe();
  };
  fd.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); hinzu(); } });
  fe.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); fd.focus(); } });
  const neuKarte = h('section', { class: 'card' }, h('h2', null, 'Eigene Karte dazutippen'),
    h('p', { class: 'small' }, 'Tippe ein Wort oder einen kurzen Satz aus dem Unterricht ein. Bei Nomen am besten mit Artikel: „la casa“.'),
    h('div', { class: 'field' }, h('label', null, 'Spanisch'), fe.inp, fe.leiste),
    h('div', { class: 'field' }, h('label', null, 'Deutsch (mehrere Bedeutungen mit / trennen)'), fd),
    h('div', { class: 'field' }, h('label', null, 'Gruppe (freiwillig)'), fl),
    h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: hinzu }, 'Karte speichern')), msg);
  /* Mehrere auf einmal */
  const ta = h('textarea', { class: 'vok-ta', rows: 5, 'aria-label': 'Mehrere Karten', spellcheck: 'false', autocapitalize: 'off', placeholder: 'la casa = das Haus\nel perro = der Hund\nhola = hallo | Grüße' });
  const meldMehr = h('p', { class: 'hint', 'aria-live': 'polite' });
  const mehrere = h('details', { class: 'card' }, h('summary', null, h('strong', null, 'Mehrere Karten auf einmal eintippen')),
    h('p', { class: 'small' }, 'Eine Karte pro Zeile: Spanisch = Deutsch. Eine Gruppe kannst du hinten mit | anhängen.'), ta,
    h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => { const r = vokMehrere(ta.value); meldMehr.textContent = meldeImport(r); if (r.neu) ta.value = ''; zeichneStatus(); zeichneListe(); } }, 'Alle speichern')), meldMehr);
  /* Sichern und mitnehmen */
  const sich = h('textarea', { class: 'vok-ta', rows: 4, 'aria-label': 'Sicherung oder Einfügen', spellcheck: 'false', placeholder: 'Hier den Text einer Sicherung einfügen (beginnt mit ESPV1:)' });
  const meldSich = h('p', { class: 'hint', 'aria-live': 'polite' });
  const sichern = h('details', { class: 'card' }, h('summary', null, h('strong', null, 'Sichern und auf ein anderes Gerät mitnehmen')),
    h('p', { class: 'small' }, 'Die Karten liegen nur in diesem Browser. Mit „Sicherung erzeugen“ bekommst du einen Text, den du an dich schickst und am anderen Gerät hier einfügst. Dabei geht nichts ins Internet, solange du den Text nicht selbst verschickst.'),
    h('div', { class: 'btnrow' },
      h('button', { type: 'button', class: 'btn sec', onclick: e => { sich.value = vokExport(); sich.select(); copyText(sich.value, e.currentTarget); } }, 'Sicherung erzeugen und kopieren'),
      h('button', { type: 'button', class: 'btn', onclick: () => { const r = vokImport(sich.value); meldSich.textContent = meldeImport(r); zeichneStatus(); zeichneListe(); } }, 'Text einlesen')),
    sich, meldSich);
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Vokabeltrainer'),
      h('p', { class: 'lead' }, 'Die Wörter deiner Kapitel, geübt genau dann, wenn du sie fast vergessen hättest.')),
    status, kapitelListe, neuKarte, mehrere,
    h('section', { class: 'card' }, h('h2', null, 'Deine Karten'), h('div', { class: 'field' }, h('label', null, 'Suchen'), filter), liste),
    sichern,
    speichernOk ? null : h('p', { class: 'hint' }, 'Achtung: Dieser Browser erlaubt kein Speichern (privater Modus?). Die Karten gehen beim Schließen verloren.'));
  app.append(wrap);
  zeichneStatus(); zeichneListe();
}

/* Üben ------------------------------------------------------------------------------- */
function vokBewerten(v, eingabe, richtung) {
  const sprache = richtung === 'es' ? 'de' : 'es';                     /* richtung = Sprache der Frage */
  const loesungen = alternativen(sprache === 'es' ? v.es : v.de, sprache);
  return pruefeAntwort(eingabe, loesungen, false, sprache === 'de');
}
async function vokUeben(q) {
  document.title = 'Vokabeln üben – Spanisch-Lernpfad';
  await ttsWarten(600);
  const t = heute();
  const thema = BY[q.get('k')] && BY[q.get('k')].karten ? BY[q.get('k')] : null;
  let kandidaten = prog.vokabeln.filter(v => v.faellig <= t).sort((a, b) => a.faellig - b.faellig || a.box - b.box);
  const alle = q.get('alle') === '1' || !kandidaten.length;
  if (alle) kandidaten = shuffle(prog.vokabeln);
  if (thema) {                                   /* ein Kapitel: erst Fälliges, dann Neues, dann der Rest */
    const rang = v => !prog.vokabeln.includes(v) ? 1 : v.faellig <= t ? 0 : 2;
    kandidaten = kapitelKarten(thema).sort((a, b) => rang(a) - rang(b) || a.box - b.box);
  }
  const n = alle && !thema ? 10 : 15;
  const queue = shuffle(kandidaten.slice(0, n)).map(v => ({ v, retry: false }));
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/vokabeln' }, '← Vokabeltrainer'));
  if (!queue.length) { app.append(head, h('p', null, 'Du hast noch keine Karten.'), h('a', { class: 'btn', href: '#/vokabeln' }, 'Kapitel auswählen')); return; }
  const stat = { richtig: 0, fast: 0, falsch: 0 }, summe = queue.length;
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const wahl = prog.einst.vokRichtung || 'gemischt';
  function fertig() {
    saveProg();
    const faellig = prog.vokabeln.filter(v => v.faellig <= heute()).length;
    const neue = thema ? kapitelKarten(thema).filter(v => !prog.vokabeln.includes(v)).length : 0;
    wrap.replaceChildren(head, h('div', { class: 'card' },
      begleiter(stat.falsch === 0 ? '¡Muy bien! Alles gewusst oder fast.' : 'Gut gemacht! Die schwierigen Karten kommen bald wieder, dann sitzen sie.', stat.falsch === 0 ? 'jubel' : null),
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${stat.richtig} richtig · ≈ ${stat.fast} fast richtig · ✗ ${stat.falsch} nicht gewusst (von ${summe} Karten).`),
      h('p', null, thema ? (neue ? (neue === 1 ? 'In diesem Kapitel wartet noch eine neue Karte.' : `In diesem Kapitel warten noch ${neue} neue Karten.`) : 'Du hast alle Karten dieses Kapitels schon geübt.') : faellig ? `Heute sind noch ${faellig} Karten fällig.` : 'Für heute ist nichts mehr fällig.'),
      h('div', { class: 'btnrow' },
        thema || faellig ? h('a', { class: 'btn', href: '#/vokabeln/ueben' + (thema ? '?k=' + thema.id : ''), onclick: () => setTimeout(route, 0) }, thema ? 'Weiter mit diesem Kapitel' : 'Noch eine Runde') : null,
        h('a', { class: 'btn sec', href: '#/vokabeln' }, 'Zum Vokabeltrainer'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const k = queue[i], v = k.v;
    const richtung = /[+=→]/.test(v.es) ? 'es' : wahl === 'gemischt' ? (Math.random() < 0.5 ? 'es' : 'de') : wahl;      /* Sprache der Frage */
    const frageEs = richtung === 'es';
    const f = esFeld({ label: frageEs ? 'Deutsche Übersetzung' : 'Spanisch', klasse: 'gap breit', size: 22, lang: frageEs ? 'de' : 'es' });
    const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    const vgl = h('div');
    let geprueft = false, zweite = false;
    const weiter = () => { i++; step(); };
    function auswerten(wusste) {
      if (geprueft) return weiter();
      if (wusste === undefined && !f.inp.value.trim())   /* „Weiß ich nicht“ braucht keine Eingabe */ { hint.textContent = 'Tippe deine Antwort ein (oder wähle „Weiß ich nicht“).'; return; }
      let r = wusste === false ? { stufe: 'falsch', soll: frageEs ? v.de : v.es } : vokBewerten(v, f.inp.value, richtung);
      const sprache = frageEs ? 'de' : 'es', gesucht = frageEs ? v.de : v.es;
      if (wusste !== false && r.stufe === 'falsch' && istSynonym(f.inp.value, gesucht, frageEs ? v.es : v.de, sprache,
        THEMEN.flatMap(th => kartenEinzeln(th.karten)).concat(prog.vokabeln.map(x => [x.es, x.de])))) {
        if (!zweite) {                                    /* gleichbedeutend: nicht werten, noch ein Versuch mit kleinem Tipp */
          zweite = true;
          const kern = alternativen(gesucht, sprache)[0].replace(OHNE_ARTIKEL, ''), n = kern.split(/\s+/).length;
          fb.className = 'feedback part';
          fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, 'denk', true)),
            h('strong', null, '≈ Auch richtig! '), `„${f.inp.value.trim()}“ passt von der Bedeutung. Gesucht ist hier aber ein anderes Wort. Tipp: ${n === 1 ? 'ein Wort' : n + ' Wörter'}, beginnt mit „${kern[0]}“. Du hast eine zweite Chance.`);
          hint.textContent = '';
          f.inp.value = ''; f.inp.focus();
          return;
        }
        r = { stufe: 'fast', soll: gesucht, was: 'synonym' };
      }
      geprueft = true;
      if (!prog.vokabeln.includes(v)) prog.vokabeln.push(v);
      f.inp.disabled = true; f.leiste.sperren();
      f.inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const soll = frageEs ? v.de : v.es;
      if (!k.retry) {
        if (r.stufe === 'richtig') { v.box = Math.min(5, v.box + 1); v.faellig = heute() + INTERVALL[v.box]; v.ok++; stat.richtig++; }
        else if (r.stufe === 'fast') { v.faellig = heute() + 1; v.ok++; stat.fast++; }
        else { v.box = 0; v.faellig = heute(); v.fa++; stat.falsch++; queue.push({ v, retry: true }); }
      } else if (r.stufe !== 'falsch') v.faellig = heute() + 1;
      else queue.push({ v, retry: true });
      saveProg();
      fb.className = 'feedback ' + (r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, r.stufe === 'richtig' ? 'jubel' : r.stufe === 'falsch' ? 'trost' : 'denk', true)),
        h('strong', null, r.stufe === 'richtig' ? '✓ Richtig! ' : r.stufe === 'fast' ? '≈ Fast richtig. ' : '✗ Nicht gewusst. '),
        r.was === 'synonym' ? 'Deine Antwort passt von der Bedeutung, gesucht war aber ein anderes Wort. ' : r.stufe === 'fast' ? fastHinweis(r) : '', h('span', { lang: frageEs ? 'de' : 'es' }, 'Lösung: ', h('strong', null, soll), /[.!?…]$/.test(soll) ? ' ' : '. '),
        h('span', { class: 'small' }, `Dieses Wort: ${v.es} = ${v.de}`), ' ', sprechKnoepfe(v.es, true));
      const marken = wusste === false || r.was === 'synonym' ? null : vergleichNode(f.inp.value, [soll, ...alternativen(soll, frageEs ? 'de' : 'es')], false, r.stufe, frageEs ? 'de' : 'es');
      if (marken) vgl.replaceChildren(marken);
      btnPruefen.textContent = i + 1 >= queue.length ? 'Fertig' : 'Weiter';
      btnPruefen.focus();
    }
    const btnPruefen = h('button', { type: 'button', class: 'btn', onclick: () => auswerten() }, 'Prüfen');
    const btnWeissNicht = h('button', { type: 'button', class: 'btn sec', onclick: () => { if (!geprueft) auswerten(false); } }, 'Weiß ich nicht');
    f.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); auswerten(); } });
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Karte ${Math.min(i + 1, summe)} von ${summe}`), thema ? h('span', { class: 'small' }, lektName(thema)) : null, k.retry ? h('span', { class: 'small' }, 'noch einmal') : null),
      h('div', { class: 'bar' }, h('span', { style: `width:${(Math.min(i, summe) / summe) * 100}%` })),
      h('div', { class: 'ex' },
        h('p', { class: 'ex-frage' }, frageEs ? 'Was heißt das auf Deutsch?' : 'Wie sagt man das auf Spanisch?'),
        h('p', { class: 'vok-frage', lang: frageEs ? 'es' : 'de' }, frageEs ? v.es : v.de),
        frageEs ? h('p', null, sprechKnoepfe(v.es)) : null,
        f.inp, frageEs ? null : f.leiste, fb, vgl),
      hint, h('div', { class: 'btnrow' }, btnPruefen, btnWeissNicht));
    if (window.matchMedia('(hover:hover)').matches) f.inp.focus();
  }
  step();
}
