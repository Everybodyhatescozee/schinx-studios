'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const pages = [
  { path: '/', label: 'HOME', index: 1 },
  { path: '/work', label: 'WORK', index: 2 },
  { path: '/about', label: 'ABOUT', index: 3 },
  { path: '/contact', label: 'CONTACT', index: 4 },
];

export default function PageCounter() {
  const pathname = usePathname();
  const currentPage = pages.find(p => p.path === pathname);

  return (
    <motion.div
      className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="flex flex-col gap-2">
        {pages.map((page) => (
          <div
            key={page.path}
            className="flex items-center gap-3"
          >
            <motion.div
              className={`h-1 transition-all ${
                page.path === pathname
                  ? 'w-12 bg-[var(--orange)]'
                  : 'w-6 bg-[var(--border)]'
              }`}
              initial={{ width: page.path === pathname ? 48 : 24 }}
              animate={{ width: page.path === pathname ? 48 : 24 }}
              transition={{ duration: 0.3 }}
            />
            {page.path === pathname && (
              <motion.div
                className="text-xs font-black uppercase tracking-wider text-[var(--orange)]"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {page.label}
              </motion.div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 text-center">
        <div className="text-2xl font-black text-[var(--orange)]" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
          {currentPage?.index || 1}
        </div>
        <div className="text-xs font-bold text-[var(--muted)]">
          / {pages.length}
        </div>
      </div>
    </motion.div>
  );
}
