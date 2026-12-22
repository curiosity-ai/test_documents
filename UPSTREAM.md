# Upstream corpus

This corpus is xberg-io/test_documents plus the X-Ray family's own fixtures. Unlike upstream, binaries are committed
here instead of being fetched from a bucket.

| | |
|---|---|
| Upstream | <https://github.com/xberg-io/test_documents> |
| Last synced commit | `e8bea3ab059b03314703d8c0440df3f793726e16` (2026-12-12), the one xberg `97c2defb` pins |

Licences and sources are in `LICENSES.md`, `ATTRIBUTIONS.md` and the `*PROVENANCE.md` files, copied from upstream. They
also describe files that are not here:

- **No licence or source recorded upstream**: the numbered PDFs (`pdf/10075815.pdf` and 59 like it),
  `images/{chinese,cyrillic,english,example,french,japanese,kannada,korean,telugu}.*`,
  `odp/{simple_text,with_images,with_table}.odp`, `pdf_scanned/issue_1338_scanned_no_text_layer.pdf`,
  `rtf/ansicpg1251.rtf`.
- **Rights unclear**: the EvalMatch corpus ("as published for benchmarking") and the ParseBench annotations.
- **Private upstream**: `reference_ocr/`.
- **Tooling**: `scripts/`, `mise-tasks/`, agent and CI configuration, `corpus.lock.json`, upstream's `README.md`.

Ours wins where a file was changed here: 85 files under `ground_truth/` and `epub/features.epub` differ from upstream and
were left alone.
