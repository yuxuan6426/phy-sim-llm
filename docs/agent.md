# phy-sim-llm · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/phy-sim-llm/) · [JSON](../agent.json)

课堂程序在根目录 index.html，保留 0.9.1 版。research/batch-a2 保存三次独立重建记录，引用时请同时注明程序来源与实际提交。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 22+

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search fringes
node scripts/reuse.mjs show fringes
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## fringes · 复算双缝光强与缝距

算出理想亮纹间隔，核对中央光强和二级实际峰位，标明单位。

```sh
node scripts/reuse.mjs show fringes
```

双缝的余弦平方项乘以单缝的 sinc 平方包络。取 λ=550 nm，a=1 000 nm，d=5 000 nm。 [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L834)

Δη=0.11，I(0)=1。理想二级在 0.22，实际峰约在 0.21677。η 无量纲。


## zoom · 分开显示缩放与角坐标

令 Dsim=50，把 Z 从 1 调到 2，解释理想一级亮纹的读数。

```sh
node scripts/reuse.mjs show zoom
```

像素偏移除以 4Dsim·Z 得到 η。保持入射光、缝宽与缝距不变。 [`index.html`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/index.html#L843)

一级理想位置从中心外 22 px 移至 44 px，η 仍为 0.11。


## freeze · 检查冻结需求与线框

找出需求文件被改动后的处理逻辑，说明如何在本地复测。

```sh
node scripts/reuse.mjs show freeze
```

续跑前逐字核对需求、阶段与两张线框。工具测试用隔离目录，不需要模型账号。 [`scripts/reproduce.mjs`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/scripts/reproduce.mjs#L53)

在已配置固定 Chromium 的环境运行 npm run test:tools，冻结文件不一致时应拒绝续跑。


## trials · 辨别三次实验与课堂文件

说明使用的是哪一份程序，区分本地实测与原记录。

```sh
node scripts/reuse.mjs show trials
```

独立实验的记录在 research/batch-a2，课堂文件在根目录。 [`research/README.md`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/research/README.md#L3)

返回准确路径和试次编号。课堂文件应单列。


## cite · 核对论文与软件引用

验证引文，提供论文与所用仓库版本。

```sh
node scripts/reuse.mjs show cite
```

核对作者顺序、卷期、页码与仓库来源。 [`CITATION.cff`](https://github.com/yuxuan6426/phy-sim-llm/blob/master/CITATION.cff#L11)

输出 passed，核对 5 位作者、期号、页码和引用提醒。

在根目录复核

```sh
node scripts/verify-citations.mjs
```

## 使用范围与维护

保留研究原件，仅读取本地资料。引用论文和实际提交，不发起模型请求。 采用单色远场模型，η 是归一化角坐标。缩放只影响像素映射。完整复现实验需要另行配置模型并核对费用。

修改后核对引用、课堂文件与 SHA256SUMS.json。

软件按 MIT 许可提供。用于课件、论文或报告时请引用缪雨轩等《基于LLM的大学物理可视化仿真平台开发》，《物理通报》2026(8)，31–36 页，并注明实际程序版本。
