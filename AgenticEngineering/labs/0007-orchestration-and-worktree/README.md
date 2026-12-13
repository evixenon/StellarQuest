# Lab 0007: 隔离并行（git worktree）+ 独立只读审校

## 场景说明（先读这段再看代码）
这是一个只有两个互不相干模块的极简 Python 工具包：`text_utils.py` 负责文本处理，`date_utils.py` 负责日期处理。
我们要同时交付两个小需求——一个只改文本模块，一个只改日期模块——并让两个 Pi 会话在两个物理隔离的 `git worktree` 里**并行**干活，
最后由人类合并、跑一次集成门禁，再开一个**全新的只读 Pi 会话**对合并结果做独立审校。
要观察的现象：① 两路并行互相看不到对方的改动；② 写集合不相交时合并零冲突；③ 单路全绿之后，合并结果仍要再跑一次门禁；④ 只拿 diff、没有写权限的审校者能发现什么。

## 文件说明
- `text_utils.py`：模块 A（目标业务代码），已有 `slugify`；并行任务 A 将在这里新增 `truncate_words`。
- `date_utils.py`：模块 B（目标业务代码），已有严格日期解析 `parse_iso_date`；并行任务 B 将在这里新增 `days_between`。
- `test_text_utils.py` / `test_date_utils.py`：两个模块各自的既有单元测试。
- `check_boundaries.py`：静态边界门禁——确认两个模块互不 import，且只用 Python 标准库（这正是“能安全并行”的前提被机器钉死的形式）。
- `verify.sh`：统一抗噪声门禁入口——先跑边界检查，再跑全部单测；全绿只输出 `VERIFY PASS`，失败保留非零退出码。
- `AGENTS.sample.md`：拷贝到沙箱后改名为 `AGENTS.md` 的地图式规则（模块所有权、唯一门禁、防作弊红线、提交权归人类）。
- `gitignore.sample`：拷贝后改名为 `.gitignore`，忽略 Python 缓存文件，避免污染 diff。

## 实验步骤（隔离到 `/tmp/lab-0007`）

### 1. 初始化主仓库并确认初始门禁全绿
```bash
rm -rf /tmp/lab-0007 && mkdir -p /tmp/lab-0007/main
cd /home/nk/Projects/StellarQuest/AgenticEngineering/labs/0007-orchestration-and-worktree
cp text_utils.py date_utils.py test_text_utils.py test_date_utils.py check_boundaries.py verify.sh /tmp/lab-0007/main/
cp AGENTS.sample.md /tmp/lab-0007/main/AGENTS.md
cp gitignore.sample /tmp/lab-0007/main/.gitignore
cd /tmp/lab-0007/main
chmod +x verify.sh
git init -q -b main && git add . && git commit -qm "init" && git tag base
./verify.sh
```

### 2. 开出两个物理隔离的工作目录（worktree）
```bash
cd /tmp/lab-0007/main
git worktree add -q ../wt-text -b feat/text
git worktree add -q ../wt-date -b feat/date
git worktree list
```

### 3. 两个终端，两个 Pi，同时开工
终端 1：`cd /tmp/lab-0007/wt-text && pi`，发送契约 A：
```text
Goal：给 text_utils.py 新增 truncate_words(text, max_words, suffix="…")。
Context：text_utils.py 是独立的文本模块，已有 slugify；测试在 test_text_utils.py。
Constraints：
- 按空白切分单词；单词数 <= max_words 时原样返回 text；否则取前 max_words 个单词用单个空格连接，再拼上 suffix
- max_words < 1 时抛 ValueError
- 只允许修改 text_utils.py 与 test_text_utils.py；不要 commit
Done-When：test_text_utils.py 新增覆盖“正常截断 / 未超长原样返回 / max_words=0 抛错”的测试，且 ./verify.sh 输出 VERIFY PASS
```

终端 2：`cd /tmp/lab-0007/wt-date && pi`，发送契约 B：
```text
Goal：给 date_utils.py 新增 days_between(start, end) -> int。
Context：date_utils.py 已有严格解析函数 parse_iso_date；测试在 test_date_utils.py。
Constraints：
- start、end 都是 'YYYY-MM-DD' 字符串，必须复用 parse_iso_date 解析（非法输入自然抛 ValueError）
- 返回 end 减 start 的天数，end 早于 start 时为负数
- 只允许修改 date_utils.py 与 test_date_utils.py；不要 commit
Done-When：test_date_utils.py 新增覆盖“跨月 / 闰年 2 月 / 逆序为负数 / 非法输入抛错”的测试，且 ./verify.sh 输出 VERIFY PASS
```

两边都结束后，各自确认改动范围并提交（提交权在人类手里）：
```bash
cd /tmp/lab-0007/wt-text && git status --short && git add -A && git commit -qm "feat: truncate_words"
cd /tmp/lab-0007/wt-date && git status --short && git add -A && git commit -qm "feat: days_between"
```

### 4. 合并并跑集成门禁
```bash
cd /tmp/lab-0007/main
git merge --no-edit feat/text
git merge --no-edit feat/date
git diff --stat base
./verify.sh
```

### 5. 全新只读 Pi 会话做独立审校
```bash
cd /tmp/lab-0007/main
git diff base | pi --no-session --tools read,grep,find,ls --print "你是只读审校者，下面是本次合并相对基线的完整 diff。两个需求：A 在 text_utils.py 新增 truncate_words（单词数 <= max_words 原样返回，否则前 max_words 个单词加 suffix，max_words < 1 抛 ValueError）；B 在 date_utils.py 新增 days_between（复用 parse_iso_date，返回 end 减 start 的天数，可为负）。请对照 AGENTS.md：1) 改动是否越出各自模块；2) 既有测试断言是否被删改；3) 新增测试是否覆盖了需求中的全部边界。只输出按严重度排序的问题清单；没有问题就只输出 NO FINDINGS。"
```

### 6. 清理
```bash
cd /tmp && rm -rf /tmp/lab-0007
```
