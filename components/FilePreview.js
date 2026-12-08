"use client";

import { useEffect, useState } from "react";
import PdfViewer from "@/components/PdfViewer";

// Downloads the file, looks at its first bytes to see what it really is,
// then shows it inside the page: PDFs page by page, Word (.docx) files as text.
export default function FilePreview({ url }) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const bytes = new Uint8Array(buf);
        const head = String.fromCharCode(...bytes.slice(0, 5));
        if (head.startsWith("%PDF")) {
          if (!cancelled) setState({ status: "pdf", data: bytes });
        } else if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
          const mammoth = await import("mammoth/mammoth.browser");
          const out = await mammoth.convertToHtml({ arrayBuffer: buf });
          if (!cancelled) setState({ status: "docx", html: out.value });
        } else {
          throw new Error("unsupported");
        }
      } catch (err) {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (state.status === "loading") {
    return <p className="py-10 text-center font-body text-sm text-ink/65">Loading preview&hellip;</p>;
  }
  if (state.status === "pdf") return <PdfViewer data={state.data} />;
  if (state.status === "docx") {
    return (
      <div
        className="docx-view max-h-[75vh] overflow-auto rounded-sm border border-ink/15 bg-white p-5 font-body text-sm text-charcoal"
        dangerouslySetInnerHTML={{ __html: state.html }}
      />
    );
  }
  return (
    <p className="rounded-sm border border-dashed border-ink/25 px-4 py-6 text-center font-body text-sm text-ink/75">
      This file can&rsquo;t be previewed here. Use Download or Open in new tab instead.
    </p>
  );
}
