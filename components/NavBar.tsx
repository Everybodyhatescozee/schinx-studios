'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'WORK', href: '/work' },
  { label: 'ENTERTAINMENT', href: '#' },
  { label: 'ABOUT', href: '/about' },
  { label: 'FEED', href: '#' },
  { label: 'PODCAST', href: '#' },
  { label: 'CONTACT', href: '/contact' },
  { label: 'SHOP', href: '#' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-10 left-0 right-0 z-30 hidden lg:block">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex justify-end gap-6 py-6">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative text-sm font-medium uppercase tracking-wider transition-colors ${
                    active ? 'text-[var(--accent)]' : 'text-[var(--text)] hover:text-[var(--accent)]'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {active && <span className="text-[var(--accent)]">●</span>}
                    {item.label}
                  </span>
                  <motion.div
                    className="absolute -bottom-1 left-0 h-px bg-[var(--accent)]"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="fixed top-[4.5rem] right-4 z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <motion.span
          className="h-px w-6 bg-[var(--text)]"
          animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-px w-6 bg-[var(--text)]"
          animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-px w-6 bg-[var(--text)]"
          animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[var(--bg)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-8 px-4">
              {navItems.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-2 text-2xl font-medium uppercase tracking-wider ${
                        active ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {active && <span className="text-[var(--accent)]">●</span>}
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              
              {/* Status bar in mobile menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="mt-8 border-t border-[var(--border)] pt-8 text-center text-xs uppercase tracking-wider text-[var(--muted)]"
              >
                <div>CLOSED (10—6PM)</div>
                <div className="mt-2">LONDON, ENGLAND</div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
