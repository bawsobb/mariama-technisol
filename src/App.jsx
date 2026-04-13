import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import HomePage from '@/pages/HomePage';
import MapPage from '@/pages/MapPage';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState('fr');

  return (
    <>
      <Helmet>
        <title>Technisol - Plateforme Cartographique Géotechnique Mali</title>
        <meta name="description" content="Plateforme cartographique des études géotechniques au Mali. Accédez aux données géotechniques et explorez les études sur une carte interactive." />
      </Helmet>
      <div className="min-h-screen bg-slate-900">
        {currentPage === 'home' && (
          <HomePage 
            language={language} 
            setLanguage={setLanguage}
            onNavigate={() => setCurrentPage('map')}
          />
        )}
        {currentPage === 'map' && (
          <MapPage 
            language={language}
            setLanguage={setLanguage}
            onNavigate={() => setCurrentPage('home')}
          />
        )}
        <Toaster />
      </div>
    </>
  );
}

export default App;