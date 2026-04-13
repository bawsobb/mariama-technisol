import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';

const HomePage = ({ language, setLanguage, onNavigate }) => {
  return (
    <>
      <Helmet>
        <title>Technisol - Accueil</title>
        <meta name="description" content="Plateforme cartographique des études géotechniques au Mali. Explorez les données géotechniques interactives." />
      </Helmet>
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0F3460] via-[#16A085] to-[#0F3460]">
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-[#F39C12] rounded-full filter blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#16A085] rounded-full filter blur-3xl"
            animate={{
              x: [0, -80, 0],
              y: [0, -60, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onNavigate={onNavigate}
          currentPage="home"
        />
        
        <HeroSection 
          language={language}
          onNavigate={onNavigate}
        />
      </div>
    </>
  );
};

export default HomePage;