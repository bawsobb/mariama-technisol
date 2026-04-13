import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

const translations = {
  fr: {
    title: "Plateforme cartographique des études géotechniques au Mali",
    subtitle: "Accédez aux données lithologiques, aux niveaux de nappe et aux capacités portantes sur une carte interactive unifiée.",
    cta: "Explorer la carte"
  },
  en: {
    title: "Geotechnical study mapping platform in Mali",
    subtitle: "Access lithological data, water table levels, and bearing capacities on a unified interactive map.",
    cta: "Explore the map"
  },
  bm: {
    title: "Mali la dɔɔnin kɔrɔ map ye",
    subtitle: "Sɔrɔ kabakurun kunnafoniw, ji hakɛw ani seko seko map kɔrɔ la.",
    cta: "Ka map kɔrɔ"
  }
};

const HeroSection = ({ language, onNavigate }) => {
  const t = translations[language];

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl mx-auto space-y-6 sm:space-y-8"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center p-2 sm:p-3 mb-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
        >
          <Map className="w-5 h-5 sm:w-6 sm:h-6 text-[#F39C12] mr-2" />
          <span className="text-xs sm:text-sm font-medium text-white/90 tracking-wide uppercase">
            Technisol Mali
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight sm:leading-tight">
          {t.title}
        </h1>
        
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-white/70 leading-relaxed px-4">
          {t.subtitle}
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pt-4 sm:pt-8"
        >
          <Button 
            onClick={onNavigate}
            className="group bg-[#16A085] hover:bg-[#148F77] text-white px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-lg shadow-[#16A085]/25 transition-all duration-300"
          >
            {t.cta}
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;