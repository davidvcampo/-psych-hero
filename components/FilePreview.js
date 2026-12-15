"use client";

import { useEffect, useRef, useState } from "react";
import PdfViewer from "@/components/PdfViewer";

function PptxView({ buf }) {
  const boxRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let previewer = null;
    let cancelled = false;
    (async () => {
      try {
        const { init } = await import("pptx-preview");
        const box = boxRef.current;
        if (!box || cancelled) return;
        const width = Math.max(box.clientWidth - 24, 260); // room for the frame padding and slide borders
        // read the slide size first, so 4:3 and 16:9 decks both fit
        const probe = init(document.createElement("div"), { width, height: 100, mode: "list" });
        const info = await probe.load(buf.slice(0));
        const ratio = info && info.width && info.height ? info.height / info.width : 9 / 16;
        probe.destroy();
        if (cancelled) return;
        previewer = init(box, { width, height: Math.round(width * ratio), mode: "list" });
        await previewer.preview(buf.slice(0));
        // let all the slides flow down the page instead of scrolling inside a fixed-height frame
        if (previewer.wrapper) {
          previewer.wrapper.style.height = "auto";
          previewer.wrapper.style.overflow = "visible";
          previewer.wrapper.style.background = "transparent";
        }
      } catch (err) {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      try {
        if (previewer) previewer.destroy();
      } catch (e) {
        /* nothing to clean up */
      }
    };
  }, [buf]);

  if (failed) {
    return (
      <p className="rounded-sm border border-dashed border-ink/25 px-4 py-6 text-center font-body text-sm text-ink/75">
        This slideshow can&rsquo;t be previewed here. Use Download or Open in new tab instead.
      </p>
    );
  }
  return <div ref={boxRef} className="pptx-view max-h-[75vh] w-full overflow-auto rounded-sm border border-ink/15 bg-white" />;
}

// Two ways to look at a slideshow: Microsoft's own viewer (looks like the original,
// needs the internet and a public file link) or the site's own quick view (works anywhere,
// but colors and designs are only approximate).
function PptxChoice({ url, buf }) {
  const [mode, setMode] = useState("original");
  const tab = (id) =>
    `rounded-full border px-4 py-1.5 font-body text-xs font-medium transition ${
      mode === id ? "border-ink/30 bg-gold text-ink" : "border-ink/25 text-ink hover:border-ink"
    }`;
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setMode("original")} className={tab("original")}>
          Original look
        </button>
        <button type="button" onClick={() => setMode("quick")} className={tab("quick")}>
          Quick view
        </button>
      </div>
      {mode === "original" ? (
        <>
          <iframe
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
            title="Slideshow preview"
            className="h-[60vh] min-h-[360px] w-full rounded-sm border border-ink/15 bg-white"
          />
          <p className="mt-2 font-body text-xs text-ink/65">
            Shows the slides with their real colors and design. If it stays blank, switch to Quick view or use Download.
          </p>
        </>
      ) : (
        <>
          <PptxView buf={buf} />
          <p className="mt-2 font-body text-xs text-ink/65">
            Quick view is simpler, so colors and designs may differ from the original. Use Original look or Download for the real thing.
          </p>
        </>
      )}
    </div>
  );
}

// Downloads the file, looks at its first bytes to see what it really is,
// then shows it inside the page: PDFs page by page, Word (.docx) files as text, PowerPoint (.pptx) files as slides.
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
          // Word and PowerPoint files are zip files. The names of the parts inside tell them apart.
          const names = new TextDecoder("latin1").decode(buf);
          if (names.includes("ppt/presentation.xml") || names.includes("ppt/slides/")) {
            if (!cancelled) setState({ status: "pptx", buf });
          } else {
            const mammoth = await import("mammoth/mammoth.browser");
            const out = await mammoth.convertToHtml({ arrayBuffer: buf });
            if (!cancelled) setState({ status: "docx", html: out.value });
          }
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
  if (state.status === "pptx") return <PptxChoice url={url} buf={state.buf} />;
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
