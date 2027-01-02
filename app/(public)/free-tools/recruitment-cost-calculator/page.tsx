import type { Metadata } from 'next';
import Link from 'next/link';
import ContentByline from '@/components/layout/ContentByline';
import CostCalculator from './CostCalculator';

export const metadata: Metadata = {
  title: 'Recruitment Cost Calculator',
  description: 'Estimate total recruiting spend, cost per completed screen, and cost per hire for one hiring campaign.',
  alternates: { canonical: '/free-tools/recruitment-cost-calculator' },
};

export default function RecruitmentCostCalculator() {
  return (
    <article className="mx-auto max-w-220 px-6 py-14">
      <h1 className="text-4xl font-extrabold text-charcoal">How much does one hiring campaign cost?</h1>
      <p className="mt-3 leading-relaxed text-charcoal-lt">
        Add software, recruiter time, and other campaign expenses. Divide that total by completed screens or hires
        to compare costs across campaigns with the same expense categories.
      </p>
      <div className="mt-4"><ContentByline updatedAt="2026-12-31" /></div>
      <p className="mt-5 leading-relaxed text-charcoal-lt">
        The starting values are hypothetical. Replace them with costs and outcomes from the same role or reporting period.
      </p>
      <CostCalculator />
      <h2 className="mt-8 text-xl font-bold text-charcoal">What should you include in recruiting costs?</h2>
      <p className="mt-2 leading-relaxed text-charcoal-lt">
        Include the campaign’s share of software, billable calls, recruiter time, and other expenses such as job ads.
        Count each expense once and keep candidate attempts separate from completed screens.
      </p>
      <ul className="mt-5 space-y-2">
        <li><Link href="/blog/ai-phone-screening-cost" className="underline">How to estimate the cost of AI phone screening</Link></li>
        <li><Link href="/blog/how-to-screen-1000-applicants" className="underline">How to screen 1,000 applicants</Link></li>
      </ul>
    </article>
  );
}
