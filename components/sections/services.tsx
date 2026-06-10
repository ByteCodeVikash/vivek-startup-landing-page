'use client'

import Image from 'next/image'

export default function Services() {
  const services = [
    {
      title: 'Bookkeepers',
      description: 'Professional bookkeeping services to keep your finances organized and fully compliant',
      image: '/service-bookkeeper.png',
      features: ['Journal entries', 'Reconciliation', 'Financial reporting'],
      skills: ['QuickBooks', 'Accounting', 'Compliance']
    },
    {
      title: 'Tax Assistants',
      description: 'Expert tax preparation and IRS filing assistance for individuals and businesses',
      image: '/service-tax.png',
      features: ['Tax planning', 'Documentation', 'IRS compliance'],
      skills: ['Tax Forms', '1040/1099', 'E-Filing']
    },
    {
      title: 'AutoCAD Designers',
      description: 'Skilled designers for technical drawings, blueprints and architectural projects',
      image: '/service-autocad.png',
      features: ['2D/3D designs', 'Technical drawings', 'Project support'],
      skills: ['AutoCAD', 'Revit', 'Design']
    },
    {
      title: 'AI-Enabled Cold Callers',
      description: 'Advanced AI-powered calling systems with data analytics and real-time performance tracking',
      image: '/service-calling.png',
      features: ['Lead generation', 'Sales support', 'Real-time analytics'],
      skills: ['Lead Management', 'AI Tools', 'Analytics']
    },
    {
      title: 'Marketing Assistants',
      description: 'Support your marketing team with campaign management and data-driven content creation',
      image: '/service-marketing.png',
      features: ['Campaign management', 'Content support', 'Social media'],
      skills: ['Content Writing', 'SEO', 'Analytics']
    },
    {
      title: 'American Accent Cold Callers',
      description: 'Native English speakers with fluent American accent for professional B2B outreach',
      image: '/service-calling.png',
      features: ['Professional tone', 'Fluent communication', 'Lead qualification'],
      skills: ['Sales', 'Communication', 'Prospecting']
    },
  ]

  return (
    <section id="services" className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">PREMIUM SERVICES</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Specialized Professional Services
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-3xl mx-auto">
            Access vetted experts across accounting, design, marketing, and sales to scale your operations
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl hover:border-primary"
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Service Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {service.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="pt-4 border-t border-gray-200">
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learn More Button */}
                <button className="w-full mt-4 py-2.5 px-4 bg-primary hover:bg-primary-light text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
