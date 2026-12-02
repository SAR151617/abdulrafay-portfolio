import Link from "next/link";
import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#080a0f] p-8 text-[#f2f0e8]">
      <section className="w-full max-w-lg border border-white/15 bg-[#10141b] p-8 text-center">
        <AlertCircle className="mx-auto mb-6 h-16 w-16 text-[#72f2d0]" />
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#8c96a6]">Signal lost / 404</p>
        <h1 className="mb-3 text-4xl font-semibold">Page not found</h1>
        <p className="mb-8 leading-relaxed text-[#8c96a6]">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[#72f2d0] bg-[#72f2d0] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#07100f] transition-transform hover:-translate-y-0.5"
        >
          <Home className="h-4 w-4" />
          Go home
        </Link>
      </section>
    </main>
  );
}
