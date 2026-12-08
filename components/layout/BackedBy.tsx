import { cn } from '@/lib/utils';
import InceptionBadge from '@/components/layout/InceptionBadge';
import ElevenLabsGrantsBadge from '@/components/layout/ElevenLabsGrantsBadge';

/** "Backed by" label plus the NVIDIA Inception and ElevenLabs Grants logos. */
const BackedBy = ({ className }: { className?: string }) => (
  <div className={cn('flex flex-wrap items-center justify-center gap-x-10 gap-y-4', className)}>
    {/* Own row on phones so the two logos stay side by side beneath it. */}
    <span className="w-full text-center text-[12px] font-bold uppercase tracking-[1.2px] text-charcoal-xlt sm:w-auto">
      Backed by
    </span>
    <InceptionBadge size="strip" />
    <ElevenLabsGrantsBadge size="strip" />
  </div>
);

export default BackedBy;
