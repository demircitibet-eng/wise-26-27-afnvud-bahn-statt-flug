# bahnfahrzeiten_2024.csv

Bahnfahrzeit Stand 2024 je Strecke (39), berechnet von `ipynb-collection/current.ipynb`, Abschnitt 9. Wird bei jedem Durchlauf neu geschrieben – nicht von Hand ändern.

## Quellen
- Stadt-Messungen: Soll-Zeiten der DB vom Juli 2024 aus „deutsche-bahn-data“ (P. Brömmel, CC BY 4.0), Datei data-2024-07.parquet, SHA-256 `c69363b6a424fc2c6a249263a5453ca1ca6a6dfdffbae72637c3f8b8168fe91e`; Reisetage 02.07.2024, 03.07.2024, 04.07.2024.
- Fahrzeiten 2027 (Gegenprobe, Übertragung): `bahnfahrzeiten_2027.csv` (Abschnitt 7).
- Entfernungen: `entfernungen.csv` (Abschnitt 8).

## Dateien
- `bahnfahrzeiten_2024.csv`: Hauptdatei (Komma, Dezimalpunkt, UTF-8) – für alle Rechnungen
- `bahnfahrzeiten_2024_excel.csv`: nur zum Anschauen in Excel (Semikolon, Dezimalkomma)

## Regeln und Annahmen (ausführlich im Notebook 9.0)
- Gemessen wie 2027: beide Richtungen, Mittel aufgerundet; Umsteigezeit 7 min; nur Soll-Daten und Regelzüge (an allen drei Tagen).
- Flughafen-Messungen und Friedrichshafen: Änderung des Hauptstücks übertragen (Annahme: Zubringerstück seit 2024 unverändert).
- Stadt-Messung mit 2024 fehlendem Umsteigebahnhof und mehr als 20 min Abweichung: Fahrzeit 2027 unverändert angenommen.
- Messung gilt nach Regel 3: ja; Gegenprobe (Regel 4): einzelne Abweichung (geprüft in 9.2b: Bremen–Frankfurt).
- Direktverbindung: gemessen 2024, nur Stadt-Messungen; nicht gemessene: übertragen (direkt_annahme).
- Frankfurt–München: gemeinsame Flughafen-Fahrzeit = Mittelwert beider Flughafen-Messungen, nur wenn beide vorliegen.

## Spalten
| Spalte | Bedeutung |
|---|---|
| `strecke` | wie in strecken_2019_2024.csv |
| `flughafen_a` | wie in strecken_2019_2024.csv |
| `flughafen_b` | wie in strecken_2019_2024.csv |
| `nr_stadt` | Nummer der Stadt-Messung in bahnfahrzeiten_2027.csv |
| `bahn_heute_min` | Fahrzeit 2027 Hbf–Hbf, Mittel beider Richtungen (Abschnitt 7), Minuten |
| `bahn_2024_min` | Fahrzeit Stand 2024, Mittel beider Richtungen, Minuten (9.2); leer = fehlt |
| `quelle_2024` | gemessen (DB-Soll Juli 2024) / übertragen / unverändert angenommen (Regel 2) |
| `annahme_2024` | true = Fahrzeit 2024 nicht gemessen, sondern übertragen oder angenommen |
| `abweichung_2027_min` | Fahrzeit 2024 (gemessen) minus Fahrzeit 2027 (Lehrte: bereinigt); Gegenprobe |
| `bahn_2024_umstieg5_min` | wie bahn_2024_min, mit 5 Minuten Umsteigezeit (nicht gemessene: unverändert) |
| `bahn_2024_umstieg10_min` | wie bahn_2024_min, mit 10 Minuten Umsteigezeit (nicht gemessene: unverändert) |
| `direkt_bis_3h` | true = Direktverbindung 2024 (Abfahrt 06:00–20:00) bis 3 h; false = keine; leer = keine Fahrzeit |
| `direkt_2024_min` | schnellste Direktverbindung 2024, Mittel beider Richtungen (nur wenn bis 3 h) |
| `direkt_annahme` | true = Direktverbindung nicht gemessen, sondern übertragen oder angenommen |
| `direkt_pro_tag` | Direktverbindungen 2024 am ganzen Tag, kleinster Wert (nur wenn Direktverbindung bis 3 h) |
| `bahn_2024_flughafen_fra_min` | Hbf der anderen Stadt <-> Frankfurt(M) Flughafen Fernbf, Stand 2024 (übertragen) |
| `bahn_2024_flughafen_muc_min` | Hbf der anderen Stadt <-> München Flughafen Terminal, Stand 2024 (übertragen) |
| `bahn_2024_flughafen_min` | gemeinsame Flughafen-Fahrzeit (Frankfurt–München: Mittelwert beider); leer, solange eine fehlt |
| `annahme_2024_flughafen` | true = mindestens eine Flughafen-Messung nicht gemessen (bei allen der Fall, Regel 2) |
| `umleitung_lehrte` | true = Lehrte-Strecke, deren Fahrzeit 2024 die bereinigte Fahrzeit 2027 ist; in 10 zusätzlich ±10 min |
| `entfernung_bahnhof_km` | Luftlinie Bahnhof–Bahnhof (Abschnitt 8) |
| `reisegeschwindigkeit_2024_kmh` | entfernung_bahnhof_km / (bahn_2024_min / 60) |
| `status_stadt` | gemessen / übertragen / unverändert angenommen / fehlt |
| `status_flughafen` | entfällt (ohne Drehkreuz) / fertig / offen |
| `vollstaendig` | true = Stadt da und Flughafen fertig oder entfällt |