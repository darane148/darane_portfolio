import React from 'react';
import { motion } from 'motion/react';

interface CinematicSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export const CinematicSection: React.FC<CinematicSectionProps> = ({ id, children, className = '' }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, scale: 0.98, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1], // Apple Keynote / Awwwards smooth easeOutCubic
      }}
      className={`relative w-full min-h-screen snap-start flex flex-col justify-start items-center ${className}`}
    >
      {children}
    </motion.section>
  );
};
