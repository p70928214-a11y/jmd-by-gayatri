import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function fieldErrorId(fieldId: string): string {
  return `${fieldId}-error`
}

export function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-destructive">
      *
    </span>
  )
}

type FormFieldProps = {
  id: string
  label: string
  error?: string
  optional?: boolean
  className?: string
  children: ReactNode
}

export function FormField({ id, label, error, optional = false, className, children }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-charcoal">
        {label}
        {optional ? <span className="font-normal text-charcoal/60"> (optional)</span> : <RequiredMark />}
      </label>
      {children}
      {error && (
        <p id={fieldErrorId(id)} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

type FormFeedbackProps = {
  tone: 'success' | 'error'
  message: string
}

export function FormFeedback({ tone, message }: FormFeedbackProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-md border px-4 py-3 text-sm leading-relaxed',
        tone === 'success'
          ? 'border-gold/60 bg-ivory text-charcoal'
          : 'border-destructive/30 bg-destructive/5 text-destructive',
      )}
    >
      {message}
    </p>
  )
}
