# Binary Visio fixtures

Visio 5 to 2010 drawings, stencils and templates (`.vsd`, `.vss`, `.vst`), used by X-Ray.Visio (curiosity-ai/x-ray-others).
Some are damaged on purpose (`clusterfuzz-*`, `NegativeChunkLength*`, `ShortChunk*`).

## Sources

- **Apache POI**, https://github.com/apache/poi, commit `668a641caf900fb1ffc5d435a74beef78e9d216e`, `test-data/diagram`, Apache-2.0.
- **libvisio 0.1.12**, https://dev-www.libreoffice.org/src/libvisio/libvisio-0.1.12.tar.xz, `src/test/data`, MPL-2.0.
- **OfficeIMO**, https://github.com/EvotecIT/OfficeIMO, commit `003227ce422dcc782885ea15f8569a3ec8399dc4`, MIT. Some of its files come
  from other projects (PRONOM, CC0; AngularJS, NxBRE and vdxtosvg, MIT; ClickHouse, Apache-2.0).

The texts of the licences and notices that came with them are in `licenses/`.

| File | Licence | Path in the source | SHA-256 |
|---|---|---|---|
| `44501.vsd` | Apache-2.0 | `test-data/diagram/44501.vsd` | `41665798154d7103…` |
| `44501a.vsd` | Apache-2.0 | `test-data/diagram/44501a.vsd` | `d4c518fb588d700e…` |
| `44501b.vsd` | Apache-2.0 | `test-data/diagram/44501b.vsd` | `6c743f273d58118d…` |
| `44501c.vsd` | Apache-2.0 | `test-data/diagram/44501c.vsd` | `41665798154d7103…` |
| `44501d.vsd` | Apache-2.0 | `test-data/diagram/44501d.vsd` | `09b498e8d3b4b2a3…` |
| `44501e.vsd` | Apache-2.0 | `test-data/diagram/44501e.vsd` | `439fd06195f8d41d…` |
| `44594-2.vsd` | Apache-2.0 | `test-data/diagram/44594-2.vsd` | `87b13a204b148c87…` |
| `44594.vsd` | Apache-2.0 | `test-data/diagram/44594.vsd` | `2f1645be830aa4a1…` |
| `NegativeChunkLength.vsd` | Apache-2.0 | `test-data/diagram/NegativeChunkLength.vsd` | `3ffc2b710762eb4f…` |
| `NegativeChunkLength2.vsd` | Apache-2.0 | `test-data/diagram/NegativeChunkLength2.vsd` | `439fd06195f8d41d…` |
| `ShortChunk1.vsd` | Apache-2.0 | `test-data/diagram/ShortChunk1.vsd` | `09b498e8d3b4b2a3…` |
| `ShortChunk2.vsd` | Apache-2.0 | `test-data/diagram/ShortChunk2.vsd` | `d4c518fb588d700e…` |
| `ShortChunk3.vsd` | Apache-2.0 | `test-data/diagram/ShortChunk3.vsd` | `6c743f273d58118d…` |
| `SimpleMacro.vsd` | Apache-2.0 | `test-data/diagram/SimpleMacro.vsd` | `b3adf90b4228d976…` |
| `Test_Visio-Some_Random_Text.vsd` | Apache-2.0 | `test-data/diagram/Test_Visio-Some_Random_Text.vsd` | `31de63a4d06b699c…` |
| `clusterfuzz-testcase-minimized-POIHDGFFuzzer-4913778037489664.vsd` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIHDGFFuzzer-4913778037489664.vsd` | `453bda24166d0ae1…` |
| `clusterfuzz-testcase-minimized-POIHDGFFuzzer-5947849161179136.vsd` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIHDGFFuzzer-5947849161179136.vsd` | `ebe3486b95b09569…` |
| `clusterfuzz-testcase-minimized-POIHDGFFuzzer-6478389109981184.vsd` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIHDGFFuzzer-6478389109981184.vsd` | `87a3ccc9d4b786e6…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-4537225637134336.vsd` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-4537225637134336.vsd` | `4f85a2be8a3f2e9f…` |
| `v5_Connection_Types.vsd` | Apache-2.0 | `test-data/diagram/v5_Connection_Types.vsd` | `c289c529db8d4978…` |
| `v6-non-utf16le.vsd` | Apache-2.0 | `test-data/diagram/v6-non-utf16le.vsd` | `69182932c96c2cd4…` |
| `visio_with_embeded.vsd` | Apache-2.0 | `test-data/diagram/visio_with_embeded.vsd` | `ce31a269ff6ca0b8…` |
| `Visio11FormatLine.vsd` | MPL-2.0 | `src/test/data/Visio11FormatLine.vsd` | `55ca3aae6fe1ac96…` |
| `Visio11PlanWithDimensions.vsd` | MPL-2.0 | `src/test/data/Visio11PlanWithDimensions.vsd` | `8fbd687000f3b7d3…` |
| `Visio11TextFieldsWithAngle.vsd` | MPL-2.0 | `src/test/data/Visio11TextFieldsWithAngle.vsd` | `05cf1d24a3a02b12…` |
| `Visio11TextFieldsWithCurrency.vsd` | MPL-2.0 | `src/test/data/Visio11TextFieldsWithCurrency.vsd` | `ec64d8d15f4f157c…` |
| `Visio11TextFieldsWithUnits.vsd` | MPL-2.0 | `src/test/data/Visio11TextFieldsWithUnits.vsd` | `2f1692250ac98222…` |
| `Visio5PlanWithDimensions.vsd` | MPL-2.0 | `src/test/data/Visio5PlanWithDimensions.vsd` | `7ca19851d2aab6b3…` |
| `Visio5TextFieldsWithUnits.vsd` | MPL-2.0 | `src/test/data/Visio5TextFieldsWithUnits.vsd` | `26eaa8b442993338…` |
| `Visio6PlanWithDimensions.vsd` | MPL-2.0 | `src/test/data/Visio6PlanWithDimensions.vsd` | `e2369c41a0d7b25c…` |
| `Visio6TextFieldsWithUnits.vsd` | MPL-2.0 | `src/test/data/Visio6TextFieldsWithUnits.vsd` | `0245e65872e1af88…` |
| `bitmaps.vsd` | MPL-2.0 | `src/test/data/bitmaps.vsd` | `3cf4cf41f9639d42…` |
| `bitmaps2.vsd` | MPL-2.0 | `src/test/data/bitmaps2.vsd` | `9ad0d161043f2ddc…` |
| `dwg.vsd` | MPL-2.0 | `src/test/data/dwg.vsd` | `4d2c343313352067…` |
| `fdo86729-ms1252.vsd` | MPL-2.0 | `src/test/data/fdo86729-ms1252.vsd` | `b570b47d68d9e3a8…` |
| `fdo86729-utf8.vsd` | MPL-2.0 | `src/test/data/fdo86729-utf8.vsd` | `f46e8b7050d10e7e…` |
| `no-bgcolor.vsd` | MPL-2.0 | `src/test/data/no-bgcolor.vsd` | `e114f8252a297964…` |
| `tdf154379-DrawingUnits-type.vsd` | MPL-2.0 | `src/test/data/tdf154379-DrawingUnits-type.vsd` | `4bddbe467ed02e3a…` |
| `tdf76829-datetime-format.vsd` | MPL-2.0 | `src/test/data/tdf76829-datetime-format.vsd` | `eaf9d63867432029…` |
| `tdf76829-numeric-format.vsd` | MPL-2.0 | `src/test/data/tdf76829-numeric-format.vsd` | `bed31fd569992e67…` |
| `pronom-visio-v5.vsd` | CC0-1.0 | `https://github.com/digital-preservation/pronom-research-week/blob/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2002%20Visio/Visio2002-Sample1-v5.vsd` | `9ecf27b60839ae1c…` |
| `pronom-visio2003.vsd` | CC0-1.0 | `https://github.com/digital-preservation/pronom-research-week/blob/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vsd` | `68ff319324ffd074…` |
| `pronom-visio2003.vss` | CC0-1.0 | `https://github.com/digital-preservation/pronom-research-week/blob/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vss` | `15249bb9e4279671…` |
| `pronom-visio2003.vst` | CC0-1.0 | `https://github.com/digital-preservation/pronom-research-week/blob/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vst` | `70ed83e1cc22685e…` |
