# Outlook stores (`email/pst/`)

Outlook data files (`.pst`, `.ost`) used by the tests of X-Ray.Email (`x-ray-others/XRay.Email`). All are unchanged,
except that the `.ost` is compressed with gzip, because it is 16.8 MB of mostly nothing.

| File | Source | Commit | Licence |
|---|---|---|---|
| `testPST.pst` (Unicode, 7 messages), `testPST_variousBodyTypes.pst` (4 messages, plain text, HTML and RTF) | https://github.com/apache/tika, `tika-parser-microsoft-module/src/test/resources/test-documents` | `a840783648e08451d41a13aa65ec5ce5f059ada7` | Apache-2.0, `LICENSE-Apache-2.0.txt` |
| `dist-list.pst` (a contact, a distribution list, an appointment), `passworded.pst` (password set), `example-2013.ost.gz` (4K pages, compressed blocks, 3 messages) | https://github.com/rjohnsondev/java-libpst, `src/test/resources` | `f158a64acf2a0e46ac3bd699bc7a5a8da6c40d26` | Apache-2.0 (the project offers it or the LGPL; taken under Apache-2.0) |
| `Workshop.pst` (11 items made with Outlook: nested messages, a meeting, a contact, a task), `Workshop.observations.json` (what Outlook itself reads in it) | https://github.com/EvotecIT/OfficeIMO, `Sources/OfficeIMO.Email.Tests/Corpora/native-outlook-windows` | `003227ce422dcc782885ea15f8569a3ec8399dc4` | MIT, `LICENSE-MIT-OfficeIMO.txt` |

`../empty.pst` is a store without messages.
