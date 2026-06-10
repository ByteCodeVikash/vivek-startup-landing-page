'use client'

import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'How are your professionals vetted?',
      answer:
        'All our professionals undergo a rigorous 5-step vetting process including background checks, skill assessments, communication tests, and reference verification. We maintain a 98% quality standard.',
    },
    {
      question: 'What is your typical turnaround time?',
      answer:
        'We can typically provide qualified candidates within 24-48 hours. The time may vary based on role complexity and specific requirements.',
    },
    {
      question: 'Can I communicate directly with team members?',
      answer:
        'Yes, you have direct access to your team members. We provide communication tools and facilitate regular updates. Our account managers are also available for support.',
    },
    {
      question: 'What are your pricing models?',
      answer:
        'We offer flexible pricing based on roles, experience levels, and engagement type (full-time, part-time, or project-based). Contact us for custom quotes tailored to your needs.',
    },
    {
      question: 'Do you provide onboarding support?',
      answer:
        'Absolutely. We handle all onboarding, including orientation, tool setup, and initial training. Your team member is ready to contribute from day one.',
    },
    {
      question: 'What is your replacement policy?',
      answer:
        'If a team member is not meeting expectations, we provide a replacement at no additional cost during the first 30 days. Your satisfaction is our priority.',
    },
    {
      question: 'Can I scale up or down as needed?',
      answer:
        'Yes, our engagement models are fully flexible. Scale up when you need more support and scale down without penalties. We work around your business needs.',
    },
    {
      question: 'What about timezone differences?',
      answer:
        'Our global team spans multiple time zones, allowing 24/7 coverage. We coordinate schedules to ensure overlap with your business hours or provide round-the-clock support as needed.',
    },
  ]

  return (
    <section className="w-full bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-balance text-lg text-muted-foreground">
            Find answers to common questions about our services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border transition-all duration-300 hover:border-primary/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 bg-white px-8 py-6 text-left hover:bg-muted/50 transition-colors"
              >
                <h3 className="font-semibold text-foreground pr-4 flex-1">
                  {faq.question}
                </h3>
                <svg
                  className={`h-6 w-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </button>

              {openIndex === index && (
                <div className="border-t border-border bg-muted/30 px-8 py-6 animate-in fade-in slide-in-from-top-2">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Have More Questions?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our team is ready to help. Get in touch with us today.
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-primary text-white px-8 py-3 font-semibold hover:bg-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            Contact Our Team
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
