# Visio drawing fixtures

Nine Visio 2013+ drawings (`.vsdx`), each with the JSON it was generated from and a PNG preview.
Used by X-Ray.Visio (curiosity-ai/x-ray-others).

## Provenance

Copied unmodified from the `samples/` folder of
[TopLocalAI/vsdx-sample-files](https://github.com/TopLocalAI/vsdx-sample-files) at commit
`21ea96891525399521b2a623f0c7d1d3821c2bc2`. Copyright (c) 2026 TopLocalAI, LLC, licensed under the
[Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/)
([`LICENSE`](LICENSE)).

The PNG previews were drawn by the generator from the JSON, not by Visio.

| File | What it exercises |
|---|---|
| `01-basic-flowchart.vsdx` | ellipses, diamonds, a cylinder, edge labels, a dashed line |
| `02-cross-functional-swimlane.vsdx` | lanes, connectors between lanes, a note |
| `03-org-chart.vsdx` | hierarchy, own fill and font colours, lines without arrows |
| `04-network-topology.vsdx` | containers, hexagons, a line with arrows at both ends |
| `05-er-diagram.vsdx` | tables with several lines of text |
| `06-grouped-architecture.vsdx` | nested containers |
| `07-zh-flowchart.vsdx` | Chinese text, labels of several lines |
| `08-multi-page-handbook.vsdx` | three pages |
| `09-embedded-media-icons.vsdx` | embedded pictures (`ForeignData`) |

## More drawings

Other XML formats (`.vsdm`, `.vdx`, `.vsx`, `.vtx`, stencils, templates) and more `.vsdx` files.

### Sources

- **Apache POI**, https://github.com/apache/poi, commit `668a641caf900fb1ffc5d435a74beef78e9d216e`, `test-data/diagram`, Apache-2.0.
- **libvisio 0.1.12**, https://dev-www.libreoffice.org/src/libvisio/libvisio-0.1.12.tar.xz, `src/test/data`, MPL-2.0.
- **OfficeIMO**, https://github.com/EvotecIT/OfficeIMO, commit `003227ce422dcc782885ea15f8569a3ec8399dc4`, MIT. Some of its files come
  from other projects (PRONOM, CC0; AngularJS, NxBRE and vdxtosvg, MIT; ClickHouse, Apache-2.0).

The texts of the licences and notices that came with them are in `licenses/`.

| File | Licence | Path in the source | SHA-256 |
|---|---|---|---|
| `60489.vsdx` | Apache-2.0 | `test-data/diagram/60489.vsdx` | `15494702ecb5554c…` |
| `60973.vsdx` | Apache-2.0 | `test-data/diagram/60973.vsdx` | `c61ca252ea251262…` |
| `SimpleMacro.vsdm` | Apache-2.0 | `test-data/diagram/SimpleMacro.vsdm` | `c2ce0edb7d5b53b5…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-4513310052515840.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-4513310052515840.vsdx` | `daed9bff15201f0f…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-5026516754628608.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-5026516754628608.vsdx` | `38276cd2174855bd…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-5313947071217664.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-5313947071217664.vsdx` | `8042ce8d7807bdac…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-5492358185353216.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-5492358185353216.vsdx` | `177bda10883591cf…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-5842659694215168.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-5842659694215168.vsdx` | `bcacf7e33a197c28…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-5981064948219904.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-5981064948219904.vsdx` | `2af0104ca75d5789…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-6312416206454784.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-6312416206454784.vsdx` | `31da22e69f7f7cf3…` |
| `clusterfuzz-testcase-minimized-POIVisioFuzzer-6358126418591744.vsdx` | Apache-2.0 | `test-data/diagram/clusterfuzz-testcase-minimized-POIVisioFuzzer-6358126418591744.vsdx` | `aa9b781bc9adccef…` |
| `github260.vsdx` | Apache-2.0 | `test-data/diagram/github260.vsdx` | `cdad6713023d8bc4…` |
| `test.vsdx` | Apache-2.0 | `test-data/diagram/test.vsdx` | `558c09c518848c98…` |
| `test_text_extraction.vsdx` | Apache-2.0 | `test-data/diagram/test_text_extraction.vsdx` | `5a5117a6c41313a6…` |
| `bgcolor.vsdx` | MPL-2.0 | `src/test/data/bgcolor.vsdx` | `7b89f56666ec41b4…` |
| `blue-box.vsdx` | MPL-2.0 | `src/test/data/blue-box.vsdx` | `6c67a8b3ccd2b81b…` |
| `color-boxes.vsdx` | MPL-2.0 | `src/test/data/color-boxes.vsdx` | `75072b91b5c3023e…` |
| `dwg.vsdx` | MPL-2.0 | `src/test/data/dwg.vsdx` | `e05d55753bdc206d…` |
| `fdo86664.vsdx` | MPL-2.0 | `src/test/data/fdo86664.vsdx` | `fc628bbb1c468648…` |
| `office_varient4.vsdx` | MPL-2.0 | `src/test/data/office_varient4.vsdx` | `bdb1d90a52d1d9cc…` |
| `qs-box.vsdx` | MPL-2.0 | `src/test/data/qs-box.vsdx` | `e8c253142d30f434…` |
| `recursion-cycle.vsdx` | MPL-2.0 | `src/test/data/recursion-cycle.vsdx` | `4a2ff4bc60c0b868…` |
| `tab-short-prefix.vsdx` | MPL-2.0 | `src/test/data/tab-short-prefix.vsdx` | `7ae4b2084f967580…` |
| `tdf136564-WhiteTextBackground.vsdx` | MPL-2.0 | `src/test/data/tdf136564-WhiteTextBackground.vsdx` | `6a4b29df7c637c8a…` |
| `tdf154379-QuickStyleFillMatrix.vsdx` | MPL-2.0 | `src/test/data/tdf154379-QuickStyleFillMatrix.vsdx` | `4a2c8a08567f9c6e…` |
| `testfile1.vsdx` | MPL-2.0 | `src/test/data/testfile1.vsdx` | `2ebcf3e9ce4a599c…` |
| `testfile3.vsdx` | MPL-2.0 | `src/test/data/testfile3.vsdx` | `9ea7dd2a88ecc4e7…` |
| `testfile4.vsdx` | MPL-2.0 | `src/test/data/testfile4.vsdx` | `cba7f2981207bcf5…` |
| `testfile5.vsdx` | MPL-2.0 | `src/test/data/testfile5.vsdx` | `f2e6ea832811a4e1…` |
| `testfile6.vsdx` | MPL-2.0 | `src/test/data/testfile6.vsdx` | `102269177b3ca1d2…` |
| `DrawingWithInfoAndShapes.vsdx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/DrawingWithInfoAndShapes.vsdx` | `9ec79e48df67322a…` |
| `DrawingWithLotsOfShapresAndArrows.vsdx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/DrawingWithLotsOfShapresAndArrows.vsdx` | `9f7656800320cd15…` |
| `DrawingWithShapes.vsdx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/DrawingWithShapes.vsdx` | `52c95819d0969650…` |
| `VisioAdvancedRoadmap.vsdm` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vsdm` | `0416866617ed4790…` |
| `VisioAdvancedRoadmap.vsdx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vsdx` | `48ed27a4c3fd8cfd…` |
| `VisioAdvancedRoadmap.vssm` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vssm` | `55c470a75b103c37…` |
| `VisioAdvancedRoadmap.vssx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vssx` | `7b1d0a6770e615b6…` |
| `VisioAdvancedRoadmap.vstm` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vstm` | `7db8d3f48c204df0…` |
| `VisioAdvancedRoadmap.vstx` | MIT | `https://github.com/EvotecIT/OfficeIMO/blob/003227ce422dcc782885ea15f8569a3ec8399dc4/Assets/VisioTemplates/VisioAdvancedRoadmap.vstx` | `faf4101b803002d1…` |
| `angularjs-concepts.vdx` | MIT | `https://github.com/angular/angular.js/blob/d8f77817eb5c98dec5317bc3756d1ea1812bcfbe/images/docs/guide/concepts.vdx` | `9849d6a0240bd182…` |
| `angularjs-simple-scope.vdx` | MIT | `https://github.com/angular/angular.js/blob/d8f77817eb5c98dec5317bc3756d1ea1812bcfbe/images/docs/guide/simple_scope.vdx` | `a9bb75397489c3eb…` |
| `clickhouse-distributed-insert.vdx` | Apache-2.0 | `https://github.com/ClickHouse/clickhouse-presentations/blob/04076e869dd825ac44286e602e4007e08194b408/2017-rit/src/distributed_insert.vdx` | `f55362c03b8aae35…` |
| `clickhouse-replication.vdx` | Apache-2.0 | `https://github.com/ClickHouse/clickhouse-presentations/blob/1d8c83faab557e0451a5d0f0f9db47143ea1b404/2017-rit/src/replication.vdx` | `b28dd6a694861c2d…` |
| `nxbre-chocolatebox.vdx` | MIT | `https://github.com/ddossot/NxBRE/blob/724f63a976ecdf6247a2d2c02471c81c7807b1cf/NxBRE3/Rulefiles/chocolatebox.vdx` | `20872a96bb1d8e47…` |
| `nxbre-ie2.vsx` | MIT | `https://raw.githubusercontent.com/ddossot/NxBRE/724f63a976ecdf6247a2d2c02471c81c7807b1cf/NxBRE2/Rulefiles/NxBRE-IE-2_3.vsx` | `6504b8b9112f4043…` |
| `nxbre-ie3.vsx` | MIT | `https://raw.githubusercontent.com/ddossot/NxBRE/724f63a976ecdf6247a2d2c02471c81c7807b1cf/NxBRE3/Rulefiles/NxBRE-IE-3.vsx` | `4bf55a7df76de3e1…` |
| `pronom-visio2002.vsx` | CC0-1.0 | `https://raw.githubusercontent.com/digital-preservation/pronom-research-week/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2002%20Visio/Visio2002-Sample1.vsx` | `17a0667ac4b9acd2…` |
| `pronom-visio2002.vtx` | CC0-1.0 | `https://raw.githubusercontent.com/digital-preservation/pronom-research-week/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2002%20Visio/Visio2002-Sample1.vtx` | `f3b7f83d0d6f5ba3…` |
| `pronom-visio2003.vdx` | CC0-1.0 | `https://github.com/digital-preservation/pronom-research-week/blob/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vdx` | `4fcaf79273d785d4…` |
| `pronom-visio2003.vsx` | CC0-1.0 | `https://raw.githubusercontent.com/digital-preservation/pronom-research-week/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vsx` | `72fae3e3b94fb05d…` |
| `pronom-visio2003.vtx` | CC0-1.0 | `https://raw.githubusercontent.com/digital-preservation/pronom-research-week/10d3c0afea0863a7c0acaa01344cb576e9b1ac18/Microsoft%20Visio/Samples/2003%20Visio/Visio2003-Sample1.vtx` | `385290baf7892324…` |
| `vdxtosvg-basicshapes.vdx` | MIT | `https://github.com/GNOME/dia/blob/ad68cc378b7a187706bc2648c48b44d16fb80819/samples/Visio/vdxtosvg/BasicShapes.vdx` | `1588223dc6a56a3b…` |
