'use client'

import { useId, useState } from 'react'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

type TenureUnit = 'years' | 'months'

const LIMITS = {
  amount: { min: 100_000, max: 500_000_000, step: 100_000 },
  rate: { min: 0, max: 30, step: 0.05 },
  years: { min: 1, max: 30, step: 1 },
  months: { min: 1, max: 360, step: 1 },
} as const

const PRINCIPAL_COLOR = 'var(--color-navy)'
const INTEREST_COLOR = 'var(--color-golden)'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function calculateEmi(principal: number, annualRate: number, months: number) {
  if (annualRate === 0) {
    const emi = principal / months
    return { emi, totalInterest: 0, totalPayment: principal }
  }
  const monthlyRate = annualRate / 12 / 100
  const growth = Math.pow(1 + monthlyRate, months)
  const emi = (principal * monthlyRate * growth) / (growth - 1)
  const totalPayment = emi * months
  return { emi, totalInterest: totalPayment - principal, totalPayment }
}

function validate(value: string, min: number, max: number, label: string) {
  if (value.trim() === '') return `Enter ${label}.`
  const number = Number(value)
  if (!Number.isFinite(number)) return `Enter a valid ${label}.`
  if (number < min || number > max) return `${label[0].toUpperCase()}${label.slice(1)} must be between ${min.toLocaleString('en-IN')} and ${max.toLocaleString('en-IN')}.`
  return null
}

