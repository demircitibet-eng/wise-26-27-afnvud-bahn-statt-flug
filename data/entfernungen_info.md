# Entfernungen und Koordinaten

Erstellt von `ipynb-collection/current.ipynb`, Abschnitt 8.

## Dateien
- `entfernungen.csv`: Luftlinien je Strecke (alle 48, Bahnhof nur für die 39 der Auswahl)
- `flughaefen_koordinaten.csv`: Koordinaten der 18 Flughäfen
- `bahnhoefe_koordinaten.csv`: Koordinaten der 18 Bahnhöfe aus 7.1
- `bahn_direkt_2019.csv`: schnellste Direktfahrt im Fahrplan 2019 je Stadt-Messung (Di–Do, Abfahrt 06–20 Uhr); leer = keine Direktfahrt im Fernverkehr

## Quellen
- Flughäfen: OurAirports, `airports.csv` (https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/airports.csv), abgerufen am 10.12.2026. OurAirports: „All data is released to the Public Domain“, ohne Gewähr.
- Bahnhöfe und Direktfahrten 2019: Fahrplan 2019 des DB-Fernverkehrs als GTFS, `fredlockheed/db-fv-gtfs` (Stand 2019.0.0), Datengrundlage DB-Fahrplan-API der DB Vertrieb GmbH, CC BY 4.0; keine Billigung durch die DB. Daraus abgeleitet (verändert): Auswahl der Bahnhöfe, schnellste Fahrten.

## Methode und Annahmen
- Luftlinie = Großkreisentfernung (Haversine-Formel, Kugel mit mittlerem Erdradius 6371,0088 km).
- Berlin: Koordinaten des BER für alle Jahre; 2019 flog man noch ab Tegel (rund 26 km entfernt).
- München Flughafen Terminal: Koordinaten des Flughafens München (der Bahnhof liegt im Terminalbereich).

## Spalten von entfernungen.csv
| Spalte | Bedeutung |
|---|---|
| `strecke` | wie in strecken_2019_2024.csv (gleiche Reihenfolge) |
| `flughafen_a` | wie in strecken_2019_2024.csv |
| `flughafen_b` | wie in strecken_2019_2024.csv |
| `in_auswahl` | wie in strecken_2019_2024.csv |
| `bahnhof_a` | Bahnhof zu flughafen_a (nur Auswahl) |
| `bahnhof_b` | Bahnhof zu flughafen_b (nur Auswahl) |
| `entfernung_flughafen_km` | Luftlinie Flughafen–Flughafen in km (Großkreis), ungerundet; Berlin = BER |
| `entfernung_bahnhof_km` | Luftlinie Bahnhof–Bahnhof in km (Großkreis), ungerundet; nur Auswahl |