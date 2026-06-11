# 发布指南（wobfiada-art 专用）

按顺序操作，约 15 分钟完成 GitHub 上架 + OpenAI 申请准备。

---

## 第一步：创建 GitHub 仓库

1. 打开 https://github.com/new
2. 填写：
   - **Repository name**: `smart-pr-description`
   - **Description**: `Auto-generate pull request descriptions. Zero API key required.`
   - **Public** ✅
   - 不要勾选 "Add a README"（我们本地已有）
3. 点击 **Create repository**

---

## 第二步：创建 Personal Access Token（用于推送）

1. 打开 https://github.com/settings/tokens?type=beta （Fine-grained token，推荐）
2. 点击 **Generate new token**
3. 设置：
   - **Token name**: `smart-pr-description-push`
   - **Expiration**: 7 days（够用）
   - **Repository access**: Only select repositories → 选 `smart-pr-description`
   - **Permissions**:
     - Contents: **Read and write**
     - Metadata: **Read-only**
4. 生成后**复制 token**（只显示一次！）

> ⚠️ 不要把 token 发到公开场合。用完可在 Settings 里删除。

---

## 第三步：本地推送代码

在 PowerShell 中执行（把 `YOUR_TOKEN` 换成你的 token）：

```powershell
cd C:\Users\Dell\projects\smart-pr-description

git init
git add .
git commit -m "feat: initial release of Smart PR Description action"

git branch -M main
git remote add origin https://github.com/wobfiada-art/smart-pr-description.git

# 用 token 推送（一次性，不会保存 token 到磁盘）
git push https://wobfiada-art:YOUR_TOKEN@github.com/wobfiada-art/smart-pr-description.git main
```

推送成功后，打开 https://github.com/wobfiada-art/smart-pr-description 确认文件都在。

---

## 第四步：创建 Release 并上架 Marketplace

1. 打开仓库 → 右侧 **Releases** → **Create a new release**
2. 填写：
   - **Choose a tag**: 输入 `v1.0.0` → Create new tag on publish
   - **Release title**: `v1.0.0 - Initial Release`
   - **Description**: 复制 README 里的功能简介
3. ✅ 勾选 **Set as the latest release**
4. ✅ 勾选 **Publish this Action to the GitHub Marketplace**
   - 若灰色不可选 → 先去 https://github.com/marketplace 接受 Developer Agreement
5. **Category**: Code quality
6. 点击 **Publish release**

完成后在 https://github.com/marketplace/actions/smart-pr-description 可见。

---

## 第五步：创建 v1 浮动标签（推荐）

在仓库页面 → Actions 不用管，用命令行：

```powershell
cd C:\Users\Dell\projects\smart-pr-description
git pull
git tag -fa v1 -m "Major version tag"
git push https://wobfiada-art:YOUR_TOKEN@github.com/wobfiada-art/smart-pr-description.git v1 --force
```

这样用户可以用 `@v1` 始终指向最新 1.x 版本。

---

## 第六步：申请 OpenAI Codex for OSS

1. 打开 https://openai.com/form/codex-for-oss/
2. 填写：

| 字段 | 建议填写内容 |
|------|-------------|
| GitHub username | `wobfiada-art` |
| Repository URL | `https://github.com/wobfiada-art/smart-pr-description` |
| Role | Primary maintainer |
| Why eligible? | `GitHub Action that auto-generates PR descriptions for OSS maintainers. Published on GitHub Marketplace. Reduces maintainer triage workload by automating PR body generation from commits and diffs.` |
| Interested in | API credits + Codex Security |
| Org ID | 在 https://platform.openai.com/settings/organization/general 获取 |
| How use credits? | `API credits will power the optional AI-enhanced PR description mode and fund ongoing maintainer automation features: issue triage, release notes, and security review helpers.` |

3. 提交后等待邮件通知（滚动审核，不保证通过）

---

## 第七步：获取 Star（正当方式）

- 在 README 里已写好使用说明，真实用户会用就会 star
- 发到开发者社区（V2EX、掘金、Twitter/X）介绍这个免费工具
- 在 OpenAI Codex for OSS 相关讨论里分享（说明是维护者工具，不是空壳）

**不要**刷 star 或夸大项目数据——OpenAI 条款要求信息真实。

---

## 常见问题

**Q: push 时要求用户名密码？**  
A: 用 `git push https://用户名:TOKEN@github.com/...` 方式，或安装 [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager)。

**Q: Marketplace 发布按钮灰色？**  
A: 需要仓库所有者先接受 Marketplace Developer Agreement。

**Q: 没有 OpenAI Org ID？**  
A: 登录 https://platform.openai.com → Settings → Organization → 复制 Organization ID。
