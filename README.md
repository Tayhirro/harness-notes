# Harness Notes

Agent Harness / Sandbox / Agent Infra 学习站。

在线阅读：<https://tayhirro.github.io/harness-notes/>

## 这个站怎么工作

内容**不在这个仓库里**。构建时由 `scripts/sync.mjs` 从 [`Tayhirro/Database`](https://github.com/Tayhirro/Database) 的 Obsidian 笔记库拉取指定文件，做三件事后生成页面：

1. 替换 frontmatter 为 VitePress 格式
2. `![[图片]]` Obsidian 嵌入 → 复制图片到 `docs/public/images/` 并改成 Markdown 图片语法
3. 相对链接（`.md` 文件和目录）→ 指向 GitHub 原仓库的绝对 URL

所以：

- **笔记的唯一真相来源是 `Database` 仓库**，改内容请去那边改
- 这个仓库只放站点配置、同步脚本和导航页
- `docs/notes/` 和 `docs/public/images/` 是同步产物，已 gitignore

## 同步的笔记

| 站点页面 | 来源 |
|---------|------|
| `notes/overview.md` | `agent/总结.md` |
| `notes/tool-layers.md` | `agent/tool/README.md` |
| `notes/orchestration.md` | `agent/multi-agent/orchestration/MAS-Orchestration-Framework.md` |
| `notes/output-contract.md` | `agent/safety/OutputContractBoundary.md` |

要增删同步页面，改 `scripts/sync.mjs` 里的 `PAGES` 数组。

## 本地开发

```bash
# 拉取笔记库（稀疏检出，只要 agent/）
git clone --depth 1 --filter=blob:none --sparse https://github.com/Tayhirro/Database.git vault
cd vault && git sparse-checkout set agent && cd ..

npm install
VAULT_DIR=vault npm run dev
```

`npm run dev` 和 `npm run build` 都会先跑一次同步。

## 部署

`.github/workflows/deploy.yml` 在 push 到 main 时触发：稀疏检出 `Database` → 同步 → 构建 → 发布到 GitHub Pages。

## 声明

内容仅代表当前理解，欢迎交流。转载请注明出处，请勿用于商业用途。
