#!/usr/bin/env bash
# 统一验证门禁：先跑静态不变量检查，再跑单元测试；全绿只输出一行 VERIFY PASS，任一失败输出关键信息并保留非零退出码
set -u

inv_out=$(python3 check_invariants.py 2>&1)
inv_rc=$?
if [ "$inv_rc" -ne 0 ]; then
  printf '%s\n' "$inv_out"
  exit "$inv_rc"
fi

test_out=$(python3 -m unittest 2>&1)
test_rc=$?
if [ "$test_rc" -ne 0 ]; then
  printf '%s\n' "$test_out" | tail -n 25
  exit "$test_rc"
fi

echo "VERIFY PASS"
exit 0
