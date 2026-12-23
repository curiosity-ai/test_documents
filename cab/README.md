# Cabinet fixtures

Microsoft Cabinet files (`.cab`) used by X-Ray.Cab (curiosity-ai/x-ray-others). Written for this corpus with gcab 1.6 from
generated content, so no third-party licence applies:

    seq 1 30000 > lines.txt; head -c 70000 /dev/zero > zeros.bin; printf 'hi\n' > ünï.txt
    gcab -c -n -z gcab-mszip.cab lines.txt zeros.bin ünï.txt
    gcab -c -n gcab-stored.cab lines.txt zeros.bin ünï.txt

| File | What it exercises |
|---|---|
| `gcab-mszip.cab` | MSZIP blocks that refer back into the block before them, a UTF-8 name |
| `gcab-stored.cab` | the same files, not compressed |

LZX cabinets are made by the tests themselves.
