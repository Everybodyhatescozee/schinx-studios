'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function ScrollIndicator() {
  const pathname = usePathname();
  const isFirstPage = pathname === '/';
  const isLastPage = pathname === '/contact';

  return (
    <motion.div
      className="fixed bottom-24 left-1/2 z-30 -translate-x-1/2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
    >
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)] opacity-60">
          {!isLastPage && !isFirstPage && 'Scroll to navigate'}
          {isFirstPage && 'Scroll down to explore'}
          {isLastPage && 'Scroll up to return'}
        </p>
      </div>
    </motion.div>
  );
}
