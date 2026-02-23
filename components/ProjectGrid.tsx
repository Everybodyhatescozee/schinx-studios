'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  thumbnail?: string;
}

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const colors = ['var(--orange)', 'var(--green)', 'var(--highlight)'];
  
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/work/${project.id}`}>
              <motion.div
                className="group relative h-full border-4 bg-[var(--panel)] transition-all"
                style={{ 
                  borderColor: colors[index % 3],
                  boxShadow: `6px 6px 0px 0px ${colors[(index + 1) % 3]}40`
                }}
                whileHover={{ 
                  y: -8, 
                  rotate: 0,
                  boxShadow: `10px 10px 0px 0px ${colors[(index + 1) % 3]}60`
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Thumbnail area */}
                <div className="relative aspect-[4/3] overflow-hidden border-b-4 bg-[var(--bg)]" style={{ borderColor: colors[(index + 1) % 3] }}>
                  <div className="flex h-full items-center justify-center text-8xl font-black" style={{ 
                    fontFamily: 'Impact, Arial Black, sans-serif',
                    color: colors[index % 3],
                    textShadow: `3px 3px 0px ${colors[(index + 1) % 3]}`
                  }}>
                    {project.title.charAt(0)}
                  </div>
                  {/* Halftone effect on hover */}
                  <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-30 halftone" />
                </div>

                {/* Project info */}
                <div className="p-6">
                  <h3 className="mb-3 text-2xl font-black uppercase tracking-tight transition-colors" 
                      style={{ 
                        fontFamily: 'Impact, Arial Black, sans-serif',
                        color: colors[index % 3]
                      }}>
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="bg-[var(--orange)] px-2 py-1 text-[var(--bg)]">{project.category}</span>
                    <span style={{ color: colors[(index + 1) % 3] }}>◆</span>
                    <span className="text-[var(--text)]">{project.year}</span>
                  </div>

                  {/* Hover indicator */}
                  <motion.div
                    className="mt-4 flex items-center gap-2 text-sm font-black uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: colors[(index + 1) % 3] }}
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    View Project →
                  </motion.div>
                </div>

                {/* Corner accent */}
                <motion.div
                  className="absolute top-0 right-0 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: colors[(index + 2) % 3] }}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
