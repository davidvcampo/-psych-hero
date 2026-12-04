"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import PdfViewer from "@/components/PdfViewer";
import { useSearchParams } from "next/navigation";
import { getResource } from "@/lib/firestore";
import { getResourceFiles, isImageFile, downloadUrl, previewUrl, isDriveFile } from "@/lib/constants";

function isPdf(file) {
  return /\.pdf($|\?)/i.test(file.name || "") || /\.pdf($|\?)/i.test(file.url || "");
}

function DocumentRow({ file, startOpen, label }) {
  const [open, setOpen] = useState(startOpen);
  const pdf = isPdf(file) && !isDriveFile(file);
  const preview = pdf ? file.url : previewUrl(file);
  const drive = isDriveFile(file);
  const btn =
    "rounded-full border border-ink/25 px-4 py-1.5 font-body text-xs font-medium text-ink transition hover:border-ink";

  return (
    <li className="rounded-sm border border-ink/15 bg-parchment-50 p-4">
      {label && <p className="font-body text-sm font-medium text-ink">{label}</p>}
      <div className={`${label ? "mt-3 " : ""}flex flex-wrap gap-2`}>
        {preview && (
          <button type="button" onClick={() => setOpen((o) => !o)} className={`${btn} bg-gold border-ink/30`}>
            {open ? "Hide preview" : "Preview"}
          </button>
        )}
        {!drive && (
          <a href={downloadUrl(file)} download className={btn}>
            Download
          </a>
        )}
        <a href={file.url} target="_blank" rel="noopener noreferrer" className={btn}>
          {drive ? "Open in Google Drive" : "Open in new tab"}
        </a>
      </div>
      {preview && open && (
        <div className="mt-4">
          {pdf ? (
            <PdfViewer url={preview} />
          ) : (
            <iframe
              src={preview}
              title="File preview"
              loading="lazy"
              className="h-[70vh] min-h-[420px] w-full rounded-sm border border-ink/15 bg-white"
            />
          )}
        </div>
      )}
    </li>
  );
}

function LessonContent() {
  const id = useSearchParams().get("id");
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    getResource(id).then((r) => {
      setResource(r);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl px-5 py-24 text-center font-body text-sm text-ink/65">Opening the lesson…</div>;
  }

  if (!resource) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="font-display text-2xl text-ink">This lesson isn&rsquo;t available.</h1>
        <p className="mt-3 font-body text-ink/85">
          It may still be waiting for moderation, or the link is wrong.
        </p>
        <Link href="/#folders" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-ink border border-ink/30">
          Back to the subject folders
        </Link>
      </div>
    );
  }

  const files = getResourceFiles(resource);
  const images = files.filter(isImageFile);
  const documents = files.filter((f) => !isImageFile(f));
  const posted = resource.createdAt?.toDate
    ? resource.createdAt.toDate().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })
    : "";

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <Link
        href={`/browse?subject=${encodeURIComponent(resource.subjectCode)}`}
        className="font-body text-sm text-ink/85 hover:text-ink"
      >
        &larr; {resource.subjectCode} folder
      </Link>

      {resource.status && resource.status !== "approved" && (
        <p className="mt-4 rounded-sm bg-gold/15 px-3 py-2 font-body text-sm text-ink">
          Moderator preview. This lesson isn&rsquo;t public yet.
        </p>
      )}

      <h1 className="mt-3 font-display text-3xl text-ink">{resource.title}</h1>
      <p className="mt-2 font-body text-ink/85">
        {resource.subjectCode} &middot; {resource.subjectName} &middot; {resource.yearLevel} &middot; {resource.resourceType}
      </p>
      <p className="mt-1 font-body text-sm text-ink/45">
        Filed by {resource.uploaderName}{posted ? ` on ${posted}` : ""} &middot; {files.length} {files.length === 1 ? "file" : "files"}
      </p>

      {documents.length > 0 && (
        <ul className="mt-8 space-y-3">
          {documents.map((f, i) => (
            <DocumentRow key={`${f.url}-${i}`} file={f} label={documents.length > 1 ? `File ${i + 1}` : ""} startOpen={documents.length === 1 && images.length === 0} />
          ))}
        </ul>
      )}

      {images.length > 0 && (
        <div className="mt-8 space-y-6">
          {images.map((f, i) => (
            <figure key={`${f.url}-${i}`}>
              <a href={f.url} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.url}
                  alt={`${resource.title}, page ${i + 1} of ${images.length}`}
                  loading="lazy"
                  className="w-full rounded-sm border border-ink/15 bg-parchment-50"
                />
              </a>
              <figcaption className="mt-1 font-body text-xs text-ink/45">
                {i + 1} of {images.length} &middot;{" "}
                <a href={downloadUrl(f)} download className="underline hover:text-ink">Download</a>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LessonPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-5 py-24 text-center font-body text-sm text-ink/65">Opening the lesson…</div>}>
      <LessonContent />
    </Suspense>
  );
}
