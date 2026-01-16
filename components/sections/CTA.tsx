'use client'

import { motion } from 'framer-motion'
import { Phone, Shield } from 'lucide-react'
import { Container } from '@/components/ui'
import { LeadCaptureForm } from '@/components/forms'
import { contractorConfig } from '@/lib/config/contractor'

export function CTA() {
  const { cta, brand } = contractorConfig

  return (
    <section id="cta" className="py-16 md:py-24 bg-gradient-to-br from-accent-600 to-accent-700">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {cta.headline}
            </h2>
            <p className="text-lg text-accent-100 mb-8 leading-relaxed">
              {cta.subheadline}
            </p>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-accent-200 text-sm">Or call us directly</div>
                <a
                  href={`tel:${brand.phone}`}
                  className="text-xl font-semibold text-white hover:text-accent-200 transition-colors"
                >
                  {brand.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">
                Get Your Free Demo
              </h3>
              <LeadCaptureForm />
              {/* Guarantee Badge */}
              {cta.guarantee && (
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-600">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>{cta.guarantee}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
