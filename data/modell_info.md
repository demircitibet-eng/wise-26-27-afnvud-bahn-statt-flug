# modell_theil_sen.csv und modell_validierung.csv

Erstellt am 10.12.2026 von `ipynb-collection/current.ipynb`, Abschnitt 12.

## Methode
- Gerade nach Theil-Sen (`scipy.stats.theilslopes`): Veränderung 2019 → 2024 in % gegen Bahnfahrzeit 2024 in Stunden.
- Gültig nur für Bahnfahrzeiten von 1:17 bis 6:17 h.
- Validierung: Leave-one-out mit vier Modellen (Median, Gerade Bahnfahrzeit, Median je Typ, Gerade je Typ).
- Übertragungsannahme: Eine Strecke, die Y Minuten schneller wird, entwickelt sich wie Strecken, die im Querschnitt Y Minuten kürzer sind. Keine Ursache-Wirkungs-Aussage.

## Ergebnis
- (a): Steigung −6,9 Prozentpunkte je Stunde, 95-%-KI −16,8 bis +0,9, n = 32.
- Leave-one-out (MAE): Median 25,9, Gerade Bahnfahrzeit 25,3, Median je Typ 16,6, Gerade je Typ 16,4 Prozentpunkte.
- Streckentyp gegen Median: −9,3 Prozentpunkte (besser); Bahnfahrzeit zusätzlich zum Typ: −0,2 (kein Unterschied gesichert).
- Was-wäre-wenn (30 Minuten schneller): +3,4 Prozentpunkte (−0,5 bis +8,4); 0 im KI, deshalb keine Fluggastzahl als Ergebnis.

## Grenzen
- Nach Fluggästen 2019 gewichtet (kleinste Quadrate): −5,7 Prozentpunkte je Stunde.
- Weglassprobe je Flughafen: −16,1 (ohne München) bis +4,6 (ohne Frankfurt).
- Bahnfahrzeit und Entfernung Bahnhof–Bahnhof: Spearman ρ = 0,88.

## Spalten modell_theil_sen.csv
| Spalte | Bedeutung |
|---|---|
| `rechnung` | Hauptschätzung (a), Empfindlichkeit (b), beschreibend getrennt nach Typ, Weglassprobe „(a) ohne …“ |
| `steigung` | Prozentpunkte Veränderung 2019 → 2024 je Stunde Bahnfahrzeit 2024 |
| `ki_unten / ki_oben` | 95-%-Konfidenzintervall der Steigung (unterstellt unabhängige Strecken) |
| `achsenabschnitt` | Wert der Geraden bei 0 h (nur rechnerisch, außerhalb der Daten) |
| `n` | Zahl der Strecken |

## Spalten modell_validierung.csv
| Spalte | Bedeutung |
|---|---|
| `modell / gegen` | verglichenes Modell und Vergleichsmodell |
| `mae_pp` | Leave-one-out: mittlerer absoluter Fehler des Modells (Prozentpunkte) |
| `differenz_pp` | MAE Modell minus MAE Vergleich; negativ = Modell trifft besser |
| `ki_unten / ki_oben` | 95-%-Bootstrap-Intervall der Differenz |
| `besser_bei` | Zahl der Strecken, die das Modell besser trifft |
| `urteil` | besser / schlechter, wenn das Intervall die 0 ausschließt; sonst kein Unterschied gesichert |