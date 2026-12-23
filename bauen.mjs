#!/usr/bin/env node
/* Baut aus den Quellen die Einzeldatei index.html (eine Datei, keine externen Anfragen).

   Aufruf:  node bauen.mjs            (baut index.html im Projektordner)
            node bauen.mjs --pruefen  (nur prüfen, nichts schreiben)

   Quelle:  quelle/app.template.html   Gerüst mit Platzhaltern
            quelle/schriften.css       eingebettete Schriften (data:-URLs)
            quelle/stil.css            Gestaltung
            quelle/teile/01..02        Daten und Textwerkzeuge (ohne Browser, hier auch geprüft)
            quelle/module/<id>.js      ein Kapitel je Datei (steht zwischen Teil 2 und Teil 4)
            quelle/teile/04..11        Browser-Teile (Kern, Aufgaben, Avatar, Seiten, Trainer, Eltern, Start)

   Anders als beim Deutsch- und Digitale-Grundbildung-Lernpfad gibt es hier KEINE Verschlüsselung und keine
   Freigabe-Codes: Die Seite ist öffentlich und ohne Passwort. Die Kapitel stehen im Klartext in der Datei. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const Q = path.join(ROOT, 'quelle');
const lies = (...p) => fs.readFileSync(path.join(Q, ...p), 'utf8');
const nurPruefen = process.argv.includes('--pruefen');

const teile = fs.readdirSync(path.join(Q, 'teile')).filter(f => f.endsWith('.js')).sort();
const teileA = teile.filter(f => /^0[1-3]/.test(f)), teileB = teile.filter(f => !/^0[1-3]/.test(f));
const module = THEMEN_IDS();
function THEMEN_IDS() { return fs.readdirSync(path.join(Q, 'module')).filter(f => f.endsWith('.js')).sort(); }
const kopf = f => `/* ===== ${f} ===== */\n`;
const codeA = teileA.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');
const codeM = module.map(f => `{\n${kopf('module/' + f)}${lies('module', f)}\n}\n`).join('\n');
const codeB = teileB.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');

/* ---------- Prüfung: Daten, Module und Prüfregeln in Node ausführen ------------------------------------------------- */
const fehler = [];
const ctx = vm.createContext({});
const probe = codeA + '\n' + codeM + `
globalThis.__R = { THEMEN, BY, VERBEN, pruefeAntwort, alternativen, grundform, deutscheFormen };`;
try { vm.runInContext(probe, ctx, { filename: 'teile+module' }); }
catch (e) { console.error('Fehler beim Ausführen von Daten und Modulen:\n', e.stack.split('\n').slice(0, 6).join('\n')); process.exit(1); }
const { THEMEN, VERBEN, pruefeAntwort, alternativen, deutscheFormen } = ctx.__R;

let aufgaben = 0, karten = 0;
const TYPEN = {};
{ const da = new Set(); for (const t of THEMEN) { for (const v of t.voraus) if (!da.has(v)) { console.error(`Reihenfolge: ${t.id} steht vor seiner Voraussetzung ${v}.`); process.exit(1); } da.add(t.id); } }
for (const t of THEMEN) {
  if (!t.pool) { console.log(`  ${t.id}: noch ohne Kapitel (Kommt bald)`); continue; }
  const f = m => fehler.push(`${t.id}: ${m}`);
  if (!Array.isArray(t.inhalt) || !t.inhalt.length) f('inhalt fehlt');
  if (!t.merke) f('merke fehlt');
  if (!t.fehler) f('fehler (Typischer Fehler) fehlt');
  if (!t.eltern) f('eltern (Hinweise für Eltern) fehlt');
  if (t.pool.length < 15) f(`nur ${t.pool.length} Aufgaben (mindestens 15)`);
  if (!t.karten || t.karten.length < 8) f('zu wenige Abfragekarten');
  (t.karten || []).forEach(([es, de], i) => { if (!es || !de) f(`Karte ${i + 1} unvollständig`); });
  karten += (t.karten || []).length;
  const typen = new Set(t.pool.map(x => x.t + (x.audio ? '+audio' : '')));
  for (const need of ['auswahl', 'luecke', 'zuordnen', 'anklicken', 'sortieren', 'auswahl+audio', 'luecke+audio']) if (!typen.has(need)) f('Aufgabentyp fehlt: ' + need);
  t.pool.forEach((x, i) => {
    const w = m => f(`Aufgabe ${i + 1} (${x.t}): ${m}`);
    TYPEN[x.t] = (TYPEN[x.t] || 0) + 1;
    if (!x.frage) w('Frage fehlt');
    if (!x.erkl) w('Erklärung fehlt');
    if (x.t === 'auswahl') {
      if (!Number.isInteger(x.ok) || x.ok < 0 || x.ok >= x.opt.length) w('ok außerhalb der Optionen');
      if (new Set(x.opt).size !== x.opt.length) w('doppelte Optionen');
      if (x.opt.length < 3) w('weniger als 3 Optionen');
    } else if (x.t === 'luecke') {
      if (!x.diktat && (x.satz.match(/___/g) || []).length !== 1) w('genau eine Lücke ___ nötig');
      if (!x.ok.length || x.ok.some(o => !String(o).trim())) w('Lösung fehlt');
      if (x.diktat && !x.audio) w('Diktat ohne audio');
      /* die Lösung muss sich selbst als richtig erkennen und ein fehlender Akzent muss „fast“ ergeben */
      const r = pruefeAntwort(x.ok[0], x.ok, x.cs); if (r.stufe !== 'richtig') w('Lösung wird nicht als richtig erkannt');
    } else if (x.t === 'zuordnen') {
      if (x.items.length < 3) w('zu wenige Einträge');
      if (x.items.some(([, k]) => !Number.isInteger(k) || k < 0 || k >= x.kat.length)) w('Kategorie-Nummer ungültig');
      if (new Set(x.items.map(i => i[1])).size < 2) w('nur eine Kategorie benutzt');
    } else if (x.t === 'anklicken') {
      if (!x.items.some(i => i.ok)) w('keine richtigen Wörter markiert');
      if (x.items.every(i => i.ok)) w('alles markiert');
    } else if (x.t === 'sortieren') {
      if (x.items.length < 3) w('zu wenige Teile');
      if (new Set(x.items).size !== x.items.length) w('doppelte Teile (Reihenfolge nicht eindeutig)');
    } else w('unbekannter Typ');
    if (x.audio && !/[a-záéíóúüñ¿¡]/i.test(x.audio)) w('audio ohne Text');
  });
  aufgaben += t.pool.length;
}
for (const v of VERBEN) {
  if (!deutscheFormen(v)) fehler.push(`Verb ${v.inf} (${v.zeit}): deutsche Formen fehlen in DE_VERB`);
  if (v.formen.length !== 6 || v.bsp.length !== 6) fehler.push(`Verb ${v.inf}: 6 Formen und 6 Beispielsätze nötig`);
  v.formen.forEach((f, i) => { if (!v.bsp[i] || !v.bsp[i].toLowerCase().includes(f.toLowerCase().replace(/^(me|te|se|nos|os) /, ''))) fehler.push(`Verb ${v.inf}: Beispielsatz ${i + 1} enthält die Form „${f}“ nicht`); });
}
/* Selbsttest der toleranten Prüfung */
const T = (e, l, soll, was) => { const r = pruefeAntwort(e, l); if (r.stufe !== soll || (was && r.was !== was)) fehler.push(`Prüfregel: „${e}“ gegen „${l}“ ergab ${r.stufe}/${r.was}, erwartet ${soll}`); };
T('esta', 'está', 'fast', 'akzent'); T('ESTÁ', 'está', 'richtig'); T('  está. ', 'está', 'richtig'); T('como te llamas', '¿Cómo te llamas?', 'fast', 'akzent');
T('¿Cómo te llamas?', 'como te llamas', 'fast', 'akzent'); T('ano', 'año', 'fast', 'enje'); T('año', 'año', 'richtig'); T('esto', 'está', 'falsch');
T('tu', ['tú', 'tu'], 'richtig'); T('', 'hola', 'falsch'); T('esta', ['está', 'esta'], 'richtig');
const alt = alternativen('la casa / das Haus, Heim', 'es'); if (!alt.includes('casa') || !alt.includes('la casa')) fehler.push('alternativen(): Artikel nicht entfernt');

if (fehler.length) { console.error('PRÜFUNG FEHLGESCHLAGEN:\n - ' + fehler.join('\n - ')); process.exit(1); }
console.log(`Prüfung bestanden: ${THEMEN.filter(t => t.pool).length} Kapitel, ${aufgaben} Aufgaben (${Object.entries(TYPEN).map(([k, n]) => k + ' ' + n).join(', ')}), ${karten} Abfragekarten, ${VERBEN.length} Verben.`);
if (nurPruefen) process.exit(0);

/* ---------- Zusammenbauen -------------------------------------------------------------------------------------------- */
let html = lies('app.template.html');
const setze = (marke, text) => { if (!html.includes(marke)) throw new Error('Marke fehlt: ' + marke); html = html.replace(marke, () => text); };
setze('/*SCHRIFTEN*/', lies('schriften.css'));
setze('/*STIL*/', lies('stil.css'));
setze('/*TEILE-A*/', codeA);
setze('/*MODULE-DATEN*/', codeM);
/* Lizenztexte der eingebetteten Schriften gehen mit jeder Kopie der Seite mit (Anzeige unter Datenschutz und Offenlegung) */
const lizenz = f => fs.readFileSync(new URL('./lizenzen/' + f, import.meta.url), 'utf8');
const LIZENZEN = [['Fira Sans: SIL Open Font License 1.1', lizenz('OFL-FiraSans.txt')], ['Ubuntu: Ubuntu Font Licence 1.0', lizenz('UFL-Ubuntu.txt')]];
setze('/*TEILE-B*/', `const LIZENZEN = ${JSON.stringify(LIZENZEN)};\n` + codeB);
/* Sicherheitsnetz: keine externen Adressen im Programm außer den zwei Links der Datenschutzseite und dem Claude-Link */
const extern = [...new Set(html.match(/https?:\/\/[^\s"'`)<]+/g) || [])].filter(u => !/^https:\/\/(docs\.github\.com|www\.dsb\.gv\.at|claude\.ai|openfontlicense\.org)/.test(u) && !u.startsWith('http://www.w3.org/'));
if (extern.length) { console.error('Unerwartete externe Adressen:\n - ' + extern.join('\n - ')); process.exit(1); }
if (/@import|<link[^>]+href=|<script[^>]+src=/i.test(html)) { console.error('Externe Ressource (@import, <link>, <script src>) gefunden.'); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`Fertig: index.html (${(html.length / 1024).toFixed(0)} KB)`);
