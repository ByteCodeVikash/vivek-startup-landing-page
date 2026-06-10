'use client'

export default function Benefits() {
  const benefits = [
    {
      title: 'Reduce Operational Costs',
      description: 'Save up to 70% on salary expenses while maintaining quality',
      metric: '70% Savings',
    },
    {
      title: 'Scale Quickly',
      description: 'Add team members in days, not months. Scale as you grow.',
      metric: '48hrs Average',
    },
    {
      title: 'Access Global Talent',
      description: 'Hire from a diverse pool of pre-vetted professionals worldwide',
      metric: '500+ Professionals',
    },
    {
      title: 'Increase Productivity',
      description: 'Focus on core business while skilled professionals handle essential tasks',
      metric: '+40% Efficiency',
    },
    {
      title: 'No Recruitment Headaches',
      description: 'We handle screening, vetting, and onboarding for you',
      metric: '100% Vetted',
    },
    {
      title: 'Flexible Engagement',
      description: 'Choose full-time, part-time, or project-based arrangements',
      metric: 'Full Flexibility',
    },
  ]

  return (
    <section className="w-full bg-gradient-to-b from-muted/30 to-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Key Benefits
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Maximize ROI while building a stronger, more efficient team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-white border border-border p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                  <span className="text-xl font-bold text-primary">{index + 1}</span>
                </div>

                <h3 className="text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-primary font-semibold">
                    {benefit.metric}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats section */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 rounded-xl bg-primary p-12 text-white" style={{ background: 'linear-gradient(135deg, oklch(0.35 0.15 264.35), oklch(0.28 0.18 264.35))' }}>
          <div className="text-center">
            <p className="text-4xl font-bold mb-2">10,000+</p>
            <p className="text-sm text-white/90">Total Hours Served</p>
          </div>
          <div className="text-center sm:border-l sm:border-r border-white/20">
            <p className="text-4xl font-bold mb-2">98%</p>
            <p className="text-sm text-white/90">Client Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold mb-2">24/7</p>
            <p className="text-sm text-white/90">Support Available</p>
          </div>
        </div>
      </div>
    </section>
  )
}
