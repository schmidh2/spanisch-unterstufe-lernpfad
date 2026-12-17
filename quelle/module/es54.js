/* Kapitel 54 (Band 2, Unidad 6): Internet y redes – Computer, Netz, soziale Netzwerke, Sicherheit, Meinung. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'es54'), {
  inhalt: [
    { h: 'Computer und Internet', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('el ordenador'), 'der Computer (Spanien)', V('el portátil'), 'der Laptop'],
        [V('el teclado'), 'die Tastatur', V('el ratón'), 'die Maus'],
        [V('la pantalla'), 'der Bildschirm', V('el archivo'), 'die Datei'],
        [V('la contraseña'), 'das Passwort', V('el correo electrónico'), 'die E-Mail'],
        [V('la aplicación (la app)'), 'die App', V('la página web'), 'die Webseite'],
        [V('descargar'), 'herunterladen', V('buscar en internet'), 'im Internet suchen']
      ])}
      <p>${V('Enciendo el ordenador y busco información en internet.')} · ${V('Guardo el archivo en el portátil.')} · ${V('No comparto mi contraseña.')}</p>` },
    { h: 'Soziale Netzwerke', html: `
      ${tab(['Spanisch', 'Deutsch', 'Spanisch', 'Deutsch'], [
        [V('la red social'), 'das soziale Netzwerk', V('el perfil'), 'das Profil'],
        [V('el mensaje'), 'die Nachricht', V('el seguidor'), 'der Follower'],
        [V('subir una foto'), 'ein Foto hochladen', V('compartir'), 'teilen'],
        [V('etiquetar'), 'markieren', V('el comentario'), 'der Kommentar'],
        [V('el chat'), 'der Chat', V('el videojuego'), 'das Videospiel']
      ])}
      <p>${V('Subo fotos a mi perfil.')} · ${V('Comparto un vídeo con mis amigos.')} · ${V('Me escribe un mensaje por la app.')}</p>` },
    { h: 'Sicher im Netz: Ratschläge und Meinung', html: `
      ${tab(['Spanisch', 'Deutsch'], [
        [V('No compartas tu contraseña.'), 'Gib dein Passwort nicht weiter.'], [V('Piensa antes de publicar.'), 'Denk nach, bevor du etwas veröffentlichst.'],
        [V('No hables con desconocidos.'), 'Sprich nicht mit Fremden.'], [V('Pide permiso antes de subir fotos de otros.'), 'Frag um Erlaubnis, bevor du Fotos anderer hochlädst.'],
        [V('Creo que es peligroso.'), 'Ich glaube, das ist gefährlich.'], [V('En mi opinión, es muy útil.'), 'Meiner Meinung nach ist es sehr nützlich.'],
        [V('Estoy de acuerdo.'), 'Ich bin einverstanden.'], [V('No estoy de acuerdo.'), 'Ich bin nicht einverstanden.']
      ])}
      <p>Du kennst den verneinten Imperativ: <i>no compartas, no hables</i>. Den bejahten Imperativ (tú) bildest du aus der <b>3. Person Einzahl</b>: <i>piensa, pide, comparte</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>el ordenador</b> (in Spanien!), <b>el portátil, la pantalla, el teclado, el archivo, la contraseña</b>.</li>
    <li><b>la red social, el perfil, el mensaje, subir, compartir, descargar</b>.</li>
    <li>Rat: <b>No compartas… / Piensa antes de… / Pide permiso…</b></li>
    <li>Meinung: <b>Creo que…, En mi opinión…, Estoy de acuerdo / No estoy de acuerdo.</b></li></ul>`,
  fehler: `<p>In Spanien heißt der Computer <b>el ordenador</b>, in Lateinamerika <i>la computadora</i>. Die Frage nach der Meinung: <s>${E('Estoy acuerdo.')}</s> → ${E('Estoy de acuerdo.')} Und nach <i>creo que</i> kommt bei bejahtem Satz der normale Indikativ: ${E('Creo que es útil.')}</p>`,
  eltern: `<ul>
    <li>Sprechen Sie über Regeln zu Hause: <i>¿Cuántas horas usas el móvil?</i> – <i>Uso el móvil … horas al día.</i> Das Kind sagt, ob es <i>estoy de acuerdo</i> oder <i>no estoy de acuerdo</i> ist.</li>
    <li>Lassen Sie drei Sicherheitsregeln auf Spanisch aufsagen: <i>No compartas tu contraseña. No hables con desconocidos. Piensa antes de publicar.</i></li></ul>`,
  karten: [
    ['el ordenador', 'der Computer'], ['el portátil', 'der Laptop'], ['la pantalla', 'der Bildschirm'], ['el teclado', 'die Tastatur'], ['el ratón', 'die Maus'], ['la contraseña', 'das Passwort'], ['el archivo', 'die Datei'],
    ['descargar', 'herunterladen'], ['la red social', 'das soziale Netzwerk'], ['el perfil', 'das Profil'], ['subir una foto', 'ein Foto hochladen'], ['compartir', 'teilen'], ['el mensaje', 'die Nachricht'], ['el comentario', 'der Kommentar'],
    ['peligroso', 'gefährlich'], ['útil', 'nützlich'], ['Estoy de acuerdo.', 'Ich bin einverstanden.'], ['No estoy de acuerdo.', 'Ich bin nicht einverstanden.'], ['En mi opinión…', 'Meiner Meinung nach …'], ['No compartas tu contraseña.', 'Gib dein Passwort nicht weiter.']
  ],
  pool: [
    A('Was ist „el ordenador“ in Spanien?', ['der Computer', 'der Drucker', 'die Tastatur', 'der Fernseher'], 0, 'el ordenador = Computer.'),
    A('Was bedeutet „la contraseña“?', ['das Passwort', 'die Datei', 'die Seite', 'die Maus'], 0, 'contraseña = Passwort.'),
    A('Was bedeutet „subir una foto“?', ['ein Foto hochladen', 'ein Foto löschen', 'ein Foto machen', 'ein Foto drucken'], 0, 'subir = hochladen.'),
    A('Was bedeutet „compartir“?', ['teilen', 'löschen', 'suchen', 'öffnen'], 0, 'compartir = teilen.'),
    A('Wie sagst du „Ich bin einverstanden“?', ['Estoy de acuerdo.', 'Estoy acuerdo.', 'Soy de acuerdo.', 'Tengo acuerdo.'], 0, 'estar de acuerdo.'),
    A('Wie verbietest du „Gib dein Passwort nicht weiter“ (tú)?', ['No compartas tu contraseña.', 'No compartes tu contraseña.', 'No comparte tu contraseña.', 'No compartir tu contraseña.'], 0, 'Verbot: no compartas.'),
    A('Wie heißt „der Bildschirm“?', ['la pantalla', 'el teclado', 'el ratón', 'el archivo'], 0, 'la pantalla.'),
    A('Wie sagst du „Meiner Meinung nach“?', ['En mi opinión', 'Por mi opinión', 'De mi opinión', 'Con mi opinión'], 0, 'en mi opinión.'),
    L('Mi ___ es secreta. (Passwort)', ['contraseña'], 'la contraseña.', 'Schreibe das Wort.'),
    L('Busco información en ___ . (Internet)', ['internet'], 'internet.', 'Schreibe das Wort.'),
    L('No ___ tu contraseña. (compartir, tú, Verbot)', ['compartas'], '-ir → -as.', 'Setze die Verbform ein.'),
    L('Estoy de ___ contigo. (einverstanden)', ['acuerdo'], 'estar de acuerdo.', 'Schreibe das Wort.'),
    L('Mi ___ en la red social es público. (Profil)', ['perfil'], 'el perfil.', 'Schreibe das Wort.'),
    L('___ que es peligroso. (Ich glaube)', ['Creo'], 'creer: creo que.', 'Setze die Verbform ein.'),
    Z('Hardware oder Netz?', ['Gerät', 'Internet'], [['el teclado', 0], ['la pantalla', 0], ['la red social', 1], ['la página web', 1]], 'Teile des Geräts / Teile des Netzes.'),
    Z('Zustimmung oder Widerspruch?', ['Zustimmung', 'Widerspruch'], [['Estoy de acuerdo.', 0], ['Tienes razón.', 0], ['No estoy de acuerdo.', 1], ['No lo creo.', 1]], 'Estoy de acuerdo, tienes razón = Zustimmung.'),
    K('Klicke die Netzwerk-Wörter an.', 'En mi *perfil* subo *fotos* y escribo un *mensaje* a mi tía', 'perfil, fotos, mensaje.'),
    K('Klicke die Ratschläge an.', '*No* *compartas* tu contraseña y *piensa* antes de publicar', 'no compartas, piensa.'),
    S('Ordne die Wörter zu einem Satz.', ['No', 'compartas', 'tu', 'contraseña'], 'No compartas tu contraseña.', true),
    S('Ordne die Wörter zu einem Satz.', ['En', 'mi', 'opinión', 'internet', 'es', 'útil'], 'En mi opinión internet es útil.', true),
    H('Subo fotos a mi perfil y escribo mensajes a mis amigos.', 'Du hörst einen Satz. Was macht die Person?', ['Sie lädt Fotos hoch und schreibt Nachrichten.', 'Sie druckt Fotos.', 'Sie spielt Videospiele.', 'Sie sucht Rezepte.'], 0, 'subir fotos, escribir mensajes.'),
    H('Piensa antes de publicar.', 'Du hörst einen Ratschlag. Was sollst du tun?', ['nachdenken, bevor du etwas veröffentlichst', 'schnell veröffentlichen', 'nichts schreiben', 'jedem antworten'], 0, 'pensar antes de = nachdenken, bevor.'),
    H('No estoy de acuerdo contigo.', 'Du hörst einen Satz. Was sagt die Person?', ['Sie ist nicht einverstanden.', 'Sie stimmt zu.', 'Sie weiß es nicht.', 'Sie fragt etwas.'], 0, 'no estoy de acuerdo.'),
    D('No compartas tu contraseña.', ['No compartas tu contraseña.'], 'Gib dein Passwort nicht weiter.'),
    D('Estoy de acuerdo.', ['Estoy de acuerdo.'], 'Ich bin einverstanden.')
  ]
});
