# strecken_angebot_2019_2024.csv

Flüge und Sitzplätze für dieselben 48 Strecken wie `strecken_2019_2024.csv` (gleiche Reihenfolge; verknüpfen über `flughafen_a` und `flughafen_b`).

## Quelle
Eurostat, Datensatz `avia_par_de`, Jahreswerte:
- fluege (CAF_PAS, Einheit FLIGHT): https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/avia_par_de/A.FLIGHT.CAF_PAS.?format=SDMX-CSV&startPeriod=2019&endPeriod=2024
  - Datenstand laut Eurostat (TT/MM/JJ hh:mm:ss): 22/10/25 11:00:00; Abruf: 09.12.2026 (Änderungsdatum von `eurostat_avia_par_de_caf_pas_2019-2024.csv`)
- sitze (ST_PAS, Einheit SEAT): https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/avia_par_de/A.SEAT.ST_PAS.?format=SDMX-CSV&startPeriod=2019&endPeriod=2024
  - Datenstand laut Eurostat (TT/MM/JJ hh:mm:ss): 22/10/25 11:00:00; Abruf: 09.12.2026 (Änderungsdatum von `eurostat_avia_par_de_st_pas_2019-2024.csv`)
- Bearbeitung: Notebook `ipynb-collection/current.ipynb`, Teilschritt 6.6 (dieselben Regeln wie 6.1–6.3)

## Hinweis nach den Nutzungsbedingungen von Eurostat
Die Daten wurden gegenüber dem Original **verändert**: gefiltert auf Inlandsstrecken, Berliner Flughäfen zusammengefasst, je Strecke eine Meldung gewählt, Tabelle umgebaut und um eigene Spalten ergänzt. Eurostat ist für die veränderten Daten nicht verantwortlich.

## Dateien
- `strecken_angebot_2019_2024.csv`: Hauptdatei (Komma, Dezimalpunkt, UTF-8) – für alle Rechnungen
- `strecken_angebot_2019_2024_excel.csv`: nur zum Anschauen in Excel (Semikolon, Dezimalkomma)

## Spalten
| Spalte | Bedeutung |
|---|---|
| `strecke` | wie in strecken_2019_2024.csv |
| `flughafen_a` | wie in strecken_2019_2024.csv |
| `flughafen_b` | wie in strecken_2019_2024.csv |
| `in_auswahl` | wie in strecken_2019_2024.csv |
| `fluege_2019` | gewerbliche Passagierflüge 2019; leer = keine Meldung |
| `fluege_2020` | gewerbliche Passagierflüge 2020; leer = keine Meldung |
| `fluege_2021` | gewerbliche Passagierflüge 2021; leer = keine Meldung |
| `fluege_2022` | gewerbliche Passagierflüge 2022; leer = keine Meldung |
| `fluege_2023` | gewerbliche Passagierflüge 2023; leer = keine Meldung |
| `fluege_2024` | gewerbliche Passagierflüge 2024; leer = keine Meldung |
| `quelle_fluege_2019` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `quelle_fluege_2024` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `anzahl_seiten_fluege_2019` | 2 = beide Flughäfen melden, 1 = nur einer |
| `anzahl_seiten_fluege_2024` | 2 = beide Flughäfen melden, 1 = nur einer |
| `berlin_quellen_fluege_2019` | eingeflossene Berliner Flughäfen; leer = keine Berliner Strecke oder keine Meldung |
| `berlin_quellen_fluege_2024` | eingeflossene Berliner Flughäfen; leer = keine Berliner Strecke oder keine Meldung |
| `hinweise_fluege` | Eurostat-Hinweise, z. B. '2020: b' = Bruch in der Zeitreihe; leer = keiner |
| `sitze_2019` | verfügbare Sitzplätze 2019; leer = keine Meldung |
| `sitze_2020` | verfügbare Sitzplätze 2020; leer = keine Meldung |
| `sitze_2021` | verfügbare Sitzplätze 2021; leer = keine Meldung |
| `sitze_2022` | verfügbare Sitzplätze 2022; leer = keine Meldung |
| `sitze_2023` | verfügbare Sitzplätze 2023; leer = keine Meldung |
| `sitze_2024` | verfügbare Sitzplätze 2024; leer = keine Meldung |
| `quelle_sitze_2019` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `quelle_sitze_2024` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `anzahl_seiten_sitze_2019` | 2 = beide Flughäfen melden, 1 = nur einer |
| `anzahl_seiten_sitze_2024` | 2 = beide Flughäfen melden, 1 = nur einer |
| `berlin_quellen_sitze_2019` | eingeflossene Berliner Flughäfen; leer = keine Berliner Strecke oder keine Meldung |
| `berlin_quellen_sitze_2024` | eingeflossene Berliner Flughäfen; leer = keine Berliner Strecke oder keine Meldung |
| `hinweise_sitze` | Eurostat-Hinweise, z. B. '2020: b' = Bruch in der Zeitreihe; leer = keiner |
| `auslastung_pct_2019` | beförderte Passagiere / Sitzplätze 2019 in % |
| `auslastung_pct_2024` | beförderte Passagiere / Sitzplätze 2024 in % |
| `sitze_pro_flug_2019` | Sitzplätze / Flüge 2019 (durchschnittliche Flugzeuggröße) |
| `sitze_pro_flug_2024` | Sitzplätze / Flüge 2024 (durchschnittliche Flugzeuggröße) |