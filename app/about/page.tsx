import Hero from '@/components/Hero';

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-20 pt-16 bg-[var(--bg)] text-[var(--text)]" data-theme="dark">
      <Hero
        title="WHO WE ARE"
        breadcrumb="ABOUT // THE CREW"
        subtitle="We're the misfits, the rebels, the ones who color outside the lines. Mixing newspaper grit, grunge textures, and pop culture energy into something unforgettable."
      />

      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Philosophy */}
          <div className="border-4 border-[var(--orange)] bg-[var(--panel)] p-8 shadow-[8px_8px_0px_0px_rgba(95,127,104,0.3)] md:p-12">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-4 w-4 bg-[var(--orange)]" />
              <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]">
                Philosophy
              </div>
            </div>
            <h3 className="mb-6 text-4xl font-black uppercase text-[var(--text)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
              CHAOS MEETS CRAFT
            </h3>
            <div className="space-y-4 border-l-4 border-[var(--green)] pl-6">
              <p className="text-lg font-bold leading-relaxed text-[var(--text)]">
                We don't believe in playing it safe. Every brand has a story that deserves to be LOUD, BOLD, and UNAPOLOGETIC.
              </p>
              <p className="text-lg font-medium leading-relaxed text-[var(--muted)]">
                Our work combines street aesthetics, editorial design sensibilities, and pop culture references to create visual experiences that demand attention and refuse to be ignored.
              </p>
            </div>
          </div>

          {/* Expertise */}
          <div className="border-4 border-[var(--green)] bg-[var(--panel)] p-8 shadow-[8px_8px_0px_0px_rgba(198,90,30,0.3)] md:p-12">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-4 w-4 bg-[var(--green)]" />
              <div className="text-xs font-black uppercase tracking-wider text-[var(--green)]">
                Expertise
              </div>
            </div>
            <h3 className="mb-6 text-4xl font-black uppercase text-[var(--text)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
              WHAT WE DO
            </h3>
            <ul className="space-y-4">
              {[
                'Brand Rebellion',
                'Visual Disruption',
                'Digital Experiences',
                'Print & Editorial',
                'Art Direction',
                'Cultural Movements',
              ].map((service, index) => (
                <li
                  key={service}
                  className="flex items-center gap-3 border-b-2 border-[var(--border)] pb-3 text-lg font-bold"
                >
                  <span className="text-2xl" style={{ color: index % 2 === 0 ? 'var(--orange)' : 'var(--green)' }}>◆</span>
                  <span className="text-[var(--text)]">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-16 border-4 border-[var(--highlight)] bg-[var(--panel)] p-8 shadow-[10px_10px_0px_0px_rgba(198,90,30,0.2)] md:p-12">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-6 w-6 bg-[var(--orange)]" />
            <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]">
              The Team
            </div>
            <div className="h-6 w-6 bg-[var(--green)]" />
          </div>
          <h3 className="mb-8 text-5xl font-black uppercase text-[var(--text)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            THE CREATIVES
          </h3>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: 'ZARA KNIGHT',
                role: 'Creative Chaos Director',
                bio: 'Ex-street artist turned brand revolutionary.',
                color: 'orange',
              },
              {
                name: 'MALIK REED',
                role: 'Visual Architect',
                bio: 'Code meets culture. Building digital rebellions.',
                color: 'green',
              },
              {
                name: 'PHOENIX RIVERS',
                role: 'Strategy Disruptor',
                bio: 'Translating raw ideas into cultural movements.',
                color: 'orange',
              },
            ].map((member) => (
              <div key={member.name} className="relative border-l-4 bg-[var(--bg)] p-4" style={{ 
                borderColor: member.color === 'orange' ? 'var(--orange)' : 'var(--green)'
              }}>
                <div className="absolute top-0 right-0 h-3 w-3" style={{ 
                  backgroundColor: member.color === 'orange' ? 'var(--green)' : 'var(--orange)'
                }} />
                <div className="mb-2 text-xl font-black uppercase tracking-tight text-[var(--text)]" style={{ 
                  fontFamily: 'Impact, Arial Black, sans-serif'
                }}>
                  {member.name}
                </div>
                <div className="mb-3 text-xs font-black uppercase tracking-wider" style={{ 
                  color: member.color === 'orange' ? 'var(--orange)' : 'var(--green)'
                }}>
                  {member.role}
                </div>
                <p className="font-bold text-[var(--muted)]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { label: 'Projects', value: '89', color: 'orange' },
            { label: 'Rebels', value: '12', color: 'green' },
            { label: 'Disruptions', value: '47', color: 'orange' },
            { label: 'Years', value: '3', color: 'green' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="relative border-4 bg-[var(--panel)] p-6 text-center transition-transform hover:scale-105"
              style={{ 
                borderColor: stat.color === 'orange' ? 'var(--orange)' : 'var(--green)',
                boxShadow: `4px 4px 0px 0px ${stat.color === 'orange' ? 'rgba(0, 235, 136, 0.3)' : 'rgba(255, 107, 53, 0.3)'}`
              }}
            >
              <div className="absolute top-2 right-2 h-3 w-3" style={{ 
                backgroundColor: stat.color === 'orange' ? 'var(--green)' : 'var(--orange)'
              }} />
              <div className="mb-2 text-6xl font-black" style={{ 
                fontFamily: 'Impact, Arial Black, sans-serif',
                color: stat.color === 'orange' ? 'var(--orange)' : 'var(--green)'
              }}>
                {stat.value}
              </div>
              <div className="text-sm font-black uppercase tracking-wider text-[var(--text)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
