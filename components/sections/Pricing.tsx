'use client'

import { motion } from 'framer-motion'
import { Check, Shield, FileText, BarChart3, Headphones, Gift } from 'lucide-react'
import { Container, ButtonLink } from '@/components/ui'
import { contractorConfig } from '@/lib/config/contractor'

const bonusIconMap = {
  FileText,
  BarChart3,
  Headphones,
}

export function Pricing() {
  const { pricing } = contractorConfig

  return (
    <section id="pricing" className="py-16 md:py-24">
      <Container size="md">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-label"
          >
            {pricing.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-headline mt-3"
          >
            {pricing.headline}
          </motion.h2>
        </div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
        >
          {/* Guarantee Banner */}
          <div className="bg-green-600 text-white px-6 py-3 flex items-center justify-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold">{pricing.guarantee.headline}</span>
            <span className="text-green-200">—</span>
            <span className="text-green-100">{pricing.guarantee.badge}</span>
          </div>

          {/* Price Header */}
          <div className="bg-gradient-to-br from-accent-600 to-accent-700 p-8 md:p-10">
            {/* Monthly Pricing */}
            <div className="text-center mb-8">
              <div className="text-accent-200 text-sm font-medium mb-1">
                {pricing.setup.label}: {pricing.setup.price}
              </div>
              <div className="flex items-baseline justify-center">
                <span className="text-5xl md:text-6xl font-bold text-white">
                  {pricing.monthly.price}
                </span>
                <span className="text-accent-200 text-xl ml-1">
                  {pricing.monthly.label}
                </span>
              </div>
              <div className="text-accent-200 text-sm mt-2">
                {pricing.monthly.description}
              </div>
            </div>

            {/* 6-Month Offer */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                  {pricing.sixMonth.badge}
                </span>
              </div>
              <div className="text-center">
                <div className="flex items-baseline justify-center gap-3">
                  <span className="text-accent-200 line-through text-2xl">
                    {pricing.sixMonth.originalPrice}
                  </span>
                  <span className="text-4xl font-bold text-white">
                    {pricing.sixMonth.price}
                  </span>
                  <span className="text-accent-200">
                    {pricing.sixMonth.label}
                  </span>
                </div>
                <div className="text-yellow-300 font-semibold mt-2">
                  {pricing.sixMonth.description}
                </div>
                <div className="text-white/80 text-sm mt-1">
                  {pricing.sixMonth.savings}
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-8 md:p-10">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">
              Everything included:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pricing.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-accent-600" />
                  </div>
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Bonuses Section */}
            <div className="mt-10 pt-8 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-6">
                <Gift className="w-5 h-5 text-accent-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  Plus these bonuses when you sign up:
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {pricing.bonuses.map((bonus, index) => {
                  const Icon = bonusIconMap[bonus.icon as keyof typeof bonusIconMap]
                  return (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-5 border border-slate-200"
                    >
                      <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-accent-600" />
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-1">
                        {bonus.title}
                      </h4>
                      <p className="text-sm text-slate-600 mb-2">
                        {bonus.description}
                      </p>
                      <span className="text-xs font-semibold text-accent-600">
                        {bonus.value}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Guarantee Callout */}
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-900 mb-1">
                    {pricing.guarantee.headline}
                  </h4>
                  <p className="text-green-800">
                    {pricing.guarantee.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-6 p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 text-center">
                {pricing.note}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <ButtonLink href="#cta" size="lg">
                Get Your Free Demo
              </ButtonLink>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
