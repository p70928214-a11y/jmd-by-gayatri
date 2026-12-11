export const ENQUIRY_TYPES = [
  { value: 'buying', label: 'Buying' },
  { value: 'selling', label: 'Selling' },
  { value: 'renting', label: 'Renting' },
  { value: 'general', label: 'General Enquiry' },
] as const

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]['value']

export type EnquiryFormValues = {
  fullName: string
  phone: string
  email: string
  enquiryType: EnquiryType
  propertyRequirement: string
  budget: string
  message: string
}

export type EnquiryRequest = EnquiryFormValues & {
  propertyName: string
  propertyId: string
  sourcePage: string
  /** Honeypot field. Hidden from people; filled only by automated form bots. */
  website: string
}

export type CleanEnquiry = EnquiryFormValues & {
  propertyName: string
  propertyId: string
  sourcePage: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFormValues, string>>

export type EnquiryValidation =
  | { success: true; data: CleanEnquiry }
  | { success: false; errors: EnquiryErrors }

const PHONE_PATTERN = /^\+?\d{10,15}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CONTROL_CHARACTERS = /[\u0000-\u001F\u007F]/g
const FORMULA_PREFIX = /^[=+\-@]/

export const ENQUIRY_FAILURE_MESSAGE =
  'We could not send your enquiry. Please try again, or call or WhatsApp us directly.'

function readText(source: Record<string, unknown>, key: string, maxLength: number): string {
  const value = source[key]
  if (typeof value !== 'string') return ''
  return value.replace(CONTROL_CHARACTERS, ' ').trim().slice(0, maxLength)
}

function isEnquiryType(value: string): value is EnquiryType {
  return ENQUIRY_TYPES.some((type) => type.value === value)
}

export function parseEnquiryType(value: string | null | undefined): EnquiryType {
  return value && isEnquiryType(value) ? value : 'general'
}

export function validateEnquiry(input: unknown): EnquiryValidation {
  const source: Record<string, unknown> =
    typeof input === 'object' && input !== null ? (input as Record<string, unknown>) : {}

  const rawEnquiryType = readText(source, 'enquiryType', 20)
  const enquiryType = isEnquiryType(rawEnquiryType) ? rawEnquiryType : null
  const fullName = readText(source, 'fullName', 80)
  const phone = readText(source, 'phone', 20).replace(/[\s\-()]/g, '')
  const email = readText(source, 'email', 120)
  const propertyRequirement = readText(source, 'propertyRequirement', 300)

  const errors: EnquiryErrors = {}
  if (fullName.length < 2) errors.fullName = 'Please enter your full name.'
  if (!PHONE_PATTERN.test(phone)) errors.phone = 'Enter a valid phone number with 10 to 15 digits.'
  if (email && !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.'
  if (enquiryType === null) errors.enquiryType = 'Choose an enquiry type.'
  if (propertyRequirement.length < 3) {
    errors.propertyRequirement = 'Describe the property you are looking for.'
  }

  if (enquiryType === null || Object.keys(errors).length > 0) {
    return { success: false, errors }
  }

  return {
    success: true,
    data: {
      fullName,
      phone,
      email,
      enquiryType,
      propertyRequirement,
      budget: readText(source, 'budget', 60),
      message: readText(source, 'message', 1000),
      propertyName: readText(source, 'propertyName', 160),
      propertyId: readText(source, 'propertyId', 40),
      sourcePage: readText(source, 'sourcePage', 120),
    },
  }
}

function protectFromFormulas(value: string): string {
  return FORMULA_PREFIX.test(value) ? `'${value}` : value
}

/** Column order matches the Google Sheet: date, name, phone, email, type, requirement, budget, message, property, source. */
export function toSheetRow(data: CleanEnquiry, submittedAt: Date): string[] {
  const enquiryLabel = ENQUIRY_TYPES.find((type) => type.value === data.enquiryType)?.label ?? data.enquiryType
  const propertyReference = [data.propertyName, data.propertyId].filter(Boolean).join(' / ')

  return [
    submittedAt.toISOString(),
    data.fullName,
    data.phone,
    data.email,
    enquiryLabel,
    data.propertyRequirement,
    data.budget,
    data.message,
    propertyReference,
    data.sourcePage,
  ].map(protectFromFormulas)
}

export async function submitEnquiry(request: EnquiryRequest): Promise<string> {
  let response: Response
  try {
    response = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    })
  } catch {
    throw new Error(ENQUIRY_FAILURE_MESSAGE)
  }
  const body = (await response.json().catch(() => null)) as { message?: string } | null

  if (!response.ok) {
    throw new Error(body?.message ?? ENQUIRY_FAILURE_MESSAGE)
  }
  return body?.message ?? 'Thank you. Our team will contact you shortly.'
}
