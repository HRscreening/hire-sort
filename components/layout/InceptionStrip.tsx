import { ArrowUpRight } from 'lucide-react';
import InceptionBadge from '@/components/layout/InceptionBadge';
import { INCEPTION_URL } from '@/lib/nvidiaInception';

/** Full-width membership strip at the top of the footer. */
const InceptionStrip = () => (
  <div className="mb-12 flex flex-col items-center gap-4 rounded-xl border border-line bg-white px-6 py-6 text-center shadow-sm sm:flex-row sm:gap-6 sm:px-8 sm:text-left">
    <InceptionBadge size="footer" />
    <div className="flex-1">
      <p className="text-balance text-[18px] font-bold leading-snug tracking-[-0.3px] text-charcoal">
        HireSort is a member of NVIDIA Inception
      </p>
      <p className="mt-1 text-balance text-[14px] leading-[1.6] text-charcoal-md">
        NVIDIA&apos;s program for startups building with AI.
      </p>
    </div>
    <a
      href={INCEPTION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold text-charcoal underline-offset-4 hover:underline"
    >
      About the program
      <ArrowUpRight size={16} aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  </div>
);

export default InceptionStrip;
