# strecken_2019_2024.csv

Innerdeutsche Flugstrecken 2019–2024: 48 Strecken, davon 39 in der Auswahl.

## Quelle
- Eurostat, Datensatz `avia_par_de` (beförderte Fluggäste, Jahreswerte)
- Abfrage: https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/avia_par_de/A.PAS.PAS_CRD.?format=SDMX-CSV&startPeriod=2019&endPeriod=2024
- Datenstand laut Eurostat (TT/MM/JJ hh:mm:ss): 22/10/25 11:00:00
- Abruf der Rohdaten: 09.12.2026 (Änderungsdatum der Rohdatei `eurostat_avia_par_de_pas_crd_2019-2024.csv`)
- Bearbeitung: Notebook `ipynb-collection/current.ipynb`, Abschnitte 4–6

## Hinweis nach den Nutzungsbedingungen von Eurostat
Die Daten wurden gegenüber dem Original **verändert**: gefiltert auf Inlandsstrecken, Berliner Flughäfen zusammengefasst, je Strecke eine Meldung gewählt, Tabelle umgebaut und um eigene Spalten ergänzt. Eurostat ist für die veränderten Daten nicht verantwortlich.

## Dateien
- `strecken_2019_2024.csv`: Hauptdatei (Komma, Dezimalpunkt, UTF-8) – für alle Rechnungen
- `strecken_2019_2024_excel.csv`: nur zum Anschauen in Excel (Semikolon, Dezimalkomma)

## Spalten
| Spalte | Bedeutung |
|---|---|
| `strecke` | Name der Strecke, Orte alphabetisch (Bahnhofs-Regel, Themenvorschlag §5.2) |
| `flughafen_a` | ICAO-Code des alphabetisch kleineren Flughafens; Berlin = EDDB (Tegel + Schönefeld/BER) |
| `flughafen_b` | ICAO-Code des alphabetisch größeren Flughafens |
| `pax_2019` | beförderte Passagiere 2019; leer = keine Meldung (Lücke, keine 0) |
| `pax_2020` | beförderte Passagiere 2020; leer = keine Meldung (Lücke, keine 0) |
| `pax_2021` | beförderte Passagiere 2021; leer = keine Meldung (Lücke, keine 0) |
| `pax_2022` | beförderte Passagiere 2022; leer = keine Meldung (Lücke, keine 0) |
| `pax_2023` | beförderte Passagiere 2023; leer = keine Meldung (Lücke, keine 0) |
| `pax_2024` | beförderte Passagiere 2024; leer = keine Meldung (Lücke, keine 0) |
| `veraenderung_a_pct` | Veränderung 2019 -> 2024 in %, ungerundet; Rechnung (a), leer bei Lücke 2024 |
| `quelle_pax_2019` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `quelle_pax_2024` | a = Meldung von a, gegen = Gegenmeldung (6.2) |
| `anzahl_seiten_pax_2019` | 2 = beide Flughäfen melden, 1 = nur einer |
| `anzahl_seiten_pax_2024` | 2 = beide Flughäfen melden, 1 = nur einer |
| `berlin_quellen_pax_2019` | eingeflossene Berliner Flughäfen (6.1); leer = keine Berliner Strecke oder keine Meldung |
| `berlin_quellen_pax_2024` | eingeflossene Berliner Flughäfen (6.1); leer = keine Berliner Strecke oder keine Meldung |
| `hinweise_pax` | Eurostat-Hinweise, z. B. '2020: b' = Bruch in der Zeitreihe; leer = keiner |
| `status_2024` | nur Auswahl: vollständig, oder unklar (keine Seite meldet 2024) |
| `typ` | nur Auswahl: mit Drehkreuz (Frankfurt/München) oder ohne Drehkreuz – Näherung |
| `veraenderung_b_pct` | nur Auswahl: Rechnung (b), Lücke 2024 = -100 % |
| `veraenderung_b90_pct` | nur Auswahl: Variante von (b), Lücke 2024 = -90 % |
| `quelle_gemischt` | nur Auswahl: 2019 und 2024 aus verschiedenen Meldungen |
| `in_auswahl` | gehört zu den 39 Strecken mit mindestens 100.000 Passagieren 2019 (6.4) |