# Lab 0002: Model vs Harness 对照沙箱

零外部依赖的 Python 3 迷你实验目录（仅使用标准库 `unittest`）。

## 运行测试
```bash
python3 -m unittest
```

## 实验步骤
1. **对照组 A（无 Harness）**：确保当前目录下**没有** `AGENTS.md`，直接运行 `pi`，输入：
   `给 calc_discount.py 加一个满 100 元减 15 元的规则`
   观察 Pi 调了哪些工具、是否误用 `float`、是否主动跑测试、是否改了不该动的地方。
2. **还原沙箱**：
   ```bash
   git restore calc_discount.py test_calc_discount.py
   ```
3. **对照组 B（加 12 行 Harness）**：
   ```bash
   cp AGENTS.sample.md AGENTS.md
   ```
   重开 `pi`，发送**完全相同的那一句话**，对比执行过程与最终 Diff。
4. **实验结束后清理**：
   ```bash
   rm -f AGENTS.md && git restore calc_discount.py test_calc_discount.py
   ```
