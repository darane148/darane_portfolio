import React from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  popup?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.42,
        delay: Math.min(delay / 1000, 0.25),
        ease: [0.25, 1, 0.5, 1], // Crisp cubic ease-out
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};


