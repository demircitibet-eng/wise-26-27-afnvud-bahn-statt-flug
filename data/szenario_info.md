# Szenario „Schwelle s“

Erstellt am 18.12.2026 von `ipynb-collection/current.ipynb`, Abschnitt 11. Zählrechnung, kein Verhaltensmodell.

## Bezugsgröße
Gesamter innerdeutscher Verkehr 2024 laut Eurostat `avia_par_de` (alle 48 Strecken, Abschnitt 6): 11.782.176 Passagiere, 112.985 Flüge, 16.037.152 Sitzplätze, 4.978.964.546 Personenkilometer.
Die 39 Strecken der Auswahl decken davon ab: Passagiere 99,8 %, Flüge 99,2 %, Sitzplätze 99,7 %, Personenkilometer 99,7 %. Der Rest zählt als nicht betroffen (Untergrenze).

## Antwort auf Teilfrage 2 (Passagiere 2024)
- 2024 (Hauptrechnung): 25 % bei 3:25 h, 50 % bei 3:54 h
- 2024, Umsteigezeit 5 min: 25 % bei 3:23 h, 50 % bei 3:54 h
- 2024, Umsteigezeit 10 min: 25 % bei 3:27 h, 50 % bei 3:54 h
- Fahrplan 2027: 25 % bei 3:34 h, 50 % bei 3:54 h
- Regel nach französischem Muster (2027): 25 % bei 7:34 h, 50 % bei nie
- dieselbe Regel, nur Bahnhöfe aus 7.1 (2027): 25 % bei 3:49 h, 50 % bei 4:16 h
- dieselbe Regel ohne die 8-Stunden-Bedingung (2027): 25 % bei 4:07 h, 50 % bei 6:26 h

## Methode
- Hauptrechnung: schnellste Verbindung Hbf–Hbf 2024 (auch mit Umstieg) ≤ s.
- Vereinfachtes Szenario nach französischem Vorbild (Fahrplan 2027): Fernbahnhof am Flughafen, wo vorhanden; Direktfahrten ≤ s in jeder Richtung, mindestens 2 je Tag und Richtung, mehr als 8 h vor Ort an beiden Enden, an allen drei Reisetagen.
- Personenkilometer = Passagiere × Luftlinie Flughafen–Flughafen; grobes Maß, unterschätzt die Emissionen kurzer Flüge eher.

## Quellen
- Verkehr: Eurostat `avia_par_de` (siehe `strecken_2019_2024_info.md`, `strecken_angebot_2019_2024_info.md`).
- Bahnfahrzeiten: `bahnfahrzeiten_2024.csv` (Abschnitt 9), `bahnfahrzeiten_2027.csv` und Fahrplandaten 2027 (Abschnitt 7).
- Französische Regel von 2023 als Grundlage der Modellannahmen [Code des transports, Art. R6412-21](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048324552).
- Vereinfachungen: inklusive Zeitgrenze, Fernbahnhof an beiden Flughäfen, sofern vorhanden, drei Tage im Dezember, keine Preisprüfung.

## Spalten von szenario_kurve.csv
| Spalte | Bedeutung |
|---|---|
| `rechnung` | Hauptrechnung, Empfindlichkeit (Umsteigezeit, Fahrplan 2027) oder Regel nach französischem Muster |
| `groesse` | Passagiere, Flüge, Sitzplätze oder Personenkilometer (alle 2024) |
| `s_min` | Schwelle s in Minuten |
| `s_hmm` | Schwelle s als Stunden:Minuten |
| `anteil_pct` | Anteil am gesamten Inlandsverkehr 2024 in % auf Strecken, die bei s erfasst sind |
| `strecken_mit_verkehr` | Zahl der erfassten Strecken mit Verkehr 2024 |

## Spalten von szenario_strecken.csv
| Spalte | Bedeutung |
|---|---|
| `strecke` | wie in strecken_2019_2024.csv |
| `flughafen_a` | wie in strecken_2019_2024.csv |
| `flughafen_b` | wie in strecken_2019_2024.csv |
| `typ` | mit / ohne Drehkreuz (6.4) |
| `pax_2019` | Passagiere 2019 |
| `pax_2024` | Passagiere 2024; 0 = keine Meldung |
| `fluege_2024` | Flüge 2024; 0 = keine Meldung |
| `sitze_2024` | Sitzplätze 2024; 0 = keine Meldung |
| `pkm_2024` | Personenkilometer 2024 = Passagiere × Luftlinie Flughafen–Flughafen (8.2) |
| `bahn_2024_min` | schnellste Verbindung 2024 Hbf–Hbf (9), Minuten |
| `bahn_2024_umstieg5_min` | dasselbe mit Umsteigezeit 5 Minuten |
| `bahn_2024_umstieg10_min` | dasselbe mit Umsteigezeit 10 Minuten |
| `bahn_2027_min` | schnellste Verbindung Fahrplan 2027 (7), Lehrte bereinigt |
| `regel_bahnhof_a` | Bahnhof der Regel für flughafen_a (Fernbahnhof am Flughafen, sonst wie 7.1) |
| `regel_bahnhof_b` | Bahnhof der Regel für flughafen_b |
| `regel_ab_min` | kleinste Schwelle, ab der die Regel nach französischem Muster erfasst (Fahrplan 2027, K = 2); leer = nie |
| `regel_hbf_ab_min` | dasselbe nur mit den Bahnhöfen aus 7.1; leer = nie |
| `regel_ohne_aufenthalt_ab_min` | dasselbe ohne die 8-Stunden-Bedingung (mit Fernbahnhof am Flughafen); leer = nie |
| `regel_grund_150` | Ergebnis der Regel bei 2,5 Stunden (erfasst oder Grund) |