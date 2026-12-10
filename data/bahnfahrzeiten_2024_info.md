# bahnfahrzeiten_2024.csv

Bahnfahrzeit Stand 2024 je Strecke (39), berechnet von `ipynb-collection/current.ipynb`, Abschnitt 9, aus `bahnfahrzeiten_2027.csv` (berechnet aus den Soll-Fahrplandaten 2027, Rückrechnung auf den Fahrplan 2024 im Notebook 9.0) und `entfernungen.csv`. Wird bei jedem Durchlauf neu geschrieben – nicht von Hand ändern.

## Dateien
- `bahnfahrzeiten_2024.csv`: Hauptdatei (Komma, Dezimalpunkt, UTF-8) – für alle Rechnungen
- `bahnfahrzeiten_2024_excel.csv`: nur zum Anschauen in Excel (Semikolon, Dezimalkomma)

## Annahmen
- Fahrzeit 2024 = heute + heute_schneller_min − heute_langsamer_min; ohne Rückrechnung bleibt sie leer.
- 'keine bekannt' = Annahme 'seit 2024 unverändert' (annahme_unveraendert).
- Direktverbindung: gleiche Rückrechnung wie die schnellste Verbindung. Exakt, wenn die schnellste selbst direkt ist; sonst angenommen (direkt_annahme = true).
- direkt_bis_3h: schnellste Direktverbindung mit Abfahrt 06:00–20:00 an einem der drei Reisetage, nur Stadt-Messungen.
- Frankfurt–München: gemeinsame Flughafen-Fahrzeit = Mittelwert beider Flughafen-Messungen, nur wenn beide vorliegen.
- Umleitung Berlin–Lehrte: Berlin–Köln, Berlin–Düsseldorf; Umweg über den Vergleichswert aus dem Fahrplan 2019 abgezogen (7.6, 9.0), Auswertung zusätzlich mit ±10 Minuten.
- Recherche der Rückrechnung abgeschlossen: nein.

## Spalten
| Spalte | Bedeutung |
|---|---|
| `strecke` | wie in strecken_2019_2024.csv |
| `flughafen_a` | wie in strecken_2019_2024.csv |
| `flughafen_b` | wie in strecken_2019_2024.csv |
| `nr_stadt` | Nummer der Stadt-Messung in bahnfahrzeiten_2027.csv |
| `bahn_heute_min` | schnellste Verbindung Hbf–Hbf an den Reisetagen (Fahrplan 2027, Abschnitt 7), Minuten |
| `heute_schneller_min` | heute schneller als 2024 (9.0) |
| `heute_langsamer_min` | heute langsamer als 2024 (9.0, mit Umleitung Berlin–Lehrte) |
| `bahn_2024_min` | Fahrzeit Stand 2024 = heute + schneller - langsamer; leer = Rückrechnung fehlt |
| `annahme_unveraendert` | true = Stadt-Messung mit 'keine bekannt' (Annahme: unverändert seit 2024) |
| `umstiege_heute` | Umstiege der schnellsten Verbindung im Fahrplan 2027 |
| `direkt_bis_3h` | true = Direktverbindung (Abfahrt 06:00–20:00) bis 3 h; false = keine; leer = keine Fahrzeit |
| `direkt_2024_min` | schnellste Direktverbindung Stand 2024 (gleiche Rückrechnung wie die schnellste Verbindung) |
| `direkt_annahme` | true = Direktverbindung ist eine andere Verbindung als die schnellste; Rückrechnung nur angenommen |
| `direkt_pro_tag` | Direktverbindungen am ganzen Tag, kleinster Wert der drei Reisetage (nur wenn Direktverbindung bis 3 h) |
| `bahn_2024_flughafen_fra_min` | Hbf der anderen Stadt -> Frankfurt(M) Flughafen Fernbf, Stand 2024 |
| `bahn_2024_flughafen_muc_min` | Hbf der anderen Stadt -> München Flughafen Terminal, Stand 2024 |
| `bahn_2024_flughafen_min` | gemeinsame Flughafen-Fahrzeit (Frankfurt–München: Mittelwert beider); leer, solange eine fehlt |
| `annahme_unveraendert_flughafen` | true = mindestens eine Flughafen-Messung mit 'keine bekannt' |
| `pruef_2024_min` | Stichprobe: Fahrzeit 2024 aus unabhängiger Quelle |
| `abweichung_pruef_min` | bahn_2024_min - pruef_2024_min |
| `umleitung_lehrte` | true = Strecke mit Umleitung Berlin–Lehrte 2027; Auswertung zusätzlich mit ±10 Minuten |
| `entfernung_bahnhof_km` | Luftlinie Bahnhof–Bahnhof (Abschnitt 8) |
| `reisegeschwindigkeit_2024_kmh` | entfernung_bahnhof_km / (bahn_2024_min / 60) |
| `status_stadt` | fertig / Rückrechnung fehlt / fehlt |
| `status_flughafen` | entfällt (ohne Drehkreuz) / fertig / offen |
| `vollstaendig` | true = Stadt fertig und Flughafen fertig oder entfällt |