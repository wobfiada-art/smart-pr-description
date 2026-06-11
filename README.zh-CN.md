# Smart PR Description

**自动为 Pull Request 生成描述** — 从提交记录和文件变更智能分析，减轻维护者负担。

**零 API Key 即可使用**，也支持可选的 OpenAI AI 增强模式。

[English](README.md)

## 快速开始（免费，无需 API Key）

在你的项目里创建 `.github/workflows/pr-description.yml`：

```yaml
name: Auto PR Description

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  pull-requests: write
  contents: read

jobs:
  describe:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: wobfiada-art/smart-pr-description@v1
        with:
          mode: smart
          language: zh
          template: detailed
```

打开一个**没有写描述**的 PR，Action 会自动填充。

## 参数说明

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `mode` | `smart` | `smart`（免费）或 `ai`（需 `OPENAI_API_KEY`） |
| `overwrite` | `false` | 是否覆盖已有描述 |
| `template` | `detailed` | `detailed` / `concise` / `changelog` |
| `language` | `en` | `en` 或 `zh` |

## AI 模式（可选）

在仓库 Settings → Secrets 添加 `OPENAI_API_KEY`：

```yaml
- uses: wobfiada-art/smart-pr-description@v1
  with:
    mode: ai
    language: zh
  env:
    OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

AI 失败时会自动降级到免费 smart 模式。

## 适合申请 OpenAI Codex for OSS

本项目面向开源维护者，帮助自动化 PR 描述撰写，与 [Codex for Open Source](https://openai.com/form/codex-for-oss/) 计划的「维护者自动化」方向一致。

## 许可证

MIT © [wobfiada-art](https://github.com/wobfiada-art)
