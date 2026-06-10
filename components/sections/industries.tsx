'use client'

export default function Industries() {
  const industries = [
    {
      name: 'Accounting',
      icon: '📊',
      description: 'Bookkeeping and tax support for accounting firms',
    },
    {
      name: 'Construction',
      icon: '🏗️',
      description: 'CAD design and project management support',
    },
    {
      name: 'Real Estate',
      icon: '🏠',
      description: 'Administrative and marketing assistance',
    },
    {
      name: 'Marketing',
      icon: '📢',
      description: 'Campaign management and content creation',
    },
    {
      name: 'Professional Services',
      icon: '💼',
      description: 'Administrative and operational support',
    },
    {
      name: 'Startups',
      icon: '🚀',
      description: 'Multi-functional support for growing teams',
    },
  ]

  return (
    <section id="industries" className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">SECTORS</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Industries We Serve
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Experienced professionals across diverse sectors and business types
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white to-muted/40 border border-border p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/15 cursor-pointer"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Top left decoration */}
              <div className="absolute top-0 right-0 h-24 w-24 bg-primary/5 rounded-full -mr-8 -mt-8 group-hover:bg-primary/10 transition-colors" />

              <div className="relative z-10 space-y-3">
                <div className="text-5xl mb-4">{industry.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">
                  {industry.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {industry.description}
                </p>
                
                <div className="pt-4">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                    Learn more
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
