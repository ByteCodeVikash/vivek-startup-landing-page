'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: '',
      })
    }, 3000)
  }

  return (
    <section id="contact" className="w-full bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">GET IN TOUCH</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Let&apos;s Get You Started
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Fill out the form below and our team will get back to you within 24 hours
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="text-2xl flex-shrink-0">📧</div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Email
                      </p>
                      <p className="text-foreground">hello@vivekstartup.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-2xl flex-shrink-0">📱</div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Phone
                      </p>
                      <p className="text-foreground">+1 (800) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-2xl flex-shrink-0">🌍</div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Available
                      </p>
                      <p className="text-foreground">24/7 Support</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-8 text-white" style={{ background: 'linear-gradient(135deg, oklch(0.35 0.15 264.35), oklch(0.28 0.18 264.35))' }}>
                <h4 className="font-semibold mb-2">Quick Response</h4>
                <p className="text-sm text-white/90">
                  Our team typically responds within 2 hours during business hours
                </p>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white border border-border p-8">
              {submitted ? (
                <div className="flex items-center justify-center py-12 text-center">
                  <div className="space-y-4">
                    <div className="text-5xl">✅</div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We&apos;ll get back to you soon.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Service Needed *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                    >
                      <option value="">Select a service</option>
                      <option value="bookkeepers">Bookkeepers</option>
                      <option value="tax-assistants">Tax Assistants</option>
                      <option value="autocad">AutoCAD Designers</option>
                      <option value="ai-callers">AI-Enabled Cold Callers</option>
                      <option value="marketing">Marketing Assistants</option>
                      <option value="american-callers">
                        American Accent Cold Callers
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full rounded-lg border border-border px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    We&apos;ll respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
