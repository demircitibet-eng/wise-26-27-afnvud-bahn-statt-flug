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

## 10.12.2026 – Fahrzeit 2024 gemessen aus DB-Soll-Daten (Abschnitt 9 neu, 7 und 10 überarbeitet)

- **What:** `current.ipynb` Abschnitt 9 neu: Die Fahrzeit „Stand 2024“ wird aus den Soll-Daten der DB vom Juli 2024 gemessen (deutsche-bahn-data von P. Brömmel, CC BY 4.0, 108 Bahnhöfe; `data/db_soll_2024/`, nicht im Repo, Prüfsumme in der Ausgabe), mit demselben Rechenweg wie 2027. Reisetage Di–Do 2.–4.07.2024; nur Soll-Halte, keine Ersatzzüge, nur Regelzüge. Flughäfen und Friedrichshafen fehlen in den Daten: Änderung übertragen (Hilfsmessung Frankfurt–Ulm). 9.0 Regeln, 9.2 Prüfregel und Gegenprobe gegen 2027 mit Belegen der DB, 9.2b Prüfung einer einzelnen ungeklärten Abweichung. Abschnitt 7 nach „+“ (18 Punkte): beide Fahrtrichtungen (Mittel, aufgerundet), Lehrte-Bereinigung je Richtung, Kontrolle e) gegen Angaben der DB, Erklärzelle zum Rechenweg (Prinzip RAPTOR), GTFS-Dateien jetzt im Repo. Abschnitt 10: Zusatzrechnung Umsteigezeit 5/10 min, „ohne Strecken mit Annahme“; 10.3 wartet, solange eine einzelne Abweichung ungeprüft ist.
- **Why:** Gemessen ist besser als zurückgerechnet: Pressemitteilungen nennen Änderungen nur ungefähr und Verschlechterungen selten. Der Fahrplan 2027 hat neue Sprinter und die Lehrte-Umleitung, die es 2024 nicht gab.
- **Decisions:** Juli 2024 (Fahrplan 2024, vor der Riedbahn-Sperrung ab 15.07.). Regeln vor dem Herunterladen festgelegt und nach „+“ vor der ersten Rechnung mit den Daten 2024 ergänzt (10.12.2026, 11:21 UTC). Regel 3: Messung verwerfen bei weniger als 30 Stadt-Messungen, Berlin–Stuttgart nicht ≥ 30 min oder Hamburg–München nicht ≥ 10 min langsamer als 2027, Median |2024 − 2027| der übrigen > 10 min. Regel 4: Abweichung über 20 min braucht einen Beleg der DB. Belege für Dresden–München, München–Paderborn und München–Münster wurden gesucht, nachdem die Abweichungen sichtbar waren (so vorgesehen), und vor der Auswertung 10.3; der für Hamburg–München stand schon in Regel 3.
- **Result:** Testlauf auf Kopie bis vor 10.3: alle Kontrollen bestanden. Regel 3 erfüllt: 38 von 39 Stadt-Messungen gemessen, Berlin–Stuttgart +49 min, Hamburg–München +21 min, Median |Δ| der übrigen 6,0 min. Gegenprobe: 6 Abweichungen über 20 min, 5 mit Beleg; Bremen–Frankfurt (−22 min) in 9.2b geprüft, kein Messfehler (Anschluss in Hannover 2024 9 min, 2027 28 min). 5b: München–Paderborn 2024 295 min gegen Direktfahrt 2019 253 min (kein ICE Kassel–Paderborn im Juli 2024; offen, ob Baustelle). 39 von 39 Strecken vollständig. 2027 mit beiden Richtungen: Stadt 25 direkt, 11 mit einem, 3 mit zwei Umstiegen. Die echte Auswertung (10.3) wurde im Testlauf nicht gerechnet.
- **Lauf auf dem eigenen Rechner (10.12.2026):** alle Code-Zellen ohne Fehler; `bahnfahrzeiten_2027.csv` Byte für Byte wie im Testlauf, `bahnfahrzeiten_2024.csv` gleich bis auf die letzte Nachkommastelle einer Entfernung. **Ergebnis 10.3 (echte Auswertung): „nicht gestützt“.** (a) ρ = −0,33 (n = 32, 95-%-KI −0,61 bis 0,06, p zweiseitig 0,069), (b) ρ = −0,20 (n = 39, p zweiseitig 0,23); Richtung entgegen der Hypothese, nicht signifikant. Entfernung herausgerechnet −0,07, Drehkreuz herausgerechnet −0,18; ohne Frankfurt +0,22 (n = 20). Die kurzen Bahnstrecken sind fast alle Frankfurt-Zubringer mit kleinen Verlusten. Zelle „Was 10.3 zeigt“ ergänzt.

