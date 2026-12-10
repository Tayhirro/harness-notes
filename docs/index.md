---
layout: home

hero:
  name: Harness Notes
  text: Agent Harness · Sandbox · Agent Infra
  tagline: 从源码和论文里读出来的东西，整理成能讲清楚的字。
  actions:
    - theme: brand
      text: 开始阅读
      link: /notes/overview
    - theme: alt
      text: 待补的缺口
      link: /gaps
    - theme: alt
      text: GitHub
      link: https://github.com/Tayhirro/harness-notes

features:
  - title: 总览：从 weights 到 harness
    details: LLM-Agent 的设计动机与架构演进。weights → context → harness，以及 harness 工程里的记忆、技能与协议。
    link: /notes/overview
  - title: 工具系统七层模型
    details: 工具使用的七个分层，以及 Function Calling、MCP、SWE-ReX、ACI 各自的抽象层级。
    link: /notes/tool-layers
  - title: 编排层：五单元
    details: Planning / Policy / Execution & Control / State & Knowledge / Quality & Operations，以及 MCP 与 A2A 的分工。
    link: /notes/orchestration
  - title: 输出契约边界
    details: 模型输出从语言结果转化为执行授权的边界：执行授权、隐藏推理、上下文回写、产物。
    link: /notes/output-contract
---

## 关于这个站

这里的内容**不是独立写的**，而是从 [`Tayhirro/Database`](https://github.com/Tayhirro/Database) 的 Obsidian 笔记库同步过来的。构建时由脚本拉取指定文件、转换双链和图片路径后生成页面。

所以：

- 笔记的**唯一真相来源是 `Database` 仓库**，要改内容请去那边改
- 这个站只是它的一个视图，方便按 harness 的视角阅读
- 页面顶部的链接会跳回原仓库对应文件

## 覆盖范围

| 板块 | 状态 |
|------|------|
| 工具系统分层 | 已有 |
| 编排层架构 | 已有 |
| 输出契约边界 | 已有 |
| 记忆与技能工程 | 已有 |
| Sandbox 隔离实现 | 待写 |
| Runtime 生命周期与调度 | 待写 |

详见 [待补的缺口](/gaps)。

## 声明

内容仅代表当前理解，欢迎交流。转载请注明出处，请勿用于商业用途。
