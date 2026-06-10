'use client'

import { useState } from 'react'

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const TwitterXIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  return (
    <footer className="w-full bg-foreground text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
        {/* Main footer content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-1">
            <div>
              <h2 className="text-2xl font-bold mb-1">Vivek Startup</h2>
              <p className="text-primary/70 text-xs font-medium tracking-widest uppercase">Remote Workforce Solutions</p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Connecting businesses with skilled remote professionals worldwide. Scale faster, smarter, and more profitably.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 pt-2">
              {[
                { Icon: FacebookIcon, label: 'Facebook', href: '#' },
                { Icon: TwitterXIcon, label: 'Twitter/X', href: '#' },
                { Icon: LinkedInIcon, label: 'LinkedIn', href: '#' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/10 hover:bg-primary hover:text-white transition-all duration-200 text-white/80"
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-white/80 text-xs font-semibold mb-2 uppercase tracking-wider">Stay Updated</p>
              {subscribed ? (
                <p className="text-green-400 text-sm font-medium">✓ Subscribed! Thank you.</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    required
                    className="flex-1 rounded-lg bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-primary focus:bg-white/15 transition-all"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-primary hover:bg-primary/80 rounded-lg text-xs font-semibold transition-colors shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-base mb-6">Services</h3>
            <ul className="space-y-3">
              {['Bookkeepers', 'Tax Assistants', 'AutoCAD Designers', 'Cold Callers', 'Marketing Assistants'].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-white/65 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-base mb-6">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#' },
                { label: 'How It Works', href: '#process' },
                { label: 'Industries', href: '#industries' },
                { label: 'Pricing', href: '#contact' },
                { label: 'Careers', href: '#' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/65 hover:text-white transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white/60 transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-base mb-6">Contact</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-primary/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-white/50 text-xs mb-0.5">Email</p>
                  <a href="mailto:hello@vivekstartup.com" className="text-white hover:text-primary transition-colors text-sm font-medium">
                    hello@vivekstartup.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-primary/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="text-white/50 text-xs mb-0.5">Phone</p>
                  <a href="tel:+18001234567" className="text-white hover:text-primary transition-colors text-sm font-medium">
                    +1 (800) 123-4567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 mt-0.5 text-primary/70 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-white/50 text-xs mb-0.5">Support</p>
                  <p className="text-white text-sm font-medium">24/7 Available</p>
                </div>
              </li>
            </ul>

            {/* Trust badges */}
            <div className="mt-6 flex gap-2">
              <div className="rounded-lg bg-white/10 px-3 py-2 text-center">
                <p className="text-white font-bold text-lg">95%</p>
                <p className="text-white/60 text-xs">Satisfaction</p>
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-2 text-center">
                <p className="text-white font-bold text-lg">50+</p>
                <p className="text-white/60 text-xs">Clients</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {currentYear} Vivek Startup. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/50 hover:text-white transition-colors text-sm"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
