#!/usr/bin/env bash
# Shebang：告诉操作系统用 PATH 中的 bash 来解释执行此脚本

# 未定义变量直接报错（故意不加 set -e，否则下一行测试失败时会当场退出，无法执行后面的日志截断）
# 如果你手滑把 $rc 拼成了 $r，脚本会立刻报错停下来，而不是把它当成空字符串悄悄蒙混过去。
set -u

# $(...) 捕获命令输出存进 out；2>&1 把标准错误(stderr)合并进标准输出(stdout)，避免漏掉报错堆栈
out=$(python3 noisy_runner.py 2>&1)

# $? 保存上一条命令的退出码（0=成功，非零=失败），立刻存进 rc 防止被后续命令覆盖
rc=$?

if [ "$rc" -eq 0 ]; then
  # 成功静默：全部通过时只输出 1 行 PASS，吞掉 380 行无用日志
  echo "PASS"
else
  # 失败截断：printf 比 echo 更稳（不误解析特殊字符），tail -n 25 只保留最后 25 行关键报错
  printf '%s\n' "$out" | tail -n 25
fi

# 保留原始非零退出码：不能让管道末尾 tail 的 0 覆盖失败状态，否则 Agent 会误以为测试通过
exit "$rc"
