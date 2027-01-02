import Link from 'next/link';
import ContentByline from '@/components/layout/ContentByline';
import { PHONE_SCREEN_CREDITS } from '@/lib/credit-rates';
import type { PlanSpec } from '../PlanSpec.type';

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const creditCount = new Intl.NumberFormat('en-US');
const hasAmount = (amount: number | undefined): amount is number =>
  typeof amount === 'number' && Number.isFinite(amount) && amount >= 0;

export default function PricingAnswers({ plans }: { plans: PlanSpec[] }) {
  return (
    <div className="mx-auto max-w-250 space-y-10 px-6 pt-12">
      <section aria-labelledby="monthly-plans">
        <h1 id="monthly-plans" className="scroll-mt-28 text-3xl font-extrabold text-charcoal">
          What do HireSort’s plans cost, and how many credits do they include?
        </h1>
        <p className="mt-3 leading-relaxed text-charcoal-lt">
          {plans.length > 0
            ? 'Compare monthly subscription prices, monthly hiring credits, and available annual rates in the table below. Hiring credits are the units used for actions such as screening resumes and running phone screens.'
            : 'Plan prices and credit allowances are temporarily unavailable. You can still check the published credit rates for individual hiring actions.'}
        </p>
        <div className="mt-3"><ContentByline updatedAt="2026-12-31" /></div>
        {plans.length > 0 && (
          <div className="mt-5 overflow-x-auto rounded-lg border border-line-soft">
            <table className="w-full min-w-145 text-left text-sm">
              <caption className="sr-only">HireSort subscription prices in US dollars and monthly hiring credits</caption>
              <thead className="bg-ivory-light">
                <tr>
                  {['Plan', 'Monthly billing', 'Credits per month', 'Annual billing'].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-3">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => {
                  const custom = plan.key === 'ENTERPRISE' || plan.price_label === 'Custom';
                  const yearly = plan.yearly_price_monthly_usd;
                  return (
                    <tr key={plan.key} className="border-t border-line-soft">
                      <th scope="row" className="px-4 py-3">{plan.display_name}</th>
                      <td className="px-4 py-3">
                        {custom ? 'Contact sales' : hasAmount(plan.price_monthly_usd) ? `${usd.format(plan.price_monthly_usd)}/month` : plan.price_label || 'Ask for pricing'}
                      </td>
                      <td className="px-4 py-3">
                        {custom ? 'Custom' : hasAmount(plan.credit_limit) ? creditCount.format(plan.credit_limit) : 'Ask for allowance'}
                      </td>
                      <td className="px-4 py-3">
                        {custom ? 'Contact sales' : plan.key === 'FREE' ? 'Free plan' : hasAmount(yearly) ? `${usd.format(yearly * 12)}/year (${usd.format(yearly)}/month equivalent)` : plan.yearly_price_label || 'Ask for annual pricing'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section aria-labelledby="phone-screen-and-annual-pricing">
        <h2 id="phone-screen-and-annual-pricing" className="scroll-mt-28 text-xl font-bold text-charcoal">
          How many credits does a HireSort phone screen use, and how is annual pricing shown?
        </h2>
        <p className="mt-2 leading-relaxed text-charcoal-lt">
          A HireSort phone screen uses {PHONE_SCREEN_CREDITS} credits. Annual subscription prices are shown as a
          monthly equivalent and, where an annual rate is available, the amount billed for the year.
        </p>
        <p className="mt-2 leading-relaxed text-charcoal-lt">
          At the published rate, five phone screens use {5 * PHONE_SCREEN_CREDITS} credits.
          See the <a href="#rate" className="underline">credit rates</a> for other actions or the{' '}
          <Link href="/blog/ai-phone-screening-cost" className="underline">phone screening cost guide</Link> for budgeting with missed calls and retries.
        </p>
      </section>
    </div>
  );
}
