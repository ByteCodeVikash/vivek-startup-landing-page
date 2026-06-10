'use client'

export default function CaseStudies() {
  const cases = [
    {
      title: 'US Accounting Firm',
      challenge: 'Overwhelmed with bookkeeping backlog',
      result: 'Reduced hiring costs by 60%',
      metric: '60%',
      description: 'Hired 3 experienced bookkeepers through Vivek Startup to handle monthly reconciliations and financial reports.',
      industry: 'Accounting',
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500',
    },
    {
      title: 'Real Estate Company',
      challenge: 'Need for scalable remote team',
      result: 'Scaled operations by 40%',
      metric: '40%',
      description: 'Added 5 remote professionals for marketing, administrative support, and client communication across time zones.',
      industry: 'Real Estate',
      color: 'from-orange-500/20 to-orange-600/20',
      borderColor: 'border-orange-500',
    },
    {
      title: 'Marketing Agency',
      challenge: 'Capacity constraints for campaigns',
      result: 'Increased lead generation by 55%',
      metric: '55%',
      description: 'Partnered with cold callers and marketing assistants to expand outreach and improve pipeline quality.',
      industry: 'Marketing',
      color: 'from-accent/20 to-accent/30',
      borderColor: 'border-accent',
    },
  ]

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">REAL RESULTS</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Success Stories & Case Studies
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-3xl mx-auto">
            See how businesses like yours achieved remarkable results with Vivek Startup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${caseStudy.color} border-2 ${caseStudy.borderColor} rounded-2xl p-8 space-y-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
            >
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 bg-white text-foreground text-xs font-bold rounded-full">
                  {caseStudy.industry}
                </span>
                <h3 className="text-2xl font-bold text-foreground">{caseStudy.title}</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">CHALLENGE</p>
                  <p className="text-foreground font-medium">{caseStudy.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">DESCRIPTION</p>
                  <p className="text-foreground text-sm leading-relaxed">{caseStudy.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-300/50">
                <p className="text-xs font-semibold text-muted-foreground mb-2">RESULT</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">{caseStudy.metric}</span>
                  <span className="text-foreground font-medium">{caseStudy.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
