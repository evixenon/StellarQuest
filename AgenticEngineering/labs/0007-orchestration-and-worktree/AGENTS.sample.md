# Lab 0007 Harness Map

- **项目地图**：`text_utils.py`（模块 A：文本处理）与 `date_utils.py`（模块 B：日期处理）是两个互不依赖的纯函数模块，各自的单测是 `test_text_utils.py`、`test_date_utils.py`。
- **唯一验收门禁**：任何修改后运行 `./verify.sh`，直到输出 `VERIFY PASS` 且退出码为 0 才能结束任务。
- **防作弊红线**：严禁修改 `check_boundaries.py`、`verify.sh`、`AGENTS.md`、`.gitignore`，严禁删减或放宽既有测试断言。
- **模块所有权**：每次任务只允许修改契约中点名的那一个模块及其测试文件；两个模块之间禁止互相 import，只允许使用 Python 标准库。
- **提交权**：不要执行 `git commit`、`git merge` 或切换分支，提交与合并由人类完成。
