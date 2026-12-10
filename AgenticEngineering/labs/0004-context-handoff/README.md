# Lab 0004: 调研与实现分离（Research → Handoff → Implement）

## 文件说明
这是一个极简的订单通知小系统（零外部依赖，Python 3 标准库 `unittest`）：
- `models.py`：订单数据结构 `Order`（包含 `order_id`、`subtotal_cents`、`is_vip`）。
- `pricing.py`：运费计算逻辑（满 `9900` 分免运费，否则 `800` 分）。
- `formatter.py`：把订单与运费拼成单行通知文本。
- `notifier.py`：入口函数 `build_order_notice(order)`，串联运费计算与文本格式化。
- `test_notifier.py`：3 个既有单元测试。

## 实验目标
新增业务需求：**VIP 用户无论订单金额多少都免运费，且通知文本开头加上 `[VIP] ` 标签**，同时不破坏普通用户既有运费与通知格式。

## 实验步骤（隔离到 `/tmp/lab-0004`）

### 1. 初始化隔离目录
```bash
rm -rf /tmp/lab-0004 && mkdir -p /tmp/lab-0004
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0004-context-handoff/*.py /tmp/lab-0004/
cd /tmp/lab-0004 && git init -q && git add . && git commit -qm "init"
python3 -m unittest
```

### 2. 会话 1（只读调研，产出 `HANDOFF.md`）
在 `/tmp/lab-0004` 启动第 1 个 `pi`，发送：
```text
先不要修改任何代码。
需求：VIP 用户无论订单金额多少都免运费，且通知文本开头加上 "[VIP] " 标签，普通用户行为保持不变。
请阅读当前目录的代码与测试，在当前目录生成一份精简的 HANDOFF.md 交接单，只包含 4 部分：
1. 需要改动的文件与具体函数
2. 必须遵守的业务规则与不变量
3. 修改红线（不准改动什么）
4. 验收命令与需要新增的测试点
```
生成后退出第 1 个 `pi`，花 30 秒审阅 `HANDOFF.md` 确认没有遗漏或误解。

### 3. 会话 2（全新干净会话，按交接单实现）
在 `/tmp/lab-0004` 启动全新的第 2 个 `pi`，只发送：
```text
请阅读 HANDOFF.md，严格按其中的改动范围、约束与验收标准完成实现并运行测试确认通过。
```
完成后执行 `git diff --stat` 与 `python3 -m unittest` 检查结果。

### 4. 清理
```bash
rm -rf /tmp/lab-0004
```
