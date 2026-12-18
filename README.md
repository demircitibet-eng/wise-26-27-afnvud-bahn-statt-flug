# Bahn statt Flugzeug? Innerdeutscher Flugverkehr 2019–2024 und die Bahnfahrzeit

Projekt im Kurs „Aktuelle Forschungsthemen Nachhaltige Verkehrssysteme und Datenwissenschaften“ (TU Berlin, Wintersemester 2026/27).

**Frage:** Gingen die Fluggastzahlen von 2019 bis 2024 auf innerdeutschen Strecken mit kürzerer Bahnfahrzeit im Fahrplan 2024 prozentual stärker zurück? Welcher Anteil der gemeldeten Inlandsfluggäste 2024 entfällt auf Strecken, die eine vorgegebene Bahnfahrzeit und gegebenenfalls zusätzliche Bedingungen erfüllen?

**Daten:** Fluggäste je Strecke von Eurostat, Bahnfahrzeiten selbst aus Fahrplandaten berechnet (Quellen unten). Auswertung in `ipynb-collection/current.ipynb`, alle Arbeitsschritte in `documentation/history.md`.

**Website:** https://demircitibet-eng.github.io/wise-26-27-afnvud-bahn-statt-flug/ (wird bei jedem Push auf `main` automatisch neu erstellt, siehe `.github/workflows/publish.yml`).

## Ergebnisse nachrechnen

In einer Python-Umgebung aus dem Projektordner mit `python -m pip install -r requirements.txt` die verwendeten Paketversionen installieren. Für [current.ipynb](ipynb-collection/current.ipynb) diese Umgebung als Jupyter-Kernel wählen. Das Arbeitsverzeichnis des Kernels ist `ipynb-collection/`.

