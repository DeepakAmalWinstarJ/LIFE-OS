import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, rotate: -0.5, transition: { duration: 0.25 } } : {}}
      onClick={onClick}
      className={`neu-card p-6 ${hover ? 'neu-card-hover cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
