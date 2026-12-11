import { ChevronDown } from 'lucide-react'
import { siteInputClass } from '@/components/shared/button-styles'
import { COUNTRY_CODES } from '@/lib/country-codes'
import { cn } from '@/lib/utils'

type PhoneInputGroupProps = {
  id: string
  countryCode: string
  phone: string
  onCountryCodeChange: (code: string) => void
  onPhoneChange: (phone: string) => void
  invalid?: boolean
  describedBy?: string
}

export function PhoneInputGroup({
  id,
  countryCode,
  phone,
  onCountryCodeChange,
  onPhoneChange,
  invalid,
  describedBy,
}: PhoneInputGroupProps) {
  return (
    <div className="flex gap-2">
      <div
        className={cn(
          siteInputClass,
          'relative flex w-24 shrink-0 items-center justify-between gap-1 px-3 focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/40',
        )}
      >
        <span aria-hidden="true" className="font-medium tabular-nums">
          {countryCode}
        </span>
        <ChevronDown aria-hidden="true" className="size-4 text-soft-grey" />
        <select
          aria-label="Country code"
          name="countryCode"
          autoComplete="tel-country-code"
          value={countryCode}
          onChange={(event) => onCountryCodeChange(event.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
        >
          {COUNTRY_CODES.map((country) => (
            <option key={country.code} value={country.code}>
              {country.label}
            </option>
          ))}
        </select>
      </div>
      <input
        id={id}
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required
        placeholder="98765 43210"
        value={phone}
        onChange={(event) => onPhoneChange(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={cn(siteInputClass, 'min-w-0 flex-1')}
      />
    </div>
  )
}
