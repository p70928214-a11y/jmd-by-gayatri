import { NextResponse } from 'next/server'
import { toSheetRow, validateEnquiry } from '@/lib/enquiry'

const SHEET_TIMEOUT_MS = 8000
const SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyaHumciE7_t_JP2vc5fQOVRv2vKvan5ZgCaAlr2jdjvD2FdH1iPlNzV9oWUxKa0KoCoQ/exec'

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill this field.
  const honeypotValue = (body as Record<string, unknown>).website
  if (typeof honeypotValue === 'string' && honeypotValue.trim() !== '') {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 })
  }

  const validation = validateEnquiry(body)
  if (!validation.success) {
    return NextResponse.json(
      { message: 'Please check the highlighted fields and try again.', errors: validation.errors },
      { status: 422 },
    )
  }

  const secret = process.env.SECRET
  if (!secret) {
    console.error('[enquiries] SECRET is not set; the enquiry was not saved.')
    return NextResponse.json(
      { message: 'Enquiries are not available right now. Please call or WhatsApp us directly.' },
      { status: 503 },
    )
  }

  try {
    const response = await fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret,
        row: toSheetRow(validation.data, new Date()),
      }),
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
      cache: 'no-store',
    })
    if (!response.ok) {
      throw new Error(`Enquiry sheet responded with status ${response.status}`)
    }
    return NextResponse.json({ message: 'Thank you. Our team will contact you shortly.' })
  } catch (error) {
    console.error('[enquiries] Failed to save enquiry:', error)
    return NextResponse.json(
      { message: 'We could not save your enquiry. Please try again, or call or WhatsApp us directly.' },
      { status: 502 },
    )
  }
}
