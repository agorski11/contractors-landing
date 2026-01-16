'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Container, ButtonLink } from '@/components/ui'
import { contractorConfig } from '@/lib/config/contractor'

export function Hero() {
  const { hero } = contractorConfig

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-50 via-white to-white -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-accent-100/50 to-transparent -z-10" />

      <Container>
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-100 text-accent-700 text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              {hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 text-balance"
          >
            {hero.headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto"
          >
            {hero.subheadline}
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10"
          >
            {hero.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-slate-700"
              >
                <CheckCircle2 className="w-5 h-5 text-accent-600 flex-shrink-0" />
                <span className="text-sm md:text-base font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <ButtonLink href="#cta" size="lg">
              {hero.cta.primary}
              <ArrowRight className="w-5 h-5 ml-2" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="outline" size="lg">
              {hero.cta.secondary}
            </ButtonLink>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
