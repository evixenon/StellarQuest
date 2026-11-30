# Docker Resources

## Knowledge

- [Docker Overview | Docker Docs](https://docs.docker.com/get-started/docker-overview/)
  官方全景介绍：解释 Docker 架构（Client / Daemon / Registry）、镜像与容器的关系以及主要生产用途。
- [What is a container? | Docker Docs](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
  官方核心概念说明：容器是什么、与镜像和虚拟机的关键区别、隔离与可移植性。
- [Docker CLI Reference](https://docs.docker.com/reference/cli/docker/)
  Docker 官方命令行参考手册。Use for: 查询任意子命令与参数的精确语义。
- [Persist container data (Volumes) | Docker Docs](https://docs.docker.com/get-started/docker-concepts/running-containers/persisting-container-data/)
  官方持久化存储说明：理解为什么容器可写层数据易失，以及何时使用 Volume / Bind Mount。
- [Dockerfile Best Practices | Docker Docs](https://docs.docker.com/build/building/best-practices/)
  生产级镜像构建最佳实践（层缓存、多阶段构建、最小镜像）。
- [Docker Compose Documentation](https://docs.docker.com/compose/)
  多容器本地与生产化编排的官方主参考。

## Gaps

- 尚未收集学习者在生产中具体接触的 Docker 形态（单机 `docker run`、Compose 还是 CI/CD 构建镜像），将在第 1 课反馈后补充针对性案例。
