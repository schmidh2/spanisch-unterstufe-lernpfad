/* ==========================================================================
   TEIL 11: ROUTER UND START
   ========================================================================== */
function route() {
  const [path, qs] = (location.hash || '#/').slice(1).split('?');
  const seg = path.split('/').filter(Boolean);
  const q = new URLSearchParams(qs || '');
  const s0 = seg[0], s1 = seg[1];
  if (s0 === 'thema') return view(() => themaPage(s1));
  if (s0 === 'ueben') return view(() => ueben(s1));
  if (s0 === 'spiel') return view(() => spielPage(s1));
  if (s0 === 'vokabeln') return view(() => s1 === 'ueben' ? vokUeben(q) : vokabelnPage());
  if (s0 === 'konjugieren') return view(() => s1 === 'ueben' ? konjUeben() : konjugierenPage());
  if (s0 === 'eltern') return view(() => s1 === 'abfrage' ? elternAbfrage(q) : s1 === 'aussprache' ? ausspracheSeite() : elternPage());
  if (s0 === 'vorlesen') return view(vorlesenPage);
  if (s0 === 'avatar') return view(avatarPage);
  if (s0 === 'datenschutz') return view(datenschutzPage);
  view(home);
}
window.addEventListener('hashchange', route);
avatarKopf();
document.getElementById('reset').addEventListener('click', () => {
  if (!confirm('Willst du wirklich alles löschen, was diese Seite auf diesem Gerät gespeichert hat? Dann sind Fortschritt, Sterne, Avatar (samt Namen), Einstellungen und deine Vokabelkarten weg. (Tipp: Sichere die Vokabelkarten vorher im Vokabeltrainer.)')) return;
  try { localStorage.removeItem(KEY); } catch (e) {}
  location.reload();
});
route();
