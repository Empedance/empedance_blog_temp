import type { CSSProperties, ReactNode } from "react";

// Wraps every /blog page. Put the client's own header/footer around {children} here if the site layout doesn't already.
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800" style={{ "--blog-accent": "#6538e8" } as CSSProperties}>
      {children}
    </div>
  );
}
