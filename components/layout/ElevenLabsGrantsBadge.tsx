import Image from 'next/image';
import { cn } from '@/lib/utils';
import {
  ELEVENLABS_GRANTS_STATEMENT,
  ELEVENLABS_GRANTS_URL,
  ELEVENLABS_LOGO_SRC,
} from '@/lib/elevenlabsGrants';

/** Wordmark is 694x90. The gap before "Grants" equals the logo height,
 *  which is the clear space ElevenLabs' brand page asks for. */
const SIZES = {
  strip: { width: 123, height: 16, className: 'h-4 w-auto', gap: 'gap-4', text: 'text-[15px]' },
} as const;

type ElevenLabsGrantsBadgeProps = {
  size: keyof typeof SIZES;
  className?: string;
};

/**
 * Official ElevenLabs wordmark, unmodified, captioned "Grants". The grant
 * terms ask for this logo at the bottom of the site, linked to ElevenLabs.
 */
const ElevenLabsGrantsBadge = ({ size, className }: ElevenLabsGrantsBadgeProps) => {
  const { gap, text, ...image } = SIZES[size];
  return (
    <a
      href={ELEVENLABS_GRANTS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ELEVENLABS_GRANTS_STATEMENT} (opens in a new tab)`}
      className={cn('inline-flex shrink-0 items-center', gap, className)}
    >
      <Image src={ELEVENLABS_LOGO_SRC} alt="" {...image} unoptimized />
      <span aria-hidden className={cn('font-semibold leading-none text-charcoal', text)}>
        Grants
      </span>
    </a>
  );
};

export default ElevenLabsGrantsBadge;
