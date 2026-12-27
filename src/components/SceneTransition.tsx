import { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SceneTransitionProps {
  sceneKey: string;
  children: ReactNode;
}

export function SceneTransition({ sceneKey, children }: SceneTransitionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sceneKey}
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
        transition={{
          duration: reducedMotion ? 0.05 : 0.26,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
