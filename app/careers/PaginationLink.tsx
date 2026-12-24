"use client";

import Link, { useLinkStatus } from "next/link";

function PendingIndicator() {
  const { pending } = useLinkStatus();
  return <span aria-hidden="true" className={`inline-block h-3 w-3 rounded-full border-2 border-current border-r-transparent ${pending ? "animate-spin" : "opacity-0"}`} />;
}

export function PaginationLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-2 font-semibold text-accent" aria-label={typeof children === "string" ? children : undefined}>{children}<PendingIndicator /></Link>;
}
