import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="animate-blob absolute -left-32 top-10 h-96 w-96 bg-primary/20 opacity-40 blur-[100px]" />
        <div className="animate-blob absolute -right-24 bottom-10 h-96 w-96 bg-accent/20 opacity-40 blur-[100px]" style={{ animationDelay: "-6s" }} />
      </div>

      <div className="text-center">
        <p className="font-display text-gradient text-8xl font-semibold sm:text-9xl">404</p>
        <h1 className="font-display mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
          This page took a wrong turn.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-foreground-muted sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-premium transition-transform hover:-translate-y-0.5"
        >
          <Home className="h-4 w-4" />
          Back Home
        </Link>
      </div>
    </section>
  );
}
