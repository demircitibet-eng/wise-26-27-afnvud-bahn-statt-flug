# angebot_nachfrage.csv und erholung_2019_2024.csv

Erstellt von `ipynb-collection/current.ipynb`, Abschnitt 13. Regel festgelegt am 16.12.2026 (siehe Abschnitt 13).

## Quelle
Eurostat `avia_par_de` (Fluggäste, Sitzplätze, Flüge), aufbereitet in `strecken_2019_2024.csv` und `strecken_angebot_2019_2024.csv`. Die Daten wurden verändert; Eurostat ist für die veränderten Daten nicht verantwortlich.

## angebot_nachfrage.csv
Eine Zeile je Streckentyp (Summen über die 32 Strecken mit vollständigen Daten 2019 und 2024).
| Spalte | Bedeutung |
|---|---|
| `typ` | mit Drehkreuz = Frankfurt oder München ist ein Endpunkt; ohne Drehkreuz = übrige |
| `strecken` | Zahl der Strecken |
| `fluggaeste_pct`, `sitze_pct`, `fluege_pct` | Veränderung 2019 → 2024 in % |
| `auslastung_2019_pct`, `auslastung_2024_pct` | Fluggäste / Sitzplätze in % |
| `delta_auslastung_pp` | Veränderung der Auslastung in Prozentpunkten |
| `median_delta_je_strecke_pp` | Gegenprobe: Median der Veränderung je Strecke |
| `einordnung_3pp`, `einordnung_5pp`, `einordnung_10pp` | Einordnung bei Grenze 3, 5, 10 Prozentpunkte |
| `ergebnis` | Einordnung, wenn alle drei Grenzen gleich, sonst „nicht eindeutig“ |

## erholung_2019_2024.csv
Je Streckentyp, Größe (Fluggäste, Sitzplätze) und Jahr: `summe` (Summe über die Strecken der Gruppe) und `index_2019_100` (Summe im Verhältnis zu 2019, 2019 = 100); nur 27 Strecken mit Werten in allen Jahren.
Weggelassen (12): Berlin–Frankfurt, Berlin–München, Dresden–Köln, Düsseldorf–Leipzig, Düsseldorf–Nürnberg, Düsseldorf–Stuttgart, Frankfurt–Friedrichshafen, Frankfurt–Münster, Hamburg–Nürnberg, Hannover–Stuttgart, München–Nürnberg, München–Paderborn.
