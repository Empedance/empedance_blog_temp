import type { Block } from "../_lib/types";
import { safeHref, slugId, videoEmbed } from "../_lib/safe";
import { RichText } from "./RichText";

const callout = {
  tip: "border-emerald-400 bg-emerald-50", info: "border-sky-400 bg-sky-50",
  warning: "border-amber-400 bg-amber-50", success: "border-green-400 bg-green-50",
} as const;

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-[17px] leading-8 text-slate-700">
      {blocks.map((b) => {
        switch (b.type) {
          case "heading": {
            const Tag = `h${b.level}` as "h2" | "h3" | "h4";
            const size = b.level === 2 ? "text-3xl pt-6" : b.level === 3 ? "text-2xl pt-2" : "text-xl";
            return <Tag key={b.id} id={slugId(b.text)} className={`scroll-mt-24 font-extrabold leading-snug text-slate-900 ${size}`}>{b.text}</Tag>;
          }
          case "paragraph":
            return <p key={b.id}><RichText text={b.text} /></p>;
          case "image":
            if (!b.url) return null;
            return (
              <figure key={b.id} className="w-full max-w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.url} alt={b.alt} loading="lazy" decoding="async" className="h-auto w-full max-w-full rounded-2xl" />
                {b.caption && <figcaption className="mt-2 text-center text-sm text-slate-500">{b.caption}</figcaption>}
              </figure>
            );
          case "list": {
            const L = b.style === "number" ? "ol" : "ul";
            return <L key={b.id} className={`ml-6 space-y-2 ${b.style === "number" ? "list-decimal" : "list-disc"}`}>{b.items.map((it, i) => <li key={i}><RichText text={it} /></li>)}</L>;
          }
          case "quote":
            return (
              <blockquote key={b.id} className="border-l-4 pl-6 text-xl italic text-slate-800" style={{ borderColor: "var(--blog-accent)" }}>
                <RichText text={b.text} />{b.cite && <footer className="mt-2 text-sm not-italic text-slate-500">— {b.cite}</footer>}
              </blockquote>
            );
          case "callout":
            return <aside key={b.id} className={`rounded-2xl border-l-4 p-6 ${callout[b.variant] ?? callout.info}`}>{b.title && <p className="font-bold text-slate-900">{b.title}</p>}<p><RichText text={b.text} /></p></aside>;
          case "cta": {
            const href = safeHref(b.buttonUrl);
            const cls = b.style === "dark" ? "bg-slate-900 text-white" : b.style === "soft" ? "bg-slate-100 text-slate-900" : "text-white";
            return (
              <div key={b.id} className={`rounded-3xl p-10 text-center ${cls}`} style={!b.style || b.style === "primary" ? { background: "var(--blog-accent)" } : undefined}>
                <p className="text-2xl font-extrabold">{b.title}</p>{b.text && <p className="mt-2 opacity-80">{b.text}</p>}
                {b.buttonLabel && href && <a href={href} className="mt-6 inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow">{b.buttonLabel}</a>}
              </div>
            );
          }
          case "faq":
            return (
              <div key={b.id} className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
                {b.items.map((it, i) => (
                  <details key={i} className="group p-5"><summary className="cursor-pointer list-none font-bold text-slate-900">{it.question}</summary><p className="mt-2 text-slate-600">{it.answer}</p></details>
                ))}
              </div>
            );
          case "video": {
            const src = videoEmbed(b.url);
            if (!src) return null;
            return <figure key={b.id}><iframe src={src} title={b.caption || "Video"} loading="lazy" allowFullScreen className="aspect-video w-full rounded-2xl" />{b.caption && <figcaption className="mt-2 text-center text-sm text-slate-500">{b.caption}</figcaption>}</figure>;
          }
          case "code":
            return <pre key={b.id} className="overflow-x-auto rounded-2xl bg-slate-900 p-5 text-sm leading-6 text-slate-100"><code>{b.code}</code></pre>;
          case "divider":
            return <hr key={b.id} className="border-slate-200" />;
          default:
            return null;
        }
      })}
    </div>
  );
}
