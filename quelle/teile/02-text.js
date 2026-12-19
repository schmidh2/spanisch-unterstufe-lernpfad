/* ==========================================================================
   TEIL 2: TEXTWERKZEUGE (ohne Browser-Zugriff, in Node testbar)
   Tolerante Prüfung: fehlt nur ein Akzent (oder das ñ), heißt es „fast richtig“.
   ========================================================================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const round2 = x => Math.round(x * 100) / 100;
const pct = x => Math.round(x * 100);

function hashStr(s) {
  let x = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { x = Math.imul(x ^ s.charCodeAt(i), 3432918353); x = (x << 13) | (x >>> 19); }
  return x >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, r) {
  r = r || Math.random;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Grundform: Unicode normalisieren, Leerzeichen vereinheitlichen, Satzzeichen weglassen (¿ ¡ ? ! . , ; : „ “ " ' …) */
function grundform(s, cs) {
  s = String(s).normalize('NFC').replace(/[‘’“”„«»"'`´.,;:!?¡¿…()]/g, ' ').replace(/\s+/g, ' ').trim();
  return cs ? s : s.toLowerCase();
}
/* Akzente (á é í ó ú ü) entfernen, ñ bleibt */
const ohneAkzent = s => s.replace(/[á]/g, 'a').replace(/[é]/g, 'e').replace(/[í]/g, 'i').replace(/[ó]/g, 'o').replace(/[úü]/g, 'u')
  .replace(/[Á]/g, 'A').replace(/[É]/g, 'E').replace(/[Í]/g, 'I').replace(/[Ó]/g, 'O').replace(/[ÚÜ]/g, 'U');
/* zusätzlich ñ → n */
const ohneN = s => ohneAkzent(s).replace(/ñ/g, 'n').replace(/Ñ/g, 'N');

/* Vergleicht eine Eingabe mit den gültigen Lösungen.
   Rückgabe: { stufe: 'richtig' | 'fast' | 'falsch', soll: <Schreibweise, die gemeint ist>, was: 'akzent' | 'enje' | null } */
/* streng = true: keine Toleranz für Akzente und ñ (zum Beispiel bei deutschen Antworten, wo ü, ö, ä zählen) */
function pruefeAntwort(eingabe, loesungen, cs, streng) {
  const liste = [].concat(loesungen);
  const e = grundform(eingabe, cs);
  if (!e) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (grundform(l, cs) === e) return { stufe: 'richtig', soll: l, was: null };
  if (streng) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (ohneAkzent(grundform(l, cs)) === ohneAkzent(e)) return { stufe: 'fast', soll: l, was: 'akzent' };
  for (const l of liste) if (ohneN(grundform(l, cs)) === ohneN(e)) return { stufe: 'fast', soll: l, was: 'enje' };
  return { stufe: 'falsch', soll: liste[0], was: null };
}
/* Text für die Stimme vorbereiten: Zeichen und deutsche Zusätze, die sonst falsch vorgelesen würden (Schrägstrich, Pfeil, „+ Infinitiv“ …). */
function ttsText(t) {
  return String(t)
    .replace(/\(oder\s+([^)]*)\)/g, ', $1')
    .replace(/\([^)]*(Ich |ich |ohne Nomen|m²)[^)]*\)/g, '')
    .replace(/\+\s*(Infinitiv|Zeitpunkt|Zeitspanne|Zeit|Präsens)(?!\p{L})/gu, '')
    .replace(/\(n\)/g, '')
    .replace(/\s*→\s*/g, ', ')
    .replace(/(\D)\s*\/\s*-?(?=\D)/g, '$1, ')
    .replace(/(^|[\s(,])-(?=\p{L})/gu, '$1')
    .replace(/[()*]/g, '')
    .replace(/\+/g, ' ')
    .replace(/\s{2,}/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();
}

const FAST_PUNKTE = 0.5;
function fastHinweis(r) {
  if (r.stufe !== 'fast') return '';
  return r.was === 'enje'
    ? `Es fehlt das ñ (oder ein Akzent): ${r.soll}. `
    : `Dir fehlt nur ein Akzent (oder einer ist falsch gesetzt): ${r.soll}. `;
}

/* Alternativen für Vokabeln: „la casa / das Haus“: Eingaben mit und ohne Artikel gelten; mehrere Bedeutungen mit / ; , getrennt. */
const ARTIKEL_ES = /^(el|la|los|las|un|una|unos|unas)\s+/i;
const ARTIKEL_DE = /^(der|die|das|ein|eine|einen|einem|einer)\s+/i;
/* „er/sie sprach“ → „er sprach“, „sie sprach“; „Lehrer/in“ → „Lehrer“, „Lehrerin“ (nicht „in“ allein) */
function schraegstrich(s) {
  let out = [''];
  for (const wort of s.split(' ')) {
    const [a, b, ...mehr] = wort.split('/');
    const formen = !a || !b || mehr.length || b[0] === '-' ? [wort, a || wort] : /^(in|innen|r|s|n|e)[.,!?]?$/.test(b) && a.length > 3 ? [a, a + b, wort] : [a, b, wort];
    out = out.flatMap(x => formen.map(w => (x ? x + ' ' : '') + w));
  }
  return out;
}
/* Karten wie „red · blue · green = rot · blau · grün“ einzeln abfragen */
function kartenEinzeln(karten) {
  return (karten || []).flatMap(([a, b]) => {
    const x = a.split(' · '), y = b.split(' · ');
    return x.length > 1 && x.length === y.length ? x.map((w, i) => [w, y[i]]) : [[a, b]];
  });
}
function alternativen(text, sprache) {
  const roh = String(text), satz = /[.!?]\s*$/.test(roh);              /* ganze Sätze nicht am Beistrich zerlegen */
  const trenner = satz ? /\s+\/\s*|\s*\/\s+|\s*[;|]\s*/ : /\s+\/\s*|\s*\/\s+|\s*[;|]\s*|\s*,\s*(?![^()]*\))/;
  const ohne = x => x.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const teile = roh.split(trenner).flatMap(x => [ohne(x), ohne(x.replace(/(\p{L})\((\p{L}{1,3})\)/gu, '$1$2'))]).flatMap(schraegstrich).filter(Boolean);
  const re = sprache === 'es' ? ARTIKEL_ES : ARTIKEL_DE;
  const out = new Set();
  for (const t of teile) { out.add(t); const o = t.replace(re, ''); if (o && o !== t) out.add(o); }
  /* auch der ganze Text selbst (falls die Bedeutung ein Komma enthält) */
  out.add(ohne(roh)); out.add(roh);
  return [...out];
}
