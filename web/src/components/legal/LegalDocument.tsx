import Link from "next/link";
import type { ReactElement } from "react";

import type { LegalLocale } from "@/lib/legal/locale";

type Block =
  | { type: "h1" | "h2"; text: string }
  | { type: "p"; lines: string[] }
  | { type: "ul" | "ol"; items: string[] };

const linkClass = "text-[#C084FC] underline underline-offset-4 hover:text-[#D8B4FE]";

function localizeHref(href: string, lang: LegalLocale) {
  if (href === "/project567" || href.startsWith("/project567/")) {
    return `/${lang}${href}`;
  }
  return href;
}

function textSpan(text: string, key: string): ReactElement {
  return <span key={key}>{text}</span>;
}

function renderLinks(text: string, keyPrefix: string, lang: LegalLocale): ReactElement[] {
  const nodes: ReactElement[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      nodes.push(textSpan(text.slice(last, match.index), `${keyPrefix}-t${index}`));
    }
    const label = match[1];
    const href = match[2];
    const key = `${keyPrefix}-a${index}`;
    index += 1;

    if (href.startsWith("/")) {
      nodes.push(
        <Link key={key} href={localizeHref(href, lang)} className={linkClass}>
          {label}
        </Link>,
      );
    } else if (
      href.startsWith("mailto:") ||
      href.startsWith("https://") ||
      href.startsWith("http://")
    ) {
      nodes.push(
        <a key={key} href={href} className={linkClass}>
          {label}
        </a>,
      );
    } else {
      nodes.push(textSpan(label, key));
    }

    last = match.index + match[0].length;
  }

  if (last < text.length) nodes.push(textSpan(text.slice(last), `${keyPrefix}-tail`));
  return nodes;
}

function renderInline(text: string, keyPrefix: string, lang: LegalLocale): ReactElement[] {
  const parts = text.split("**");
  return parts.flatMap((part, index): ReactElement[] => {
    if (!part) return [];
    const linked = renderLinks(part, `${keyPrefix}-${index}`, lang);
    if (index % 2 === 1) {
      return [
        <strong key={`${keyPrefix}-b${index}`} className="font-semibold text-[#F0EDE6]">
          {linked}
        </strong>,
      ];
    }
    return linked;
  });
}

function parseMarkdown(markdown: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push({ type: "p", lines: paragraph });
    paragraph = [];
  };

  const flushList = () => {
    if (!list) return;
    blocks.push(list);
    list = null;
  };

  for (const rawLine of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    if (trimmed.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h2", text: trimmed.slice(3) });
      continue;
    }

    if (trimmed.startsWith("# ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h1", text: trimmed.slice(2) });
      continue;
    }

    const bullet = trimmed.match(/^- (.+)$/);
    if (bullet) {
      flushParagraph();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(bullet[1]);
      continue;
    }

    const numbered = trimmed.match(/^\d+\. (.+)$/);
    if (numbered) {
      flushParagraph();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(numbered[1]);
      continue;
    }

    flushList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  return blocks;
}

export function LegalDocument({
  markdown,
  lang,
}: {
  markdown: string;
  lang: LegalLocale;
}) {
  const blocks = parseMarkdown(markdown);

  return (
    <article>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "h1") {
          return (
            <h1
              key={key}
              className="mb-6 text-[32px] font-bold leading-[1.1] text-[#F0EDE6] md:text-[40px]"
            >
              {renderInline(block.text, key, lang)}
            </h1>
          );
        }

        if (block.type === "h2") {
          return (
            <h2 key={key} className="mt-10 mb-3 text-[22px] font-semibold text-[#F0EDE6]">
              {renderInline(block.text, key, lang)}
            </h2>
          );
        }

        if (block.type === "ul" || block.type === "ol") {
          const ListTag = block.type === "ul" ? "ul" : "ol";
          return (
            <ListTag
              key={key}
              className={`mb-4 space-y-2 pl-5 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)] ${
                block.type === "ul" ? "list-disc" : "list-decimal"
              }`}
            >
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`, lang)}</li>
              ))}
            </ListTag>
          );
        }

        if (block.type !== "p") return null;

        return (
          <p
            key={key}
            className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]"
          >
            {block.lines.map((line, lineIndex) => (
              <span key={`${key}-${lineIndex}`}>
                {lineIndex > 0 ? <br /> : null}
                {renderInline(line, `${key}-${lineIndex}`, lang)}
              </span>
            ))}
          </p>
        );
      })}
    </article>
  );
}
