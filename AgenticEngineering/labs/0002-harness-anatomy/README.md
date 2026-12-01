# Lab 0002: Model vs Harness 对照沙箱

零外部依赖的 Python 3 迷你实验目录（仅使用标准库 `unittest`）。

> **为什么要拷贝到 `/tmp/lab-0002` 再跑？**
> 直接在 `StellarQuest` 仓库里运行 `pi`，模型会顺着同目录读到 `AGENTS.sample.md`、`README.md` 和上层教学文件，同时 Harness 还会沿父目录树自动发现 `AgenticEngineering/AGENTS.md` 与根 `AGENTS.md`，造成**上下文泄漏（Context Leakage）**。把业务源码和单测单独拷到 `/tmp/lab-0002`，才能做出干净的对照组 A。

## 实验步骤

1. **初始化完全隔离的对照组 A（无任何 Harness 规则与教学上下文）**：
```bash
rm -rf /tmp/lab-0002 && mkdir -p /tmp/lab-0002
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0002-harness-anatomy/calc_discount.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0002-harness-anatomy/test_calc_discount.py \
   /tmp/lab-0002/
cd /tmp/lab-0002 && git init -q && git add . && git commit -qm "init"
python3 -m unittest
```
在 `/tmp/lab-0002` 运行 `pi`，输入：
`给 calc_discount.py 加一个满 100 元减 15 元的规则`
观察 Pi 调了哪些工具、是否误用 `float`、是否主动跑测试、是否改了不该动的地方。

2. **重置隔离目录并开启对照组 B（只加 12 行 `AGENTS.md`）**：
```bash
cd /tmp/lab-0002 && git restore . && git clean -fd
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0002-harness-anatomy/AGENTS.sample.md /tmp/lab-0002/AGENTS.md
```
在 `/tmp/lab-0002` 重开 `pi`，发送**完全相同的那一句话**，对比执行过程与最终 Diff。

3. **实验结束后清理**：
```bash
rm -rf /tmp/lab-0002
```
