import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center px-6 py-24 sm:px-8">
      <div className="mx-auto max-w-md">
        <p className="font-serif text-8xl italic text-primary sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">This page took a wrong turn.</h1>
        <p className="mt-3 text-foreground-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link
          href="/"
          className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </section>
  );
}
