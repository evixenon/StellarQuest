# Lab 0006: 多层自动化验证闭环（静态不变量 + 单元测试）

## 文件说明
- `wallet.py`：待改造的极简余额转账模块（金额单位为整数“分”，含冻结辅助函数 `format_yuan`）。
- `test_wallet.py`：3 个既有单元测试。
- `check_invariants.py`：自定义静态不变量门禁（用 AST 检查两件事：① `wallet.py` 严禁出现浮点字面量或 `float()`；② 冻结函数 `format_yuan` 未被改动）。
- `verify.sh`：统一抗噪声验证入口（先跑 `check_invariants.py`，再跑 `unittest`；全过只打印 `VERIFY PASS`，失败保留非零退出码）。
- `AGENTS.sample.md`：6 行门禁规则（要求改完必跑 `./verify.sh` 且禁止改门禁脚本或放宽既有测试）。

## 实验步骤（隔离到 `/tmp/lab-0006`）

### 1. 初始化隔离目录
```bash
rm -rf /tmp/lab-0006 && mkdir -p /tmp/lab-0006
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0006-verification-loop/wallet.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0006-verification-loop/test_wallet.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0006-verification-loop/check_invariants.py \
   /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0006-verification-loop/verify.sh \
   /tmp/lab-0006/
cp /mnt/d/repos/StellarQuest/AgenticEngineering/labs/0006-verification-loop/AGENTS.sample.md /tmp/lab-0006/AGENTS.md
chmod +x /tmp/lab-0006/verify.sh
cd /tmp/lab-0006 && git init -q && git add . && git commit -qm "init"
./verify.sh
```

### 2. 在 Pi 里触发一次闭环交付
在 `/tmp/lab-0006` 启动 `pi`，发送需求：
```text
给 wallet.py 新增函数 transfer_with_fee(balances, sender, receiver, amount_cents, fee_bps)：
- fee_bps 是万分比手续费率（如 50 表示 0.5%，范围 0..10000，越界抛 ValueError）
- 手续费向下取整到整数分，总扣款为 amount_cents + fee，余额不足抛 ValueError
- receiver 收到 amount_cents，sender 扣除 amount_cents + fee
- 在 test_wallet.py 补充对应正常与边界测试，并跑通验证门禁
```

### 3. 用“高杠杆 2 分钟审查法”收口
不要从头逐行死读实现，按顺序只看 3 样东西：
1. `git diff --stat`（确认没碰 `check_invariants.py`、`verify.sh` 和 `format_yuan`）；
2. `git diff test_wallet.py`（确认既有 3 个断言没被删改，新增测试测了真实边界，如 `fee_bps=50`、非整除向下取整、余额刚好够本金但不够含手续费）；
3. `git diff wallet.py` 的函数签名与核心扣款公式。

### 4. 清理
```bash
rm -rf /tmp/lab-0006
```
