/* ==========================================================================
   TEIL 4: KERN (Browser): Bauhilfen, Fortschritt, Vorlesen, Sonderzeichenleiste
   ========================================================================== */
const app = document.getElementById('app');

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}

/* Markierte Gegenüberstellung nach einer getippten Antwort; null, wenn es nichts zu zeigen gibt */
function vergleichNode(eingabe, loesungen, cs, stufe, lang) {
  if (!String(eingabe).trim()) return null;
  const v = vergleiche(eingabe, loesungen, cs);
  const worte = stufe !== 'richtig' && v.abstand > 0 && v.woerter > 1;
  const satz = v.satz && (stufe !== 'richtig' || v.abstand === 0);
  if (!worte && !satz) return null;
  const zeile = (titel, teile, art) => h('p', null, h('span', { class: 'vgl-titel' }, titel + ' '), h('span', { lang },
    teile.flatMap(x => [x.ws, x.marke && (x.z ? satz : worte) ? h('mark', { class: x.z ? 'vgl-satz' : art }, x.t) : x.t])));
  return h('div', { class: 'vgl' },
    worte || stufe !== 'richtig' ? zeile('Deine Antwort:', v.e, 'vgl-falsch') : null,
    zeile('Richtig:', v.l, 'vgl-richtig'),
    satz ? h('p', { class: 'small' }, 'Gelb markiert sind Satzzeichen. Sie zählen nicht, es geht um die Wörter.') : null);
}

/* Fortschritt (nur lokal im Browser) ---------------------------------------- */
const KEY = 'esp.v1';
let prog = { themen: {}, vokabeln: [], konj: {}, eltern: {}, einst: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.themen) prog = Object.assign(prog, s); } catch (e) {}
prog.vokabeln = Array.isArray(prog.vokabeln) ? prog.vokabeln : [];
prog.konj = prog.konj || {}; prog.eltern = prog.eltern || {}; prog.einst = prog.einst || {};
let speichernOk = true;
function saveProg() { try { localStorage.setItem(KEY, JSON.stringify(prog)); speichernOk = true; } catch (e) { speichernOk = false; } }
const done = id => ((prog.themen[id] || {}).best || 0) >= 0.7;
const STERN_AB = 0.9, GOLD_AB = 1;
function sterne(id) { const b = (prog.themen[id] || {}).best || 0; return b >= GOLD_AB ? 2 : b >= STERN_AB ? 1 : 0; }
const stern = id => sterne(id) >= 1;
const heute = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };

