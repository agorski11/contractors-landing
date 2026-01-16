import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { Header, Footer } from '@/components/layout'
import { JsonLd } from '@/components/seo'

const GA_MEASUREMENT_ID = 'G-9P9KPFVSF5'

const siteUrl = 'https://contractors.newfacedesign.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JobLine AI - Never Miss a Call While You\'re On the Job',
    template: '%s | JobLine AI',
  },
  description:
    'AI voice assistant that answers calls 24/7, books appointments, and qualifies leads for contractors. Never miss another call while you\'re on the job.',
  keywords: [
    'contractor call answering',
    'AI receptionist for contractors',
    'contractor appointment booking',
    'electrician call answering',
    'plumber call answering',
    'HVAC call answering',
    'contractor lead generation',
    'missed call solution contractors',
    'AI voice assistant contractors',
    'contractor scheduling software',
  ],
  authors: [{ name: 'JobLine AI' }],
  creator: 'JobLine AI',
  publisher: 'JobLine AI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'JobLine AI',
    title: 'JobLine AI - Never Miss a Call While You\'re On the Job',
    description:
      'AI voice assistant that answers calls 24/7, books appointments, and qualifies leads for contractors.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'JobLine AI - AI Call Answering for Contractors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobLine AI - Never Miss a Call While You\'re On the Job',
    description:
      'AI voice assistant that answers calls 24/7, books appointments, and qualifies leads for contractors.',
    images: ['/og-image.png'],
    creator: '@joblineai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    other: {
      'facebook-domain-verification': 'ijp7uche4oe5o6krlh5v52wt3cowyc',
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    'theme-color': '#0891b2',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0891b2" />
        <JsonLd />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
