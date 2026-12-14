import { describe, expect, it } from "vitest";
import { extractShape } from "../src/shape.js";

describe("extractShape", () => {
  it("keeps shorter fences, other markers and trailing text inside the example", () => {
    const shape = extractShape("guide.md", [
      "  ```` markdown title=demo",
      "```",
      "# Example",
      "~~~~",
      "| A | B |",
      "```` more text",
      "[sample](hidden.md)",
      " `````  ",
      "## Usage",
      "[guide](guide.md)"
    ].join("\r\n"));

    expect(shape.codeBlocks).toEqual([{ lang: "markdown", line: 1 }]);
    expect(shape.headings).toEqual([{ level: 2, text: "Usage", line: 9 }]);
    expect(shape.tables).toBe(0);
    expect(shape.links).toEqual(["guide.md"]);
  });

  it("treats an unclosed tilde fence as code through the end of the document", () => {
    const shape = extractShape("guide.md", "# Intro\n~~~ts\n```\n## Example\n[hidden](demo.md)");

    expect(shape.codeBlocks).toEqual([{ lang: "ts", line: 2 }]);
    expect(shape.headings.map((heading) => heading.text)).toEqual(["Intro"]);
    expect(shape.links).toEqual([]);
  });

  it("does not open a backtick fence with a backtick in its info string", () => {
    const shape = extractShape("guide.md", "```sample```\n# Intro");
    expect(shape.codeBlocks).toEqual([]);
    expect(shape.headings).toHaveLength(1);
  });

  it("counts tables on either side of a code block separately", () => {
    const shape = extractShape("guide.md", "| A | B |\n| - | - |\n~~~c++\na | b\n~~~\n| C | D |\n| - | - |");
    expect(shape.tables).toBe(2);
    expect(shape.codeBlocks).toEqual([{ lang: "c++", line: 3 }]);
  });

  it("extracts heading levels, code block languages, tables, and links", () => {
    const shape = extractShape(
      "README.md",
      `# Title

## Install

\`\`\`bash
npm install
\`\`\`

| A | B |
| - | - |
| 1 | 2 |

[中文](README.zh-CN.md)
`
    );

    expect(shape.headings.map((heading) => heading.level)).toEqual([1, 2]);
    expect(shape.codeBlocks.map((block) => block.lang)).toEqual(["bash"]);
    expect(shape.tables).toBe(1);
    expect(shape.links).toContain("README.zh-CN.md");
  });
});
