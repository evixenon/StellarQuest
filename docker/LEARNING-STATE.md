# Docker 生产环境理解与实战: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 理解 Docker 解决的生产痛点，区分镜像、容器、仓库、宿主机内核与虚拟机 | learning | Exposed | 已阅读第 1 课并反馈易懂；练习作答与泛化应用尚未核验 | — |
| 只读定位并观察运行中/已退出容器（状态、日志、配置与进入排查） | learning | Unknown | 后续课程待设计 | — |
| 管理数据持久化（Volume / Bind Mount）与容器生命周期，避免重建丢数据 | learning | Unknown | 后续课程待设计 | — |
| 理解镜像差异层、共享与跨层删除，区分构建步骤和结果快照 | learning | Self-reported understanding / exposed | 第 2 课反馈“没问题，继续”，未提供练习或推理过程 | [第 2 课反馈](learning-records/0001-image-layers-feedback.md) |
| 编写 `Dockerfile` 构建镜像，并验证工具与文件是否进入新镜像 | learning | Self-reported understanding | 按示例发起过构建；独立排错、容器验证与新需求迁移尚未核验 | [第 3 课构建尝试与反馈](learning-records/0002-build-your-image-feedback.md) |
| 配置镜像的默认启动命令和环境变量，判断指令顺序如何影响构建缓存 | learning | Self-reported understanding | 第 4 课反馈“这一课也没问题了”，运行与日志判断尚未核验 | [第 4 课反馈](learning-records/0003-startup-and-build-cache-feedback.md) |
| 读懂 ROS 交叉编译镜像的输入和落点，扩展并分析镜像构建 | learning | Unknown | 第 5 课已提供，案例作答与独立操作待反馈 | — |
| 使用 `compose.yml` 编排与排查多服务网络 | learning | Unknown | 后续课程待设计 | — |

## Current gaps and next useful steps
- [第 5 课](lessons/0005-maintain-a-cross-build-image.html) 用实际 ROS 交叉编译镜像练习文件与启动配置的交付，并用镜像历史和缓存日志判断优化方向。后续根据验收结果补充。
