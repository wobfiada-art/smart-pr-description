# Smart PR Description

[![GitHub Marketplace](https://img.shields.io/badge/Marketplace-Smart%20PR%20Description-blue?logo=github)](https://github.com/marketplace/actions/smart-pr-description)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Auto-generate pull request descriptions from commits and file changes.**

Works instantly with **zero API key** — perfect for open-source maintainers who want to reduce PR triage overhead. Optionally upgrade to AI-enhanced descriptions with OpenAI.

[中文文档](README.zh-CN.md)

## Why this exists

Maintainers spend hours writing and reviewing PR descriptions. This action:

- Fills empty PR bodies automatically on open/sync
- Parses conventional commits and groups changes by category
- Supports English and Chinese output
- Falls back gracefully when no AI key is configured
- Aligns with [OpenAI Codex for Open Source](https://openai.com/form/codex-for-oss/) maintainer automation goals

## Quick start (free, no API key)

Add to `.github/workflows/pr-description.yml`:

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
          language: en
          template: detailed
```

Open a PR with an empty description — the action fills it automatically.

## Inputs

| Input | Default | Description |
|-------|---------|-------------|
| `mode` | `smart` | `smart` (free) or `ai` (requires `OPENAI_API_KEY`) |
| `overwrite` | `false` | Replace existing PR description |
| `template` | `detailed` | `detailed`, `concise`, or `changelog` |
| `language` | `en` | `en` or `zh` |
| `openai-model` | `gpt-4o-mini` | Model for AI mode |
| `max-commits` | `20` | Max commits to include |
| `footer` | _(auto)_ | Custom footer text |

## AI mode (optional)

Add `OPENAI_API_KEY` to repository secrets, then:

```yaml
- uses: wobfiada-art/smart-pr-description@v1
  with:
    mode: ai
    language: en
  env:
    OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

If AI mode fails, it automatically falls back to smart mode.

## Example output

<details>
<summary>Detailed template (English)</summary>

```markdown
## Summary

This PR includes 3 commit(s) across 5 file(s) (~120 line changes), covering new features and bug fixes.

## Changes

### Features
- add OAuth login

### Fixes
- handle token expiry

## Files Changed

### Source Code (2)
- `~` `src/auth.ts` (+50/-10)

## Commits

- `abc1234` add OAuth login
```

</details>

## Templates

| Template | Best for |
|----------|----------|
| `detailed` | Full maintainer review (default) |
| `concise` | Small PRs, quick scans |
| `changelog` | Release-oriented PRs |

## Permissions

```yaml
permissions:
  pull-requests: write  # required to update PR body
  contents: read        # required to read repo
```

## Development

```bash
npm ci
npm test
npm run build   # bundles to dist/
```

## Contributing

Issues and PRs welcome! Star ⭐ the repo if this saves you time.

## License

MIT © [wobfiada-art](https://github.com/wobfiada-art)
