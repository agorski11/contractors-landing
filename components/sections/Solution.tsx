'use client'

import { motion } from 'framer-motion'
import {
  MessageSquare,
  Phone,
  Calendar,
  ClipboardCheck,
  Bell,
  Plug,
} from 'lucide-react'
import { Container } from '@/components/ui'
import { contractorConfig } from '@/lib/config/contractor'

const iconMap = {
  MessageSquare,
  Phone,
  Calendar,
  ClipboardCheck,
  Bell,
  Plug,
}

export function Solution() {
  const { solution } = contractorConfig

  return (
    <section id="solution" className="py-16 md:py-24">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-label"
          >
            {solution.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-headline mt-3"
          >
            {solution.headline}
          </motion.h2>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solution.items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-accent-200 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent-600 transition-colors">
                  <Icon className="w-6 h-6 text-accent-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
