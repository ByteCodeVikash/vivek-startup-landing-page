'use client'

export default function FinalCTA() {
  return (
    <section className="relative text-white py-20 sm:py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, oklch(0.35 0.15 264.35), oklch(0.28 0.18 264.35))' }}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <h2 className="text-balance text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Ready to Build Your Remote Team?
        </h2>
        <p className="text-balance text-lg sm:text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
          Book a free consultation with our team and discover how Vivek Startup can help you scale faster, smarter, and more profitably.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white hover:bg-gray-100 text-primary font-bold py-3.5 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-lg">
            Schedule a Call
          </button>
          <button className="border-2 border-white hover:bg-white/10 text-white font-bold py-3.5 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg">
            Contact Us
          </button>
        </div>

        {/* Trust line */}
        <p className="mt-12 text-blue-100 text-sm">
          Join 50+ global companies already scaling with Vivek Startup
        </p>
      </div>
    </section>
  )
}
