[简体中文](README.md) · [Interactive guide](https://yuxuan6426.github.io/phy-sim-llm/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Young’s experiment · Offline lab · Δη = λ / d = 0.11">
</picture>

# Predict the fringe spacing

Start with a wavelength of 550 nm and slits 5,000 nm apart. Compare the ideal order spacing with the peaks under a diffraction envelope.

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/phy-sim-llm. For a new clone use a permanent `D:/Projects/phy-sim-llm` or `~/Projects/phy-sim-llm`. Read AGENTS.md, preserve local changes and run `node scripts/reuse.mjs show fringes` at the root. Compute the ideal spacing, central intensity and actual second peak. State the units. Cite the command and source lines. Identify anything unverified. Keep original records intact. Work offline, cite the paper and the actual commit, and leave model calls disabled.

Local lookup requires Node.js 22+ and works offline.

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show fringes
```

Δη=0.11, I(0)=1. The ideal second order is 0.22. The actual peak is near 0.21677. η is dimensionless. [Inspect source](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L834)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Compute spacing and intensity

The interference term cos² is modulated by a sinc² envelope. Set λ=550 nm, a=1,000 nm and d=5,000 nm. [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L834)

### Separate zoom from angle

Divide pixel offset by 4Dsim·Z to recover η. Hold wavelength and slit geometry fixed. [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L843)

### Check frozen inputs

Before resuming, compare the specification, stages and both wireframes. Tests use isolated directories and need no model account. [`scripts/reproduce.mjs`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/scripts/reproduce.mjs#L53)

### Identify the three trials

Trial records live in research/batch-a2. The classroom program lives at the root. [`research/README.md`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/research/README.md#L3)

### Verify the citation

Check author order, issue, page range and source. [`CITATION.cff`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/CITATION.cff#L11)

The root index.html is the 0.9.1 classroom program. research/batch-a2 records three independent trials. Identify the program and exact commit you used.

The model assumes monochromatic light in the far field. η is an angular coordinate. Zoom changes only the pixel mapping. Full model trials require separate setup and pricing checks.

MIT software. Cite Miao et al., 基于LLM的大学物理可视化仿真平台开发, 物理通报 2026(8), pp. 31–36, and the version used.
