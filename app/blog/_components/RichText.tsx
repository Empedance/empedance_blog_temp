import { Fragment, type ReactNode } from "react";
import { safeHref } from "../_lib/safe";

// **bold**, *italic*, [text](url) -> React nodes. No dangerouslySetInnerHTML, so editor content can never inject HTML.
const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

export function RichText({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split("\n").map((line, li, lines) => (
        <Fragment key={li}>
          {line.split(TOKEN).map((part, i) => {
            if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
            if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
            const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (m) {
              const href = safeHref(m[2]);
              const external = !!href && /^https?:\/\//i.test(href);
              return href ? (
                <a key={i} href={href} className="underline underline-offset-2 hover:opacity-80" style={{ color: "var(--blog-accent)" }}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}>{m[1]}</a>
              ) : (<Fragment key={i}>{m[1]}</Fragment>);
            }
            return <Fragment key={i}>{part}</Fragment>;
          })}
          {li < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}
