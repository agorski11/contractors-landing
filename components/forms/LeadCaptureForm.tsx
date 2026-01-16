'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { contractorConfig } from '@/lib/config/contractor'

const leadSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long')
    .regex(
      /^[\d\s\-\(\)\+]+$/,
      'Phone number can only contain digits, spaces, and common separators'
    ),
  company: z
    .string()
    .min(2, 'Business name must be at least 2 characters')
    .max(200, 'Business name is too long'),
})

type LeadFormData = z.infer<typeof leadSchema>

interface LeadCaptureFormProps {
  className?: string
}

export function LeadCaptureForm({ className }: LeadCaptureFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const { cta } = contractorConfig

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  })

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      // Send to API route which forwards to Make.com webhook
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form. Please try again.')
      }

      router.push('/thank-you')
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={className}>
      <div className="space-y-4">
        <Input
          id="name"
          label={cta.form.fields.name.label}
          placeholder={cta.form.fields.name.placeholder}
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          id="email"
          type="email"
          label={cta.form.fields.email.label}
          placeholder={cta.form.fields.email.placeholder}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          id="phone"
          type="tel"
          label={cta.form.fields.phone.label}
          placeholder={cta.form.fields.phone.placeholder}
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Input
          id="company"
          label={cta.form.fields.company.label}
          placeholder={cta.form.fields.company.placeholder}
          error={errors.company?.message}
          {...register('company')}
        />

        {submitError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{submitError}</p>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isSubmitting}
        >
          {cta.form.submitText}
        </Button>
      </div>
    </form>
  )
}
