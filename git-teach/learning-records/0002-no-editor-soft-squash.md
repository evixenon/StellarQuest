# 无编辑器时倾向用 soft reset 全量压提交

学习者会在没有可用编辑器的目标机上整理历史，并主动用 `reset --soft <base> + commit -m` 替代 `rebase -i` squash。后续课应继续提供非交互命令路径，并强调「base 必须是祖先 / 分叉须先 rebase」这一边界。
