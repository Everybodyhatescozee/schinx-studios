import Hero from '@/components/Hero';
import ProjectGrid from '@/components/ProjectGrid';

const projects = [
  {
    id: 'neon-riot',
    title: 'NEON RIOT',
    category: 'Streetwear',
    year: '2026',
  },
  {
    id: 'urban-pulse',
    title: 'URBAN PULSE',
    category: 'E-commerce',
    year: '2026',
  },
  {
    id: 'voltage',
    title: 'VOLTAGE',
    category: 'Music',
    year: '2025',
  },
  {
    id: 'paper-trails',
    title: 'PAPER TRAILS',
    category: 'Editorial',
    year: '2025',
  },
  {
    id: 'glitch-city',
    title: 'GLITCH CITY',
    category: 'Gaming',
    year: '2025',
  },
  {
    id: 'rebel-press',
    title: 'REBEL PRESS',
    category: 'Publishing',
    year: '2024',
  },
  {
    id: 'street-canvas',
    title: 'STREET CANVAS',
    category: 'Art Gallery',
    year: '2024',
  },
  {
    id: 'noise-makers',
    title: 'NOISE MAKERS',
    category: 'Podcast',
    year: '2024',
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen pb-20 pt-16 bg-[var(--bg)] text-[var(--text)]" data-theme="light">
      <Hero
        title="THE PORTFOLIO"
        breadcrumb="WORK // ARCHIVE"
        subtitle="Every project is a statement. From underground movements to mainstream disruption—this is where creativity meets rebellion."
      />
      
      <ProjectGrid projects={projects} />
    </main>
  );
}
