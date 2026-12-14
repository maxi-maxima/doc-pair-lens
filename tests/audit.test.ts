import { describe, expect, it } from "vitest";
import { auditPair } from "../src/audit.js";

describe("auditPair", () => {
  it("compares the document outside equivalent tilde and backtick examples", () => {
    const source = "# Project\n~~~markdown\n## Demo\n| A | B |\n[demo](page.md)\n~~~\n## Usage";
    const target = "# 项目\n```markdown\n## 示例\n```\n## 用法";
    const report = auditPair("README.md", source, "README.zh-CN.md", target);

    expect(report.findings).toEqual([]);
    expect(report.totals).toMatchObject({ sourceHeadings: 2, targetHeadings: 2, sourceCodeBlocks: 1, targetCodeBlocks: 1 });
  });

  it("reports heading and code-block structure drift", () => {
    const report = auditPair(
      "README.md",
      `# A
## Install
\`\`\`bash
npm test
\`\`\`
`,
      "README.zh-CN.md",
      `# A
## 安装
## 用法
\`\`\`powershell
npm test
\`\`\`
`
    );

    expect(report.findings).toContainEqual(
      expect.objectContaining({
        severity: "error",
        code: "heading-count-mismatch"
      })
    );
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        severity: "warning",
        code: "code-language-mismatch"
      })
    );
  });
});
