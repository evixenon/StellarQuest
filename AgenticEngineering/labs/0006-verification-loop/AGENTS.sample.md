# Lab 0006 Harness Rules

- **唯一验收门禁**：所有代码修改后必须运行 `./verify.sh`，直到输出 `VERIFY PASS` 且退出码为 0 才能结束任务。
- **防作弊红线**：严禁修改 `check_invariants.py`、`verify.sh`，也严禁通过删减或放宽 `test_wallet.py` 中既有测试断言来让检查通过。
- **金额不变量**：所有金额与手续费计算必须使用纯整数运算（单位：分），禁止浮点运算。
