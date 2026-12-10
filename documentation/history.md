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

## 09./10.12.2026 (Nacht) – Vorlage Bahnfahrzeiten (Abschnitt 7)

- **What:** `current.ipynb` Abschnitt 7: Bahnhof je Flughafen (DB-Schreibweise), 65 Messungen (Nr. 1–39 Stadt Hbf → Hbf, Nr. 40–65 Flughafen = Hbf der anderen Stadt → Bahnhof am Drehkreuz-Flughafen), Vergleichswert Berlin–Hannover aus dem Fahrplan 2019 (`fredlockheed/db-fv-gtfs`, CC BY 4.0, Dateien in `data/gtfs_db_fv_2019/`), Messvorschrift und Datei `data/bahnfahrzeiten_erhebung.csv` zum Ausfüllen in Excel (+ Info-Datei).
- **Why:** Die Bahnfahrzeit (Stand 2024) gibt es nicht als fertige Tabelle; ein frei herunterladbarer GTFS-Stand 2024 wurde nicht gefunden (geprüft 10.12.2026). Deshalb Handerhebung im Fahrplan 2027 mit Rückrechnung auf 2024.
- **Decisions:** Reisetag Di 26.01.2027 (Köln Hbf 08.–19.01.2027 gesperrt); Zugnummern je Messung; Direktverbindung nur bis 3 h erfasst; Rückrechnung ohne Vorzeichen (heute schneller / langsamer) mit Beleg, Verschlechterungen gezielt suchen; Stichprobe ≥ 5 gegen unabhängige Quelle; Frankfurt–München: Mittelwert der zwei Flughafen-Messungen, Robustheitsprüfung 2 zusätzlich getrennt nach Drehkreuz; Berlin–Lehrte-Umleitung über Vergleichswert 98 min abziehen, ±10 min als Sensitivität.
- **Result:** Testlauf auf einer Kopie mit denselben Daten: alle Kontrollen bestanden, Vergleichswert 98 Minuten (Januar bis Juli 2019 wegen Bauarbeiten 115 Minuten). Lauf auf dem eigenen Rechner am 10.12.2026: alle 38 Code-Zellen ohne Fehler, dieselben Werte; Erhebungsdatei mit 65 leeren Messungen angelegt.

## 10.12.2026 (Nacht) – Entfernungen (Abschnitt 8)

- **What:** `current.ipynb` Abschnitt 8: Koordinaten der 18 Flughäfen (OurAirports, Public Domain) und 18 Bahnhöfe (Fahrplan 2019, db-fv-gtfs), Luftlinie Flughafen–Flughafen (alle 48 Strecken) und Bahnhof–Bahnhof (39), schnellste Direktfahrt 2019 je Stadt-Messung, Reisegeschwindigkeits-Prüfung der Erhebung; Dateien `entfernungen.csv`, `flughaefen_koordinaten.csv`, `bahnhoefe_koordinaten.csv`, `bahn_direkt_2019.csv` + Info.
- **Why:** Störgröße Entfernung, Robustheitsprüfung 3 (Reisegeschwindigkeit), automatische Gegenprobe für die Handerhebung (Baustellen, Tippfehler).
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden (zweite Formel, Hbf ≤ 35 km vom eigenen Flughafen: 3–29 km, Dreiecksungleichung, Rücklesen). Flughafen-Entfernungen 137–600 km; Direktfahrten 2019 bei 37 von 39 Strecken, 52–147 km/h (Median 103). Lauf auf dem eigenen Rechner am 10.12.2026: alle 44 Code-Zellen ohne Fehler, dieselben Werte.

## 10.12.2026 (Nacht) – Fahrzeit Stand 2024 je Strecke (Abschnitt 9)

- **What:** `current.ipynb` Abschnitt 9: Funktionen `je_messung` und `je_strecke` (Fahrzeit 2024 = heute + schneller − langsamer; Flughafen getrennt nach Drehkreuz und gemeinsam; Direktverbindung mit Markierung `direkt_annahme`; `direkt_bis_3h` ja/nein/leer; Annahme-Spalten; Lehrte-Markierung; Status Stadt/Flughafen und `vollstaendig`), Dateien `data/bahnfahrzeiten_2024.csv` (+ Excel, Info mit Annahmen), Stichprobe mit vorab festgelegter Regel (9.3). Nach „+“ (16 Punkte) überarbeitet; in 7.4 zusätzlich geprüft: Direktdauer = Dauer bei 0 Umstiegen, „keine bekannt“ unabhängig von Schreibweise.
- **Why:** Die Auswertung braucht eine Zeile je Strecke mit dem Stand 2024 und einen klaren Stand, wann die Daten vollständig sind.
- **Result:** Testlauf auf Kopie: Kontrollen an drei ausgedachten Beispielen bestanden (u. a. Berlin–Köln 350 − 80 = 270; Frankfurt–München Flughafen 205/235 → 220, mit nur einer Messung leer; Tippfehler „3,5“ bricht ab). Mit der echten, noch leeren Erhebung: 0 von 39 vollständig, Stichprobe „unvollständig“. Lauf auf dem eigenen Rechner am 10.12.2026: alle 48 Code-Zellen ohne Fehler, dieselben Werte.

## 10.12.2026 (Nacht) – Auswertung vorbereitet (Abschnitt 10)

