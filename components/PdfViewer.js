"use client";

import { useEffect, useRef, useState } from "react";

// Draws a PDF page by page inside the site, so it works on phones too
// (a plain PDF frame on iPhone only shows the first page).
export default function PdfViewer({ url, onFail }) {
  const boxRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [pages, setPages] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let pdf = null;
    let observer = null;

    async function run() {
      try {
        const pdfjs = await import("pdfjs-dist/build/pdf");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
        pdf = await pdfjs.getDocument({ url, withCredentials: false }).promise;
        if (cancelled) return;
        setPages(pdf.numPages);
        setStatus("ready");

        // wait a tick so the page slots exist in the DOM
        await new Promise((r) => requestAnimationFrame(r));
        const box = boxRef.current;
        if (!box || cancelled) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rendered = new Set();

        const renderPage = async (n, canvas) => {
          if (rendered.has(n)) return;
          rendered.add(n);
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const cssWidth = canvas.parentElement.clientWidth || 600;
          const scale = (cssWidth / base.width) * dpr;
          const viewport = page.getViewport({ scale });
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.aspectRatio = `${base.width} / ${base.height}`;
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        };

        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                renderPage(Number(e.target.dataset.page), e.target.querySelector("canvas")).catch(() => {});
                observer.unobserve(e.target);
              }
            });
          },
          { rootMargin: "600px 0px" }
        );
        box.querySelectorAll("[data-page]").forEach((el) => observer.observe(el));
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          if (onFail) onFail(err);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
      if (pdf) pdf.destroy();
    };
  }, [url, onFail]);

  if (status === "error") {
    return (
      <p className="rounded-sm border border-dashed border-ink/25 px-4 py-6 text-center font-body text-sm text-ink/75">
        This preview couldn&rsquo;t load. Use Download or Open in new tab instead.
      </p>
    );
  }

  return (
    <div ref={boxRef} className="space-y-3">
      {status === "loading" && (
        <p className="py-10 text-center font-body text-sm text-ink/65">Loading preview&hellip;</p>
      )}
      {status === "ready" &&
        Array.from({ length: pages }, (_, i) => (
          <div key={i} data-page={i + 1} className="overflow-hidden rounded-sm border border-ink/15 bg-white">
            <canvas className="block w-full" style={{ aspectRatio: "0.77" }} />
          </div>
        ))}
    </div>
  );
}
