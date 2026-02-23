import Hero from '@/components/Hero';
import FeaturedProject from '@/components/FeaturedProject';

export default function Home() {
  return (
    <main className="min-h-screen pb-20 pt-16 bg-[var(--bg)] text-[var(--text)]" data-theme="dark">
      <Hero
        title="BREAKING BOUNDARIES"
        breadcrumb="HOME // SCHINX STUDIOS"
        subtitle="Bold creative agency mixing newspaper grit, grunge edge, and pop culture energy. We don't follow trends—we create them."
      />
      
      <FeaturedProject
        title="NEON RIOT"
        category="Brand Revolution"
        year="2026"
        description="An explosive rebrand for a streetwear collective that needed to make noise. We brought graffiti aesthetics, newsprint textures, and pop art sensibilities into a cohesive visual rebellion."
        tags={['Branding', 'Print', 'Digital', 'Street Art', 'Pop Culture']}
        link="/work/neon-riot"
      />

      {/* Additional content sections */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="border-t-4 border-[var(--orange)] pt-12">
          <div className="mb-12 flex items-center gap-4">
            <div className="h-6 w-6 bg-[var(--orange)]" />
            <h2 className="text-5xl font-black uppercase text-[var(--text)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
              Selected Work
            </h2>
            <div className="h-6 w-6 bg-[var(--green)]" />
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                title: 'URBAN PULSE',
                category: 'E-commerce',
                description: 'Street fashion meets digital commerce',
                color: 'orange',
              },
              {
                title: 'VOLTAGE',
                category: 'Music Label',
                description: 'Punk aesthetics for a new generation',
                color: 'green',
              },
              {
                title: 'PAPER TRAILS',
                category: 'Editorial',
                description: 'Independent magazine breaking boundaries',
                color: 'orange',
              },
              {
                title: 'GLITCH CITY',
                category: 'Entertainment',
                description: 'Gaming platform with attitude',
                color: 'green',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group relative border-4 bg-[var(--panel)] p-8 transition-all hover:translate-x-2 hover:translate-y-2"
                style={{ 
                  borderColor: item.color === 'orange' ? 'var(--orange)' : 'var(--green)',
                  boxShadow: item.color === 'orange' 
                    ? '6px 6px 0px 0px rgba(0, 235, 136, 0.3)' 
                    : '6px 6px 0px 0px rgba(255, 107, 53, 0.3)'
                }}
              >
                <div className="absolute top-2 right-2 h-4 w-4" style={{ 
                  backgroundColor: item.color === 'orange' ? 'var(--green)' : 'var(--orange)' 
                }} />
                <div className="mb-3 text-xs font-black uppercase tracking-wider" style={{ 
                  color: item.color === 'orange' ? 'var(--orange)' : 'var(--green)'
                }}>
                  ■ {item.category}
                </div>
                <h3 className="mb-3 text-3xl font-black uppercase tracking-tight text-[var(--text)] transition-colors" style={{ 
                  fontFamily: 'Impact, Arial Black, sans-serif'
                }}>
                  {item.title}
                </h3>
                <p className="font-bold text-[var(--muted)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
