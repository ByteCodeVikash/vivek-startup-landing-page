'use client'

import Image from 'next/image'

export default function Team() {
  const team = [
    {
      name: 'Priya Sharma',
      role: 'Lead Bookkeeper',
      experience: '8+ years',
      expertise: ['QuickBooks', 'GST', 'Auditing'],
      image: '/team-member-1.png',
    },
    {
      name: 'Raj Patel',
      role: 'Senior Tax Assistant',
      experience: '7+ years',
      expertise: ['Tax Planning', '1040', 'S-Corp'],
      image: '/team-member-2.png',
    },
    {
      name: 'Aisha Khan',
      role: 'AutoCAD Specialist',
      experience: '6+ years',
      expertise: ['Revit', 'BIM', '3D Design'],
      image: '/team-member-1.png',
    },
    {
      name: 'Marcus Chen',
      role: 'AI Solutions Lead',
      experience: '5+ years',
      expertise: ['AI Calling', 'CRM', 'Analytics'],
      image: '/team-member-2.png',
    },
    {
      name: 'Sofia Rodriguez',
      role: 'Marketing Expert',
      experience: '6+ years',
      expertise: ['Content', 'SEO', 'Campaigns'],
      image: '/team-member-1.png',
    },
    {
      name: 'James Wilson',
      role: 'Sales Coach',
      experience: '9+ years',
      expertise: ['Cold Calling', 'B2B Sales', 'Training'],
      image: '/team-member-2.png',
    },
  ]

  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary mb-3">OUR TALENT</p>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl mb-4">
            Meet The Team Behind Your Success
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-3xl mx-auto">
            Vetted professionals with years of expertise, ready to transform your business operations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Experience Badge */}
                <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold">
                  {member.experience}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm">{member.role}</p>
                </div>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, i) => (
                    <span
                      key={i}
                      className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="w-full py-2.5 px-4 border-2 border-primary text-primary hover:bg-primary/5 font-semibold rounded-lg transition-all duration-300">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
