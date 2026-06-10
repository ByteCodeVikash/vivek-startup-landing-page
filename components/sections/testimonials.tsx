'use client'

const avatarColors = [
  { bg: '#6366f1', text: '#fff' },
  { bg: '#0ea5e9', text: '#fff' },
  { bg: '#f59e0b', text: '#fff' },
  { bg: '#10b981', text: '#fff' },
  { bg: '#ec4899', text: '#fff' },
  { bg: '#8b5cf6', text: '#fff' },
]

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      company: 'Mitchell & Associates CPA',
      role: 'Managing Partner',
      initials: 'SM',
      text: 'Vivek Startup transformed our operations. We hired two bookkeepers and cut our processing time in half. The quality is exceptional and the cost savings are remarkable.',
      rating: 5,
    },
    {
      name: 'James Chen',
      company: 'BuildRight Construction',
      role: 'CEO',
      initials: 'JC',
      text: 'Getting CAD designers on demand has been a game-changer for us. No more waiting for contractors. The turnaround time is incredible.',
      rating: 5,
    },
    {
      name: 'Amanda Rodriguez',
      company: 'Coastal Real Estate Group',
      role: 'Operations Director',
      initials: 'AR',
      text: 'The marketing assistant we hired is phenomenal. She handles our campaigns, social media, and content creation seamlessly. Best decision we made.',
      rating: 5,
    },
    {
      name: 'Michael Thompson',
      company: 'TechStartup Inc',
      role: 'Founder',
      initials: 'MT',
      text: 'We needed to scale quickly without breaking the bank. Vivek Startup delivered exactly that. Highly professional, reliable, and affordable.',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      company: 'Anderson Marketing Solutions',
      role: 'Account Manager',
      initials: 'LA',
      text: 'The American accent cold callers have boosted our lead generation significantly. Clear communication and professional demeanor every time.',
      rating: 5,
    },
    {
      name: 'David Kumar',
      company: 'Kumar Financial Group',
      role: 'Tax Director',
      initials: 'DK',
      text: 'Tax season is no longer stressful. Our tax assistants handle the workload professionally. Vivek Startup is our trusted partner.',
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3 tracking-widest uppercase">Testimonials</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            What Our Clients Say
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from businesses that transformed their operations with Vivek Startup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-white border border-border p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
            >
              {/* Accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-foreground leading-relaxed mb-6 text-sm">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author info */}
              <div className="pt-6 border-t border-border flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm"
                  style={{
                    backgroundColor: avatarColors[index % avatarColors.length].bg,
                    color: avatarColors[index % avatarColors.length].text,
                  }}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-sm mb-4">Trusted by businesses across</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-foreground/60">
            {['🇺🇸 United States', '🇬🇧 United Kingdom', '🇦🇺 Australia', '🇨🇦 Canada', '🇸🇬 Singapore'].map((country) => (
              <span key={country}>{country}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
