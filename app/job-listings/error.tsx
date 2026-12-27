"use client";

import Link from "next/link";

export default function CareersError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-charcoal">Jobs are temporarily unavailable</h1>
      <p className="mt-4 text-charcoal-md">Please try again shortly.</p>
      <button onClick={reset} className="mt-6 rounded-xl bg-charcoal px-5 py-3 font-semibold text-ivory">Try again</button>
      <p className="mt-5"><Link href="/contact" className="text-accent">Contact HireSort</Link></p>
    </main>
  );
}
