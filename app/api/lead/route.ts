import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const leadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(20),
  company: z.string().min(2).max(200),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the request body
    const result = leadSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: result.error.flatten() },
        { status: 400 }
      )
    }

    const { name, email, phone, company } = result.data

    // Prepare lead data with additional fields
    const leadData = {
      name,
      email,
      phone,
      company,
      vertical: 'contractor',
      source: 'landing_page',
      timestamp: new Date().toISOString(),
    }

    // Log the lead
    console.log('New lead captured:', leadData)

    // Send to Make.com webhook for automation
    const webhookUrl = 'https://hook.us2.make.com/rmf26wnq9rjqgjmt14s4kv2xtpjpo92d'

    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData),
      })

      if (!webhookResponse.ok) {
        console.error('Webhook failed:', webhookResponse.status)
      }
    } catch (webhookError) {
      // Log but don't fail the request if webhook fails
      console.error('Webhook error:', webhookError)
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Lead captured successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing lead:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Optional: Handle other methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}
