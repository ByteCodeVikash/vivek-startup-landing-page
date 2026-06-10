import Header from '@/components/sections/header'
import Hero from '@/components/sections/hero'
import ClientLogos from '@/components/sections/client-logos'
import WhyChoose from '@/components/sections/why-choose'
import Services from '@/components/sections/services'
import Benefits from '@/components/sections/benefits'
import Team from '@/components/sections/team'
import HowItWorks from '@/components/sections/how-it-works'
import Stats from '@/components/sections/stats'
import CaseStudies from '@/components/sections/case-studies'
import Industries from '@/components/sections/industries'
import Testimonials from '@/components/sections/testimonials'
import FAQ from '@/components/sections/faq'
import Contact from '@/components/sections/contact'
import FinalCTA from '@/components/sections/final-cta'
import Footer from '@/components/sections/footer'

export default function Page() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <ClientLogos />
      <WhyChoose />
      <Services />
      <Benefits />
      <Team />
      <HowItWorks />
      <Stats />
      <CaseStudies />
      <Industries />
      <Testimonials />
      <FAQ />
      <Contact />
      <FinalCTA />
      <Footer />
    </main>
  )
}
