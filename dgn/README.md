# dgn

MicroStation drawings (DGN): V7 (the ISFF element format) and V8 (a compound file). Test files for X-Ray.3D (curiosity-ai/x-ray-others,
`XRay.3D/`), whose own dataset holds five more, from GDAL. The files are used as published: their bytes must not be changed. Only the
names are ours; they say what a file exercises.

All files come from public repositories whose licence allows redistribution, at the commits below. The licence texts are in this folder.

| Source | Repository | Commit | Licence |
|---|---|---|---|
| I | https://github.com/iTwin/itwinjs-core | `219dbb45dfc6abd14c785c96c67615699adf9804` | MIT, © Bentley Systems (`LICENSE-MIT-itwinjs-core.md`) |
| M | https://github.com/yuanjinlong2001/MicroStationPython | `b3262d5a8e3c36b23e9ee4c0651aa846be4e8ac5` | MIT, © Bentley Systems (`LICENSE-MIT-microstation-python.md`) |
| T | https://github.com/apache/tika | `a840783648e08451d41a13aa65ec5ce5f059ada7` | Apache-2.0 (`LICENSE-Apache-2.0-tika.txt`, `NOTICE-tika.txt`) |
| E | https://github.com/monozukuri-ai/ezdgn | `08d1092ed1c0955f6fee6c92dedaee6f1ba5de0c` | MIT (`LICENSE-MIT-ezdgn.txt`) |

