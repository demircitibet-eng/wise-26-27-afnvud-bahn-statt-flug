# ergebnisse_auswertung.csv

Erstellt am 10.12.2026 von `ipynb-collection/current.ipynb`, Abschnitt 10.3. Regeln festgelegt am 10.12.2026, vor der Berechnung der Bahnfahrzeiten (siehe Abschnitt 10).

## Bericht
- Entscheidung nach der vorab festgelegten Regel: nicht gestützt
- Robustheitsprüfungen erfüllt: 1: nein, 2: nein, 3: nein, 4: nein, 5: nein
- (a): ρ = -0.33 (mittel), 95-%-KI -0.61 bis 0.06, p einseitig = 0.9656, p zweiseitig = 0.0687, n = 32
- (b): ρ = -0.20 (schwach), 95-%-KI -0.50 bis 0.17, p einseitig = 0.8831, p zweiseitig = 0.2339, n = 39
- Gegenprobe der Messung 2024 (9.2): einzelne Abweichung (geprüft in 9.2b: Bremen–Frankfurt)

## Dateien
- `ergebnisse_auswertung.csv`: alle Rechnungen (art, rechnung, n, rho, p einseitig, p zweiseitig, richtung_ok)
- `ergebnisse_ohne_flughafen.csv`: Rechnung (a) ohne je einen Flughafen

## Paketversionen
- polars 2.2.0
- truststore 0.10.5
- scipy 1.18.1
- altair 6.3.0
- numpy 2.5.2