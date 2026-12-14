# Changelog

## Unreleased

- Recognize tilde and backtick fences. Shorter or mismatched markers inside examples no longer expose sample content to structure checks.
- Upgrade the official checkout and setup-node CI actions to v7.
- Require Zod 4.6.6 or newer to resolve GHSA-mrhx-c7xc-m3w5.

## 0.1.0

- Initial public release.
- Extract Markdown headings, code blocks, tables, and links.
- Compare paired bilingual Markdown structure.
- Write JSON and Markdown reports.
- Include `check` and `demo` commands.
