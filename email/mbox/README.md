# Mailboxes (`email/mbox/`)

Mailbox files (mbox) used by the tests of X-Ray.Email (`x-ray-others/XRay.Email`). The content is unchanged; some were renamed (MimeKit has them as `.mbox.txt`).

| File | Source | Commit | Licence |
|---|---|---|---|
| `complex.mbox`, `headers.mbox`, `multiline.mbox`, `multiline2.mbox`, `quoted.mbox`, `simple.mbox`, `single_mail.mbox`, `testMBOX_complex.mbox`, `testMBOX_lengthy_x-headers.mbox` | https://github.com/apache/tika, `tika-parser-mail-module/src/test/resources/test-documents` | `a840783648e08451d41a13aa65ec5ce5f059ada7` | Apache-2.0, `LICENSE-Apache-2.0.txt` |
| `mimekit-issue1189.mbox`, `mimekit-simple.mbox` (`From -` without a date or an empty line before it), `mimekit-unmunged.mbox` (a byte order mark, text that starts with "From ") | https://github.com/jstedfast/MimeKit, `UnitTests/TestData/mbox` | `2d2ae2cc1a1ea37af8b97fe552e61b29385e85ec` | MIT, `LICENSE-MIT-MimeKit.txt` |
| `apple-mail.mbox`, `apple-mail-child.mbox` (exported by Apple Mail, where both are called `mbox`) | https://github.com/EvotecIT/OfficeIMO, `Sources/OfficeIMO.Email.Tests/Corpora/native-apple-20261003/mail` | `003227ce422dcc782885ea15f8569a3ec8399dc4` | MIT, `LICENSE-MIT-OfficeIMO.txt` |
