# Docker 生产环境理解与实战: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 理解 Docker 解决的生产痛点，区分镜像、容器、仓库、宿主机内核与虚拟机 | learning | Exposed | 已阅读第 1 课并反馈易懂；练习作答与泛化应用尚未核验 | — |
| 只读定位并观察运行中/已退出容器（状态、日志、配置与进入排查） | learning | Unknown | 后续课程待设计 | — |
| 管理数据持久化（Volume / Bind Mount）与容器生命周期，避免重建丢数据 | learning | Unknown | 后续课程待设计 | — |
| 编写 `Dockerfile` 构建镜像，并用 `compose.yml` 编排与排查多服务网络 | learning | Exposed | 已发布第 2 课（镜像只读分层结构与 `Dockerfile` 的存在原因，为后续编写与构建打地基）；练习作答与实操尚未核验 | — |

## Current gaps and next useful steps
- 已更新新版第 1 课（[0001-why-docker.html](lessons/0001-why-docker.html)）并上线第 2 课（[0002-image-layers.html](lessons/0002-image-layers.html)）；学习者完成第 2 课巩固镜像分层概念后，第 3 课再进入最小 `Dockerfile` 编写与 `docker build` 实操。
