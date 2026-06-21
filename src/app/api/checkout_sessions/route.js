import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

import { stripe } from '../../../lib/stripe'
import { PRICING_LIST_DATA } from '@/lib/stripe'
import { getUserSession } from '@/lib/core/session'

const ALLOWED_ORIGINS = [
  process.env.NEXT_PUBLIC_APP_URL,
  'http://localhost:3000',
].filter(Boolean)

export async function POST(request) {
  try {
    const user = await getUserSession()
    if (!user?.email) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const headersList = await headers()
    const origin = headersList.get('origin')
    const safeOrigin = ALLOWED_ORIGINS.includes(origin)
      ? origin
      : (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000')

    const formData = await request.formData()
    const planId = formData.get('plan_id');
    const pricing = PRICING_LIST_DATA[planId]
    if (!pricing) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    const session = await stripe.checkout.sessions.create({
      customer_email: user.email,
      line_items: [
        {
          price: pricing,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      metadata: { planId: planId },
      success_url: `${safeOrigin}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${safeOrigin}/pricing`,
    });
    return NextResponse.redirect(session.url, 303)
  } catch (err) {
    return NextResponse.json(
      { error: 'An error occurred while processing your request' },
      { status: 500 }
    )
  }
}