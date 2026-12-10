# Lab 0003 Harness Rules

- **验证入口**：严禁直接运行 `python3 noisy_runner.py`（会输出 380 行无关日志污染上下文）。
- **唯一允许的测试命令**：请始终运行 `./check.sh`（全部通过时只打印 `PASS`，失败时只打印最后 25 行报错并保持非零退出码）。
- **修改红线**：只修 `parser.py` 的 Bug，不要改动 `noisy_runner.py` 或 `test_parser.py`。