export function EmiCalculatorSection() {
  const [amount, setAmount] = useState('5000000')
  const [rate, setRate] = useState('8.5')
  const [tenure, setTenure] = useState('20')
  const [unit, setUnit] = useState<TenureUnit>('years')

  const tenureLimits = LIMITS[unit]
  const errors = {
    amount: validate(amount, LIMITS.amount.min, LIMITS.amount.max, 'loan amount'),
    rate: validate(rate, LIMITS.rate.min, LIMITS.rate.max, 'interest rate'),
    tenure:
      validate(tenure, tenureLimits.min, tenureLimits.max, 'loan tenure') ??
      (Number.isInteger(Number(tenure)) ? null : 'Loan tenure must be a whole number.'),
  }
  const isValid = !errors.amount && !errors.rate && !errors.tenure

  const months = unit === 'years' ? Number(tenure) * 12 : Number(tenure)
  const result = isValid ? calculateEmi(Number(amount), Number(rate), months) : null

  function changeUnit(nextUnit: TenureUnit) {
    if (nextUnit === unit) return
    const current = Number(tenure)
    if (Number.isFinite(current) && current > 0) {
      const converted = nextUnit === 'months' ? current * 12 : Math.max(1, Math.round(current / 12))
      setTenure(String(Math.min(converted, LIMITS[nextUnit].max)))
    }
    setUnit(nextUnit)
  }

  return (
    <section aria-labelledby="emi-heading" className="border-y border-line bg-white py-16 text-charcoal sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="emi-heading"
          eyebrow="Plan Your Purchase"
          title="Home Loan EMI Calculator"
          description="Estimate your monthly instalment. Results update instantly as you change the values."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-8 rounded-2xl border border-beige bg-ivory p-6 sm:p-8 lg:col-span-3">
            <SliderField
              label="Loan Amount"
              prefix="₹"
              value={amount}
              onChange={setAmount}
              limits={LIMITS.amount}
              error={errors.amount}
              hint={isValid || !errors.amount ? currency.format(Number(amount) || 0) : undefined}
            />
            <SliderField
              label="Annual Interest Rate"
              suffix="%"
              value={rate}
              onChange={setRate}
              limits={LIMITS.rate}
              error={errors.rate}
            />
            <SliderField
              label="Loan Tenure"
              suffix={unit === 'years' ? 'Yrs' : 'Mos'}
              value={tenure}
              onChange={setTenure}
              limits={tenureLimits}
              error={errors.tenure}
              action={
                <div role="group" aria-label="Tenure unit" className="flex rounded-full border border-line bg-ivory p-1">
                  {(['years', 'months'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={unit === option}
                      onClick={() => changeUnit(option)}
                      className={cn(
                        'rounded-full px-4 py-1.5 text-xs font-medium capitalize tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                        unit === option ? 'bg-charcoal text-ivory' : 'text-charcoal/70 hover:text-charcoal',
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              }
            />
          </div>

          <div
            aria-live="polite"
            className="flex flex-col gap-8 rounded-2xl bg-charcoal p-6 text-ivory sm:p-8 lg:col-span-2"
          >
            {result ? (
              <>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.25em] text-beige">Monthly EMI</p>
                  <p className="mt-2 font-serif text-4xl sm:text-5xl">{currency.format(result.emi)}</p>
                </div>

                <BreakdownChart principal={Number(amount)} interest={result.totalInterest} />

                <dl className="flex flex-col gap-3 border-t border-ivory/15 pt-6 text-sm">
                  <SummaryRow label="Principal Amount" value={currency.format(Number(amount))} color={PRINCIPAL_COLOR} />
                  <SummaryRow label="Total Interest Payable" value={currency.format(result.totalInterest)} color={INTEREST_COLOR} />
                  <SummaryRow label="Total Payment" value={currency.format(result.totalPayment)} emphasis />
                </dl>
              </>
            ) : (
              <p className="my-auto text-center leading-relaxed text-ivory/75">
                Please correct the highlighted values to see your EMI.
              </p>
            )}
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-soft-grey">
          This calculator provides an indicative estimate only. Actual EMI may vary based on lender terms.
        </p>
      </div>
    </section>
  )
}

type SliderFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  limits: { min: number; max: number; step: number }
  error: string | null
  prefix?: string
  suffix?: string
  hint?: string
  action?: React.ReactNode
}

function SliderField({ label, value, onChange, limits, error, prefix, suffix, hint, action }: SliderFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const numeric = Number(value)
  const sliderValue = Number.isFinite(numeric) ? Math.min(Math.max(numeric, limits.min), limits.max) : limits.min
  const progress = ((sliderValue - limits.min) / (limits.max - limits.min)) * 100

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={id} className="text-xs font-medium uppercase tracking-[0.25em] text-charcoal/70">
          {label}
        </label>
        {action}
      </div>
      <div
        className={cn(
          'flex h-12 items-center gap-2 rounded-md border bg-white px-4 focus-within:ring-2 focus-within:ring-gold/40',
          error ? 'border-destructive' : 'border-line focus-within:border-gold',
        )}
      >
        {prefix && <span className="text-charcoal/60">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={limits.min}
          max={limits.max}
          step={limits.step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="h-full w-full bg-transparent text-base font-medium text-charcoal focus:outline-none"
        />
        {suffix && <span className="shrink-0 text-sm text-charcoal/60">{suffix}</span>}
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        min={limits.min}
        max={limits.max}
        step={limits.step}
        value={sliderValue}
        onChange={(event) => onChange(event.target.value)}
        className="emi-range"
        style={{ '--progress': `${progress}%` } as React.CSSProperties}
      />
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : (
        hint && <p className="text-sm text-soft-grey">{hint}</p>
      )}
    </div>
  )
}

function BreakdownChart({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest
  const principalShare = total > 0 ? principal / total : 1
  const interestShare = 1 - principalShare
  const radius = 15.9155
  const principalLength = principalShare * 100

  return (
    <figure className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
      <div className="relative size-44 shrink-0">
        <svg viewBox="0 0 36 36" className="size-full -rotate-90" role="img" aria-label={`Principal ${Math.round(principalShare * 100)} percent, interest ${Math.round(interestShare * 100)} percent`}>
          <circle cx="18" cy="18" r={radius} fill="none" stroke={INTEREST_COLOR} strokeWidth="4.5" />
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke={PRINCIPAL_COLOR}
            strokeWidth="4.5"
            strokeDasharray={`${principalLength} ${100 - principalLength}`}
            className="transition-[stroke-dasharray] duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs uppercase tracking-[0.2em] text-beige">Interest</span>
          <span className="font-serif text-2xl">{Math.round(interestShare * 100)}%</span>
        </div>
      </div>
      <figcaption className="flex flex-col gap-3 text-sm">
        <LegendItem color={PRINCIPAL_COLOR} label="Principal" percent={principalShare} />
        <LegendItem color={INTEREST_COLOR} label="Interest" percent={interestShare} />
      </figcaption>
    </figure>
  )
}

function LegendItem({ color, label, percent }: { color: string; label: string; percent: number }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="size-3 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-ivory/80">{label}</span>
      <span className="font-medium">{(percent * 100).toFixed(1)}%</span>
    </span>
  )
}

function SummaryRow({ label, value, color, emphasis }: { label: string; value: string; color?: string; emphasis?: boolean }) {
  return (
    <div className={cn('flex items-center justify-between gap-4', emphasis && 'border-t border-ivory/15 pt-3 text-base')}>
      <dt className="flex items-center gap-2 text-ivory/75">
        {color && <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: color }} />}
        {label}
      </dt>
      <dd className={cn('font-medium', emphasis && 'text-gold-bright')}>{value}</dd>
    </div>
  )
}
