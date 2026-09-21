# 已识别 vector 搬迁造成的借用失效

学习者能判断指向 `vector` 元素的借用地址会因 `resize()` 或 `clear()` 失效，并能识别“非空 shared_ptr 仍可能悬空”。后续无需再讲空指针基础检查。
