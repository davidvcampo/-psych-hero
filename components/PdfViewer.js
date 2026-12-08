"use client";

import { useEffect, useRef, useState } from "react";

// Draws a PDF page by page inside the site, so it works on phones too
// (a plain PDF frame on iPhone only shows the first page).
export default function PdfViewer({ data }) {
  const boxRef = useRef(null);
  const pdfRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [pages, setPages] = useState(0);
  const [failedPage, setFailedPage] = useState(0);

  // 1) open the document
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist/build/pdf");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
        const pdf = await pdfjs.getDocument({ data: data.slice(0) }).promise;
        if (cancelled) {
          pdf.destroy();
          return;
        }
        pdfRef.current = pdf;
        setPages(pdf.numPages);
        setStatus("ready");
      } catch (err) {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
      if (pdfRef.current) {
        pdfRef.current.destroy();
        pdfRef.current = null;
      }
    };
  }, [data]);

  // 2) once the page slots are on screen, draw each one as it comes into view
  useEffect(() => {
    if (status !== "ready" || !pdfRef.current || !boxRef.current) return;
    const pdf = pdfRef.current;
    const box = boxRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const started = new Set();
    let observer = null;

    const renderPage = async (n, canvas) => {
      if (started.has(n)) return;
      started.add(n);
      try {
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const cssWidth = canvas.parentElement.clientWidth || 360;
        const scale = (cssWidth / base.width) * dpr;
        const viewport = page.getViewport({ scale });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.aspectRatio = `${base.width} / ${base.height}`;
        const ctx = canvas.getContext("2d");
        await page.render({ canvasContext: ctx, viewport }).promise;
        // If the page came out completely white, say so instead of leaving an empty box
        try {
          const probe = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let ink = 0;
          for (let i = 0; i < probe.length; i += 64) {
            if (probe[i] < 235 || probe[i + 1] < 235 || probe[i + 2] < 235) ink++;
          }
          if (ink === 0 && n === 1) setFailedPage((f) => f || n);
        } catch (e) {
          /* some browsers block reading the canvas back; the page is still shown */
        }
      } catch (err) {
        setFailedPage((f) => f || n);
      }
    };

    const slots = Array.from(box.querySelectorAll("[data-page]"));
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              renderPage(Number(e.target.dataset.page), e.target.querySelector("canvas"));
              observer.unobserve(e.target);
            }
          });
        },
        { rootMargin: "800px 0px" }
      );
      slots.forEach((el) => observer.observe(el));
    } else {
      slots.forEach((el) => renderPage(Number(el.dataset.page), el.querySelector("canvas")));
    }
    // always draw the first page straight away
    if (slots[0]) renderPage(1, slots[0].querySelector("canvas"));

    return () => {
      if (observer) observer.disconnect();
    };
  }, [status, pages]);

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
      {failedPage > 0 && (
        <p className="rounded-sm border border-dashed border-ink/25 px-4 py-3 text-center font-body text-xs text-ink/75">
          Some pages couldn&rsquo;t be drawn on this device. Use Download or Open in new tab to read them.
        </p>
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
