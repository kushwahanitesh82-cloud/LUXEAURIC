import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-ivory px-4 py-20 text-center">
      <div className="max-w-lg border border-charcoal/10 bg-white p-10 sm:p-14">
        <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">404</p>
        <h1 className="mt-3 font-serif-display text-4xl text-charcoal">
          A Scent Yet Undiscovered
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
          The page you are seeking has moved or no longer exists in our archive. Allow us to guide you back to our signature creations.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-luxury-primary">
            Return Home
          </Link>
          <Link href="/shop" className="btn-luxury-outline">
            Shop All
          </Link>
        </div>
      </div>
    </div>
  );
}
