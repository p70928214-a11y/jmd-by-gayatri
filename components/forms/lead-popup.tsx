'use client'

import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { FormFeedback, FormField, RequiredMark, fieldErrorId } from '@/components/forms/form-field'
import { FormLogo } from '@/components/forms/form-logo'
import { PhoneInputGroup } from '@/components/forms/phone-field'
import { DEFAULT_COUNTRY_CODE, withCountryCode } from '@/lib/country-codes'
import { siteButtonVariants, siteInputClass } from '@/components/shared/button-styles'
import {
  ENQUIRY_FAILURE_MESSAGE,
  submitEnquiry,
  validateEnquiry,
  type EnquiryRequest,
} from '@/lib/enquiry'
import { cn } from '@/lib/utils'

const SHOW_DELAY_MS = 3000

const CONFIGURATION_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK', 'JODI OPTIONS'] as const

type PopupValues = {
  fullName: string
  phone: string
  configuration: string
  preferredLocation: string
  budget: string
  requirements: string
}

type PopupErrors = Partial<Record<'fullName' | 'phone' | 'configuration', string>>

const INITIAL_VALUES: PopupValues = {
  fullName: '',
  phone: '',
  configuration: '',
  preferredLocation: '',
  budget: '',
  requirements: '',
}

function buildPropertyRequirement(configuration: string, preferredLocation: string): string {
  const location = preferredLocation.trim()
  return location ? `${configuration} in ${location}` : configuration
}

export function LeadPopup() {
  const baseId = useId()
  const fieldId = (name: string) => `${baseId}-${name}`
  const titleId = `${baseId}-title`
  const dialogRef = useRef<HTMLDialogElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [values, setValues] = useState<PopupValues>(INITIAL_VALUES)
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<PopupErrors>({})
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), SHOW_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!isOpen) {
      if (dialog.open) dialog.close()
      return
    }
    if (dialog.open) return

    // Only one modal should be on screen, so wait for an open one (such as the zero brokerage offer) to close.
    const blockingDialog = document.querySelector<HTMLDialogElement>('dialog[open]')
    if (!blockingDialog) {
      dialog.showModal()
      return
    }
    const openAfterBlockingClose = () => dialog.showModal()
    blockingDialog.addEventListener('close', openAfterBlockingClose, { once: true })
    return () => blockingDialog.removeEventListener('close', openAfterBlockingClose)
  }, [isOpen])

  function dismiss() {
    setIsOpen(false)
  }

  function updateField<K extends keyof PopupValues>(field: K, value: PopupValues[K]) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const request: EnquiryRequest = {
      fullName: values.fullName,
      phone: withCountryCode(countryCode, values.phone),
      email: '',
      enquiryType: 'general',
      propertyRequirement: buildPropertyRequirement(values.configuration, values.preferredLocation),
      budget: values.budget,
      message: values.requirements,
      propertyName: '',
      propertyId: '',
      sourcePage: window.location.pathname,
      website: honeypot,
    }

    const validation = validateEnquiry(request)
    if (!validation.success || !values.configuration) {
      setErrors({
        fullName: validation.success ? undefined : validation.errors.fullName,
        phone: validation.success ? undefined : validation.errors.phone,
        configuration: values.configuration ? undefined : 'Choose a configuration.',
      })
      setFeedback({ tone: 'error', message: 'Please check the highlighted fields and try again.' })
      return
    }

    setErrors({})
    setFeedback(null)
    setIsSubmitting(true)
    try {
      const message = await submitEnquiry(request)
      setValues(INITIAL_VALUES)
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

  const configurationErrorId = fieldErrorId(fieldId('configuration'))

  return (
    <dialog
      ref={dialogRef}
      onClose={dismiss}
      aria-labelledby={titleId}
      className="animate-popup-in m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-white p-0 text-charcoal shadow-2xl backdrop:bg-charcoal/40"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <FormLogo className="mb-4" />
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">
              Jai Mata Di Real Estate Agency
            </p>
            <h2 id={titleId} className="mt-3 font-serif text-3xl leading-tight">
              Looking for Your Next Property in Mumbai?
            </h2>
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close enquiry popup"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-charcoal/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {feedback?.tone === 'success' ? (
          <div className="mt-8 space-y-6">
            <FormFeedback tone="success" message={feedback.message} />
            <button type="button" onClick={dismiss} className={siteButtonVariants({ tone: 'primary' })}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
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

            <FormField id={fieldId('name')} label="Name" error={errors.fullName}>
              <input
                id={fieldId('name')}
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={values.fullName}
                onChange={(event) => updateField('fullName', event.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? fieldErrorId(fieldId('name')) : undefined}
                className={siteInputClass}
              />
            </FormField>

            <FormField id={fieldId('phone')} label="Phone number" error={errors.phone}>
              <PhoneInputGroup
                id={fieldId('phone')}
                countryCode={countryCode}
                phone={values.phone}
                onCountryCodeChange={setCountryCode}
                onPhoneChange={(phone) => updateField('phone', phone)}
                invalid={Boolean(errors.phone)}
                describedBy={errors.phone ? fieldErrorId(fieldId('phone')) : undefined}
              />
            </FormField>

            <fieldset
              className="space-y-2"
              aria-describedby={errors.configuration ? configurationErrorId : undefined}
            >
              <legend className="text-sm font-medium text-charcoal">
                Configuration
                <RequiredMark />
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {CONFIGURATION_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-line px-2 text-center text-sm transition-colors hover:border-charcoal has-[:checked]:border-charcoal has-[:checked]:bg-charcoal has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"
                  >
                    <input
                      type="radio"
                      name={fieldId('configuration')}
                      value={option}
                      checked={values.configuration === option}
                      onChange={() => updateField('configuration', option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>
              {errors.configuration && (
                <p id={configurationErrorId} className="text-sm text-destructive">
                  {errors.configuration}
                </p>
              )}
            </fieldset>

            <FormField id={fieldId('location')} label="Preferred Location" optional>
              <input
                id={fieldId('location')}
                name="preferredLocation"
                type="text"
                placeholder="For example: Andheri West"
                value={values.preferredLocation}
                onChange={(event) => updateField('preferredLocation', event.target.value)}
                className={siteInputClass}
              />
            </FormField>

            <FormField id={fieldId('budget')} label="Budget" optional>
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

            <FormField
              id={fieldId('requirements')}
              label="Is there anything else we should know, like your requirements?"
              optional
            >
              <textarea
                id={fieldId('requirements')}
                name="message"
                rows={3}
                value={values.requirements}
                onChange={(event) => updateField('requirements', event.target.value)}
                className={cn(siteInputClass, 'h-auto py-3')}
              />
            </FormField>

            <p className="text-xs leading-relaxed text-charcoal/70">
              Your details are used only to respond to this enquiry.
            </p>

            {feedback && <FormFeedback tone={feedback.tone} message={feedback.message} />}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className={cn(siteButtonVariants({ tone: 'primary' }), 'flex-1')}
              >
                {isSubmitting ? 'Submitting…' : 'Submit Enquiry'}
              </button>
              <button
                type="button"
                onClick={dismiss}
                className={cn(siteButtonVariants({ tone: 'outline' }), 'flex-1')}
              >
                Maybe Later
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
