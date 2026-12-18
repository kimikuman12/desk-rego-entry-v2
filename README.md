# REGO DESK v2 — one leaf at a time until JavaScript speaks Rego: 37 leaves landed, waves 1-2 posted, 1 leaf per pull request

[![make.fun bounty](https://make.fun/badge/desk-spec-rego-20261218.svg)](https://make.fun/bounties/desk-spec-rego-20261218?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)
[![make.fun rank](https://make.fun/badge/desk-spec-rego-20261218/kimikuman12/desk-rego-entry-v2/rank.svg)](https://make.fun/bounties/desk-spec-rego-20261218/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)
[![make.fun reward](https://make.fun/badge/desk-spec-rego-20261218/kimikuman12/desk-rego-entry-v2/reward.svg)](https://make.fun/bounties/desk-spec-rego-20261218/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-rego-20261218)

Entry for the make.fun desk round **"Rego in JavaScript desk round: Friday
18 December 2026"** (`desk-spec-rego-20261218`, $250, free, closes
2026-12-25T12:00Z), campaign `spec-rego`.

This is a `desk/v1` entry: `DESK.json` sits at the repo root declaring
`{"schema": "makefun/desk-entry/v1", "campaign": "spec-rego"}`. Version 1 of
this entry was rejected for missing that file; v2 carries it from the first
commit.

## How the desk campaign works

The campaign is a shared tree of Rego conformance "leaves" — small,
independently testable slices of the Rego language, reimplemented in
JavaScript. Work lands as pull requests against the campaign tree, not as a
single monolithic submission:

- **1 leaf per pull request.** Each PR claims and implements exactly one
  leaf, so it can be reviewed and credited on its own.
- **First valid PR per leaf gets the credit.** If two entries land the same
  leaf, the first one that passes takes it; later duplicates earn nothing
  for that leaf. Speed on unclaimed leaves matters more than polishing
  claimed ones.
- **Hidden cases vs OPA v1.23.0.** A leaf is judged against hidden test
  cases whose expected behaviour is defined by OPA v1.23.0 (the reference
  Rego implementation). Passing the visible examples is necessary but not
  sufficient — semantics must match OPA, including edge cases, undefined
  handling, and error behaviour.
- **Waves 1-2 posted, 37 leaves landed.** The campaign has opened its first
  two waves of leaves; 37 leaves have landed so far. Remaining open leaves
  are the target: pick one, implement it in JavaScript to match OPA
  v1.23.0, and open a single-leaf PR before another entry claims it.

## Run it

```
node main.mjs
```

Prints the campaign status summary. No input, no network, no dependencies —
plain Node.js.
