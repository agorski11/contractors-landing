import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Thank You - Request Received',
  description:
    'Thank you for requesting your free dental practice automation audit. We will contact you within 24 business hours.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