## 10.12.2026 – Szenario „Schwelle s“ (Abschnitt 11)

- **What:** `current.ipynb` Abschnitt 11: Anteil von Passagieren, Flügen, Sitzplätzen und Personenkilometern 2024 (Bezugsgröße: alle 48 Inlandsstrecken laut `avia_par_de`) auf Strecken mit Bahnfahrzeit ≤ s; feste Schwellen 2,5 / 3 / 4 / 6 h, kleinste Schwelle für 25 und 50 % (Teilfrage 2) mit Empfindlichkeit (Umsteigezeit 5/10 min, Fahrplan 2027) und Vergleich mit dem Verkehr 2019. Regel nach französischem Muster (Dekret Nr. 2023-385) mit dem Fahrplan 2027: Fernbahnhof am Flughafen, wo vorhanden (aus den Daten: BER, Düsseldorf, Köln/Bonn, Leipzig/Halle, Frankfurt), Direktfahrten ≤ s in jeder Richtung, mindestens 2 je Tag und Richtung, mehr als 8 h vor Ort an beiden Enden, an allen drei Reisetagen; Vergleich ohne Flughafen- bzw. ohne 8-h-Bedingung. Grafik mit Schieberegler (altair, `documentation/grafiken/szenario_schwelle.html`). Nach „+“ (13 Punkte) überarbeitet.
- **Why:** Teilfrage 2 beantworten, mit realistischer Lesart der französischen Regel und Klimabezug; Grafik = Kern des MVP.
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden. Hauptrechnung: 25 % der Passagiere bei 3:23–3:34 h, 50 % bei 3:54 h; 2,5 h: 11,1 % der Passagiere, 5,4 % der Personenkilometer. Regel nach französischem Muster: 2,5 h nur 6,2 %; ein Viertel erst ab 7:34 h, die Hälfte nie (höchstens 43,7 %), u. a. weil vom BER kein Fernzug direkt nach München, Frankfurt, Köln, Düsseldorf oder Stuttgart fährt (24,7 % der Passagiere).

## 10.12.2026 – Einfaches Modell und Streudiagramm (Abschnitt 12)

- **What:** `current.ipynb` Abschnitt 12: Theil-Sen-Gerade Veränderung 2019 → 2024 gegen Bahnfahrzeit 2024 (Rechnung a, 32 Strecken) mit 95-%-KI; Empfindlichkeit (b) mit −100 % / −90 %, beschreibend getrennt nach Streckentyp; Validierung Leave-one-out gegen den Median ohne Bahnfahrzeit; Was-wäre-wenn (Bahn Y Minuten schneller, nur innerhalb der beobachteten Fahrzeiten); Kontrollen an ausgedachten Beispielen (u. a. Ausreißer); Dateien `modell_theil_sen.csv`, `modell_info.md`; Streudiagramm (altair, `documentation/grafiken/streudiagramm.html`). Grafik 11.5 vorher überarbeitet (Beschriftung der vier Regeln direkt an der Kurve).
- **Why:** Lernziel Modellierung (MOSES); Kerngrafik 1 für Onepager, Vortrag und Website.
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden. Steigung −6,9 Prozentpunkte je Stunde (95-%-KI −16,8 bis +0,9); Leave-one-out: Gerade 25,3, Median 25,9 Prozentpunkte → Bahnfahrzeit sagt praktisch nichts voraus. Was-wäre-wenn (30 min schneller): +3,4 Prozentpunkte – zeigt die Grenze der Übertragungsannahme, keine Wirkung.

## 10.12.2026 – Abschnitt 12 nach Prüfung „+“ überarbeitet

