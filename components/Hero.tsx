'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface HeroProps {
  title: string;
  breadcrumb?: string;
  subtitle?: string;
}

export default function Hero({ title, breadcrumb, subtitle }: HeroProps) {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingSpeed = 80; // milliseconds per character
    
    const typeNextChar = () => {
      if (currentIndex < title.length) {
        setDisplayedTitle(title.substring(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeNextChar, typingSpeed);
      } else {
        // Blink cursor a few times then hide it
        setTimeout(() => setShowCursor(false), 1500);
      }
    };

    // Start typing after a brief delay
    const startDelay = setTimeout(() => {
      typeNextChar();
    }, 300);

    return () => {
      clearTimeout(startDelay);
    };
  }, [title]);

  // Cursor blink effect
  useEffect(() => {
    if (!showCursor) return;
    
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, [showCursor]);

  return (
    <motion.div
      className="mx-auto max-w-7xl px-4 pt-24 pb-12 md:pt-32 md:pb-16 lg:pt-40 lg:pb-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {breadcrumb && (
        <motion.div 
          className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <span className="text-[var(--orange)]">■</span>
          <span className="text-[var(--green)]">{breadcrumb}</span>
        </motion.div>
      )}
      <h1 
        className="mb-6 text-[var(--text)]" 
        style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}
      >
        {displayedTitle}
        {displayedTitle.length < title.length && (
          <span className="inline-block w-1 h-[0.9em] ml-1 bg-[var(--orange)] align-middle" style={{ animation: 'none' }} />
        )}
        {displayedTitle.length === title.length && showCursor && (
          <span className="inline-block w-1 h-[0.9em] ml-1 bg-[var(--orange)] align-middle" />
        )}
      </h1>
      {subtitle && (
        <motion.div 
          className="relative max-w-3xl border-l-4 border-[var(--orange)] bg-[var(--panel)] p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + (title.length * 0.08), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-lg font-bold leading-relaxed text-[var(--text)] md:text-xl">
            {subtitle}
          </p>
          <div className="absolute top-2 right-2 h-3 w-3 bg-[var(--green)]" />
        </motion.div>
      )}
    </motion.div>
  );
}
