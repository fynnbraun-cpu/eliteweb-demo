# Anleitung für Einsteiger: Demo-Website „Verdeon Gartenbau“

> **Beispielprojekt von EliteWeb Studio.** Die Firma „Verdeon Gartenbau“, die Kontaktdaten
> und die Bilder sind erfunden. Die Seite dient nur als Portfolio-Demo.

---

## 1. Was ist in diesem Ordner?

```
eliteweb-demo/
├── index.html      ← der Inhalt der Website (Texte, Überschriften, Bilder)
├── css/
│   └── style.css   ← das Aussehen (Farben, Schriften, Abstände, Handy-Ansicht)
├── js/
│   └── script.js   ← kleine Funktionen (Handy-Menü, Galerie, Formular)
├── bilder/         ← alle Bilder (aktuell Illustrationen als Platzhalter)
└── ANLEITUNG.md    ← diese Anleitung
```

Merksatz: **HTML = Inhalt, CSS = Aussehen, JavaScript = Verhalten.**

## 2. Website auf dem eigenen PC öffnen

1. Lade den Ordner `eliteweb-demo` herunter (z. B. aus GitHub als ZIP und dann entpacken).
2. Öffne die Datei `index.html` mit einem Doppelklick. Sie öffnet sich im Browser.

Mehr ist nicht nötig. Du brauchst keinen Server und kein Programm zum Installieren.

## 3. Bearbeiten: das passende Werkzeug

Installiere den kostenlosen Editor **Visual Studio Code** (code.visualstudio.com).

1. VS Code öffnen → *Datei → Ordner öffnen* → `eliteweb-demo` auswählen.
2. Empfohlene Erweiterung: **Live Server**. Dann im HTML rechts klicken → *Open with Live Server*.
   Jede Änderung, die du speicherst (Strg + S), siehst du sofort im Browser.

## 4. Die häufigsten Änderungen

### Texte ändern
Öffne `index.html`. Die Bereiche sind mit Kommentaren markiert, z. B.:
```html
<!-- 3. STARTBEREICH (Hero) mit großem Titel und großem Bild -->
```
Ändere einfach den Text zwischen den Tags, z. B. in `<h1>Gärten, die bleiben.</h1>`.
Lass die spitzen Klammern `< >` unverändert.

### Firmenname ändern
In `index.html` mit **Strg + H** (Suchen & Ersetzen) „Verdeon“ durch den neuen Namen ersetzen.

### Farben ändern
Öffne `css/style.css`. Ganz oben stehen alle Farben:
```css
--gruen: #1f3d2b;      /* Dunkelgrün – Hauptfarbe */
--anthrazit: #2b2f31;  /* Textfarbe und Fußzeile */
```
Ändere den Farbcode (z. B. `#1f3d2b` → `#264d36`). Die neue Farbe gilt dann auf der ganzen Seite.
Farbcodes findest du z. B. über die Google-Suche „color picker“.

### Echte Fotos einsetzen
1. Foto in den Ordner `bilder/` legen, z. B. `garten-terrasse.jpg`.
2. In `index.html` den Bildpfad ändern:
   ```html
   <img src="bilder/galerie-2.svg" alt="Natursteinterrasse mit Pflanzkübeln">
   ```
   wird zu
   ```html
   <img src="bilder/garten-terrasse.jpg" alt="Natursteinterrasse mit Pflanzkübeln">
   ```
3. Den `alt`-Text immer passend beschreiben. Er ist wichtig für Google und für blinde Menschen.

**Tipps zu Fotos:**
- Kostenlose Fotos mit freier Lizenz gibt es bei **Unsplash** und **Pexels**. Die Lizenzbedingungen trotzdem prüfen.
- Bilder vorher verkleinern (z. B. mit squoosh.app): Startbild ca. 2000 px breit, Galerie ca. 1200 px, als JPG oder WebP unter 300 KB.
- Für echte Kunden immer **deren eigene Fotos** verwenden.

### Eine Leistung hinzufügen
In `index.html` einen kompletten Block `<article class="card"> … </article>` kopieren und darunter einfügen.
Dann Überschrift und Text anpassen. Das Raster ordnet die Karten automatisch an.

### Ein Galeriebild hinzufügen
Eine Zeile `<button class="gallery-item"> … </button>` kopieren und Bild und Text ändern.
Die große Bildansicht funktioniert automatisch.
Mit `gallery-item gallery-wide` wird ein Bild doppelt so breit.

## 5. Warum funktioniert das auf dem Smartphone?

- In `<head>` steht `<meta name="viewport" …>`. Das sagt dem Handy, dass die Seite für kleine Bildschirme gebaut ist.
- In `style.css` gibt es unten den Bereich `@media (max-width: 860px)`.
  Alles darin gilt nur für Bildschirme, die schmaler als 860 px sind. Dort wird zum Beispiel:
  - das Menü zum Menü-Knopf (☰),
  - aus zwei Spalten eine Spalte,
  - die Galerie zwei- bzw. einspaltig.
- Schriftgrößen wie `clamp(54px, 9vw, 112px)` passen sich der Bildschirmbreite an:
  mindestens 54 px, höchstens 112 px.

**Handy-Ansicht testen:** Im Chrome-Browser **F12** drücken und dann auf das Handy-Symbol klicken
(oder **Strg + Umschalt + M**).

## 6. Online stellen (kostenlos, für dein Portfolio)

**Netlify Drop** ist der einfachste Weg:
1. Auf app.netlify.com/drop gehen und ein kostenloses Konto anlegen.
2. Den Ordner `eliteweb-demo` per Drag & Drop auf die Seite ziehen.
3. Du bekommst sofort einen Link, z. B. `verdeon-demo.netlify.app`, den du in dein Portfolio stellen kannst.

Alternativen sind GitHub Pages und Cloudflare Pages.

## 7. Bevor du so eine Seite für einen echten Kunden veröffentlichst

- [ ] **Impressum** und **Datenschutzerklärung** sind Pflicht in Deutschland (Generatoren z. B. von e-recht24).
- [ ] **Google Fonts lokal einbinden** (DSGVO). Die Schriften herunterladen (z. B. mit dem „google-webfonts-helper“) und in den Projektordner legen.
- [ ] Das **Kontaktformular** verschickt in dieser Demo nichts. Für echte Anfragen brauchst du einen Dienst wie Formspree oder Netlify Forms.
- [ ] Echte Fotos, echte Kontaktdaten, echte Texte. **Keine erfundenen Bewertungen.**
- [ ] Den Demo-Hinweis oben (`<div class="demo-bar">`) entfernen.
- [ ] Titel und Beschreibung im `<head>` für Google anpassen, z. B. „Garten- und Landschaftsbau in [Ort]“.

## 8. Kleines Wörterbuch

| Begriff | Bedeutung |
|---|---|
| **Tag** | Ein HTML-Baustein wie `<h1>…</h1>` (Überschrift) oder `<p>…</p>` (Absatz) |
| **Klasse** (`class="card"`) | Ein Name, über den das CSS ein Element gestaltet |
| **ID** (`id="kontakt"`) | Ein eindeutiger Name, z. B. als Sprungziel für Menülinks (`href="#kontakt"`) |
| **Hero** | Der große Startbereich ganz oben |
| **Responsive** | Die Seite passt sich an Handy, Tablet und PC an |
| **Media Query** | `@media (…)`: CSS, das nur ab oder bis zu einer bestimmten Breite gilt |
| **Lightbox** | Die große Bildansicht, die sich über der Seite öffnet |
