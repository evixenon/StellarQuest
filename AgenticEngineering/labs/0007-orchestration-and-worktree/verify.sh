#!/usr/bin/env bash
# 统一验证门禁：先跑模块边界检查，再跑全部单元测试；全绿只输出一行 VERIFY PASS，任一失败输出关键信息并保留非零退出码
set -u
export PYTHONDONTWRITEBYTECODE=1

bnd_out=$(python3 check_boundaries.py 2>&1)
bnd_rc=$?
if [ "$bnd_rc" -ne 0 ]; then
  printf '%s\n' "$bnd_out"
  exit "$bnd_rc"
fi

test_out=$(python3 -m unittest 2>&1)
test_rc=$?
if [ "$test_rc" -ne 0 ]; then
  printf '%s\n' "$test_out" | tail -n 25
  exit "$test_rc"
fi

echo "VERIFY PASS"
exit 0
