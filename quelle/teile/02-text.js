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
/* Gleichbedeutendes: richtig, aber im Moment ist ein anderes Wort gesucht. Je Zeile eine Gruppe, getrennt durch |.
   Zusätzlich gelten alle Karten mit derselben Bedeutung (siehe istSynonym). */
const SYNONYME = [
  "gracias|muchas gracias",
  "hola|buenas",
  "adiós|chao|hasta luego|hasta la vista",
  "habitación|cuarto|dormitorio",
  "coche|carro|auto",
  "piso|apartamento|departamento",
  "bonito|lindo",
  "empezar|comenzar",
  "terminar|acabar",
  "hablar|charlar|conversar",
  "coger|tomar",
  "madre|mamá",
  "padre|papá",
  "niño|chico|muchacho",
  "niña|chica|muchacha",
  "enfadado|enojado",
  "contento|feliz|alegre",
  "rápido|veloz",
  "vale|de acuerdo|está bien|ok",
  "perdón|lo siento|disculpa|perdona|disculpe",
  "quizás|quizá|tal vez|a lo mejor",
  "pero|sin embargo|no obstante",
  "por eso|por lo tanto|así que|por consiguiente",
  "también|además",
  "autobús|bus",
  "ordenador|computadora|computador",
  "móvil|celular|teléfono móvil",
  "profesor|maestro",
  "profesora|maestra",
  "patata|papa",
  "zumo|jugo"
];
const SYNONYME_DE = [
  "danke|dankeschön|danke schön|vielen dank|danke sehr",
  "hallo|hi|servus|grüß dich|grüß gott|guten tag",
  "tschüss|tschau|ciao|baba|auf wiedersehen|bis bald|bis später",
  "mutter|mama|mutti",
  "vater|papa|vati",
  "oma|großmutter",
  "opa|großvater",
  "freund|kumpel",
  "schön|hübsch",
  "schnell|rasch|flott",
  "klug|gescheit|intelligent|schlau",
  "toll|super|großartig|prima|klasse|fantastisch|wunderbar|cool|leiwand",
  "glücklich|froh|fröhlich",
  "wütend|zornig|böse|verärgert",
  "anfangen|beginnen|starten",
  "aufhören|beenden",
  "reden|sprechen",
  "schauen|anschauen|sehen",
  "bekommen|erhalten|kriegen",
  "auto|wagen|pkw",
  "fahrrad|rad",
  "handy|mobiltelefon|smartphone",
  "fernseher|fernsehgerät",
  "schwierig|schwer",
  "einfach|leicht",
  "vielleicht|möglicherweise",
  "auch|ebenfalls",
  "aber|jedoch",
  "deshalb|deswegen|daher|darum",
  "geschäft|laden",
  "urlaub|ferien",
  "mistkübel|mülleimer",
  "sessel|stuhl",
  "kasten|schrank",
  "jänner|januar",
  "feber|februar",
  "tomate|paradeiser",
  "kartoffel|erdapfel",
  "krankenhaus|spital",
  "treppe|stiege",
  "in ordnung|okay|ok|alles klar|passt",
  "entschuldigung|verzeihung|es tut mir leid|sorry"
];
const OHNE_ARTIKEL = /^(?:(?:the|a|an|to|el|la|los|las|un|una|le|les|une|der|die|das|ein|eine|einen|sich)\s+|l['’])/i;
/* antwort: Sprache der Antwort ('de' oder die Fremdsprache); frage und soll: die zwei Seiten der Karte; paare: [[fremd, deutsch], …] */
function istSynonym(eingabe, soll, frage, antwort, paare) {
  const norm = s => grundform(s).replace(OHNE_ARTIKEL, ''), e = norm(eingabe);
  if (!e) return false;
  const sollFormen = alternativen(soll, antwort).map(norm);
  if (sollFormen.includes(e)) return false;
  const gruppen = antwort === 'de' ? SYNONYME_DE : SYNONYME;
  if (gruppen.some(z => { const g = z.split('|').map(norm); return g.includes(e) && sollFormen.some(x => g.includes(x)); })) return true;
  const fremd = antwort === 'de' ? frage : soll, deutsch = antwort === 'de' ? soll : frage;
  if (antwort === 'de') { const k = norm(fremd); return paare.some(([a, b]) => norm(a) === k && alternativen(b, 'de').map(norm).includes(e)); }
  const bedeutungen = new Set(alternativen(deutsch, 'de').map(norm));
  return paare.some(([a, b]) => alternativen(a, antwort).map(norm).includes(e) && alternativen(b, 'de').some(x => bedeutungen.has(norm(x))));
}

/* Rückmeldung Wort für Wort: welche Wörter weichen ab, welche Satzzeichen sind anders. Satzzeichen zählen nie, sie werden nur gezeigt. */
const SATZZEICHEN = /[“”„«»"‹›.,;:!?…()¡¿]/g;
function vglZerlege(s) {
  const teile = [], woerter = [];
  let offen = [], ws = '';
  for (const m of String(s).trim().match(/\s+|[^\s“”„«»"‹›.,;:!?…()¡¿]+|[“”„«»"‹›.,;:!?…()¡¿]/g) || []) {
    if (/^\s/.test(m)) { ws = m; continue; }
    const x = { t: m, ws, z: m.replace(SATZZEICHEN, '') === '', marke: false };
    ws = '';
    teile.push(x);
    if (!x.z) { x.vor = offen; x.nach = []; offen = []; woerter.push(x); }
    else if (/[¿¡„«‹(]/.test(m) || !woerter.length) offen.push(x);
    else woerter[woerter.length - 1].nach.push(x);
  }
  return { teile, woerter };
}
function vergleichePaar(eingabe, loesung, cs) {
  const a = vglZerlege(eingabe), b = vglZerlege(loesung), A = a.woerter, B = b.woerter;
  const gleich = (i, j) => grundform(A[i].t, cs) === grundform(B[j].t, cs);
  const d = A.map(() => []); 
  const wert = (i, j) => i < 0 ? j + 1 : j < 0 ? i + 1 : d[i][j];
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) d[i][j] = Math.min(wert(i - 1, j - 1) + (gleich(i, j) ? 0 : 1), wert(i - 1, j) + 1, wert(i, j - 1) + 1);
  let i = A.length - 1, j = B.length - 1, satz = false;
  const zeichen = w => [w.vor, w.nach].map(l => l.map(x => x.t).join('')).join('|');
  while (i >= 0 || j >= 0) {
    if (i >= 0 && j >= 0 && wert(i, j) === wert(i - 1, j - 1) + (gleich(i, j) ? 0 : 1)) {
      if (!gleich(i, j)) A[i].marke = B[j].marke = true;
      if (zeichen(A[i]) !== zeichen(B[j])) { satz = true; [...A[i].vor, ...A[i].nach, ...B[j].vor, ...B[j].nach].forEach(x => { x.marke = true; }); }
      i--; j--;
    } else if (i >= 0 && wert(i, j) === wert(i - 1, j) + 1) A[i--].marke = true;
    else B[j--].marke = true;
  }
  return { e: a.teile, l: b.teile, abstand: wert(A.length - 1, B.length - 1), woerter: B.length, satz };
}
/* Aus mehreren gültigen Lösungen die nächstliegende nehmen (bei Gleichstand die erste) */
function vergleiche(eingabe, loesungen, cs) {
  return [].concat(loesungen).map(l => vergleichePaar(eingabe, l, cs)).reduce((best, v) => v.abstand < best.abstand ? v : best);
}
function pruefeAntwort(eingabe, loesungen, cs, streng) {
  const liste = [].concat(loesungen);
  const e = grundform(eingabe, cs);
  if (!e) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (grundform(l, cs) === e) return { stufe: 'richtig', soll: l, was: null };
  const ohneZ = x => grundform(String(x).replace(SATZZEICHEN, ''), cs), ez = ohneZ(eingabe);
  for (const l of liste) if (ez && ohneZ(l) === ez) return { stufe: 'richtig', soll: l, was: null };
  if (streng) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (ohneAkzent(grundform(l, cs)) === ohneAkzent(e)) return { stufe: 'fast', soll: l, was: 'akzent' };
  for (const l of liste) if (ohneN(grundform(l, cs)) === ohneN(e)) return { stufe: 'fast', soll: l, was: 'enje' };
  return { stufe: 'falsch', soll: liste[0], was: null };
}
/* Text für die Stimme vorbereiten: Zeichen und deutsche Zusätze, die sonst falsch vorgelesen würden (Schrägstrich, Pfeil, „+ Infinitiv“ …). */
/* Vorgelesener Text: Trennpunkte und Gedankenstriche werden zu Pausen (sonst sprechen manche Stimmen sie mit), ein einzelner
   Großbuchstabe wird klein übergeben (sonst „capital A“ bzw. „A majuscule“). EINZELTON: einzelne Wörter, die die Stimme
   sonst als Buchstabennamen liest („e accento grave“, „i griega“). */
const EINZELTON = { y: 'i' };
function ttsText(t) {
  const s = ttsBereinigt(String(t)
    .replace(/^\s*[·–—]\s+/, '')
    .replace(/([.!?…;:,])\s*[·–—]\s+/g, '$1 ')
    .replace(/\s*·\s*|\s+[–—]\s+/g, ', ')).trim();
  if (/^\p{Lu}[.!?]?$/u.test(s)) return s.toLowerCase();
  return EINZELTON[s] || s;
}
function ttsBereinigt(t) {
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