- **What:** Validierung mit vier Modellen (Median, Gerade Bahnfahrzeit, Median je Typ, Gerade je Typ) und Bootstrap-Intervall der Fehlerdifferenz; Was-wäre-wenn mit Regel „keine Fluggastzahl, wenn 0 im KI“; Grenzen mit Zahlen (gewichtete Gerade, Weglassprobe je Flughafen, ρ Bahnfahrzeit–Entfernung); unabhängige Nachrechnung der Steigung statt tautologischer Kontrolle; Test „Scheinsteigung“; „Schätzung“ statt „Kalibrierung“; Streudiagramm mit Geraden je Typ und Größenlegende, neue Datei `modell_validierung.csv`. Danach auf Wunsch entschlackt und in zwei Grafiken geteilt: Streudiagramm nur mit Geraden je Typ, gestrichelter Gesamtgerade, direkt beschrifteten Linien und 8 Streckennamen (ohne Kopftabelle, KI-Fläche und Inlandslinie); neue Balkengrafik der Validierung (12.6, `documentation/grafiken/validierung.html`).
- **Why:** Prüfung „+“ (13 Punkte): Kernaussage „Streckentyp erklärt es“ war nicht geprüft, Was-wäre-wenn gab eine Scheingenauigkeit, Grafik zeigte eine Scheinsteigung.
- **Result:** Testlauf auf Kopie: alle Kontrollen bestanden. Leave-one-out (MAE): Median 25,9, Gerade 25,3, Median je Typ 16,6, Gerade je Typ 16,4 Prozentpunkte → Typ klar besser (−9,3; Intervall −15,7 bis −3,6), Bahnfahrzeit zusätzlich zum Typ ohne Gewinn (−0,2). Weglassprobe: Steigung −16,1 (ohne München) bis +4,6 (ohne Frankfurt).

## 10.12.2026 – Onepager v1

- **What:** `documentation/onepager/onepager-project_v1.pptx` (v0 bleibt): neuer Block „Ergebnisse (Stand 10.12.2026)“ (Hypothese nicht gestützt, Streckentyp entscheidend, Szenario Flugverbot), Datensatz um eigene Bahnfahrzeiten 2024/2027 ergänzt, Roadmap auf Stand gebracht; Balkendiagramm aus v0 ersetzt durch eine kompakte Fassung des Streudiagramms aus Abschnitt 12 (als Bild, Schrift für eine Seite vergrößert).
- **Why:** ISIS-Aufgabe „Onepager mit aktuellem Fortschritt überarbeiten“; Stand für die Sitzung am 17.12.
- **Result:** eine Seite mit Fragestellung, Ergebnissen, Mehrwert, Datensatz, Quellen, Roadmap und Grafik.

## 15.12.2026 – Onepager v2 (verständlicher)

- **What:** `documentation/onepager/onepager-project_v2.pptx`: Texte in einfacher Sprache ohne Fachkürzel (kein ρ/p, „im Mittel“ statt Median), Grafik ohne Gesamtgerade, mit Lesehilfe; Roadmap um nächste Schritte ergänzt (Angebot oder Nachfrage, Literatur, Bezug zu agentenbasierten Modellen).
- **Why:** Vorstellung im Kurs am 17.12. (max. 5 Minuten, Wunsch der Dozentin); v1 war zu technisch.
- **Result:** Onepager, den man ohne Vorwissen lesen kann.
- **Nachtrag:** v2 aktualisiert: alle 8 großen Strecken direkt beschriftet (u. a. Frankfurt–Hamburg, Berlin–München), damit Punkte eindeutig zuzuordnen sind.

## 16.12.2026 – README: Projektbeschreibung, Quellen und Lizenzen

- **What:** `README.md`: Projekttitel, Frage und Datenüberblick statt Vorlagentext; Hinweis auf den Onepager-Ordner statt der nicht vorhandenen `summary_onepage.ipynb`; neue Tabelle „Datenquellen und Lizenzen“ (Eurostat mit Änderungs- und Haftungshinweis; gtfs.de `fv_free`/`rv_free` CC BY 4.0 mit „Schedule data generated by gtfs.de (Daten von DELFI e. V.)“ und den Beteiligten aus `attributions.txt` inkl. OpenStreetMap contributors; db-fv-gtfs 2019 CC BY 4.0; OurAirports gemeinfrei; deutsche-bahn-data CC BY 4.0).
- **Why:** Das Repo ist öffentlich und enthält Fahrplandateien; die Lizenzen verlangen Namensnennung, Eurostat zusätzlich Änderungs- und Haftungshinweis. Besucher (Kurs, Workshop-Gäste) sollen sofort sehen, worum es geht.
- **Result:** Alle Quellen im Repo mit Lizenz und Pflichtangaben an einer Stelle; dieselbe Tabelle kommt später auf die Daten-Seite der Website.
- **Nachtrag:** Lizenz auf gtfs.de selbst geprüft (Feeds-Seite verlinkt CC BY 4.0); `bahnfahrzeiten_2024*` bei gtfs.de ergänzt (Flughafen-Bahnhöfe aus dem Fahrplan 2027 übertragen); Gültigkeit der Fahrpläne angegeben.

