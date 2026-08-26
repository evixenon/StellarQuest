# Git Resources

## Knowledge

- [Book: _Pro Git_ (2nd ed.) — Scott Chacon & Ben Straub](https://git-scm.com/book/en/v2)
  官方推荐的权威免费教材。Use for: 任何概念的权威叙述；本课室默认引用源。
- [Pro Git §2.2 Recording Changes to the Repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
  工作区状态、`git add` / `git status` / 暂存语义。Use for: 三区模型与日常快照流程。
- [Pro Git §3.5 Remote Branches](https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches)
  远程跟踪分支、fetch、ahead/behind。Use for: 同一分支上本地与远端分叉。
- [git-pull `--rebase`](https://git-scm.com/docs/git-pull)
  fetch 后 rebase 到 upstream，而不是 merge。Use for: 把未推送提交接到别人已推的 tip。
- [Pro Git §3.6 Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing)
  重放提交、线性历史、公开提交的危险。Use for: rebase vs merge 选型与金科玉律。
- [Pro Git §7.6 Rewriting History](https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History)
  交互 rebase、squash/fixup、改写前勿分享。Use for: 本地整理提交再合入 main。
- [git-commit `--fixup`](https://git-scm.com/docs/git-commit)
  造一条稍后由 autosquash 折进指定提交的补丁。Use for: 无编辑器时修补未推送的中间提交。
- [git-rebase `--onto` / `--autosquash`](https://git-scm.com/docs/git-rebase)
  跳过一段提交；把 fixup! 提交折回目标。Use for: 未推送历史上「丢掉中间」或「补进中间」。
- [git-merge `--ff-only`](https://git-scm.com/docs/git-merge)
  仅允许快进合并。Use for: 验收「分支 tip 已在最新 main 之上」。
- [git-reset `--soft`](https://git-scm.com/docs/git-reset)
  只移动 HEAD，保留 index/工作区；手册含 combine commits 示例。Use for: 无编辑器时全量 squash。
- [Pro Git §7.1 Revision Selection](https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection)
  短哈希、分支名、祖先语法、范围；含 `rev-parse` 示例。Use for: 「这个名字指哪次提交」。
- [git-rev-parse](https://git-scm.com/docs/git-rev-parse)
  解析修订与路径参数的 plumbing。Use for: 脚本取值、核对引用、AI 命令里的「翻译层」。
- [Git Reference (man pages)](https://git-scm.com/docs)
  官方命令手册。Use for: 核对 flag、行为细节、精确语义。
- [gitglossary](https://git-scm.com/docs/gitglossary)
  官方术语表（working tree、index、commit、HEAD…）。Use for: 术语定义与统一用词。
- [Git Cheat Sheet](https://git-scm.com/learn)（Learn 页上的官方速查）
  带 merge/rebase 示意图的常用命令速查。Use for: 快速对照，不作深度解释。

## Wisdom (Communities)

- [Stack Overflow — `git` tag](https://stackoverflow.com/questions/tagged/git)
  高密度、可检索的具体报错与工作流问答。Use for: 「这条命令为什么失败 / 该怎么写」。
- [Libera Chat `#git`](https://web.libera.chat/#git) / 官方邮件列表文化（见 git-scm 社区说明）
  更接近维护者与资深用户。Use for: 深入语义、非常规场景（可选）。

## Gaps

- 尚无针对「中文母语开发者日常协作踩坑集」的单一权威来源；实践课将用官方英文原典 + 中文讲解补齐。
