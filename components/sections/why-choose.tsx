'use client'

export default function WhyChoose() {
  const reasons = [
    {
      icon: '💰',
      title: 'Cost Savings',
      description: 'Reduce operational costs by up to 70% compared to local hiring',
    },
    {
      icon: '✓',
      title: 'Pre-vetted Talent',
      description: 'All professionals are thoroughly screened and verified',
    },
    {
      icon: '⚡',
      title: 'Fast Hiring',
      description: 'Get qualified candidates within 48 hours',
    },
    {
      icon: '🌍',
      title: 'Time Zone Flexibility',
      description: 'Cover multiple time zones and work around the clock',
    },
    {
      icon: '🤝',
      title: 'Dedicated Support',
      description: 'Account manager available 24/7 for assistance',
    },
    {
      icon: '🗣️',
      title: 'Fluent Communication',
      description: 'Clear English communication with professional standards',
    },
  ]

  return (
    <section className="w-full bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Why Choose Vivek Startup
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;ve perfected the art of connecting businesses with exceptional remote talent
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-border bg-white p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              
              <div className="relative z-10 space-y-4">
                <div className="text-4xl">{reason.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