## 16.12.2026 – Website-Gerüst (Quarto)

- **What:** Website nach dem Beispielprojekt des Kurses (ISIS „Selbststudium Teil 2“, 16.12.): `_quarto.yml` (ersetzt die alte Vorlage), Seiten `index.qmd` (Einleitung), `02-data-analysis.qmd` (Daten), `03-data-exploration.qmd` (Datenexploration), `04-about.qmd` (Über das Projekt), `styles.css`, Workflow `.github/workflows/publish.yml` (unverändert aus dem Beispielprojekt), `.gitignore` um `_site/` und `_freeze/` ergänzt. Seitentitel deutsch; Notebooks bleiben in `ipynb-collection/`, Code wird beim Erstellen der Website nicht ausgeführt.
- **Why:** „Website, Jupyter Notebooks und history.md sind gemeinsam Bestandteil der finalen Abgabe“ (ISIS 16.12.2026).
- **Result:** Website mit vier Seiten (noch Platzhalter mit den Vorgaben als Kommentar), lokal mit Quarto 1.6 fehlerfrei erstellt; wird nach jedem Push automatisch auf GitHub Pages veröffentlicht.

## 16.12.2026 – Website-Inhalte, Abschnitt 13 (Angebot oder Nachfrage) und 14 (Grafiken für die Website)

- **What:** `current.ipynb` Abschnitt 13: Fluggäste, Sitzplätze und Flüge je Streckentyp 2019 → 2024 (Summen über 32 Strecken), Auslastung, Einordnung nach vorab festgelegter Regel (Grenze 5 Pp., Gegenprobe 3/10 Pp.), Erholungskurve 2019–2024 (27 Strecken); Dateien `angebot_nachfrage.csv`, `erholung_2019_2024.csv` + Info. Abschnitt 14: schreibt vier Grafiken als Vega-Lite-Dateien nach `grafiken/` (Karte 2019/2024, Streudiagramm, Szenario mit Regler, Umschalter französische Regel und Liste betroffener Strecken, Angebot/Fluggäste), jeweils mit Datentabelle. Website: Texte für Einleitung, Daten, Datenexploration, Über das Projekt; Kennzahl-Kacheln; Literatur (Reiter u. a. 2022, Oesingmann & Ennen 2025, Wozny 2025, Bruno u. a. 2025, Décret 2023-385, DLR 2025); Variablentabelle; eigenes Design (`theme.scss`), Grafik-Bibliothek lokal in `js/`; Umriss Deutschland `data/deutschland_umriss.geojson` (Natural Earth, gemeinfrei).
- **Why:** Abgabe = Website + Notebooks + history.md (ISIS 16.12.); Vorgaben der Platzhaltertexte (Quellen, Variablen, Grenzen, Belege, barrierearme Grafiken, lauffähiges Notebook).
- **Result:** Abschnitt 13: in beiden Gruppen liefen Angebot und Fluggäste zusammen (Frankfurt/München −33 % Fluggäste / −38 % Sitzplätze; übrige −76 % / −73 %); Einordnung nach Regel „nicht eindeutig“. Erholung: Frankfurt/München 2024 bei 73 % der Fluggäste von 2019, übrige bei 24 %. Website lokal mit Quarto 1.6 geprüft (Desktop und Handybreite).
- **Nachtrag (Prüfung „+“):** Karte mit Auswahl nach Flughafen und Gruppe und Summenzeile (z. B. Berlin: 5 Strecken, 8,1 → 2,9 Mio. Fluggäste, −64 %); Unterschied Median je Strecke / Summe je Gruppe / Erholungskurve (19 statt 24 Strecken) im Text erklärt; Fahrplanjahre bei 11 % und 6 % genannt; Quelle Oesingmann & Ennen mit frei zugänglicher Fassung.
- **Achtung, feste Zahlen im Text:** Die Kennzahlen stehen in `index.qmd` (Kacheln, „Worum es geht“) und `03-data-exploration.qmd` (Abschnitte 1–3) als Text, nicht aus dem Notebook. Bei jeder neuen Rechnung dort von Hand prüfen: −49 % (22,9 → 11,8 Mio.), Median −25 % / −79 % (24 / 8 Strecken), 11 % (Fahrplan 2024) und 6 % (Fahrplan 2027), 56 % bei 4 h, Steigung −6,9 Pp./h (KI −16,8 bis +0,9), Fehler 16,6 / 25,3 / 25,9 Pp., Summen −33 % / −38 % und −76 % / −73 %, Auslastung 70,6 → 75,5 % und 70,0 → 61,6 %, Erholung 73 % / 24 %, Median mit Lücken −85 %.

