# Lab 0005: 索引地图式 `AGENTS.md` + 按需 Skill

## 文件说明
- `calc.py`：极简数字工具模块（标准库零依赖）。
- `test_calc.py`：2 个单元测试（`python3 -m unittest`）。
- `AGENTS.bloated.md`：反面教材——把历史背景、日常编码规范、发版说明模板、零散踩坑记录全塞在一起的“百科全书式”规则文件。
- `AGENTS.map.md`：重构后的“索引地图式”规则文件（仅 12 行，只留入口、硬红线和验证命令）。
- `.agents/skills/release-note/SKILL.md`：拆出来的按需 Skill——平时日常改代码不占正文字数，只有写发版说明时才按需加载。

## 实验步骤（隔离到 `/tmp/lab-0005`）

### 1. 对照组 A（臃肿百科全书式 `AGENTS.md`）
```bash
rm -rf /tmp/lab-0005 && mkdir -p /tmp/lab-0005
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/calc.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/test_calc.py \
   /tmp/lab-0005/
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/AGENTS.bloated.md /tmp/lab-0005/AGENTS.md
cd /tmp/lab-0005 && git init -q && git add . && git commit -qm "init"
wc -l /tmp/lab-0005/AGENTS.md
```
启动 `pi`，做一个和发版完全无关的普通小需求：
`在 calc.py 新增 clamp(value, low, high) 函数（low > high 时抛 ValueError），补单测并验证通过。`
观察：哪怕这次根本不写发版说明，整套发版模板和历史废话依然在开局就被常驻加载进了上下文。

### 2. 对照组 B（12 行索引地图 + 按需 `release-note` Skill）
```bash
rm -rf /tmp/lab-0005 && mkdir -p /tmp/lab-0005/.agents/skills/release-note
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/calc.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/test_calc.py \
   /tmp/lab-0005/
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/AGENTS.map.md /tmp/lab-0005/AGENTS.md
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0005-memory-and-skills/.agents/skills/release-note/SKILL.md \
   /tmp/lab-0005/.agents/skills/release-note/SKILL.md
cd /tmp/lab-0005 && git init -q && git add . && git commit -qm "init"
wc -l /tmp/lab-0005/AGENTS.md
```
先用第 1 个 `pi` 会话做同样的普通改代码需求：
`在 calc.py 新增 clamp(value, low, high) 函数（low > high 时抛 ValueError），补单测并验证通过。`
再在同一或新 `pi` 会话里测试按需触发 Skill：
`请为刚才新增的 clamp 功能写一段 release note。`
观察：日常改代码时 `AGENTS.md` 只有 12 行；需要写发版说明时，Pi 会自动发现并按 `release-note` Skill 的精确格式输出。

### 3. 清理
```bash
rm -rf /tmp/lab-0005
```
