---
title: Favicon-Größen 2027 – der komplette Leitfaden (16, 32, 48, 180, 192, 512)
description: Welche Favicon-Größen Sie für Browser, die Google-Suche, iPhone und Android wirklich brauchen – mit den HTML-Tags und wie Sie alle aus einem Bild erstellen.
keywords: favicon größe, favicon maße, apple touch icon größe, favicon 32x32, android icon größe, favicon erstellen
---
Das Favicon ist das kleine Symbol in Browser-Tabs, Lesezeichen und Google-Suchergebnissen. Es ist winzig, doch ein fehlendes oder unscharfes Favicon lässt eine Website unfertig wirken. Diese Größen zählen heute – viel weniger, als alte Anleitungen behaupten.

## Die Favicon-Größen, die Sie brauchen

| Datei | Größe | Genutzt von |
| --- | --- | --- |
| favicon.ico | 16 × 16, 32 × 32, 48 × 48 (in einer Datei) | Ältere Browser, die Standardanfrage /favicon.ico |
| icon.svg | Skalierbar | Moderne Browser (kann sich an den Dunkelmodus anpassen) |
| apple-touch-icon.png | 180 × 180 | Home-Bildschirm von iPhone und iPad |
| icon-192.png | 192 × 192 | Android-Startbildschirm (Web-Manifest) |
| icon-512.png | 512 × 512 | Android-Splashscreen, PWA-Installation |

## Favicons in der Google-Suche

Google zeigt Favicons neben den Ergebnissen. Die Richtlinien verlangen ein quadratisches Icon, dessen Größe ein **Vielfaches von 48 × 48 px** ist (48, 96, 144...), unter einer stabilen URL, die Google crawlen kann. Ein SVG-Favicon funktioniert ebenfalls.

## Das HTML

Platzieren Sie Folgendes im Head der Seite:

- einen Link mit rel *icon* auf /favicon.ico (sizes 32x32)
- einen Link mit rel *icon* auf /icon.svg (type image/svg+xml)
- einen Link mit rel *apple-touch-icon* auf /apple-touch-icon.png
- einen Link mit rel *manifest* auf /site.webmanifest, das die 192- und 512-px-Icons auflistet

Frameworks wie Next.js und die meisten CMS erzeugen diese Tags automatisch, sobald Sie die Icon-Dateien hinzufügen.

## Design-Tipps

- **Einfache Formen** – ein Buchstabe, ein markantes Symbol. Details verschwinden bei 16 px.
- **Hoher Kontrast** – auf hellen und dunklen Tabs testen.
- **Quadratische Fläche** mit etwas Rand.
- **Kein dünner Text** – er wird unlesbar.

## Alle Größen aus einem Bild erstellen

1. Starten Sie mit einem quadratischen Logo von mindestens **512 × 512 px**.
2. Öffnen Sie den [Bildverkleinerer](/) und fügen Sie es hinzu.
3. Nutzen Sie **Presets → Favicon 64**, **Avatar 128/256/512** oder geben Sie 180 × 180 und 192 × 192 ein.
4. Exportieren Sie als **PNG**, um die Transparenz zu erhalten.
5. Laden Sie jede Größe herunter. Für die favicon.ico kombinieren Sie die 16/32/48-PNGs mit einem beliebigen ICO-Konverter oder liefern stattdessen ein SVG/PNG-Icon aus.

## Häufige Fragen

### Was ist die Standard-Favicon-Größe?

32 × 32 px für Browser-Tabs, aber liefern Sie auch 180 × 180 für Apple und 192/512 für Android.

### Darf ein Favicon ein PNG sein?

Ja. Alle modernen Browser akzeptieren PNG- und SVG-Favicons. ICO braucht man nur für sehr alte Browser und die Standardanfrage /favicon.ico.

### Warum erscheint mein Favicon nicht bei Google?

Prüfen Sie, ob es quadratisch ist, ein Vielfaches von 48 px, im Head eingebunden und nicht per robots.txt blockiert. Google kann Tage oder Wochen für die Aktualisierung brauchen.

## Fazit

Sie brauchen ein 32-px-Tab-Icon (ICO oder SVG), ein 180 × 180 Apple Touch Icon und 192/512-px-Icons für Android. Erstellen Sie sie aus einem quadratischen 512-px-Logo, und Ihre Website wirkt überall gepflegt.
