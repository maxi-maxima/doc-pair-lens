# 变更记录

## 未发布

- 识别波浪号和反引号代码围栏。示例内较短或类型不同的标记不会提前结束代码块，避免把示例内容计入正文。
- 将官方 checkout 和 setup-node CI Action 升级到 v7。
- 将 Zod 最低版本提升至 4.6.6，修复 GHSA-mrhx-c7xc-m3w5。

## 0.1.0

- 首个公开版本。
- 提取 Markdown 标题、代码块、表格和链接。
- 比较成对双语 Markdown 结构。
- 写出 JSON 和 Markdown 报告。
- 提供 `check` 和 `demo` 命令。
