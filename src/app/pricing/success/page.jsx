import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createdSubscription } from '@/lib/actions/subscriptions'

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams

  if (!session_id) {
    throw new Error('Please provide a valid session_id (`cs_test_...`)')
  }

  let checkoutSession
  try {
    checkoutSession = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ['line_items', 'payment_intent']
    })
  } catch (error) {
    throw new Error(`Failed to retrieve checkout session: ${error.message}`)
  }

  const { status, customer_details, metadata } = checkoutSession
  const customerEmail = customer_details?.email

  if (status === 'open') {
    return redirect('/')
  }

  if (status === 'complete') {
    if (!customerEmail || !metadata?.planId) {
      throw new Error('Checkout session is missing required customer email or plan information.')
    }
    const subsInfo = {
      email: customerEmail,
      planId: metadata.planId
    }
    await createdSubscription(subsInfo);
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <section 
          id="success" 
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100"
        >
          {/* Green Checkmark Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
            <svg 
              className="h-8 w-8 text-green-600" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>

          <p className="text-gray-600 mb-8 leading-relaxed">
            We appreciate your business! A confirmation email will be sent to{' '}
            <span className="font-semibold text-gray-900">{customerEmail}</span>.
          </p>

          <div className="space-y-4">
            {/* Primary Action Button */}
            <Link
              href="/"
              className="block w-full py-3 px-4 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Return to Store
            </Link>

            {/* Secondary Support Link */}
            <p className="text-sm text-gray-500">
              Have questions?{' '}
              <a 
                href="mailto:orders@example.com" 
                className="text-blue-600 font-medium hover:underline"
              >
                orders@example.com
              </a>
            </p>
          </div>
        </section>
      </main>
    )
  }
}