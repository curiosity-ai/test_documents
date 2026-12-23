# Saved web pages

| File | Written by | What is in it |
|---|---|---|
| `chrome-bridges.mhtml` | Chrome 159, `Page.captureSnapshot`, from `source/` | a table, a link in the page, a picture, two style sheets with an import and a background, a frame, a component (shadow root), a script that must not show |
| `word-report.mht` | `generate.py`, after Word's "Single File Web Page" | no sender and no date, `file:///` addresses, a picture by relative name, conditional comments, Windows-1252 |
| `ie-frames.mht` | `generate.py`, after Internet Explorer 8 | a frameset, a frame in KOI8-R with a `base` of its own |
| `safari-bridges.webarchive` | `generate.py`, after Safari | a binary property list with a frame's archive in it, in UTF-16 |
| `tika/testMHTMLFirefox.mhtml` | the Mozilla Archive Format add-on for Firefox | a page whose pictures are mostly missing, a date in a form of its own |
| `tika/testUserDefinedCharset.mhtml` | Internet Explorer 8 | a charset that is none (`x-user-defined`), an empty page |
| `tika/testWEBARCHIVE.webarchive` | Safari | Apache Tika's own home page |

`source/`, `generate.py` and the four files made from them were made for this corpus and are under the MIT licence.
To write Chrome's again, serve `source/` and capture it as MHTML.

`tika/` is from [Apache Tika](https://github.com/apache/tika), commit `a840783648e08451d41a13aa65ec5ce5f059ada7`, the
`test-documents` folders of its parser modules, unchanged: Apache-2.0, see `tika/LICENSE`.
