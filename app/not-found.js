import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <h1 className="page-title">
        Nothing filed under that call number.
      </h1>
      <p className="mt-3 font-body text-ink/85">
        The page you&rsquo;re looking for isn&rsquo;t in the catalog.
      </p>
      <Link
        href="/"
        className="btn-primary mt-6"
      >
        Back to the shelf
      </Link>
    </div>
  );
}
