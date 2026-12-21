import { motion, useReducedMotion } from 'motion/react';

import { colors } from '../../lib/theme/tokens';

/** The tutor's face: the same abstract orb the speaking partners have, in the AI colour. */
export function TutorOrb({ size, working = false }: { size: number; working?: boolean }) {
  const still = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      animate={working && !still ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={working ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
      className="shrink-0 rounded-full"
      style={{
        width: size, height: size,
        background: `radial-gradient(circle at 35% 35%, ${colors.semantic.ai}, ${colors.background.base} 130%)`,
        boxShadow: `0 0 ${size / 2}px ${colors.semantic.ai}30`,
      }}
    />
  );
}
