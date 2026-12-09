# Project history

## 09.12.2026

- **What:** Thema festgelegt („Bahn statt Flugzeug? Innerdeutscher Flugverkehr 2019–2024 und die Bahnfahrzeit“), Onepager v0 erstellt, Repo als Fork angelegt, erstes Notebook `current.ipynb` (Abschnitte 0–5: Eurostat-Daten laden, speichern, prüfen).
- **Why:** Projektstart; Onepager für die Sitzung am 10.12.; die Rohdaten sind die Grundlage aller weiteren Schritte.
- **Result:** Quelle Eurostat `avia_par_de` (beförderte Passagiere, Jahreswerte 2019–2024, Datenstand 22.10.2025) ist per Schnittstelle abrufbar; die Rohdatei wird in `data/` gespeichert. Notebook läuft (4.814 Zeilen, davon 383 innerdeutsch in 100 gerichteten Code-Paaren); Kontrollwerte Berlin–München bestätigt (Tegel→München 2019 = 1.933.817; BER→München 2024 = 918.533; Gegenmeldung 918.308). Download unter Windows brauchte `truststore` (SSL-Zertifikatsfehler). Auffällig: Spiegelmeldungen, Codewechsel Tegel/BER, Lücken als fehlende Zeilen, Paar Friedrichshafen→Friedrichshafen.

## 09.12.2026 (abends) – Bereinigung

- **What:** `current.ipynb` Abschnitt 6.1–6.5: Berlin zusammengefasst (Tegel + Schönefeld/BER), eine Meldung je Strecke (alphabetisch kleinerer Code, sonst Gegenmeldung), breite Tabelle 2019–2024, Auswahl der Strecken mit mindestens 100.000 Passagieren 2019, gespeichert als `data/strecken_2019_2024.csv` (+ Excel-Fassung, Info-Datei mit Quelle und Eurostat-Hinweis).
- **Why:** Eine saubere Tabelle mit einer Zeile je Strecke ist die Grundlage für Bahnfahrzeiten, Auswertung und Szenario.
- **Result:** Alle Kontrollen bestanden. 48 Strecken mit Werten, davon 39 ausgewählt (98,0 % des Inlandsverkehrs 2019, 99,8 % 2024); 32 vollständig, 7 ohne Wert 2024 („unklar“, 6 davon ohne Drehkreuz). Inlandsverkehr gesamt −48,6 % (Destatis: −48,5 %). Meldung und Gegenmeldung weichen 2019/2024 höchstens 0,61 % ab; einseitige Lücken sind Meldelücken (Gegenseite meldet immer ≥ 15.529). Auswahl unempfindlich gegenüber der Grenze (89.542 / 104.760). Onepager-Grafik korrigiert (Berlin–Köln −82 % statt −83 %, doppelte Rundung).
- **What (6.6):** Flüge (CAF_PAS) und Sitzplätze (ST_PAS) mit derselben Bereinigung als Funktion `bereinige()`; eigene Datei `data/strecken_angebot_2019_2024.csv` (+ Excel, Info). Begleitspalten heißen jetzt einheitlich `quelle_pax_…`, `quelle_fluege_…`, `quelle_sitze_…`.
- **Result (6.6):** Alle Kontrollen bestanden. `bereinige()` liefert für Passagiere exakt die Tabelle aus 6.3 (15 Spalten). Flüge und Sitzplätze haben dieselben 48 Strecken und dieselben Lücken wie die Passagiere. Auslastung 31–81 %, Sitzplätze pro Flug 29–179 (alle Jahre).

## Markdown syntax:

**Bold text** – Make text bold.

*Italic text* – Make text italic.

[Link text](https://example.com) – Insert a hyperlink.

![Alt text](image.png) – Insert an image.

- Item – Create an unordered list.
1. Item – Create an ordered list.

> Quote – Create a blockquote.