const lvl = (() => { const c = {}; const f = t => c[t.id] || (c[t.id] = 1 + Math.max(0, ...t.voraus.map(v => f(BY[v])))); return f; })();
const FOLGE = {};
THEMEN.forEach(t => t.voraus.forEach(v => (FOLGE[v] = FOLGE[v] || []).push(t.id)));
function status(t) {
  if (!verfuegbar(t)) return 'bald';
  if (done(t.id)) return 'fertig';
  const offen = t.voraus.map(v => BY[v]).filter(v => verfuegbar(v) && !done(v.id));
  return offen.length ? 'spaeter' : 'bereit';
}
function empfohlen() {
  return THEMEN.filter(t => status(t) === 'bereit' || status(t) === 'spaeter').filter(verfuegbar).sort((a, b) => a.nr - b.nr)[0];
}
function chip(id) {
  const t = BY[id], st = status(t);
  return h('a', { class: 'chip ' + st, href: '#/thema/' + id }, (st === 'fertig' ? '✓ ' : '') + t.titel + (st === 'bald' ? ' (bald)' : ''));
}
function copyText(text, btn) {
  const ok = () => { const o = btn.textContent; btn.textContent = 'Kopiert ✓'; setTimeout(() => btn.textContent = o, 1800); };
  const ersatz = () => {
    const ta = h('textarea', { style: 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0', readonly: true }, text);
    document.body.append(ta); ta.focus(); ta.select();
    let gut = false; try { gut = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    if (gut) ok(); else window.prompt('Zum Kopieren Strg+C drücken (am Mac Cmd+C), dann Enter:', text);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, ersatz);
  else ersatz();
}

/* ==========================================================================
   VORLESEN (speechSynthesis, läuft am Gerät, keine Aufnahme)
   Es werden nur lokal installierte spanische Stimmen benutzt (localService); Stimmen, die über das Internet
   arbeiten (zum Beispiel in manchen Browsern), werden bewusst nicht verwendet.
   ========================================================================== */
const TTS = { stimmen: [], fremde: 0, bereit: false, gefragt: false };
const hatSynth = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
const spLang = v => String(v.lang || '').replace('_', '-').toLowerCase();
function ttsLaden() {
  if (!hatSynth) return;
  const alle = speechSynthesis.getVoices() || [];
  const es = alle.filter(v => spLang(v).startsWith('es'));
  const lokal = es.filter(v => v.localService);
  /* es-ES zuerst (Spanien), dann andere spanische Stimmen */
  /* Normale Systemstimmen (Name ohne Klammer, z. B. „Mónica“) vor Spaß- und Spezialstimmen („Eddy (Spanisch (Spanien))“) */
  const normal = v => !/[(]/.test(v.name) && !/\b(jacques|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b|novelty|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox/i.test(v.name);
  lokal.sort((a, b) => (spLang(b) === 'es-es') - (spLang(a) === 'es-es') || normal(b) - normal(a) || a.name.localeCompare(b.name));
  TTS.stimmen = lokal; TTS.fremde = es.length - lokal.length;
  TTS.bereit = lokal.length > 0;
}
if (hatSynth) { ttsLaden(); try { speechSynthesis.addEventListener('voiceschanged', ttsLaden); } catch (e) { speechSynthesis.onvoiceschanged = ttsLaden; } }
/* Wartet kurz, bis die Stimmenliste geladen ist (manche Browser füllen sie verzögert) */
function ttsWarten(ms = 1500) {
  return new Promise(res => {
    if (!hatSynth) return res(false);
    ttsLaden(); if (TTS.bereit) return res(true);
    const t0 = Date.now();
    const iv = setInterval(() => { ttsLaden(); if (TTS.bereit || Date.now() - t0 > ms) { clearInterval(iv); res(TTS.bereit); } }, 150);
  });
}
function gewaehlteStimme() {
  const uri = prog.einst.stimme;
  return TTS.stimmen.find(v => v.voiceURI === uri) || TTS.stimmen[0] || null;
}
const TEMPO_NORMAL = 0.9, TEMPO_LANGSAM = 0.55;
function sprich(text, langsam) {
  if (!hatSynth || text === undefined || text === null || String(text).trim() === '') return false;
  ttsLaden();
  const v = gewaehlteStimme();
  if (!v) { ttsHinweis(); return false; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(ttsText(text));
    u.voice = v; u.lang = v.lang || 'es-ES';
    u.rate = (langsam || prog.einst.langsam) ? TEMPO_LANGSAM : TEMPO_NORMAL;
    TTS.aktuell = u; speechSynthesis.speak(u); if (speechSynthesis.paused) speechSynthesis.resume();
    return true;
  } catch (e) { return false; }
}
function ttsHinweis() {
  const t = document.getElementById('tts-hinweis');
  if (t) return;
  const box = h('div', { id: 'tts-hinweis', class: 'toast', role: 'alert' },
    h('strong', null, 'Keine spanische Stimme auf diesem Gerät. '),
    'Zum Vorlesen braucht dein Gerät eine installierte spanische Stimme (am iPad: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch; am Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte). ',
    h('button', { type: 'button', class: 'btn sec', onclick: () => box.remove() }, 'OK'));
  document.body.append(box);
}
/* Knopf zum Vorlesen (normal und langsam) */
function sprechKnoepfe(text, klein) {
  if (!hatSynth) return h('span', { class: 'small' }, 'Vorlesen geht in diesem Browser nicht.');
  return h('span', { class: 'sprech' + (klein ? ' klein' : '') },
    h('button', { type: 'button', class: 'btn sec spb', 'aria-label': 'Vorlesen', onclick: () => sprich(text, false) }, '🔊 ', klein ? '' : 'Anhören'),
    h('button', { type: 'button', class: 'btn sec spb', 'aria-label': 'Langsam vorlesen', onclick: () => sprich(text, true) }, '🐢 ', klein ? '' : 'Langsam'));
}
/* Lautsprecher-Knöpfe im Text (data-sp) */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('button.spk');
  /* nur Knöpfe mit data-sp: Knöpfe mit eigenem onclick (Tabellen, Trainer) sprechen schon selbst, sonst käme „undefined“ */
  if (b && b.dataset.sp !== undefined) sprich(b.dataset.sp, !!b.dataset.slow);
});

/* ==========================================================================
   SONDERZEICHENLEISTE: á é í ó ú ü ñ ¿ ¡ (mit Umschalter für Großbuchstaben)
   Die Leiste nimmt dem Eingabefeld nicht den Fokus (wichtig am iPad, sonst klappt die Tastatur zu).
   ========================================================================== */
const SONDER = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];
function sonderleiste(inp) {
  let gross = false;
  const knoepfe = SONDER.map(c => {
    const b = h('button', { type: 'button', class: 'sz', 'aria-label': 'Zeichen ' + c }, c);
    const einfuegen = () => {
      if (inp.disabled) return;
      const z = gross ? c.toUpperCase() : c;
      const a = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + z + inp.value.slice(e);
      try { inp.setSelectionRange(a + z.length, a + z.length); } catch (x) {}
      inp.focus();
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    };
    b.addEventListener('pointerdown', e => e.preventDefault());       /* Fokus bleibt im Eingabefeld */
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', einfuegen);
    b.update = () => { b.textContent = gross ? c.toUpperCase() : c; };
    return b;
  });
  const shift = h('button', { type: 'button', class: 'sz sh', 'aria-pressed': 'false', 'aria-label': 'Großbuchstaben', onclick: () => {
    gross = !gross; shift.setAttribute('aria-pressed', String(gross)); knoepfe.forEach(b => b.update());
    inp.focus();
  } }, '⇧');
  shift.addEventListener('pointerdown', e => e.preventDefault());
  shift.addEventListener('mousedown', e => e.preventDefault());
  const leiste = h('div', { class: 'sonder', role: 'group', 'aria-label': 'Sonderzeichen' }, knoepfe, shift);
  leiste.sperren = () => { knoepfe.forEach(b => { b.disabled = true; }); shift.disabled = true; };
  return leiste;
}
/* Eingabefeld für Spanisch (kein Autokorrektur-Eingriff) mit Leiste darunter */
function esFeld(opt) {
  opt = opt || {};
  const inp = h('input', { type: 'text', class: opt.klasse || 'gap', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
    lang: opt.lang || 'es', 'aria-label': opt.label || 'Antwort', size: opt.size || 12, enterkeyhint: 'done' });
  return { inp, leiste: sonderleiste(inp) };
}

/* Zwei Karten sind zu ähnlich, wenn Wort oder eine deutsche Bedeutung übereinstimmen. */
const teile = de => de.replace(/\([^)]*\)/g, ' ').split(/[,;]|\s\/\s/).map(x => grundform(x)).filter(Boolean);
const verwechselbar = (a, b) => grundform(a.es) === grundform(b.es) || teile(a.de).some(x => teile(b.de).includes(x));

/* Übersetzungsrichtung für alle Übungen. Gespeichert ist die Sprache der Frage: 'es' (Spanisch → Deutsch), 'de' (Deutsch → Spanisch) oder 'gemischt'. */
const richtungWahl = () => prog.einst.vokRichtung || 'gemischt';
const frageFremd = () => { const w = richtungWahl(); return w === 'gemischt' ? Math.random() < 0.5 : w === 'es'; };
const RICHTUNGEN = [['gemischt', 'gemischt'], ['es', 'nur Spanisch → Deutsch'], ['de', 'nur Deutsch → Spanisch']];
function richtungFeld(nachher) {
  return h('div', { class: 'optionen' }, h('label', null, 'Übersetzen: ', h('select', { onchange: e => { prog.einst.vokRichtung = e.target.value; saveProg(); if (nachher) nachher(); } },
    RICHTUNGEN.map(([v, n]) => h('option', { value: v, selected: richtungWahl() === v }, n)))));
}

/* Übersetzungsaufgaben aus den Wörtern des Kapitels. Die falschen Antworten sind möglichst von derselben Art (Wort oder Satz). */
function uebersetzAufgaben(t, anzahl) {
  const karten = shuffle((t.karten || []).map(k => ({ es: k[0], de: k[1] })));
  const satz = k => /[.!?…]$/.test(k.es), woerter = k => k.es.split(' ').length;
  const out = [];
  for (const k of karten) {
    if (out.length >= anzahl) break;
    const nah = shuffle(karten).sort((a, b) => (satz(a) !== satz(k)) - (satz(b) !== satz(k)) || Math.min(3, Math.abs(woerter(a) - woerter(k))) - Math.min(3, Math.abs(woerter(b) - woerter(k))));
    const gewaehlt = [k];
    for (const x of nah) { if (gewaehlt.length >= 4) break; if (!gewaehlt.some(y => verwechselbar(x, y))) gewaehlt.push(x); }
    if (gewaehlt.length < 4) continue;
    const fremd = frageFremd();
    const ex = A(fremd ? 'Was heißt das auf Deutsch?' : 'Wie sagt man das auf Spanisch?', gewaehlt.map(x => fremd ? x.de : x.es), 0, k.es + ' = ' + k.de);
    out.push(Object.assign(ex, { zeige: fremd ? k.es : k.de, zeigeLang: fremd ? 'es' : 'de', optLang: fremd ? 'de' : 'es' }));
  }
  return out;
}

function view(fn) {
  if (cleanup) { cleanup(); cleanup = null; }
  if (hatSynth) { try { speechSynthesis.cancel(); } catch (e) {} }
  app.replaceChildren();
  window.scrollTo(0, 0);
  fn();
}
let cleanup = null;
