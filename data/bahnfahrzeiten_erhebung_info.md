# bahnfahrzeiten_erhebung.csv

Eigene Erhebung der Bahnfahrzeiten für die 39 ausgewählten Strecken: 65 Messungen (39 Stadt, 26 Flughafen). Angelegt von `ipynb-collection/current.ipynb` (Abschnitt 7), ausgefüllt von Hand.

## Quelle
- Fahrplanauskunft der Deutschen Bahn (bahn.de / DB Navigator), von Hand nachgeschlagen, keine automatisierte Abfrage. Reisetag, Zugnummern und Abfragedatum stehen in jeder Zeile.
- Benutzte Reisetage bisher: noch keine
- Vergleichswert Berlin–Hannover: Fahrplan 2019 aus `fredlockheed/db-fv-gtfs` (Datengrundlage DB-Fahrplan-API, DB Vertrieb GmbH, CC BY 4.0; keine Billigung durch die DB), siehe Notebook 7.3.

## Messvorschrift (Kurzfassung, ausführlich im Notebook 7.4)
1. Bahnhöfe: Hauptbahnhof der größten im Flughafennamen genannten Stadt (Friedrichshafen: Friedrichshafen Stadt); bei art = Flughafen der Bahnhof am Drehkreuz-Flughafen.
2. Reisetag: Di, Mi oder Do im Fahrplan 2027 (ab 13.12.2026), außerhalb bekannter Sperrungen; vorab DB-Bauinfos prüfen.
3. Schnellste Verbindung mit Abfahrt 06:00–20:00, nur Züge, Standard-Umsteigezeit; bei gleicher Dauer die früheste. Dauer, Abfahrt, Umstiege, Zugnummern.
4. Nur Stadt und nur wenn es eine Direktverbindung bis 3 h gibt: deren Dauer und die Zahl der Direktverbindungen am ganzen Tag.
5. Gegenprobe eine Woche später bei Baustellenverdacht; die kürzere Dauer zählt.
6. Rückrechnung auf den Fahrplan 2024 (10.12.2023–14.12.2024, Regelfahrzeit ohne Bauabweichungen): Fahrzeit 2024 = heute + heute_schneller_min − heute_langsamer_min, belegt; ohne Beleg 0/0 und 'keine bekannt' (Annahme: unverändert seit 2024). Verschlechterungen werden gezielt gesucht.
7. Stichprobe: mindestens 5 Stadt-Messungen mit unabhängiger Angabe der Fahrzeit 2024.

Sonderfall Berlin–Lehrte (gesperrt 02.10.2026–11.12.2027): Verbindung über Hannover Hbf; der Umweg wird über heute_langsamer_min = Zeit Berlin Hbf -> Hannover Hbf minus 98 Minuten (Fahrplan 2019) abgezogen. Auswertung zusätzlich mit ±10 Minuten.

Frankfurt–München hat zwei Flughafen-Messungen; in der gemeinsamen Robustheitsprüfung zählt ihr Mittelwert, in der getrennten Prüfung (Frankfurt / München) fehlt die Strecke.

## Format
Semikolon als Trennzeichen (Komma wird beim Einlesen auch erkannt), UTF-8 mit BOM, damit Excel Umlaute richtig anzeigt. Die Spalten nr bis nach nicht ändern; keine Zeilen sortieren, löschen oder einfügen.

## Spalten
| Spalte | Bedeutung |
|---|---|
| `nr` | laufende Nummer der Messung – nicht ändern |
| `strecke` | wie in strecken_2019_2024.csv |
| `flughafen_a` | wie in strecken_2019_2024.csv (zum Verknüpfen) |
| `flughafen_b` | wie in strecken_2019_2024.csv (zum Verknüpfen) |
| `art` | Stadt = Hbf zu Hbf; Flughafen = Hbf der anderen Stadt zum Bahnhof am Drehkreuz-Flughafen |
| `von` | Startbahnhof, so in die Auskunft eintippen |
| `nach` | Zielbahnhof, so in die Auskunft eintippen |
| `reisetag` | TT.MM.JJJJ – abgefragter Reisetag (Di, Mi oder Do im Fahrplan 2027) |
| `abfahrt` | hh:mm – Abfahrt der schnellsten Verbindung (06:00 bis 20:00) |
| `dauer_h` | Fahrzeit der schnellsten Verbindung, ganze Stunden (bei 3 h 52 min: 3) |
| `dauer_min` | Fahrzeit der schnellsten Verbindung, restliche Minuten (bei 3 h 52 min: 52) |
| `umstiege` | Umstiege dieser Verbindung (0 = direkt) |
| `zuege` | Zugnummern dieser Verbindung, getrennt mit /, z. B. ICE 1003 / ICE 597 |
| `direkt_dauer_h` | nur Stadt, nur wenn Direktverbindung <= 3 h: schnellste Direktverbindung, Stunden |
| `direkt_dauer_min` | nur Stadt, nur wenn Direktverbindung <= 3 h: schnellste Direktverbindung, Minuten |
| `direkt_pro_tag` | nur Stadt, nur wenn Direktverbindung <= 3 h: Direktverbindungen am ganzen Reisetag |
| `heute_schneller_min` | Minuten, die die Verbindung heute schneller ist als im Fahrplan 2024 (ohne Vorzeichen, 0 = nichts bekannt) |
| `heute_langsamer_min` | Minuten, die die Verbindung heute langsamer ist als im Fahrplan 2024 (ohne Vorzeichen, 0 = nichts bekannt) |
| `beleg_2024` | Quelle für die beiden Spalten davor (Link); wenn beide 0 ohne Quelle: keine bekannt |
| `pruef_2024_min` | Stichprobe: Fahrzeit 2024 in Minuten aus einer unabhängigen Quelle |
| `pruef_quelle` | Stichprobe: Quelle dafür (Link) |
| `abfrage_datum` | TT.MM.JJJJ – an welchem Tag du nachgeschaut hast |
| `bemerkung` | frei, z. B. Gegenprobe am 02.02.: kürzere genommen |