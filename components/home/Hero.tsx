'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Briefcase, GraduationCap, MapPin, PlayCircle, Volume2, VolumeX } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { trackCTAClick } from '@/lib/google_analytics_tracker';
import Image from 'next/image';
import InceptionBadge from '@/components/layout/InceptionBadge';

const main_app_url = process.env.NEXT_PUBLIC_MAIN_APP_URL || 'http://localhost:3000';
const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const floatEnter = (x: number, y: number, delay: number): Variants => ({
  hidden: { opacity: 0, x, y, scale: 0.92 },
  show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.6, ease, delay } },
});

const floatCardClass =
  'pointer-events-auto w-55 rounded-lg border border-line-soft bg-white p-[16px_18px] shadow-lg';
const floatLabelClass =
  'mb-2.5 text-[10px] font-bold uppercase tracking-[1px] text-charcoal-xlt';

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Unmuting restarts the video so the voiceover is heard from the beginning.
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    if (muted) {
      v.currentTime = 0;
      v.muted = false;
      v.play().catch(() => {});
    } else {
      v.muted = true;
    }
    setMuted(!muted);
  };

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="relative mx-auto max-w-350 overflow-visible px-6 pt-10 pb-15 text-center"
    >
      {/* Grid background with radial fade */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        className="pointer-events-none absolute inset-y-[-40px] left-1/2 z-0 w-screen -translate-x-1/2"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(200,180,160,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,180,160,0.18) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 75%)',
        }}
      />

      {/* Floating left: resume snippet card */}
      <motion.div
        variants={floatEnter(-32, 16, 0.25)}
        className="pointer-events-none absolute left-0 top-27.5 z-2 hidden xl:block"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          whileHover={{ scale: 1.04, rotate: -1, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
        >
          <div className={floatCardClass}>
            <div className={floatLabelClass}>Resume Detected</div>
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.35, ease }}
              className="mb-0.5 text-[13px] font-bold leading-tight text-charcoal"
            >
              Marcus Johnson
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.35, ease }}
              className="mb-2 text-[11px] text-charcoal-lt"
            >
              Senior Full-Stack Engineer
            </motion.div>
            <div className="flex flex-col gap-1 text-[10px] text-charcoal-md">
              {[
                { Icon: Briefcase, text: '6 yrs · Stripe, Airbnb' },
                { Icon: GraduationCap, text: 'B.S. CS, UC Berkeley' },
                { Icon: MapPin, text: 'San Francisco, CA' },
              ].map(({ Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.07, duration: 0.3, ease }}
                  className="flex items-center gap-1.5"
                >
                  <Icon size={10} className="shrink-0 text-charcoal-lt" strokeWidth={2} />
                  <span>{text}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {['Python', 'AWS', 'React', 'SQL'].map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 + i * 0.05, duration: 0.3, ease }}
                  className="rounded-full border border-line bg-ivory-medium px-2 py-[3px] text-[9px] font-semibold text-charcoal-md"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating right: score card */}
      <motion.div
        variants={floatEnter(32, 16, 0.3)}
        className="pointer-events-none absolute right-0 top-27.5 z-2 hidden xl:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          whileHover={{ scale: 1.04, rotate: 1, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
        >
          {/* <div className={floatCardClass}>
            <div className={floatLabelClass}>Top Candidate</div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#E8D5C0] to-[#D4B896] text-[11px] font-bold text-charcoal-md">
                SC
              </div>
              <div className="text-left">
                <div className="text-[13px] font-semibold">Sarah Chen</div>
                <div className="text-[11px] text-charcoal-lt">Sr. Backend Engineer</div>
              </div>
            </div>
            <div className="mb-2.5 flex items-center gap-3">
              <svg viewBox="0 0 48 48" className="h-12 w-12 overflow-visible">
                <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-ivory-medium)" strokeWidth="5" />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="var(--color-success)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.92 }}
                  transition={{ delay: 0.5, duration: 1.5, ease }}
                />
              </svg>
              <div className="text-left">
                <span className="font-mono text-[22px] font-extrabold text-success">92%</span>
                <div className="text-[11px] text-charcoal-lt">Match Score</div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.35, ease }}
              className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2.5 py-1 text-[10px] font-bold text-success before:h-[5px] before:w-[5px] before:rounded-full before:bg-success before:content-['']"
            >
              Best Fit
            </motion.div>
          </div> */}

          <Image
          src="/appScreenshots/12_Resume ranked list.png"
          alt="Screenshot of HireSort ranked candidate list with AI match scores and insights"
          width={300}
          height={250}
          className="rounded-lg border border-line-soft object-cover shadow-lg"
          />
        </motion.div>
      </motion.div>

      {/* Floating bottom-left: stat */}
      <motion.div
        variants={floatEnter(-24, 24, 0.4)}
        className="pointer-events-none absolute left-5 top-78 z-2 hidden xl:block"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          whileHover={{ scale: 1.06 }}
        >
          <div className="pointer-events-auto rounded-md border border-line-soft bg-white px-[18px] py-3.5 text-left shadow-md">
            <div className="font-mono text-2xl font-extrabold leading-none text-charcoal">50-90%</div>
            <div className="mt-0.5 text-[11px] text-charcoal-lt">Less manual effort</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating bottom-right: notification */}
      <motion.div
        variants={floatEnter(24, 24, 0.45)}
        className="pointer-events-none absolute right-5 top-80 z-3 hidden xl:block"
      >
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-md border border-line-soft bg-white px-4 py-3 shadow-md">
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.7, type: 'spring', stiffness: 300, damping: 14 }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-copper to-copper-light text-white"
            >
              <Check size={16} strokeWidth={2.5} />
            </motion.div>
            <div className="text-left">
              <div className="text-xs font-semibold text-charcoal">8 candidates shortlisted</div>
              <div className="text-[11px] font-normal text-charcoal-lt">Ready for review</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative z-3 mx-auto mb-7 inline-flex items-center gap-1 rounded-xl border border-line bg-white py-1.5 pl-4 pr-2 shadow-md min-[380px]:pl-5">
        <span className="whitespace-nowrap text-[13px] font-semibold text-charcoal min-[380px]:text-[15px]">Proud member of</span>
        <InceptionBadge size="hero" className="leading-none" />
      </div>

      <h1 className="relative z-3 mx-auto mb-5 max-w-180 text-[clamp(36px,5.5vw,58px)] font-extrabold leading-[1.12] tracking-[-1.5px] text-charcoal">
        Hire faster with <span className="text-accent">agentic hiring workflows</span>
      </h1>

      <p className="relative z-3 mx-auto mb-12 max-w-130 text-[clamp(16px,2vw,19px)] leading-[1.6] text-charcoal-lt">
        HireSort creates JDs, posts jobs, sources candidates, screens resumes, runs phone screens, conducts first-round interviews, and delivers structured shortlists with 50%-90% less manual recruiting effort.
      </p>

      <div className="relative z-3 mt-9 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center">
        <a
          href={main_app_url + '/login'}
          target='_self'
          onClick={() => trackCTAClick('get_started', 'hero')}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-copper bg-copper px-8 py-3.5 text-[15px] font-semibold leading-none text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] no-underline transition-transform hover:-translate-y-0.5 hover:bg-copper-dark"
        >
          Automate hiring
          <ArrowRight size={16} strokeWidth={2.5} />
        </a>
        <Link
          href="/demo"
          onClick={() => trackCTAClick('try_demo', 'hero')}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-8 py-3.5 text-[15px] font-semibold leading-none text-charcoal no-underline transition-transform hover:-translate-y-0.5 hover:bg-ivory-medium"
        >
          Try demo
          <PlayCircle size={16} strokeWidth={2.5} />
        </Link>
      </div>

      <div className="relative z-3 mx-auto mt-14 w-full max-w-4xl overflow-hidden rounded-xl border border-line-soft bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <video
          ref={videoRef}
          src="/hiresort-launch.mp4"
          poster='/hiresort-launch-poster.jpg'
          title="HireSort AI product video"
          aria-label="HireSort AI product video: job description writing, resume scoring, AI screening calls, and first-round AI interviews"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          className="pointer-events-none block aspect-video h-auto w-full object-cover"
          style={{ filter: 'brightness(1)' }}
        />
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Play video with sound' : 'Mute video'}
          className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-black/60 p-2 text-[12px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/75 sm:bottom-3 sm:right-3 sm:px-3 sm:py-1.5"
        >
          {muted ? <VolumeX size={14} strokeWidth={2.5} /> : <Volume2 size={14} strokeWidth={2.5} />}
          <span className="hidden sm:inline">{muted ? 'Sound on' : 'Mute'}</span>
        </button>
      </div>



    </motion.section>
  );
};

export default Hero;