| File | What it exercises | Source | Path in the source | Bytes | sha256 |
|---|---|---|---|---|---|
| `v7-offices-map.dgn` | V7, 2D: cells, texts, survey feet, coordinates far from the origin | T | `tika-parsers/tika-parsers-standard/tika-parsers-standard-modules/tika-parser-cad-module/src/test/resources/test-documents/testDGN7.dgn` | 33792 | `ecb9f22651ecb1e974e676fb22c9784d5be0fdadf0519b2d8493a42d527d678a` |
| `v8-b-spline-curves.dgn` | 161 B-spline curves of order 2 to 5, uniform knots | I | `docs/learning/geometry/figs/BCurves/BsplineExamples.dgn` | 54784 | `b3655af1a8b6c73c720fde72c553008064e6e3ea90c55acc04910fcc6acd85ee` |
| `v8-constructed-tags.dgn` | tags of size zero with a definition, built by a program for the tests of ezdgn; X-Ray.3D reports one of the six as damaged | E | `tests/data/dgn/v8/constructed_tags.dgn` | 7680 | `407f7dd8f5093646d4f27735d92b45c13319e08c8b1471a49d09e693160f2261` |
| `v8-curve-primitives.dgn` | lines, arcs, ellipses, B-splines and a complex chain, 3D | I | `docs/learning/geometry/figs/CurvePrimitives/CurvePrimitives.dgn` | 65024 | `194d09412f06c7aae8a33d99b583b42653ba73203e90444491c237e698e993dc` |
| `v8-digital-signature.dgn` | a hidden signature cell, nothing else drawn | M | `MSPythonTests/PlatformTests/data/HasDigitalSignatureModelScope.dgn` | 50176 | `b003d5d3c3c3c790ffd2196ff5e5db496b0aa8ea9418b5f2bc02d968975c4c2f` |
| `v8-dimension-centre-mark.dgn` | a centre mark dimension in a circle | M | `MSPythonTests/PlatformTests/data/dim_center.dgn` | 34816 | `98a69992914c5da659e51ad1c25c06d0abede19967d3d6f9dfc58727b31048aa` |
| `v8-dimension-custom-text.dgn` | a dimension whose text is a pattern around the measured value (`dim * text`) | M | `MSPythonTests/PlatformTests/data/dim_cust_text.dgn` | 35328 | `9de94a5d361976fb4b147c1669ab0f43ae4b2f68c9c2939b55ccdef84a27262a` |
| `v8-dimension-kinds.dgn` | 74 dimensions of every kind, 2D (28 of them of kinds X-Ray.3D counts but does not draw) | M | `MSPythonTests/PlatformTests/data/2dMetricGeneral.dgn` | 28160 | `26598247268a576048a9f0a338617fca8ce0f166a0f7d9780a0ed42e8a78c803` |
| `v8-dimension-ordinate.dgn` | ordinate dimensions (kind 16) and a linear one whose texts and arrows have size zero | M | `MSPythonTests/PlatformTests/data/dim_ord_from_export.dgn` | 47104 | `68acb08626b05a1aad5cc79ab46143a21fbe33db7e267cec9f75329ac5633589` |
| `v8-dimension-radial-note.dgn` | a radius note: a leader (kind 53) whose element also keeps the text `R 0.5101` | M | `MSPythonTests/PlatformTests/data/dim_radial_note.dgn` | 34816 | `7814ec747f7d5d3597f801e8f1b9e4f35122d7986c1652be8741978ce3018d78` |
| `v8-dimension-text-and-tag.dgn` | a dimension with text in its line, a tag | M | `MSPythonTests/PlatformTests/data/dim_with_dflt_txt_and_zero_style_size.dgn` | 47616 | `9e1272de70f335a81225cb744b19bceac3a00c3c3963ffd3e1de0054036b71ad` |
| `v8-empty-metric-seed.dgn` | V8 seed file without elements | T | `tika-parsers/tika-parsers-standard/tika-parsers-standard-modules/tika-parser-cad-module/src/test/resources/test-documents/testDGN8.dgn` | 28160 | `44f8a112e85e856556efb6ac94c82c11ccb6620a1f3d32bd49ae02bb22527760` |
| `v8-filled-shapes.dgn` | filled complex shapes with numbers, 3D | M | `MSPythonTests/PlatformTests/data/AttachmentTestFile.dgn` | 56320 | `055aac020feb837c87f957f589e810d3968f51349c23bb30723fe6d33c364ab5` |
| `v8-four-models.dgn` | four models with the same content; an extended colour | M | `MSPythonSamples/data/DisplaySetExample.dgn` | 58880 | `5eb8d604a6260aa5c14fc28016c82f01959e4fc2bd6485fb08e49968d2a77e72` |
| `v8-line-style-table.dgn` | a table of lines with their labels, 39 texts | M | `MSPythonSamples/data/ExchangeDataBetweenExcelAndItemType.dgn` | 248320 | `4ec0dfadad908ef70ae316cf85714c9521c965bf0b9bf56493644de011b4dcb6` |
| `v8-many-ellipses.dgn` | 648 filled ellipses, cells | M | `MSPythonTests/PlatformTests/data/REFERENCE.dgn` | 87552 | `a5c2b9da01d12a12c57c55aceee789b94d840effddd9fb376506b9ccc37a9611` |
| `v8-materials.dgn` | seven solids drawn as their boundary curves | M | `MSPythonTests/PlatformTests/data/DgnMaterials_081107.dgn` | 96768 | `e6072d5cc0ddc9ccf46e8a2802405548339b4545bafd75056489bf2071ec8c45` |
| `v8-mesh-earth.dgn` | one mesh of the size of the Earth and arcs on it | I | `core/geometry/internaldocs/PathsOnEarth.dgn` | 68096 | `cf0fd904d718c98e1da08915a5ea64b1b065ec9f25e49674bbb3350d6e631136` |
| `v8-meshes-and-arcs.dgn` | two meshes and arcs | I | `core/geometry/internaldocs/PathsOnEllipsoids.dgn` | 114688 | `c4f80f2503febbef2e5e04d52b314b0ea5d6aa60fe319f24753915f19c269e33` |
| `v8-meshes-and-surface.dgn` | nine meshes with index loops, a surface | I | `docs/learning/geometry/figs/GriddedSurfaceExample/MeshData.dgn` | 56320 | `a8e1a3ab8bf38ad0cd83fddda1ba4df9c86daad5b07ae642602445295bffe6b5` |
| `v8-meshes-ellipsoids.dgn` | meshes with faces of four corners, arcs in space | I | `core/geometry/internaldocs/EllipsoidSilhouettes.dgn` | 125440 | `4d4efebd82b4207168f71723b7cec1ecf5c0144998edecfb8ee56967072682c5` |
| `v8-models-and-attachments.dgn` | eleven models: drawings, sheets, section/plan/elevation call-outs; hidden elements | M | `MSPythonTests/PlatformTests/data/AnnotationAttachment_Section_Plan_Elevantion.dgn` | 392704 | `e8333c9158f9d357e77313dc1da9dbdc8693e780d3f5b548b2e7b3e433203ee5` |
| `v8-note-leader.dgn` | a note with a leader (a dimension) and a two-line text | M | `MSPythonTests/PlatformTests/data/leader_only.dgn` | 47104 | `d0531851c08131c94bbcf1d208c76f0c6d0d6ecfd74f0c532f5f65f449b50480` |
| `v8-raster-frame.dgn` | a raster reference and its frame (94) | M | `MSPythonTests/PlatformTests/data/rasteroverrides_empty.dgn` | 55296 | `311eed5a7f0bb10257cc7de0f4e4ca73ed770f9d9716142db862089bae5ccef4` |
| `v8-region-booleans.dgn` | 268 complex shapes, cells | I | `core/geometry/internaldocs/RegionBool.dgn` | 209408 | `c9eae1b2b3f6059b6e93a0257ec9d1b3aa6f1fcfabf85abbdd4701959c3831b1` |
| `v8-shared-cells-hidden-texts.dgn` | shared cells that are lights; texts in definitions | M | `MSPythonTests/PlatformTests/data/Blank.dgn` | 248832 | `a65b166789ce0568d86b8ab6a4c8c7b8e544fb967c29c20d638bc39527c8ec6f` |
| `v8-sheet-frame.dgn` | two models; a sheet frame with rotated texts padded with blanks; font names | M | `MSPythonTests/PlatformTests/data/leader.dgn` | 58368 | `2f631ce8b496f2c59b1bc0bb870e4cc05975743d9e58e3ff39350dabb2a6a69b` |
| `v8-solids-and-dimensions.dgn` | a 3D model with solid bodies (Parasolid), rational B-splines, cylinders, 25 dimensions | M | `MSPythonTests/PlatformTests/data/TerrainVolumeWithHoles.dgn` | 1262592 | `4f9ded4eb2ee1e7907374ca41117c1955ebdbc9849d4ee0f150e827bb805246c` |
| `v8-solids.dgn` | solids as boundary curves, a B-spline surface, extended elements (106) | M | `MSPythonSamples/data/Solidmodeling.dgn` | 109056 | `f965ad826cd74f33b908399c6be4bc64aad75720de9c6769477864d1223281be` |
| `v8-spirals.dgn` | B-spline curves with stored knots; the file name upstream has blanks | I | `docs/learning/geometry/figs/Spiral/Spiral Snap Functions.dgn` | 78644 | `9e091d55e4608ebf6615da2351aa4fd40ea93ad36fffab0cbe3a01edf1c211af` |
| `v8-system-cells.dgn` | a cell library (published as `.dgnlib`): ten models, light cells | M | `MSPythonTests/PlatformTests/data/SystemCells.dgnlib` | 258560 | `5a7bb4d30e7a000bd8439a9a687618ecefab338d86d5e3edaee93dbc75e880b3` |
| `v8-tags.dgn` | tags on shapes, one hidden | M | `MSPythonTests/PlatformTests/data/tags.dgn` | 34816 | `52da8b866d36d4e00b6e8cf41d141140fb5a465e755438549fd23d5f07a991eb` |
| `v8-three-models-millimetres.dgn` | three models, one without content; millimetres | M | `MSPythonTests/PlatformTests/data/SeedWithElements.dgn` | 46592 | `7a334027fbb3b68f9dfb5732f34e3ddd78668063a8747605cecf6a97cfe40e7c` |
| `v8-tolerances.dgn` | dimensions with stated texts, meshes, cylinders, tables of text; the drawing behind `StrokeOptions.png` in the same folder upstream | I | `docs/learning/geometry/figs/StrokeOptions/Tolerances.dgn` | 78848 | `3c9e63708dc292fcb8f39a97ff2f3898e901812a3a750d667c55c804da2d3a6f` |

Source M is a user's copy of Bentley's MicroStation Python project, by its own README; the licence file there names Bentley Systems.

`v8-system-cells.dgn` is published with the extension `.dgnlib`; the format is the same.

Not here, though public: files of repositories without a licence, and files whose repository has one but which show somebody's real project or
whose origin the repository does not state.
