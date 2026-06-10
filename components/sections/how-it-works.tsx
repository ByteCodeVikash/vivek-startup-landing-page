'use client'

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Share Your Requirements',
      description: 'Tell us about your role, skills needed, and desired experience level. We listen to understand your exact needs.',
      icon: '📝',
    },
    {
      number: 2,
      title: 'We Shortlist Candidates',
      description: 'Our expert team curates pre-vetted professionals who match your criteria perfectly from our talent pool.',
      icon: '✓',
    },
    {
      number: 3,
      title: 'Interview & Select',
      description: 'Review profiles, conduct interviews, and select your ideal candidate with complete confidence.',
      icon: '🤝',
    },
    {
      number: 4,
      title: 'Start Working',
      description: 'Seamless onboarding and handoff—your remote professional is ready to contribute immediately.',
      icon: '🚀',
    },
  ]

  return (
    <section id="process" className="w-full bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">OUR PROCESS</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Simple 4-Step Process
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            From requirement to delivery in days, not weeks
          </p>
        </div>

        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-1/3 left-0 right-0 h-1 bg-primary transform -translate-y-1/2" />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step circle */}
                <div className="mb-8 flex justify-center">
                  <div className="relative">
                    <div className="h-20 w-20 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-primary/40 transform hover:scale-110 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, oklch(0.35 0.15 264.35), oklch(0.28 0.18 264.35))' }}>
                      {step.number}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-center lg:text-left">
                  <h3 className="text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline visual for mobile */}
        <div className="mt-12 lg:hidden">
          <div className="flex flex-col gap-4">
            {steps.map((_, index) => (
              index < steps.length - 1 && (
                <div key={index} className="flex justify-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent" />
                </div>
              )
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-2xl text-white p-8 sm:p-12 text-center" style={{ background: 'linear-gradient(135deg, oklch(0.35 0.15 264.35), oklch(0.28 0.18 264.35))' }}>
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Ready to Hire Your First Remote Professional?
          </h3>
          <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
            Start your journey with Vivek Startup today. Our team is ready to help.
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-white hover:bg-gray-100 text-primary px-8 py-3.5 font-bold transition-all duration-300 hover:shadow-lg hover:shadow-white/20 transform hover:scale-105 text-base">
            Book Free Consultation
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
