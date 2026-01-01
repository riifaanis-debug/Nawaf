
import React from 'react';

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl border border-gold/30 p-4 md:p-6 mb-5 shadow-xl shadow-black/5 transition-all hover:shadow-2xl hover:shadow-black/10 ${className}`}>
      {children}
    </div>
  );
};

export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-lg md:text-xl font-black text-brand mb-4 mt-8 pr-2 border-r-4 border-gold text-right">
    {children}
  </h2>
);
