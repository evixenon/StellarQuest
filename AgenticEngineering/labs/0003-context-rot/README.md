# Lab 0003: Agent Loop 与 Context Rot 对照沙箱

模拟真实项目里常见的一个 Context Rot 放大器：**一条测试命令每次吐出 ~400 行冗余 `[INFO]` 日志，把真正有用的 10 行错误堆栈埋在最底下**。

## 隔离初始化（拷贝到 `/tmp/lab-0003`）
```bash
rm -rf /tmp/lab-0003 && mkdir -p /tmp/lab-0003
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/parser.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/test_parser.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/noisy_runner.py \
   /tmp/lab-0003/
cd /tmp/lab-0003 && git init -q && git add . && git commit -qm "init"
```

## 实验对比
1. 先体验一次原始噪声有多大：
   ```bash
   python3 noisy_runner.py | wc -l
   python3 noisy_runner.py | wc -c
   ```
2. **对照组 A（直接把高噪声命令给 Pi）**：运行 `pi`，发一句“用 `python3 noisy_runner.py` 跑测试，定位并修好 `parser.py` 的问题，修完再跑确认全绿”。注意每次调用 `bash` 会往上下文里灌多少无关行。
3. **对照组 B（先套一层抗噪声输出包装）**：重置 `/tmp/lab-0003` 后，要求 Pi 通过裁剪后的检查命令（成功只印 `PASS`，失败只印最后 25 行且保留非零退出码）去修同一个 Bug，体会 Observation 体积锐减后的差异。

## 清理
```bash
rm -rf /tmp/lab-0003
```
