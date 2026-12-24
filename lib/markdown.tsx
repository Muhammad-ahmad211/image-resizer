/* Minimal Markdown → React for the blog. Supports exactly what the posts use:
   ## / ### headings, paragraphs, - and 1. lists, > tips, | tables |,
   **bold**, *italic* and [links](url). Everything is escaped by React. */

import Link from "next/link";
import type { ReactNode } from "react";

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) out.push(<strong key={key}>{inline(m[1], key)}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key}>{m[2]}</em>);
    else {
      const href = m[4];
      out.push(
        href.startsWith("/") ? (
          <Link key={key} href={href}>
            {m[3]}
          </Link>
        ) : (
          <a key={key} href={href} rel="noopener" target="_blank">
            {m[3]}
          </a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export interface Heading {
  id: string;
  text: string;
}

/** The ## headings, for a table of contents. */
export function headings(md: string): Heading[] {
  return md
    .split(/\r?\n/)
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.slice(3).trim();
      return { id: slugify(text), text };
    });
}

export function renderMarkdown(md: string): ReactNode[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;
  const key = () => `b${k++}`;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();

    if (!t) {
      i++;
      continue;
    }

    if (t.startsWith("### ")) {
      const text = t.slice(4);
      blocks.push(
        <h3 key={key()} id={slugify(text)}>
          {inline(text, `h${k}`)}
        </h3>,
      );
      i++;
      continue;
    }
    if (t.startsWith("## ")) {
      const text = t.slice(3);
      blocks.push(
        <h2 key={key()} id={slugify(text)}>
          {inline(text, `h${k}`)}
        </h2>,
      );
      i++;
      continue;
    }

    if (t.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      const kb = key();
      blocks.push(
        <div className="table-wrap" key={kb}>
          <table>
            <thead>
              <tr>
                {head.map((c, j) => (
                  <th key={j}>{inline(c, `${kb}h${j}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, j) => (
                    <td key={j}>{inline(c, `${kb}r${ri}c${j}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^[-*] /.test(t) || /^\d+\. /.test(t)) {
      const ordered = /^\d+\. /.test(t);
      const items: string[] = [];
      while (i < lines.length) {
        const lt = lines[i].trim();
        if (ordered ? /^\d+\. /.test(lt) : /^[-*] /.test(lt)) {
          items.push(lt.replace(ordered ? /^\d+\. / : /^[-*] /, ""));
          i++;
        } else break;
      }
      const kb = key();
      const children = items.map((it, j) => <li key={j}>{inline(it, `${kb}-${j}`)}</li>);
      blocks.push(ordered ? <ol key={kb}>{children}</ol> : <ul key={kb}>{children}</ul>);
      continue;
    }

    if (t.startsWith("> ")) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        parts.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const kb = key();
      blocks.push(
        <aside className="tip" key={kb}>
          {inline(parts.join(" "), kb)}
        </aside>,
      );
      continue;
    }

    const para: string[] = [];
    while (i < lines.length) {
      const lt = lines[i].trim();
      if (!lt || /^(#{2,3} |[-*] |\d+\. |\||> )/.test(lt)) break;
      para.push(lt);
      i++;
    }
    const kb = key();
    blocks.push(<p key={kb}>{inline(para.join(" "), kb)}</p>);
  }

  return blocks;
}
