'use client'

const clients = [
  { name: 'Acme Corp', initials: 'AC', color: '#6366f1' },
  { name: 'TechFlow', initials: 'TF', color: '#0ea5e9' },
  { name: 'Global Services', initials: 'GS', color: '#10b981' },
  { name: 'NextGen Systems', initials: 'NG', color: '#f59e0b' },
  { name: 'Peak Ventures', initials: 'PV', color: '#ec4899' },
  { name: 'Innovate Plus', initials: 'IP', color: '#8b5cf6' },
  { name: 'Summit Corp', initials: 'SC', color: '#06b6d4' },
  { name: 'BlueStar LLC', initials: 'BS', color: '#84cc16' },
]

export default function ClientLogos() {
  const doubled = [...clients, ...clients] // duplicate for seamless loop

  return (
    <section className="bg-muted/40 py-14 sm:py-16 border-y border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10">
        <div className="text-center">
          <p className="text-xs font-semibold text-primary mb-2 tracking-widest uppercase">Trusted By</p>
          <h2 className="text-2xl font-bold text-foreground">
            Growing Businesses Worldwide
          </h2>
        </div>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-muted/40 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-muted/40 to-transparent" />

        {/* Scrolling logos */}
        <div
          className="flex gap-6 w-max"
          style={{
            animation: 'marquee 30s linear infinite',
          }}
        >
          {doubled.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 shadow-sm px-6 py-4 hover:border-primary/30 hover:shadow-md transition-all duration-300 shrink-0"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm"
                style={{ backgroundColor: client.color }}
              >
                {client.initials}
              </div>
              <p className="text-sm font-semibold text-foreground whitespace-nowrap">{client.name}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Bottom trust indicators */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-10">
        <div className="flex flex-wrap items-center justify-center gap-8">
          {[
            { label: 'Zero Recruitment Risk', icon: '🛡️' },
            { label: 'Dedicated Account Manager', icon: '👤' },
            { label: 'Free Replacement Guarantee', icon: '🔄' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
