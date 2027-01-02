'use client';

import { useState } from 'react';

const fields = [
  { key: 'software', label: 'Software and screening costs (USD)', step: '0.01' },
  { key: 'hours', label: 'Recruiter hours', step: '0.25' },
  { key: 'rate', label: 'Recruiter cost per hour (USD)', step: '0.01' },
  { key: 'other', label: 'Other recruiting costs (USD)', step: '0.01' },
  { key: 'screens', label: 'Completed screens', step: '1' },
  { key: 'hires', label: 'Hires', step: '1' },
] as const;

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const amount = (value: string) => {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
};

export default function CostCalculator() {
  const [inputs, setInputs] = useState({
    software: '180', hours: '12', rate: '35', other: '100', screens: '30', hires: '2',
  });
  const total = amount(inputs.software) + amount(inputs.hours) * amount(inputs.rate) + amount(inputs.other);
  const screens = amount(inputs.screens);
  const hires = amount(inputs.hires);

  return (
    <div className="mt-6 rounded-xl border border-line-soft bg-white p-5 sm:p-7">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-bold text-charcoal">Costs and outcomes for one hiring campaign</legend>
        {fields.map(({ key, label, step }) => (
          <label key={key} className="grid gap-1.5 text-sm font-medium text-charcoal">
            {label}
            <input
              className="rounded-md border border-line bg-white p-2.5"
              type="number"
              min="0"
              step={step}
              value={inputs[key]}
              onChange={(event) => setInputs({ ...inputs, [key]: event.target.value })}
            />
          </label>
        ))}
      </fieldset>
      <dl aria-live="polite" className="mt-6 grid gap-4 border-t border-line-soft pt-5 sm:grid-cols-3">
        <div><dt>Total cost</dt><dd className="font-bold">{usd.format(total)}</dd></div>
        <div><dt>Cost per completed screen</dt><dd className="font-bold">{screens > 0 && Number.isInteger(screens) ? usd.format(total / screens) : 'Enter a whole number above zero'}</dd></div>
        <div><dt>Cost per hire</dt><dd className="font-bold">{hires > 0 && Number.isInteger(hires) ? usd.format(total / hires) : 'Enter a whole number above zero'}</dd></div>
      </dl>
    </div>
  );
}
