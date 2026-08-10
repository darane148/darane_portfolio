import React from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  popup?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '', popup = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: popup ? 38 : 20, scale: popup ? 0.88 : 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: delay / 1000,
        type: 'spring',
        stiffness: 240,
        damping: 18,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