- **What:** `current.ipynb` Abschnitt 10: 10.0 Befunde der Flugseite (echte Daten, ohne Bahn); Funktionen für Spearman-ρ (ein- und zweiseitig), partielle Rangkorrelation, Bootstrap-Konfidenzintervall, Stärke nach Cohen; Entscheidungsregel mit fünf Robustheitsprüfungen (Kriterium: Richtung und mindestens halb so groß wie ρ(a)) und Ausgang „gegenläufig“; Zusatzrechnungen mit Hinweis „empfindlich gegenüber …“ (Berlin–Lehrte ±10, ohne „keine bekannt“, ohne je einen Flughafen); 10.3 mit Voraussetzungen wie in 9; Ergebnisdateien + Info mit Paketversionen. Paketzelle installiert nur Fehlendes und schreibt `requirements.txt`. Nach „+“ (16 Punkte) überarbeitet.
- **Why:** Regeln vor der Erhebung der Bahnfahrzeiten festlegen; die Flugseite war bekannt (Drehkreuz-Effekt) und ist offen dokumentiert.
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden, u. a. Handrechnung ρ = 0,8, partielle Rangkorrelation über zwei Rechenwege, Verdrahtung über drei Testfälle (gestützt und robust / gestützt, nicht robust wegen Prüfung 2 / nicht gestützt, gegenläufig); 10.3 mit ausgedachten vollständigen Daten durchgespielt. 10.0 (echt): mit Drehkreuz −25,5 % (24), ohne −78,6 % (8); ρ(Entfernung, Veränderung) (a) −0,33 (p = 0,064), (b) −0,17 (p = 0,287). Lauf auf dem eigenen Rechner am 10.12.2026: alle 52 Code-Zellen ohne Fehler, dieselben Werte (Python 3.14.6, polars 2.2.0, scipy 1.18.1).

## 10.12.2026 – Bahnfahrzeiten automatisch aus den Fahrplandaten (Abschnitt 7 neu, 8.4, 9.0)

- **What:** `current.ipynb` Abschnitt 7 umgebaut: Statt Handerhebung in der DB-App rechnet das Notebook die schnellste Verbindung aus den Soll-Fahrplandaten 2027 (gtfs.de, Daten von DELFI e. V., CC BY 4.0; Fern- und Regionalverkehr, `data/gtfs_aktuell/`, nicht im Repo). 7.4 Laden und Prüfen (Gültigkeit, Bahnhofsnamen, nur Züge, Prüfsumme), 7.5 Rechenweg (rückwärts vom Ziel, `join_asof`) mit Kontrollen an einem Mini-Fahrplan, 7.6 alle 65 Messungen an Di–Do 15.–17.12.2026 mit Kontrollen (Direktverbindungen über zweite Rechnung, Lehrte, Umsteigezeit 5/10 min, Unterschiede zwischen den Tagen), 7.7 `data/bahnfahrzeiten_2027.csv` (+ Excel, Info mit Stand und SHA-256). 8.4 prüft jetzt diese Fahrzeiten. Abschnitt 9: neue Eingabezelle 9.0 (`AENDERUNGEN_SEIT_2024`, `STICHPROBE_2024`, `RUECKRECHNUNG_FERTIG`), `je_messung` mit Zahlen statt Text, Kontrollen angepasst. Alte Erhebungsvorlage (`bahnfahrzeiten_erhebung.csv` + Info) gelöscht.
- **Why:** Handerhebung hätte 4–5 Stunden gekostet und wäre schwer nachprüfbar gewesen. Gleiche Daten + gleicher Code = gleiches Ergebnis.
- **Decisions:** Reisetage 15.–17.12.2026 (erste Woche im Fahrplan 2027, die ganz in den Daten liegt), schnellste der drei Tage; Abfahrt 06–20 Uhr; höchstens 3 Umstiege; Umsteigezeit 7 min [Einschätzung]; S-Bahn-Teile der Hauptbahnhöfe und der Regionalbahnhof am Flughafen Frankfurt zählen als derselbe Bahnhof; Regionalverkehr nur mit Halt an einem der 18 Bahnhöfe; Lehrte: bereinigt = 98 min + Fahrzeit ab Hannover im durchgehenden Zug. Regeln in Abschnitt 10 unverändert.
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden. 35 Verbindungen direkt, 25 mit einem, 5 mit zwei Umstiegen; z. B. Berlin–München 3:54, Frankfurt–Stuttgart 1:17. Lehrte bereinigt: Berlin–Köln 4:15 (Umweg 31 min), Berlin–Düsseldorf 4:18 (29 min). 8.4: nur die beiden Lehrte-Strecken auffällig. Umsteigezeit 10 statt 7 min: bis +26 min (Dresden–München). Rückrechnung noch offen (Recherche), deshalb 0 von 39 Strecken vollständig; Abschnitt 10 wartet. Lauf auf dem eigenen Rechner am 10.12.2026: alle Code-Zellen ohne Fehler, `bahnfahrzeiten_2027.csv` Byte für Byte gleich wie im Testlauf.

## Markdown syntax:

**Bold text** – Make text bold.

*Italic text* – Make text italic.

[Link text](https://example.com) – Insert a hyperlink.

![Alt text](image.png) – Insert an image.

- Item – Create an unordered list.
1. Item – Create an ordered list.

> Quote – Create a blockquote.
