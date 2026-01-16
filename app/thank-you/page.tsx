'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ArrowLeft, Phone, Mail, Calendar } from 'lucide-react'
import { Container, ButtonLink } from '@/components/ui'
import { contractorConfig } from '@/lib/config/contractor'

export default function ThankYou() {
  const { brand } = contractorConfig

  return (
    <section className="min-h-screen flex items-center py-24">
      <Container size="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          {/* Success Icon */}
          <div className="mb-8 inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Thank you for your interest!
          </h1>

          {/* Description */}
          <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
            We&apos;ve received your request for a free demo. A
            member of our team will reach out within 24 business hours.
          </p>

          {/* What's Next */}
          <div className="bg-slate-50 rounded-2xl p-8 mb-8 text-left">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 text-center">
              What happens next?
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-accent-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900">
                    1. Confirmation email
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Check your inbox for a confirmation with more details about
                    what to expect.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4 text-accent-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900">
                    2. Schedule your demo
                  </h3>
                  <p className="text-slate-600 text-sm">
                    We&apos;ll reach out to schedule a convenient time for your
                    15-minute demo call.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-accent-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900">
                    3. Discover your opportunities
                  </h3>
                  <p className="text-slate-600 text-sm">
                    On the call, we&apos;ll show you how JobLine AI handles your
                    incoming calls and books appointments automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mb-8">
            <p className="text-slate-600 mb-2">
              Have questions? Give us a call:
            </p>
            <a
              href={`tel:${brand.phone}`}
              className="text-xl font-semibold text-accent-600 hover:text-accent-700 transition-colors"
            >
              {brand.phone}
            </a>
          </div>

          {/* Back to Home */}
          <ButtonLink href="/" variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </ButtonLink>
        </motion.div>
      </Container>
    </section>
  )
}
