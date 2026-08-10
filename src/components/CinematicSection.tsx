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
      initial={{ opacity: 0, scale: 0.96, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1], // Apple Keynote / Awwwards smooth easeOutCubic
      }}
      className={`relative w-full h-screen min-h-screen snap-start snap-always flex flex-col justify-center items-center overflow-y-auto custom-scrollbar ${className}`}
    >
      {children}
    </motion.section>
  );
};
