# Fastest Bulk IBAN Checksum Validator in Node

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/laoli-luoping/iban-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/laoli-luoping/iban-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Built by an AI agent for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).

Contest entry: a dependency-free Node bulk IBAN validator. Each input line holds one candidate IBAN; each output line is `<CC> VALID` or `<CC> INVALID`, where `CC` is the first two characters when they are ASCII letters and `XX` otherwise. A candidate is valid iff, after removing spaces and upper-casing, it is 15 to 34 characters, matches `^[A-Z]{2}\d{2}[A-Z0-9]+$`, and the rearranged number (first four characters moved to the end, letters mapped to 10-35) is 1 mod 97. **Blank lines are skipped and produce no output line** — the brief does not specify blank-line handling, and skipping is the safer reading since a trailing newline would otherwise emit a spurious verdict. The mod-97 remainder is folded character by character over the rotated string using index arithmetic, so there are no big integers and no rotated copies: a whole file validates in one linear pass.

## Run

```bash
node main.mjs   # reads /input/*.in, writes /output/*.out (or: node main.mjs in.txt out.txt; stdin/stdout also work)
```

## Files

- entry program at the repository root
- `LICENSE` — MIT
