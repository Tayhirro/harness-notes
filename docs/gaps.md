# 待补的缺口

已经写了的：工具系统分层、编排层架构、输出契约边界、记忆与技能工程。

还没写的，按对理解 harness 的重要性排序：

## 1. Sandbox 隔离实现

`tool/README.md` 把 sandbox 放在「执行环境层」，但没有专门笔记讲隔离机制本身。

要搞清楚的问题：

- namespace / cgroup / seccomp / capabilities 各自隔离什么
- gVisor、Firecracker、gVisor vs runsc 的边界与代价
- 逃逸面在哪，什么情况下隔离会失效
- 镜像分层与启动延迟的取舍

## 2. Runtime 生命周期与调度

编排层笔记讲了五个单元（Planning / Policy / Execution & Control / State & Knowledge / Quality & Operations），但没讲 agent run 本身的生命周期。

要搞清楚的问题：

- 一个 agent run 的状态机：创建 → 运行 → 挂起 → 恢复 → 终止
- 并发控制：多个 run 共享资源时怎么调度
- 取消与超时：中途打断怎么保证状态一致
- 异常恢复：进程挂了怎么续跑

## 3. 状态持久化与断点续跑

- checkpoint 存什么、存哪、粒度多细
- trajectory 的存储格式（能不能回放）
- 恢复时上下文怎么重建

## 4. 容器与资源限制

- CPU / 内存 / 磁盘配额怎么设
- 镜像怎么分层、缓存命中率怎么优化
- 快照与恢复的代价

## 5. 可观测性

`tool/README.md` 提了「调用日志如何审计」，但没展开。

- trace 格式与 span 划分
- 指标：延迟、token 消耗、工具成功率
- 日志关联：一次 run 的所有事件怎么串起来

---

## `tool/README.md` 自己列的未覆盖项

原文「撰写依据与充分性评估」一节明确写了尚不覆盖：

- MCP 的完整协议字段、生命周期状态机和安全模型
- OpenAI、Anthropic、Google 等厂商工具调用接口的逐字段差异
- LangChain、AutoGen、CrewAI 等框架的完整实现对比
- SWE-agent 每个 tool bundle 的具体 schema、安装方式和执行细节
- 工具安全、权限委托、用户确认、审计日志和 prompt injection 防护的系统化分析

---

## 笔记库里其他待补模块

`Database/agent/` 下这些目录只有索引，条目清单列了但文件没写：

| 模块 | 索引里声称的子目录 |
|------|------|
| `memory/` | `short-term/` `long-term/` `external/` `systems/` |
| `planning/` | `decomposition/` `reflection/` `search/` |
| `action/` | ActorInterface / EnvironmentInteraction / FeedbackLoop / ActionSpace / ExecutionEngine |
| `perception/` | 多模态输入处理 |
| `evaluation/` | `benchmarks/` |

其中 `action/` 和 `evaluation/` 与 harness 的执行与验证环节直接相关，优先级可以提高。
