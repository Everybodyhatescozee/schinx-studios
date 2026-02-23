'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface FeaturedProjectProps {
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  link: string;
}

export default function FeaturedProject({
  title,
  category,
  year,
  description,
  tags,
  link,
}: FeaturedProjectProps) {
  return (
    <motion.div
      className="mx-auto mb-16 max-w-7xl px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="relative border-4 border-[var(--orange)] bg-[var(--panel)] shadow-[8px_8px_0px_0px_rgba(95,127,104,0.3)] transition-all hover:shadow-[12px_12px_0px_0px_rgba(95,127,104,0.5)]">
        {/* Title bar - newspaper style */}
        <div className="flex items-center justify-between border-b-4 border-[var(--green)] bg-[var(--bg)] px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-[var(--orange)]" />
            <div className="h-4 w-4 bg-[var(--green)]" />
            <div className="h-4 w-4 bg-[var(--highlight)]" />
          </div>
          <div className="text-xs font-black uppercase tracking-wider text-[var(--orange)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            ★ Featured Project ★
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <h2 className="mb-4 text-[var(--orange)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>{title}</h2>
          
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm font-black uppercase tracking-wider">
            <span className="bg-[var(--orange)] px-3 py-1 text-[var(--bg)]">{category}</span>
            <span className="text-[var(--green)]">◆</span>
            <span className="bg-[var(--green)] px-3 py-1 text-[var(--bg)]">{year}</span>
          </div>

          <p className="mb-8 max-w-2xl border-l-4 border-[var(--green)] pl-4 text-lg font-medium leading-relaxed text-[var(--text)]">
            {description}
          </p>

          {/* Tags */}
          <div className="mb-8 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={tag}
                className="border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text)] transition-all hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-[var(--bg)]"
                style={{ 
                  transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <Link
            href={link}
            className="group inline-flex items-center gap-2 border-4 border-[var(--green)] bg-[var(--green)] px-6 py-3 text-sm font-black uppercase tracking-wider text-[var(--bg)] transition-all hover:bg-transparent hover:text-[var(--green)]"
          >
            View Case Study
            <motion.span
              className="inline-block text-xl"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
