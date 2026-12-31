import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507]"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Geometric BN monogram echoing the opening mark */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.svg
                width="68"
                height="68"
                viewBox="0 0 68 68"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                initial={{ rotate: -10, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.path
                  d="M12 14L26 54L36 28L44 54L56 14"
                  stroke="#f4f3ef"
                  strokeWidth="4.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.rect
                  x="31"
                  y="11"
                  width="6"
                  height="6"
                  fill="#f4f3ef"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.3 }}
                />
              </motion.svg>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#9a9aa6]">
              <span className="h-[1px] w-6 bg-[#f4f3ef]/30" />
              <span>{PROFILE.name}</span>
              <span className="h-[1px] w-6 bg-[#f4f3ef]/30" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
