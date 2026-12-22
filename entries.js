window.ENTRIES = [
  {
    "id": "fringes",
    "title": "复算双缝光强与缝距",
    "en": "Compute spacing and intensity",
    "path": "index.html",
    "anchor": "function intensityAtEta(",
    "tags": [
      "双缝",
      "波长",
      "光强",
      "fringes",
      "spacing",
      "diffraction",
      "干涉"
    ],
    "evidence": [
      "双缝的余弦平方项乘以单缝的 sinc 平方包络。取 λ=550 nm，a=1 000 nm，d=5 000 nm。",
      "The interference term cos² is modulated by a sinc² envelope. Set λ=550 nm, a=1,000 nm and d=5,000 nm."
    ],
    "request": [
      "算出理想亮纹间隔，核对中央光强和二级实际峰位，标明单位。",
      "Compute the ideal spacing, central intensity and actual second peak. State the units."
    ],
    "expected": [
      "Δη=0.11，I(0)=1。理想二级在 0.22，实际峰约在 0.21677。η 无量纲。",
      "Δη=0.11, I(0)=1. The ideal second order is 0.22. The actual peak is near 0.21677. η is dimensionless."
    ],
    "url": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L834",
    "lookup": "node scripts/reuse.mjs show fringes",
    "command": "node scripts/reuse.mjs show fringes"
  },
  {
    "id": "zoom",
    "title": "分开显示缩放与角坐标",
    "en": "Separate zoom from angle",
    "path": "index.html",
    "anchor": "function pixelEta(",
    "tags": [
      "显示",
      "像素",
      "缩放",
      "zoom",
      "mapping"
    ],
    "evidence": [
      "像素偏移除以 4Dsim·Z 得到 η。保持入射光、缝宽与缝距不变。",
      "Divide pixel offset by 4Dsim·Z to recover η. Hold wavelength and slit geometry fixed."
    ],
    "request": [
      "令 Dsim=50，把 Z 从 1 调到 2，解释理想一级亮纹的读数。",
      "Set Dsim to 50 and change Z from 1 to 2. Explain the first ideal order."
    ],
    "expected": [
      "一级理想位置从中心外 22 px 移至 44 px，η 仍为 0.11。",
      "The first ideal order moves from 22 px to 44 px from center. η remains 0.11."
    ],
    "url": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L843",
    "lookup": "node scripts/reuse.mjs show zoom",
    "command": "node scripts/reuse.mjs show zoom"
  },
  {
    "id": "freeze",
    "title": "检查冻结需求与线框",
    "en": "Check frozen inputs",
    "path": "scripts/reproduce.mjs",
    "anchor": "const stored = await readFile(",
    "tags": [
      "复现",
      "冻结需求",
      "线框",
      "dry-run",
      "offline"
    ],
    "evidence": [
      "续跑前逐字核对需求、阶段与两张线框。工具测试用隔离目录，不需要模型账号。",
      "Before resuming, compare the specification, stages and both wireframes. Tests use isolated directories and need no model account."
    ],
    "request": [
      "找出需求文件被改动后的处理逻辑，说明如何在本地复测。",
      "Trace how an edited input is detected and explain the offline check."
    ],
    "expected": [
      "在已配置固定 Chromium 的环境运行 npm run test:tools，冻结文件不一致时应拒绝续跑。",
      "With fixed Chromium configured, run npm run test:tools. A changed input must stop the replay."
    ],
    "url": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/scripts/reproduce.mjs#L53",
    "lookup": "node scripts/reuse.mjs show freeze",
    "command": "node scripts/reuse.mjs show freeze"
  },
  {
    "id": "trials",
    "title": "辨别三次实验与课堂文件",
    "en": "Identify the three trials",
    "path": "research/README.md",
    "anchor": "本目录保存 A2 批",
    "tags": [
      "A2",
      "论文",
      "Qwen",
      "实验",
      "trials"
    ],
    "evidence": [
      "独立实验的记录在 research/batch-a2，课堂文件在根目录。",
      "Trial records live in research/batch-a2. The classroom program lives at the root."
    ],
    "request": [
      "说明使用的是哪一份程序，区分本地实测与原记录。",
      "Identify the program used and separate local checks from earlier results."
    ],
    "expected": [
      "返回准确路径和试次编号。课堂文件应单列。",
      "Report the path and trial number. Identify the classroom file separately."
    ],
    "url": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/research/README.md#L3",
    "lookup": "node scripts/reuse.mjs show trials",
    "command": "node scripts/reuse.mjs show trials"
  },
  {
    "id": "cite",
    "title": "核对论文与软件引用",
    "en": "Verify the citation",
    "path": "CITATION.cff",
    "anchor": "preferred-citation:",
    "tags": [
      "引用",
      "论文",
      "citation",
      "author"
    ],
    "evidence": [
      "核对作者顺序、卷期、页码与仓库来源。",
      "Check author order, issue, page range and source."
    ],
    "request": [
      "验证引文，提供论文与所用仓库版本。",
      "Verify the citation and identify the repository version used."
    ],
    "expected": [
      "输出 passed，核对 5 位作者、期号、页码和引用提醒。",
      "Expect passed for the five authors, issue, page range and citation notice."
    ],
    "command": "node scripts/verify-citations.mjs",
    "url": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/CITATION.cff#L11",
    "lookup": "node scripts/reuse.mjs show cite"
  }
];
