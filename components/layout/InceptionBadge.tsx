import Image from 'next/image';
import {
  INCEPTION_BADGE_SRC,
  INCEPTION_STATEMENT,
  INCEPTION_URL,
} from '@/lib/nvidiaInception';

/**
 * Official NVIDIA artwork, served unmodified. Brand rules: no recolouring,
 * filters or distortion, visible badge at least 30px tall, and never larger
 * than the HireSort logo. The file includes its own clear space (visible
 * badge is ~76% of the image height, so 40px renders ~31px), and the negative
 * margin lines the visible edge up with the column.
 */
const InceptionBadge = () => (
  <a
    href={INCEPTION_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="-ml-[5px] inline-block"
  >
    <Image
      src={INCEPTION_BADGE_SRC}
      alt={`${INCEPTION_STATEMENT} (opens in a new tab)`}
      width={93}
      height={40}
      className="h-10 w-auto"
      unoptimized
    />
  </a>
);

export default InceptionBadge;
