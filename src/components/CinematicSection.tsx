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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1],
      }}
      className={`relative w-full min-h-screen snap-start flex flex-col justify-start items-center pb-0 ${className}`}
    >
      {children}
    </motion.section>
  );
};
