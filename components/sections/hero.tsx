'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'

const trustBadges = [
  { icon: '✓', label: '500+ Vetted Pros' },
  { icon: '★', label: '95% Retention Rate' },
  { icon: '⚡', label: '48hr Hiring' },
]

export default function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-white pt-20 pb-20 sm:pb-32">
      {/* Animated mesh background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full bg-primary/8 blur-[80px] animate-float" />
        <div className="absolute left-[-10%] bottom-[-20%] h-[500px] w-[500px] rounded-full bg-accent/8 blur-[80px]" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-primary/4 blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(oklch(0.35 0.15 264.35) 1px, transparent 1px), linear-gradient(90deg, oklch(0.35 0.15 264.35) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-primary">Now Hiring • 500+ Remote Professionals Available</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Hire Skilled Remote Professionals{' '}
                <span className="text-gradient">at a Fraction</span> of Local Hiring Costs
              </h1>
              <p className="text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Scale your business with pre-vetted Bookkeepers, Tax Assistants, AutoCAD Designers, Marketing Assistants, and AI-Powered Cold Callers. Expert remote talent, global reach, unbeatable value.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold h-13 px-8 rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105 text-base"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary/5 font-semibold h-13 px-8 rounded-lg transition-all duration-300 text-base"
              >
                Schedule Discovery Call
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-3 pt-2">
              {trustBadges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-full bg-white border border-gray-200 shadow-sm px-4 py-2"
                >
                  <span className="text-primary font-bold text-sm">{badge.icon}</span>
                  <span className="text-sm font-medium text-foreground">{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Professionals</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">50+</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Global Clients</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-primary">95%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Retention Rate</p>
              </div>
            </div>
          </div>

          {/* Right - Hero Image */}
          <div className="relative h-96 sm:h-[500px] lg:h-[580px]">
            <div className="relative h-full">
              <Image
                src="/hero-international-team.png"
                alt="International remote team collaboration at Vivek Startup"
                fill
                className="object-cover rounded-2xl shadow-2xl"
                priority
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 to-transparent" />

              {/* Floating card: live indicator */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div className="rounded-xl bg-white/95 backdrop-blur shadow-xl px-5 py-3.5 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['#6366f1', '#f59e0b', '#10b981'].map((color, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: color }}
                      >
                        {['P', 'R', 'A'][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">12 new placements today</p>
                    <p className="text-xs text-muted-foreground">Across 8 countries</p>
                  </div>
                </div>

                <div className="rounded-xl bg-primary text-white px-4 py-3 text-center shadow-xl ml-3 shrink-0">
                  <p className="text-xl font-bold">70%</p>
                  <p className="text-xs text-white/80">Cost Saved</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