- **Grafiken aus den vorliegenden Tabellen erstellen.** Die Abschnitte 13 und 14 in dieser Reihenfolge ausführen. Sie lesen die mitgelieferten CSV-Dateien und den Kartenumriss. Das erzeugt die beiden Tabellen zu Angebot und Erholung sowie die fünf Grafiken für die Website.
- **Gesamte Auswertung wiederholen.** Alle Zellen von Anfang an ausführen. Abschnitt 9 lädt beim ersten Mal den [Fahrplan für Juli 2024](https://huggingface.co/datasets/piebro/deutsche-bahn-data/resolve/main/monthly_processed_data/data-2024-07.parquet) herunter (rund 62 MB). Eine vorhandene Datei unter `data/db_soll_2024/data-2024-07.parquet` wird wiederverwendet. Die Prüfsumme steht in [bahnfahrzeiten_2024_info.md](data/bahnfahrzeiten_2024_info.md).

## Übersicht der einzelnen Dateien 

1. Archiv (archive.ipynb)

Diese Datei beinhaltet veralteten Code, der nicht mehr Projektrelevant ist. Dieses File dient dazu Arbeitsschritte zu verdeutlichen, die vielleicht nicht zum Ziel des Projekts beigetragen haben, aber die trotzdem erfolgt sind und ein Lernmoment enthalten. 

2. Aktueller Arbeitsstand (current.ipynb)

Diese Datei enthält den aktuellen Stand der Datenexploration und Analyse. Hier findet der aktuelle Fortschritt im bezug auf das Projektziel statt. 

3. Finale Abgabe (final.ipynb) 

Diese Datei enthält den finalen Arbeitsstand, z.B., die Hausarbeit oder den zusammenfassenden Bericht. Hier können fertige Bausteine abgelegt werden, die im weiteren zwar veränderbar sind, aber die mentale Auslastung verringern sollen. 

4. Spielplatz (playground.ipynb) 

Diese Datei dient dazu, Code Snippets, Visualisierungsansätze o.ä. spielerisch zu testen, ohne dass dies einen Einfluss auf die aktuellen Ergebnisse oder bereits gewonnene Erkenntnis haben. 

5. Einseitige Zusammenfassung (`documentation/onepager/`) 

Dieser Ordner enthält den Onepager, um den aktuellen Stand des Forschungsprojekts zusammenzufassen und einfach vorzutragen. 

6. Ablauf (history.md)

Diese Datei dokumentiert alle erfolgten Arbeitsschritte 

7. Website (`_quarto.yml`, `index.qmd`, `02-data-analysis.qmd`, `03-data-exploration.qmd`, `04-about.qmd`, `styles.css`, `theme.scss`)

Die Grafiken der Website schreibt `current.ipynb` (Abschnitt 14) als Dateien in den Ordner `grafiken/`; der Ordner `js/` enthält die Grafik-Bibliothek Vega-Lite (BSD-3-Lizenz) und ein kleines Skript, das die Grafiken zeichnet.

Aufbau wie im Beispielprojekt des Kurses (Quarto). Lokal ansehen mit `quarto preview` im Hauptordner.

Die Dateien .env und .gitignore enthalten Funktionalitäten für das Repo. 

## Datenquellen und Lizenzen

Dieses Repository enthält Rohdaten und daraus abgeleitete Daten aus den folgenden Quellen. Die Daten wurden für das Projekt gefiltert, umgeformt und ausgewertet; die Ergebnisse sind eigene Berechnungen. Abrufdatum bzw. Dateiversion (Versionsnummer oder Prüfsumme) stehen jeweils in der zugehörigen Datei `data/*_info.md`.

| Ordner/Datei | Quelle | Lizenz und Namensnennung |
|---|---|---|
| `data/eurostat_avia_par_de_*` und daraus abgeleitete Tabellen (`strecken_*`, `ergebnisse_*`, `szenario_*`, `modell_*`) | Eurostat, Datensatz `avia_par_de` (Fluggäste, Flüge und Sitzplätze je Flughafenpaar) | Quelle: Eurostat. Weiterverwendung mit Quellenangabe erlaubt (Copyright-Hinweis von Eurostat). Die Daten wurden verändert (Auswahl der Inlandsstrecken, Umformung, Berechnungen). Eurostat ist für die veränderten Daten und die Ergebnisse nicht verantwortlich. |
| `data/gtfs_aktuell/` (`fv.zip`, `rv.zip`), `data/bahnfahrzeiten_2027*` und teilweise `data/bahnfahrzeiten_2024*` (Flughafen-Bahnhöfe Frankfurt und München) | Fahrplandaten Fern- und Regionalverkehr Deutschland, Feeds `fv_free` und `rv_free` von gtfs.de (Daten von DELFI e. V.), gültig 05.12.2026–04.01.2027 | CC BY 4.0 (laut gtfs.de). Namensnennung: „Schedule data generated by gtfs.de (Daten von DELFI e. V.)“. Laut `attributions.txt` in den Feeds beteiligt: DELFI e. V., GTFS.de und OpenStreetMap contributors (© OpenStreetMap contributors, ODbL). |
| `data/gtfs_db_fv_2019/`, `data/bahnhoefe_koordinaten.csv`, `data/bahn_direkt_2019.csv` | GTFS-Fahrplan DB Fernverkehr 2019 (github.com/fredlockheed/db-fv-gtfs, Stand 2019.0.0), erzeugt aus der DB-Fahrplan-API der DB Vertrieb GmbH | CC BY 4.0. Keine Billigung durch die DB Vertrieb GmbH. |
| `data/flughaefen_koordinaten.csv` | OurAirports, `airports.csv` (github.com/davidmegginson/ourairports-data) | Gemeinfrei („Public Domain“), ohne Gewähr |
| `data/entfernungen.csv` | eigene Berechnung (Luftlinie) aus den beiden Koordinatendateien | siehe dort |
| `data/db_soll_2024/` (nicht im Repo) und `data/bahnfahrzeiten_2024*` | „deutsche-bahn-data“ von Piet Brömmel (Hugging Face), Soll-Daten der DB-Timetables-Schnittstelle | CC BY 4.0 (Deutsche Bahn) |

Lizenztext CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ · ODbL: https://opendatacommons.org/licenses/odbl/
