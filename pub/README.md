# Publisher fixtures

Microsoft Publisher files (`.pub`) for X-Ray.Publisher (curiosity-ai/x-ray-others): `fdo59355-1` is of Publisher 97, `Sample98` and `Sample2000` of 98
and 2000, the others of 2002 and later. `Sample`, `Sample_2010`, `Sample2000` and `Sample98` are one publication saved by four versions.

`native/` holds small synthetic publications, each about one feature, that Microsoft Publisher 16 made; the PDF beside a file is Publisher's own
export of it, so positions of text, pictures and lines can be compared. `GeneratedMergedTable` was written by another program and has none.

## Sources

- **Apache POI**, https://github.com/apache/poi, commit `66109187d12b72696ea02101cec765d77d9bbdc9`, `test-data/publisher`, Apache-2.0.
- **libmspub**, https://git.libreoffice.org/libmspub, `src/test/data`, MPL-2.0.
- **OfficeIMO**, https://github.com/EvotecIT/OfficeIMO, commit `003227ce422dcc782885ea15f8569a3ec8399dc4`, MIT.

The texts of the licences, and the notice that came with POI, are in `licenses/`.

| File | Licence | Path in the source | SHA-256 |
|---|---|---|---|
| `Sample.pub` | Apache-2.0 | `test-data/publisher/Sample.pub` | `6fefdef46b87c767…` |
| `Sample2000.pub` | Apache-2.0 | `test-data/publisher/Sample2000.pub` | `40701ca47b26d047…` |
| `Sample98.pub` | Apache-2.0 | `test-data/publisher/Sample98.pub` | `8912f295ff0cd1f5…` |
| `SampleBrochure.pub` | Apache-2.0 | `test-data/publisher/SampleBrochure.pub` | `ffed034ac87e679f…` |
| `SampleNewsletter.pub` | Apache-2.0 | `test-data/publisher/SampleNewsletter.pub` | `6a825ba26ba35d6e…` |
| `Sample_2010.pub` | Apache-2.0 | `test-data/publisher/Sample_2010.pub` | `f0a90aa566d72eb8…` |
| `Simple.pub` | Apache-2.0 | `test-data/publisher/Simple.pub` | `2606f530052a818c…` |
| `fdo59355-1.pub` | MPL-2.0 | `src/test/data/fdo59355-1.pub` | `79f9a8d99ed18faa…` |
| `native/BlankPages.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/BlankPages/native-blankpages.pdf` | `e156c400bc1f3b38…` |
| `native/BlankPages.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/BlankPages/native-blankpages.pub` | `9b7e8e5c49ea7ce2…` |
| `native/Brochure.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/Brochure/native-brochure.pdf` | `e4f7c21c3de61488…` |
| `native/Brochure.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/Brochure/native-brochure.pub` | `e03caf81438e198d…` |
| `native/FrameCreationEdited.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/FrameCreationEdited/native-framecreationedited.pdf` | `e91ff63419f6bb2a…` |
| `native/FrameCreationEdited.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/FrameCreationEdited/native-framecreationedited.pub` | `6ba78cc3740b278e…` |
| `native/GeneratedMergedTable.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/GeneratedMergedTable/generated.pub` | `21343f8513245561…` |
| `native/ImagePagesCropped.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/ImagePagesCropped/native-imagepagescropped.pdf` | `0b67ae483a9c2d4e…` |
| `native/ImagePagesCropped.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/ImagePagesCropped/native-imagepagescropped.pub` | `f3589a9c8b2a95ed…` |
| `native/LinkedStory.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/LinkedStory/native-linkedstory.pdf` | `78b467b2e294fa72…` |
| `native/LinkedStory.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/LinkedStory/native-linkedstory.pub` | `ec10e028c6fea8b4…` |
| `native/MasterContent.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MasterContent/native-mastercontent.pdf` | `4ee30a33ddd2ec2a…` |
| `native/MasterContent.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MasterContent/native-mastercontent.pub` | `41b3e05ad6853053…` |
| `native/MixedObjectOrder.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MixedObjectOrder/native-mixedobjectorder.pdf` | `915250c62ee140f2…` |
| `native/MixedObjectOrder.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MixedObjectOrder/native-mixedobjectorder.pub` | `2db9a6f5e1bd9a4f…` |
| `native/MultipleMasters.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MultipleMasters/native-multiplemasters.pdf` | `a74c0a695a4e2f79…` |
| `native/MultipleMasters.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/MultipleMasters/native-multiplemasters.pub` | `ca43ed84b35eb4b8…` |
| `native/Newsletter.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/Newsletter/native-newsletter.pdf` | `f6526c85d317c319…` |
| `native/Newsletter.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/Newsletter/native-newsletter.pub` | `def04c4f03de132d…` |
| `native/PictureCropFractions.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/PictureCropFractions/native-picturecropfractions.pdf` | `cfa984ab2ed8aabd…` |
| `native/PictureCropFractions.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/PictureCropFractions/native-picturecropfractions.pub` | `0e878256fecabb88…` |
| `native/TableBorderTopology.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableBorderTopology/native-tablebordertopology.pdf` | `f6569b0b46065c32…` |
| `native/TableBorderTopology.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableBorderTopology/native-tablebordertopology.pub` | `aca8b62c5603d4a0…` |
| `native/TableClusterWide.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableClusterWide/native-tableclusterwide.pdf` | `8f29ac9b9da28675…` |
| `native/TableClusterWide.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableClusterWide/native-tableclusterwide.pub` | `2bd50ff6efeb9f96…` |
| `native/TableMergedDecoration.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableMergedDecoration/native-tablemergeddecoration.pdf` | `7e05c6cab507a00f…` |
| `native/TableMergedDecoration.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableMergedDecoration/native-tablemergeddecoration.pub` | `45ddf934716b2b61…` |
| `native/TableNonuniformParagraphs.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableNonuniformParagraphs/native-tablenonuniformparagraphs.pdf` | `72b3ba66e8d3a699…` |
| `native/TableNonuniformParagraphs.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TableNonuniformParagraphs/native-tablenonuniformparagraphs.pub` | `b8809522f70e2650…` |
| `native/TextAlignedTabs.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextAlignedTabs/native-textalignedtabs.pdf` | `ce2027517d76bc15…` |
| `native/TextAlignedTabs.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextAlignedTabs/native-textalignedtabs.pub` | `6e98cad32b07b02c…` |
| `native/TextCharacterAttributes.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextCharacterAttributes/native-textcharacterattributes.pdf` | `71da70a130d06c5b…` |
| `native/TextCharacterAttributes.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextCharacterAttributes/native-textcharacterattributes.pub` | `6bd37dbba41ee7ca…` |
| `native/TextFontMetrics.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextFontMetrics/native-textfontmetrics.pdf` | `cd2e3bd640892f4d…` |
| `native/TextFontMetrics.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextFontMetrics/native-textfontmetrics.pub` | `a178081c386acd1e…` |
| `native/TextFrameLayout.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextFrameLayout/native-textframelayout.pdf` | `e5191b977d4935a4…` |
| `native/TextFrameLayout.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextFrameLayout/native-textframelayout.pub` | `0c3650485093e2ec…` |
| `native/TextLabelFitting.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextLabelFitting/native-textlabelfitting.pdf` | `10025a65c2396507…` |
| `native/TextLabelFitting.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextLabelFitting/native-textlabelfitting.pub` | `f72ba7cb3313e1d6…` |
| `native/TextParagraphAttributes.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextParagraphAttributes/native-textparagraphattributes.pdf` | `04a6b25cc4337a43…` |
| `native/TextParagraphAttributes.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextParagraphAttributes/native-textparagraphattributes.pub` | `ceca829da6caa699…` |
| `native/TextUnderlinePatterns.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextUnderlinePatterns/native-textunderlinepatterns.pdf` | `43919d210c33983c…` |
| `native/TextUnderlinePatterns.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextUnderlinePatterns/native-textunderlinepatterns.pub` | `5cb4bd00b71f3ac3…` |
| `native/TextVerticalPlacement.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextVerticalPlacement/native-textverticalplacement.pdf` | `d7d6141fb768b1ed…` |
| `native/TextVerticalPlacement.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TextVerticalPlacement/native-textverticalplacement.pub` | `d6a42c0c52313d86…` |
| `native/TwoPageMaster.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TwoPageMaster/native-twopagemaster.pdf` | `b6b063db814f5bc7…` |
| `native/TwoPageMaster.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/TwoPageMaster/native-twopagemaster.pub` | `76748d733c050f35…` |
| `native/WrapObjectOrder.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/WrapObjectOrder/native-wrapobjectorder.pdf` | `e0cbc70457d6125e…` |
| `native/WrapObjectOrder.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/WrapObjectOrder/native-wrapobjectorder.pub` | `5a60f5c8e5c64e67…` |
| `native/WrapObjectOrderOutside.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/WrapObjectOrderOutside/native-wrapobjectorderoutside.pdf` | `c2c1ee53ed73e38b…` |
| `native/WrapObjectOrderOutside.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/NativeComparison/WrapObjectOrderOutside/native-wrapobjectorderoutside.pub` | `240f93d69204603f…` |
| `native/native-authored.pdf` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/native-authored.pdf` | `aebf95c366929736…` |
| `native/native-authored.pub` | MIT | `Sources/OfficeIMO.Publisher.Tests/Fixtures/native-authored.pub` | `3549121ed488c61c…` |
