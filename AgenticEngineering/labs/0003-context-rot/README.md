# Lab 0003: Agent Loop 与 Context Rot 对照沙箱

## 文件说明
- **`parser.py`（待修的业务代码）**：负责把 `KEY=VALUE` 配置行切成键和值，目前有个真实 Bug——当值里包含 `=`（如 `TOKEN=abc==`）时会崩溃。
- **`test_parser.py`（单元测试）**：3 个单元测试，第 3 个正好会触发上面的 Bug。
- **`noisy_runner.py`（模拟“话痨测试命令”，不用修它）**：模拟真实项目里动辄刷屏的构建/测试脚本——每次运行都会先吐 380 行无用 `[INFO]` 日志，最后才印出真正有用的报错。
- **`check.sh` 与 `AGENTS.sample.md`（对照组 B 的现成 Harness 配件）**：`check.sh` 是抗噪声验证入口（成功只印 `PASS`，失败只印最后 25 行且保留非零退出码）；`AGENTS.sample.md` 告诉 Agent 以后一律走 `./check.sh`。

---

## 实验步骤（完全隔离到 `/tmp/lab-0003`）

### 1. 初始化对照组 A（只拷业务代码 + 话痨测试命令）
```bash
rm -rf /tmp/lab-0003 && mkdir -p /tmp/lab-0003
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/parser.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/test_parser.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/noisy_runner.py \
   /tmp/lab-0003/
cd /tmp/lab-0003 && git init -q && git add . && git commit -qm "init"
python3 noisy_runner.py | wc -l    # 亲眼看一眼：400 行
```
在 `/tmp/lab-0003` 启动 `pi`，发：
`运行 python3 noisy_runner.py，根据报错修好 parser.py 的 Bug，修完再跑一次确认通过。`

**重点观察**：为了绕开这 400 行噪声，Pi 多绕了多少步（比如自己写临时 `run.log`、用 `grep` 过滤、再删临时文件，或者直接把大段噪声吞进了上下文）？看一眼底部 token / 轮次消耗。

### 2. 重置目录，接入现成 Harness 跑对照组 B
```bash
cd /tmp/lab-0003 && git restore . && git clean -fd
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/check.sh /tmp/lab-0003/
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0003-context-rot/AGENTS.sample.md /tmp/lab-0003/AGENTS.md
chmod +x /tmp/lab-0003/check.sh
```
重开 `pi`，发：
`运行验证命令定位并修好 parser.py 的 Bug，修完确认通过。`

**重点观察**：Pi 是否直接调用 `./check.sh`，一步看到精准报错，改完只回传 1 行 `PASS`，不再绕路擦屁股？

### 3. 清理
```bash
rm -rf /tmp/lab-0003
```