## 16.12.2026 – Folgerungen, Ausblick, Datenquellen in der Literatur, Grafikbeschreibungen für Screenreader

- **What:** `03-data-exploration.qmd`: neue Abschnitte „Was heißt das?“ (vier vorsichtige Folgerungen) und „Ausblick: Was ein agentenbasiertes Modell ergänzen könnte“ (Bezug zu MoTMo, Schutera, Scholz & Wolf 2026). `index.qmd`: Literatur um MOZAIC und einen Teil „Daten“ ergänzt (Eurostat, gtfs.de/DELFI, Brömmel, db-fv-gtfs, Natural Earth, OurAirports). `current.ipynb`: neue Zelle in 13.1 (Anteil der beiden Gruppen an allen Inlandsfluggästen); in 14.1–14.4 bekommt jede Grafik eine Beschreibung (`description`), die Vega als Vorlesetext (`aria-label`) an die Grafik hängt; die vier Dateien in `grafiken/` neu geschrieben.
- **Why:** Eigene Prüfung der Website: Ergebnisse standen da, aber nicht, was daraus folgt; der Bezug zum Kurs (agentenbasierte Modelle) fehlte; Datensätze standen nur in der Quellentabelle, nicht in der Literatur; Screenreader fanden in den Grafiken keinen Text.
- **Result:** Frankfurt/München 2019 68,4 % und 2024 87,8 % aller Inlandsfluggäste, übrige Strecken der Auswahl 29,6 % und 12,0 % (Bezug: alle 48 Strecken). MoTMo lässt Flugreisen und Fernverkehr laut Abschnitt 3.1 des Papers aus („depend on a very different behavioral context“). Lokal mit Quarto 1.6 geprüft: alle vier Grafiken haben role „graphics-document“ und die Beschreibung als aria-label.
- **Achtung, feste Zahlen im Text (zusätzlich):** „fast neun von zehn“ (87,8 %), „gut zwei Drittel“ (68,4 %), 12 % und „knapp 30 %“ (übrige Strecken), „drei Viertel der Sitzplätze“ (−73 %); die Grafikbeschreibungen in Abschnitt 14 nennen 11 %, 6 %, 56 % und „etwa 70“ / „etwa 25“ als Text.

## 16.12.2026 – Archiv: zwei verworfene Ansätze für die Bahnfahrzeiten

- **What:** `archive.ipynb` gefüllt: Übersicht (Ansatz, gebaut, ersetzt, ersetzt durch, Grund) und je Ansatz Idee, was gebaut wurde, warum verworfen, was geblieben ist. Darunter die unveränderten Zellen aus `current.ipynb` im Stand 6e45605 mit den damaligen Ausgaben: A = Handerhebung in der DB-Auskunft (alter Abschnitt 7.4), B = Rückrechnung der Fahrzeit 2027 auf 2024 (alter Abschnitt 9). Hinweis „nicht ausführen“ mit Grund und Link zur damaligen Fassung auf GitHub.
- **Why:** Die Vorlage sieht im Archiv Arbeitsschritte vor, „auch wenn sie zu keinen Ergebnissen geführt haben“. Beide Ansätze wurden am 10.12.2026 gebaut und ersetzt (A: d726cf4 → 859f6c7, B: 026592d → 3757b8e); ohne Archiv wären sie nur in der Git-Historie sichtbar.
- **Result:** 23 Zellen (7 Code). Keine neuen Rechnungen; die Gründe stammen aus den Einträgen vom 10.12.2026 in dieser Datei.

## 16.12.2026 – Playground: Hinweis, wo ausprobiert wurde

