import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MapLegend = ({ language }) => {
  const [isOpen, setIsOpen] = useState(true);

  const translations = {
    fr: {
      title: 'Légende',
      high: 'Élevée (≥300 kPa)',
      medium: 'Moyenne (200-299 kPa)',
      low: 'Faible (<200 kPa)'
    },
    en: {
      title: 'Legend',
      high: 'High (≥300 kPa)',
      medium: 'Medium (200-299 kPa)',
      low: 'Low (<200 kPa)'
    },
    bm: {
      title: 'Kɔlɔsili',
      high: 'Ka bon (≥300 kPa)',
      medium: 'Cɛma (200-299 kPa)',
      low: 'Dɔgɔ (<200 kPa)'
    }
  };

  const t = translations[language];

  // Mobile toggle button
  if (!isOpen) {
    return (
      <Button
        variant="secondary"
        size="icon"
        onClick={() => setIsOpen(true)}
        className="absolute bottom-20 left-4 z-[400] bg-slate-900/90 text-white border border-slate-700 shadow-lg rounded-full h-10 w-10 lg:hidden"
      >
        <Info className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="absolute bottom-20 left-4 lg:bottom-4 lg:left-4 z-[400] bg-slate-900/95 backdrop-blur-sm p-4 rounded-lg shadow-xl border border-slate-700 max-w-[250px] w-full"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm">{t.title}</h3>
        <button 
          onClick={() => setIsOpen(false)}
          className="text-white/60 hover:text-white lg:hidden"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#16A085] border-2 border-white shrink-0"></div>
          <span className="text-white/80 text-xs">{t.high}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#F39C12] border-2 border-white shrink-0"></div>
          <span className="text-white/80 text-xs">{t.medium}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[#E74C3C] border-2 border-white shrink-0"></div>
          <span className="text-white/80 text-xs">{t.low}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MapLegend;