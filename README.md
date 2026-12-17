# Fitness 80 → 70

Zwei Trainings-Apps als installierbare Web-App (PWA):

- **Kettlebell Coach** (`coach/`): Intervall-Player mit animierten Übungen, Wochenplan (3× Kettlebell, bis zu 2× Calisthenics), Bewertung nach jeder Einheit und automatische Anpassung des nächsten Monats.
- **Tagesziel 79 → 70** (`tagesziel/`): Tageskarte mit Kalorien, Makros, Gewicht, Schritten, Training und Checkliste, dazu Gewichtskurve und Phasenplan.

Die Startseite (`index.html`) verlinkt beide Apps und hat eine **Datensicherung** (Export und Import als JSON-Datei).

## Aufs Handy bringen

1. GitHub Pages einschalten: *Settings → Pages → Source: Deploy from a branch → Branch: `main`, Ordner `/ (root)`*. (Bei einem kostenlosen GitHub-Konto geht das nur, wenn das Repository öffentlich ist.)
2. Nach ein bis zwei Minuten ist die App unter `https://<benutzername>.github.io/<repository>/` erreichbar.
3. **iPhone:** Link in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
   **Android:** Link in Chrome öffnen → Menü ⋮ → „App installieren“.

Danach startet die App vom Home-Bildschirm im Vollbild und funktioniert auch offline.

## Wichtig: Daten

Alle Einträge liegen nur im Browser-Speicher des Handys (localStorage). Beide Apps teilen sich diesen Speicher, weil sie unter derselben Adresse laufen.

- Browser-Daten löschen oder App deinstallieren löscht auch die Einträge.
- iOS kann den Speicher einer Web-App löschen, wenn sie mehrere Wochen nicht geöffnet wird.
- Deshalb regelmäßig auf der Startseite **„Sicherung herunterladen“** tippen und die Datei z. B. in iCloud Drive oder Google Drive ablegen.

Die Sync-Funktion „im Claude-Konto gespeichert“ aus den ursprünglichen Artefakten gibt es hier nicht. Daten aus den Artefakten werden nicht automatisch übernommen.

## Änderungen veröffentlichen

Nach jeder Änderung an den Dateien in `sw.js` die Zeile `const VERSION = 'v1';` hochzählen (`v2`, `v3` …). Sonst zeigt das Handy weiter die alte, zwischengespeicherte Version.

## Aufbau

```
index.html            Startseite mit Datensicherung
coach/index.html      Kettlebell Coach
tagesziel/index.html  Tagesziel 79 → 70
app.js                Service-Worker-Registrierung, Zurück-Knopf
sw.js                 Offline-Cache
manifest.webmanifest  App-Name, Icons, Farben
icons/                App-Icons
```
