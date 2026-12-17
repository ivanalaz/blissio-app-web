import { readFileSync } from "node:fs";
import path from "node:path";

const contentDir = path.join(process.cwd(), "content", "project567");

export function loadLegalMarkdown(filename: string) {
  const markdown = readFileSync(path.join(contentDir, filename), "utf8");
  const title =
    markdown
      .split("\n")
      .find((line) => line.startsWith("# "))
      ?.replace(/^# /, "")
      .trim() ?? "Project 5,6,7";

  const description =
    markdown
      .split("\n")
      .map((line) => line.trim())
      .find(
        (line) =>
          line.length > 0 &&
          !line.startsWith("#") &&
          !line.startsWith("**App:**") &&
          !line.startsWith("**Last updated:**") &&
          !line.startsWith("**Aplikacija:**") &&
          !line.startsWith("**Poslednje ažuriranje:**"),
      ) ?? title;

  return { markdown, title, description };
}
