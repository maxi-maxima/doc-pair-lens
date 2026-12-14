import type { MarkdownShape } from "./types.js";

export function extractShape(file: string, markdown: string): MarkdownShape {
  const headings: MarkdownShape["headings"] = [];
  const codeBlocks: MarkdownShape["codeBlocks"] = [];
  const links = new Set<string>();
  let tables = 0;
  let fence: string | undefined;
  let tableOpen = false;

  const lines = markdown.split(/\r?\n/);
  lines.forEach((line, index) => {
    const fenceMatch = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      // Only the same marker, at least as long and alone on the line, closes a fence.
      if (fenceMatch && fenceMatch[1].startsWith(fence) && fenceMatch[2].trim() === "") {
        fence = undefined;
      }
      return;
    }

    if (fenceMatch && (fenceMatch[1][0] === "~" || !fenceMatch[2].includes("`"))) {
      fence = fenceMatch[1];
      tableOpen = false;
      const lang = fenceMatch[2].trim().split(/\s+/, 1)[0];
      codeBlocks.push({ lang, line: index + 1 });
      return;
    }

    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(line);
    if (headingMatch) {
      headings.push({
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
        line: index + 1
      });
    }

    if (line.includes("|") && /^\s*\|?.+\|.+\|?\s*$/.test(line)) {
      if (!tableOpen) {
        tables += 1;
        tableOpen = true;
      }
    } else if (line.trim() === "") {
      tableOpen = false;
    }

    for (const linkMatch of line.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      links.add(linkMatch[1]);
    }
  });

  return {
    file,
    headings,
    codeBlocks,
    tables,
    links: [...links].sort((a, b) => a.localeCompare(b))
  };
}
