# Microsoft Project fixtures

Test files for the Project extractor of [X-Ray.Content](https://github.com/curiosity-ai/x-ray-content).

## `evotec/`

Synthetic plans from [EvotecIT/OfficeIMO](https://github.com/EvotecIT/OfficeIMO), commit
`003227ce422dcc782885ea15f8569a3ec8399dc4`, `Sources/OfficeIMO.Project.Tests/Fixtures/`. MIT License,
copyright (c) 2022 Evotec; the full text is in `evotec/LICENSE`. Microsoft Project saved the `.mpp` files, and the
`.xml` beside one of them is Project's own export of the same plan, so the two must read alike.

| File | From | What it is for |
|---|---|---|
| `delivery`, `relationships`, `resources`, `actuals` (`.mpp`, `.xml`) | `Project2024/` | MPP14: outline, all link types with lag, work, material and cost resources, progress |
| `relationships-project2007.mpp` | `Project2024Mpp12/relationships.mpp` | the same plan as MPP12 |
| `notes` (`.mpp`, `.xml`) | `DesktopTaskNotes/Workshop` | a note on a task |
| `resource-notes` (`.mpp`, `.xml`) | `DesktopTaskNotes/Notes` | notes on a resource and an assignment |
| `read-protected.mpp` | `Project2024Protection/` | encrypted, needs a password |
| `write-reserved.mpp` | `Project2024Protection/` | a password for saving only, so it can be read |
| `mpx/*.mpx` | `MpxLocalized/`, `MpxLocalized/Constraints/de.mpx` | MPX 4.0 in German, Spanish, French, Italian and Portuguese |

## `tika/`

`testPROJECT2003.mpp` (MPP9) and `testPROJECT2007.mpp` (MPP12) from the test documents of
[Apache Tika](https://github.com/apache/tika/tree/main/tika-parsers/tika-parsers-standard/tika-parsers-standard-modules/tika-parser-microsoft-module/src/test/resources/test-documents),
commit `a840783648e08451d41a13aa65ec5ce5f059ada7`. Copyright The Apache Software Foundation, Apache License 2.0; the full text is in `tika/LICENSE`.
