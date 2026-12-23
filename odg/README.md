# OpenDocument drawings

77 test drawings of LibreOffice, unchanged: 58 packages (`.odg`) and 19 flat files (`.fodg`). They
cover connectors, custom shapes, Fontwork, gradients with several colours, opacity gradients,
tables, layers, placed PDF pages, 3D scenes, dimension lines and page sizes. Used by X-Ray.Office,
which draws them.

- **Source:** <https://github.com/LibreOffice/core>, commit
  `05a291bdd0a599b93605eb1acae6b9c1fb72fd0e` (2026-07-29), taken from the copy of that tree in
  `curiosity-ai/x-ray-office`. The path of each file is in the table below.
- **Licence:** Mozilla Public License 2.0, in `LICENSE`, as the source files beside them.

| File | Path in LibreOffice |
|---|---|
| `3page.odg` | `desktop/qa/data/3page.odg` |
| `6m-wide.odg` | `vcl/qa/cppunit/pdfexport/data/6m-wide.odg` |
| `adjust-to-contour.fodg` | `sd/qa/unit/data/odg/adjust-to-contour.fodg` |
| `BlankDrawDocument.odg` | `desktop/qa/data/BlankDrawDocument.odg` |
| `dashedline.fodg` | `filter/qa/unit/data/dashedline.fodg` |
| `diagonalLine.fodg` | `sd/qa/unit/data/odg/diagonalLine.fodg` |
| `drawing_layer_UNO_objects.odg` | `svx/doc/drawing_layer_UNO_objects.odg` |
| `fill-image-base64.fodg` | `xmloff/qa/unit/data/fill-image-base64.fodg` |
| `fit-to-size-text.fodg` | `filter/qa/unit/data/fit-to-size-text.fodg` |
| `FitToFrameText.odg` | `sd/qa/unit/data/odg/FitToFrameText.odg` |
| `FontWork.odg` | `svx/qa/unit/data/FontWork.odg` |
| `FontworkSameLetterHeights.fodg` | `svx/qa/unit/data/FontworkSameLetterHeights.fodg` |
| `glow.odg` | `sd/qa/unit/data/odg/glow.odg` |
| `gradient-angle.fodg` | `sd/qa/unit/data/odg/gradient-angle.fodg` |
| `MCGR_OldToNew.odg` | `xmloff/qa/unit/data/MCGR_OldToNew.odg` |
| `MCGR_OldToNew_opacity.odg` | `xmloff/qa/unit/data/MCGR_OldToNew_opacity.odg` |
| `MixedTest1.odg` | `sd/qa/unit/tiledrendering/data/MixedTest1.odg` |
| `MixedTest2.odg` | `sd/qa/unit/tiledrendering/data/MixedTest2.odg` |
| `objectwithtext.fodg` | `sd/qa/unit/data/objectwithtext.fodg` |
| `OnePDFObject.odg` | `sd/qa/unit/tiledrendering/data/OnePDFObject.odg` |
| `ooo124143-1.odg` | `sd/qa/unit/data/odg/ooo124143-1.odg` |
| `OpenDocumentSignatures-Workflow.odg` | `xmlsecurity/doc/OpenDocumentSignatures-Workflow.odg` |
| `pdf-image-annots.odg` | `vcl/qa/cppunit/pdfexport/data/pdf-image-annots.odg` |
| `pdf-image-hyperlink.odg` | `vcl/qa/cppunit/pdfexport/data/pdf-image-hyperlink.odg` |
| `reload-page.odg` | `sfx2/qa/cppunit/data/reload-page.odg` |
| `rhbz1870501.odg` | `sd/qa/unit/data/odg/rhbz1870501.odg` |
| `semi-transparent-fill.odg` | `filter/qa/unit/data/semi-transparent-fill.odg` |
| `semi-transparent-line.odg` | `filter/qa/unit/data/semi-transparent-line.odg` |
| `semi-transparent-text-bullet.odg` | `filter/qa/unit/data/semi-transparent-text-bullet.odg` |
| `softedges.odg` | `sd/qa/unit/data/odg/softedges.odg` |
| `tablestyles.fodg` | `sd/qa/unit/data/odg/tablestyles.fodg` |
| `tb-rl-textbox.odg` | `sd/qa/unit/data/odg/tb-rl-textbox.odg` |
| `tdf101242_ODF.odg` | `sd/qa/unit/data/tdf101242_ODF.odg` |
| `tdf101242_settings.odg` | `sd/qa/unit/data/tdf101242_settings.odg` |
| `tdf112126.odg` | `sd/qa/unit/data/tdf112126.odg` |
| `tdf114488.fodg` | `sd/qa/unit/data/odg/tdf114488.fodg` |
| `tdf119392_InsertLayer.odg` | `sd/qa/unit/data/tdf119392_InsertLayer.odg` |
| `tdf119956.odg` | `sd/qa/unit/data/tdf119956.odg` |
| `tdf121845_Two_commands_U.odg` | `svx/qa/unit/data/tdf121845_Two_commands_U.odg` |
| `tdf121845_WidthOrientation_command_U.odg` | `svx/qa/unit/data/tdf121845_WidthOrientation_command_U.odg` |
| `tdf122964_MultipleMoveTo.odg` | `svx/qa/unit/data/tdf122964_MultipleMoveTo.odg` |
| `tdf123841.odg` | `sd/qa/unit/data/tdf123841.odg` |
| `tdf124212_handle_position.odg` | `svx/qa/unit/data/tdf124212_handle_position.odg` |
| `tdf125782_QuadraticCurveTo.odg` | `svx/qa/unit/data/tdf125782_QuadraticCurveTo.odg` |
| `tdf126319.odg` | `sd/qa/unit/data/odg/tdf126319.odg` |
| `tdf127785_asymmetricTextBoxFlipV.odg` | `svx/qa/unit/data/tdf127785_asymmetricTextBoxFlipV.odg` |
| `tdf128433_rectanglecontourtext_CJK.fodg` | `svx/qa/unit/data/tdf128433_rectanglecontourtext_CJK.fodg` |
| `tdf129532_MatrixFlipV.odg` | `svx/qa/unit/data/tdf129532_MatrixFlipV.odg` |
| `tdf130076_FlipOnSectorSection.odg` | `svx/qa/unit/data/tdf130076_FlipOnSectorSection.odg` |
| `tdf130988_3D_create_lathe.odg` | `sd/qa/unit/data/tdf130988_3D_create_lathe.odg` |
| `tdf131033_3D_SceneSizeIn2d.odg` | `sd/qa/unit/data/tdf131033_3D_SceneSizeIn2d.odg` |
| `tdf136176_rot30_flip.odg` | `svx/qa/unit/data/tdf136176_rot30_flip.odg` |
| `tdf138945_resizeRotatedShape.odg` | `svx/qa/unit/data/tdf138945_resizeRotatedShape.odg` |
| `tdf139968_shear45_rot30.odg` | `svx/qa/unit/data/tdf139968_shear45_rot30.odg` |
| `tdf141301_Extrusion_Skew.odg` | `xmloff/qa/unit/data/tdf141301_Extrusion_Skew.odg` |
| `tdf147119.odg` | `sd/qa/unit/data/odg/tdf147119.odg` |
| `tdf147409_GeomItemHash.odg` | `svx/qa/unit/data/tdf147409_GeomItemHash.odg` |
| `tdf151746.odg` | `sd/qa/unit/data/odg/tdf151746.odg` |
| `tdf154989.odg` | `sd/qa/unit/data/tdf154989.odg` |
| `tdf157018_CustomTheme.fodg` | `xmloff/qa/unit/data/tdf157018_CustomTheme.fodg` |
| `tdf159666.odg` | `sd/qa/unit/data/tdf159666.odg` |
| `tdf161327_HatchAngle.fodg` | `xmloff/qa/unit/data/tdf161327_HatchAngle.fodg` |
| `tdf161327_LatheEndAngle.fodg` | `xmloff/qa/unit/data/tdf161327_LatheEndAngle.fodg` |
| `tdf161483_CircleStartEndAngle.fodg` | `xmloff/qa/unit/data/tdf161483_CircleStartEndAngle.fodg` |
| `tdf161483_ShadowSlant.fodg` | `xmloff/qa/unit/data/tdf161483_ShadowSlant.fodg` |
| `tdf163818.odg` | `package/qa/cppunit/data/tdf163818.odg` |
| `tdf168054.odg` | `filter/qa/unit/data/tdf168054.odg` |
| `tdf67248.odg` | `sd/qa/unit/data/tdf67248.odg` |
| `tdf80194_defaultSubscripts.fodg` | `sd/qa/unit/data/tdf80194_defaultSubscripts.fodg` |
| `tdf84507_polygoncontourtext.fodg` | `svx/qa/unit/data/tdf84507_polygoncontourtext.fodg` |
| `tdf98584_ShearVertical.odg` | `svx/qa/unit/data/tdf98584_ShearVertical.odg` |
| `tdf98839_ShearVFlipH.odg` | `sd/qa/unit/data/tdf98839_ShearVFlipH.odg` |
| `TextBoxAndRect.odg` | `sd/qa/unit/tiledrendering/data/TextBoxAndRect.odg` |
| `transparent-text.fodg` | `sd/qa/unit/data/transparent-text.fodg` |
| `TransparentText.odg` | `filter/qa/unit/data/TransparentText.odg` |
| `two_columns.odg` | `sd/qa/unit/data/odg/two_columns.odg` |
| `YAxis.odg` | `filter/qa/unit/data/YAxis.odg` |
