'use client'

import { useId, useState, type FormEvent } from 'react'
import { FormFeedback, FormField, fieldErrorId } from '@/components/forms/form-field'
import { FormLogo } from '@/components/forms/form-logo'
import { PhoneInputGroup } from '@/components/forms/phone-field'
import { DEFAULT_COUNTRY_CODE, withCountryCode } from '@/lib/country-codes'
import { siteButtonVariants, siteInputClass } from '@/components/shared/button-styles'
import {
  ENQUIRY_FAILURE_MESSAGE,
  ENQUIRY_TYPES,
  submitEnquiry,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFormValues,
  type EnquiryRequest,
  type EnquiryType,
} from '@/lib/enquiry'
import { cn } from '@/lib/utils'

type EnquiryFormProps = {
  sourcePage: string
  propertyName?: string
  propertyId?: string
  propertyLocation?: string
  propertyConfiguration?: string
  defaultEnquiryType?: EnquiryType
  variant?: 'general' | 'property'
  className?: string
}

type Feedback = { tone: 'success' | 'error'; message: string } | null

function createInitialValues(enquiryType: EnquiryType): EnquiryFormValues {
  return {
    fullName: '',
    phone: '',
    email: '',
    enquiryType,
    propertyRequirement: '',
    budget: '',
    message: '',
  }
}

export function EnquiryForm({
  sourcePage,
  propertyName,
  propertyId,
  propertyLocation,
  propertyConfiguration,
  defaultEnquiryType = 'general',
  variant = 'general',
  className,
}: EnquiryFormProps) {
  const baseId = useId()
  const fieldId = (name: string) => `${baseId}-${name}`
  const isPropertyVariant = variant === 'property'

  const [values, setValues] = useState<EnquiryFormValues>(() => createInitialValues(defaultEnquiryType))
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField<K extends keyof EnquiryFormValues>(field: K, value: EnquiryFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const request: EnquiryRequest = {
      ...values,
      phone: withCountryCode(countryCode, values.phone),
      propertyRequirement: isPropertyVariant
        ? [
            `Enquiry about ${propertyName ?? 'a property'}`,
            propertyLocation ? `Location: ${propertyLocation}` : '',
            propertyConfiguration ? `Configuration: ${propertyConfiguration}` : '',
          ]
            .filter(Boolean)
            .join(' | ')
        : values.propertyRequirement,
      propertyName: propertyName ?? '',
      propertyId: propertyId ?? '',
      sourcePage,
      website: honeypot,
    }

    const validation = validateEnquiry(request)
    if (!validation.success) {
      setErrors(validation.errors)
      setFeedback({ tone: 'error', message: 'Please check the highlighted fields and try again.' })
      return
    }

    setErrors({})
    setFeedback(null)
    setIsSubmitting(true)
    try {
      const message = await submitEnquiry(request)
      setValues(createInitialValues(defaultEnquiryType))
      setFeedback({ tone: 'success', message })
    } catch (error) {
      setFeedback({
        tone: 'error',
        message: error instanceof Error ? error.message : ENQUIRY_FAILURE_MESSAGE,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const describedBy = (field: keyof EnquiryFormValues) =>
    errors[field] ? fieldErrorId(fieldId(field)) : undefined

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label={isPropertyVariant ? `Enquire about ${propertyName ?? 'this property'}` : 'Property enquiry'}
      className={cn('space-y-6', className)}
    >
      <FormLogo />

      <div hidden aria-hidden="true">
        <label>
          Website (leave this field empty)
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id={fieldId('fullName')} label="Full Name" error={errors.fullName}>
          <input
            id={fieldId('fullName')}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy('fullName')}
            className={siteInputClass}
          />
        </FormField>

        <FormField id={fieldId('phone')} label="Phone Number" error={errors.phone}>
          <PhoneInputGroup
            id={fieldId('phone')}
            countryCode={countryCode}
            phone={values.phone}
            onCountryCodeChange={setCountryCode}
            onPhoneChange={(phone) => updateField('phone', phone)}
            invalid={Boolean(errors.phone)}
            describedBy={describedBy('phone')}
          />
        </FormField>

        <FormField id={fieldId('email')} label="Email" error={errors.email} optional>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={siteInputClass}
          />
        </FormField>

        {!isPropertyVariant && (
          <FormField id={fieldId('enquiryType')} label="Enquiry Type" error={errors.enquiryType}>
            <select
              id={fieldId('enquiryType')}
              name="enquiryType"
              value={values.enquiryType}
              onChange={(event) => updateField('enquiryType', event.target.value as EnquiryType)}
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={describedBy('enquiryType')}
              className={siteInputClass}
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </FormField>
        )}

        {!isPropertyVariant && (
          <FormField
            id={fieldId('propertyRequirement')}
            label="Property Requirement"
            error={errors.propertyRequirement}
            className="sm:col-span-2"
          >
            <input
              id={fieldId('propertyRequirement')}
              name="propertyRequirement"
              type="text"
              placeholder="For example: 2 BHK ready-to-move flat in Goregaon East"
              required
              value={values.propertyRequirement}
              onChange={(event) => updateField('propertyRequirement', event.target.value)}
              aria-invalid={Boolean(errors.propertyRequirement)}
              aria-describedby={describedBy('propertyRequirement')}
              className={siteInputClass}
            />
          </FormField>
        )}

        {!isPropertyVariant && (
          <FormField id={fieldId('budget')} label="Budget" error={errors.budget} optional className="sm:col-span-2">
            <input
              id={fieldId('budget')}
              name="budget"
              type="text"
              placeholder="For example: 1.5 Cr"
              value={values.budget}
              onChange={(event) => updateField('budget', event.target.value)}
              className={siteInputClass}
            />
          </FormField>
        )}

        <FormField id={fieldId('message')} label="Message" error={errors.message} optional className="sm:col-span-2">
          <textarea
            id={fieldId('message')}
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            className={cn(siteInputClass, 'h-auto py-3')}
          />
        </FormField>
      </div>

      <div className="space-y-4">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className={cn(siteButtonVariants({ tone: 'primary' }), 'w-full sm:w-auto')}
        >
          {isSubmitting ? 'Submitting…' : 'Submit Enquiry'}
        </button>
        {feedback && <FormFeedback tone={feedback.tone} message={feedback.message} />}
      </div>
    </form>
  )
}
