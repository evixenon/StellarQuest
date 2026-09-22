# Mission: C++ 线程生命周期与 ROS 2 lifecycle 安全停机

## Why
能够独立修复 `pc1_main_pose_synth` 与 `pc1_main_ballpt_synth` 的后台线程生命周期问题，让节点在重复 activate/deactivate、stop、cleanup 和析构时不遗留访问 `this` 或共享数据的线程。

## Success looks like
- 能区分线程对象、实际执行流、停止请求和共享数据的生命周期
- 能为项目中的每个后台线程指出 owner、退出条件、唤醒者、等待者和清理边界
- 能解释 `join()`、`detach()`、`joinable()`、`std::jthread` 与 `stop_token`
- 能排列并实现“请求停止 → 唤醒 → join → 清数据 → 析构资源”的顺序
- 能识别重复 activate、过早 clear、持锁 join、空析构造成的竞态与死锁风险

## Constraints
- 课程使用中文，一课只讲一个核心概念并只留一道练习
- 以当前 ROS 2 项目代码为主，区分确定事实、合理风险和待运行验证的因果关系
- 不修改项目源代码，不编译、不构建、不执行测试，不执行 Git 操作
- 优先最小且正确的方案，不引入线程池或额外封装

## Out of scope
- 通用线程池、future、协程和无锁算法
- 与两个合成节点无关的全仓库并发审查
- 在课程阶段直接替用户重构生产代码
