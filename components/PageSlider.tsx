'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

interface Page {
  path: string;
  index: number;
}

const pages: Page[] = [
  { path: '/', index: 0 },
  { path: '/work', index: 1 },
  { path: '/about', index: 2 },
  { path: '/contact', index: 3 },
];

interface PageSliderProps {
  children: React.ReactNode;
}

export default function PageSlider({ children }: PageSliderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const lastTransitionTime = useRef(0);
  const accumulatedDelta = useRef(0);

  // Update current index when pathname changes
  useEffect(() => {
    const currentPage = pages.find(p => p.path === pathname);
    if (currentPage !== undefined) {
      setCurrentIndex(currentPage.index);
    }
  }, [pathname]);

  const navigateToPage = useCallback((targetIndex: number) => {
    if (isTransitioning || targetIndex < 0 || targetIndex >= pages.length) return;
    if (targetIndex === currentIndex) return;
    
    const navDirection = targetIndex > currentIndex ? 1 : -1;
    setIsTransitioning(true);
    setDirection(navDirection);
    
    // Smooth route change
    router.push(pages[targetIndex].path);
    
    // Reset scroll position of the new page after render
    requestAnimationFrame(() => {
      const scrollableElement = document.querySelector('main');
      if (scrollableElement) {
        scrollableElement.scrollTop = 0;
      }
    });
    
    // Reset after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
      accumulatedDelta.current = 0;
    }, 850);
  }, [currentIndex, isTransitioning, router]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning) {
        return;
      }

      // Check if we're at scroll boundaries
      const scrollableElement = document.querySelector('main');
      if (!scrollableElement) return;

      const atTop = scrollableElement.scrollTop <= 1;
      const atBottom = scrollableElement.scrollTop + scrollableElement.clientHeight >= scrollableElement.scrollHeight - 1;
      
      const now = Date.now();
      
      // Only accumulate delta when at boundaries
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;
      
      if ((scrollingDown && atBottom) || (scrollingUp && atTop)) {
        accumulatedDelta.current += e.deltaY;
      } else {
        // Reset if scrolling within page
        accumulatedDelta.current = 0;
        return;
      }
      
      // Require scroll momentum to trigger transition
      const threshold = 100;
      
      // Check if enough time has passed since last transition
      if (now - lastTransitionTime.current < 600) {
        return;
      }
      
      // Scrolling down at bottom
      if (accumulatedDelta.current > threshold && atBottom) {
        if (currentIndex < pages.length - 1) {
          e.preventDefault();
          lastTransitionTime.current = now;
          navigateToPage(currentIndex + 1);
        }
        accumulatedDelta.current = 0;
      }
      // Scrolling up at top
      else if (accumulatedDelta.current < -threshold && atTop) {
        if (currentIndex > 0) {
          e.preventDefault();
          lastTransitionTime.current = now;
          navigateToPage(currentIndex - 1);
        }
        accumulatedDelta.current = 0;
      }
    };

    // Reset accumulated delta periodically
    const resetInterval = setInterval(() => {
      if (!isTransitioning && Math.abs(accumulatedDelta.current) < 30) {
        accumulatedDelta.current = 0;
      }
    }, 150);

    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      clearInterval(resetInterval);
    };
  }, [currentIndex, isTransitioning, navigateToPage]);

  const slideVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? '100%' : '-100%',
      rotateZ: direction > 0 ? 8 : -8,
      scale: 0.9,
    }),
    center: {
      y: '0%',
      rotateZ: 0,
      scale: 1,
    },
    exit: (direction: number) => ({
      y: direction > 0 ? '-100%' : '100%',
      rotateZ: direction > 0 ? -8 : 8,
      scale: 0.9,
    }),
  };

  return (
    <AnimatePresence initial={false} custom={direction} mode="wait">
      <motion.div
        key={pathname}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          y: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
          rotateZ: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
          scale: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
        }}
        style={{ 
          width: '100%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d',
          transformOrigin: 'center center',
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
