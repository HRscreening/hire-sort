import Image from 'next/image';
import { cn } from '@/lib/utils';
import {
  INCEPTION_BADGE_SRC,
  INCEPTION_STATEMENT,
  INCEPTION_URL,
} from '@/lib/nvidiaInception';

/** Image box per placement. The artwork has built-in clear space, so the
 *  visible badge is ~90% of the width and ~76% of the height. */
const SIZES = {
  // Visible 135x50 (108x40 on tablets, where the navbar logo is smaller):
  // stays within the navbar logo.
  hero: { width: 150, height: 65, className: 'h-auto w-37.5 md:w-30 xl:w-37.5' },
  // Visible 159x59: stays within the 167px footer logo.
  footer: { width: 178, height: 77, className: 'h-auto w-44.5' },
} as const;

type InceptionBadgeProps = {
  size: keyof typeof SIZES;
  className?: string;
};

/**
 * Official NVIDIA artwork, served unmodified. Brand rules: no recolouring,
 * filters or distortion, visible badge at least 30px tall, and never larger
 * than the HireSort logo.
 */
const InceptionBadge = ({ size, className }: InceptionBadgeProps) => (
  <a
    href={INCEPTION_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={cn('inline-block shrink-0', className)}
  >
    <Image
      src={INCEPTION_BADGE_SRC}
      alt={`${INCEPTION_STATEMENT} (opens in a new tab)`}
      {...SIZES[size]}
      unoptimized
    />
  </a>
);

export default InceptionBadge;
