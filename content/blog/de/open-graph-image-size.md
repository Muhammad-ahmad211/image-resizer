---
title: Open-Graph-Bildgröße (1200 × 630) – Link-Vorschaubilder erklärt
description: Die ideale og:image-Größe für Link-Vorschauen auf Facebook, LinkedIn, X, WhatsApp und Slack – 1200 × 630 erklärt, dazu die Meta-Tags und häufige Fehler.
keywords: open graph bildgröße, og image größe, link vorschau bildgröße, og:image maße, social share bild größe, 1200x630
---
Wenn jemand Ihre Seite teilt, entscheidet die Vorschaukarte – Bild, Titel und Beschreibung – darüber, ob geklickt wird. Dieses Bild stammt aus den **Open-Graph**-Tags der Seite. Stellen Sie die Größe einmal richtig ein, und jeder Share wirkt professionell.

## Die ideale Open-Graph-Bildgröße

| Eigenschaft | Empfehlung |
| --- | --- |
| Größe | **1200 × 630 px** |
| Seitenverhältnis | 1,91:1 |
| Minimum | 600 × 315 px (kleinere Bilder erhalten ein Mini-Vorschaubild) |
| Dateigröße | Unter etwa 1 MB (manche Apps ignorieren Dateien über 5 MB) |
| Format | JPG oder PNG (WebP wird nicht überall unterstützt) |

1200 × 630 funktioniert auf Facebook, LinkedIn (1200 × 627 ist praktisch gleich), großen X-Cards, WhatsApp, Slack, Discord und iMessage.

## Die Meta-Tags

Fügen Sie diese in den Head jeder Seite ein:

- **og:image** – die vollständige, absolute URL des Bildes (https://...).
- **og:image:width** und **og:image:height** – 1200 und 630.
- **og:image:alt** – eine kurze Beschreibung.
- **twitter:card** mit dem Wert *summary_large_image* für eine große Vorschau auf X.

Die meisten Website-Baukästen und Frameworks (WordPress-SEO-Plugins, Shopify, Next.js) erlauben das pro Seite.

## Design-Tipps

- **Text in der Mitte** – manche Apps beschneiden die Ränder oder zeigen eine quadratische Version.
- **Große, kurze Überschrift** – Vorschauen sind auf dem Handy klein.
- **Branding** – Logo oder Seitenname in einer Ecke.
- **Keine winzigen Details** – sie verschwinden in Vorschaugröße.

## Häufige Fehler

- **Relative URLs** (/images/og.png) – viele Crawler brauchen die vollständige https://-Adresse.
- **Bild zu klein** – unter 600 px Breite gibt es nur ein kleines Seitenvorschaubild.
- **Riesige Dateien** – WhatsApp und andere Apps überspringen Bilder ab einigen hundert KB bis wenigen MB.
- **Altes Bild im Cache** – Plattformen speichern Vorschauen zwischen. Nutzen Sie den Sharing Debugger von Facebook oder den Post Inspector von LinkedIn zum Aktualisieren.

## So erstellen Sie ein 1200 × 630-Bild

1. Öffnen Sie den [Bildverkleinerer](/) und fügen Sie Ihr Bild hinzu.
2. Deaktivieren Sie das Schloss und geben Sie **1200 × 630** ein.
3. Wählen Sie **Fill** (Füllen), um ohne Strecken auf 1,91:1 zuzuschneiden.
4. Exportieren Sie als JPG mit Qualität ~85 (oder PNG für textlastige Grafiken) und prüfen Sie, dass die Datei deutlich unter 1 MB liegt.

## Häufige Fragen

### Wie groß sollte ein og:image sein?

1200 × 630 px, 1,91:1, unter etwa 1 MB.

### Warum zeigt meine Link-Vorschau kein Bild?

Häufige Ursachen: fehlender og:image-Tag, relative URL, durch robots.txt blockiertes Bild oder eine gecachte Vorschau. Nutzen Sie das Debug-Werkzeug der Plattform zum erneuten Abrufen.

### Brauche ich ein anderes Bild für X (Twitter)?

Nein. X nutzt og:image, wenn kein twitter:image gesetzt ist; 1200 × 630 erscheint gut als große Card. Die übrigen Größen finden Sie unter [X-Bildgrößen](/de/blog/x-twitter-image-sizes).

## Fazit

Nutzen Sie ein JPG oder PNG mit 1200 × 630 unter 1 MB und absoluter URL, halten Sie Wichtiges in der Mitte, und jeder Share Ihrer Website wirkt gepflegt.
