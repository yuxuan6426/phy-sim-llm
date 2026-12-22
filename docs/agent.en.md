# phy-sim-llm · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/phy-sim-llm/?lang=en) · [JSON](../agent.json)

The root index.html is the 0.9.1 classroom program. research/batch-a2 records three independent trials. Identify the program and exact commit you used.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 22+

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search fringes
node scripts/reuse.mjs show fringes
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## fringes · Compute spacing and intensity

Compute the ideal spacing, central intensity and actual second peak. State the units.

```sh
node scripts/reuse.mjs show fringes
```

The interference term cos² is modulated by a sinc² envelope. Set λ=550 nm, a=1,000 nm and d=5,000 nm. [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L834)

Δη=0.11, I(0)=1. The ideal second order is 0.22. The actual peak is near 0.21677. η is dimensionless.


## zoom · Separate zoom from angle

Set Dsim to 50 and change Z from 1 to 2. Explain the first ideal order.

```sh
node scripts/reuse.mjs show zoom
```

Divide pixel offset by 4Dsim·Z to recover η. Hold wavelength and slit geometry fixed. [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L843)

The first ideal order moves from 22 px to 44 px from center. η remains 0.11.


## freeze · Check frozen inputs

Trace how an edited input is detected and explain the offline check.

```sh
node scripts/reuse.mjs show freeze
```

Before resuming, compare the specification, stages and both wireframes. Tests use isolated directories and need no model account. [`scripts/reproduce.mjs`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/scripts/reproduce.mjs#L53)

With fixed Chromium configured, run npm run test:tools. A changed input must stop the replay.


## trials · Identify the three trials

Identify the program used and separate local checks from earlier results.

```sh
node scripts/reuse.mjs show trials
```

Trial records live in research/batch-a2. The classroom program lives at the root. [`research/README.md`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/research/README.md#L3)

Report the path and trial number. Identify the classroom file separately.


## cite · Verify the citation

Verify the citation and identify the repository version used.

```sh
node scripts/reuse.mjs show cite
```

Check author order, issue, page range and source. [`CITATION.cff`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/CITATION.cff#L11)

Expect passed for the five authors, issue, page range and citation notice.

Verify at the root

```sh
node scripts/verify-citations.mjs
```

## Scope and maintenance

Keep original records intact. Work offline, cite the paper and the actual commit, and leave model calls disabled. The model assumes monochromatic light in the far field. η is an angular coordinate. Zoom changes only the pixel mapping. Full model trials require separate setup and pricing checks.

Check citations, the classroom file and SHA256SUMS.json after edits.

MIT software. Cite Miao et al., 基于LLM的大学物理可视化仿真平台开发, 物理通报 2026(8), pp. 31–36, and the version used.
