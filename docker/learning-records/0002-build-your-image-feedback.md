# 第 3 课构建尝试与反馈

## Evidence

- Context/source: 2026-12-08, [第 3 课](../lessons/0003-build-your-image.html) 的动手练习。
- Learner response/action: 提供了执行 `docker build -t dl3:v1 .` 的终端日志。读取基础镜像成功, 安装步骤命中缓存, `COPY` 因本地文件叫 `built-info.txt` 而失败。助教指出文件名差异并给出修改和验证命令后, 学习者回复“好. 这一课也没问题了, 继续生成下一课”。
- Conditions: 构建尝试有实际日志。文件名诊断由助教提供, 未提交修正后的构建、容器输出或课末新需求的作答。

## Assessment

- Target: 按给定示例发起构建, 通过日志定位构建阶段, 用容器验证产物。
- Finding: 日志确认学习者发起了构建。学习者自报本课可以继续。
- Boundary: 尚未核验独立排查 `COPY` 失败、验证构建结果或迁移到新的构建需求。

## Teaching consequence

用第 4 课延续已操作过的构建命令, 给出完整的启动验证步骤, 并让学习者读两种指令顺序的日志。见 [LEARNING-STATE.md](../LEARNING-STATE.md)。