- **What:** `playground.ipynb`: kurzer Hinweis und Tabelle „Was ausprobiert wurde und wo es steht“ (acht Versuche in `current.ipynb`, je mit Abschnitt und Ergebnis: Mini-Fahrplan 7.5, zweite Rechnung und Umsteigezeit 7.6, ausgedachte Beispiele 9.3, Teilrechnungen 10.3, Lesarten der Regel 11.3, Modellvergleich 12.2, Was-wäre-wenn 12.3).
- **Why:** Ausprobiert wurde direkt in `current.ipynb`, damit jeder Versuch neben der Rechnung steht, die er prüft, und bei „Run All“ mitläuft. Ein leerer Playground hätte das nicht gezeigt.
- **Result:** Keine neuen Rechnungen; alle Zahlen aus dem Lauf vom 16.12.2026.

## 16.12.2026 – Website nach der Aufgabenstellung neu gegliedert

- **What:** Seiten nach den Vorgaben des Beispielprojekts (Platzhaltertexte in github.com/stefaniecarolin/wise-26-27-afnvud-beispielprojekt, Stand 16.12.2026) umgebaut. Einleitung: Titel als Frage, neutraler Untertitel, Kacheln nur zum Problem (−49 %, 2,5 Stunden und 3 Strecken in Frankreich), Karte ohne Einteilung nach Streckentyp, Absatz „Was fehlt“ (Forschungslücke), **eine** Forschungsfrage und ein Ziel statt drei Fragen, Erwartung und Vorgehen, endet mit dem Überblick über das Projekt; Literatur nur mit den dort zitierten Quellen. Daten: Datensätze hier zitiert („Vollständige Angaben“), Zeitraum, Gebiet und Beobachtungseinheit auch für die Bahn, Grenzen je mit „Folge“ für die Ergebnisse, zwei neue Grenzen (7 Strecken ohne Meldung 2024, Flughafenbahnhöfe aus 2027). Datenexploration: direkte Antwort oben (Kacheln „Nein“, −25 %/−79 %, 11 %), Vorgehen in drei Schritten (Forschungsfrage, Nachprüfung, Ziel), Ergebnis der Rangkorrelation nach der vorab festgelegten Regel, Absatz „Zusammenhang, keine Ursache“, eigene Literaturliste. Über: 2–3 Sätze mit Frage und Ziel. `current.ipynb`: 13.2 schreibt zusätzlich die Summen (`summe`) in `erholung_2019_2024.csv`; 14.1 Karte mit einer Farbe für 2024 und nur Auswahl nach Flughafen; 14.4 Hinweisfeld je Jahr mit allen vier Werten in Millionen und im Verhältnis zu 2019, reagiert auf das nächstgelegene Jahr; Legende der Strichart wieder sichtbar.
- **Why:** Die Startseite nahm die Ergebnisse vorweg; die Vorgabe verlangt dort Thema, Problem, **eine** Frage mit Ziel, was die Daten können und nicht, und am Ende einen Überblick. Die Daten-Seite soll die Quellen zitieren und sagen, wie die Grenzen die Schlussfolgerungen beeinflussen. Im Hinweisfeld der Grafik 2 fehlten echte Zahlen; die Muster für Fluggäste/Sitzplätze in der Legende waren unsichtbar (Vega setzte die Linienfarbe auf „transparent“).
- **Decisions:** Quellenlisten je Seite von Hand statt automatischem Literaturverzeichnis (Sonderquellen wie Dekret und DLR-Zusammenfassung würden falsch formatiert). Sprache bleibt Deutsch. „Angebot oder Nachfrage“ ist keine eigene Frage mehr, sondern Nachprüfung in der Datenexploration.
- **Result:** Keine neue Rechnung, alle Ergebnisse unverändert (Index-Werte der Erholungskurve identisch). Neu belegt: von 32 Strecken mit Meldung 2024 hat nur München–Stuttgart zugelegt (+9 %); die 39 Strecken der Karte zusammen 22,5 → 11,8 Mio. Fluggäste. Lokal mit Quarto 1.6 geprüft: alle Seiten ohne Fehler, alle Grafiken mit Beschreibung für Screenreader, Hinweisfeld zeigt z. B. 2024 Frankfurt/München 8,0 Mio. Fluggäste (73 % von 2019).
- **Hinweis:** Laut ISIS (16.12.) wird die Datenexploration im Januar gemeinsam im Kurs bearbeitet; danach sind Anpassungen möglich.

## Markdown syntax:

**Bold text** – Make text bold.

*Italic text* – Make text italic.

[Link text](https://example.com) – Insert a hyperlink.

![Alt text](image.png) – Insert an image.

- Item – Create an unordered list.
1. Item – Create an ordered list.

> Quote – Create a blockquote.
