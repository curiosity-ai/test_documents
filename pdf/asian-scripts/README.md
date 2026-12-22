# Asian script fixtures

PDFs for checking headings, paragraphs and the spaces written where lines wrap, in scripts that put no space between
words and in scripts that do.

| Files | Text | What it shows |
| --- | --- | --- |
| `zh.pdf`, `zh-narrow.pdf` | Simplified Chinese | No spaces; lines wrap anywhere. |
| `ja.pdf`, `ja-narrow.pdf` | Japanese, kanji and kana | As above, with lines that end in `。` or `、`. |
| `ja-kana.pdf`, `ja-kana-narrow.pdf` | Japanese in hiragana alone | No kanji to tell words apart by. |
| `ko.pdf`, `ko-narrow.pdf` | Korean | Spaces between words, but lines also wrap inside a word. |
| `th.pdf`, `th-narrow.pdf` | Thai | Spaces between phrases only; syllables drawn glyph by glyph under `/ActualText`. |
| `lo.pdf`, `lo-narrow.pdf` | Lao | As Thai. |
| `km.pdf`, `km-narrow.pdf` | Khmer | As Thai, with `។` at the end of most sentences. |
| `my.pdf`, `my-narrow.pdf` | Burmese | As Khmer, with `။` and more phrase spaces. |
| `ja-vertical.pdf`, `ja-vertical-narrow.pdf` | Japanese in vertical columns, right to left | A font with the `Identity-V` encoding, as page-layout programs write it. |
| `vi.pdf`, `vi-narrow.pdf` | Vietnamese | Control: spaces between all syllables. |

`<name>.txt` is the source text of both PDFs of a language: the title, then every heading and paragraph on a line of its
own. Each document has one title (`h1`), two headings (`h2`) and 24 paragraphs (12 in the vertical ones), on several pages, so a page break can
split a paragraph. The `-narrow` files are the same text in a column about half as wide (or as tall) and are not tagged.

A phrase space that falls at the end of a line is not drawn in the PDF, so it cannot be read back.

## Provenance

Generated, not collected. `generate.mjs` lays the text out with Chromium through Playwright; its head has the commands.
The vertical files are written by the script itself; they name MS Mincho without embedding it, and are not tagged.
The text was written for these fixtures and is released, like the generator, under the MIT licence. The other PDFs embed
subsets of the Noto Sans fonts (SIL Open Font License 1.1, <https://github.com/notofonts>), which may be embedded in
documents.
