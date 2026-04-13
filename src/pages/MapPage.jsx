import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import MapView from '@/components/MapView';
import FilterPanel from '@/components/FilterPanel';
import SiteDetailsPanel from '@/components/SiteDetailsPanel';
import AdminLogin from '@/components/AdminLogin';

const MapPage = ({ language, setLanguage, onNavigate }) => {
  const [selectedSite, setSelectedSite] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    id: '', // Recherche par ID Projet ou N_Sondage
    region: '', // Corresponds to 'Zone' in new data
    lithology: '',
    waterTableMin: 0,
    waterTableMax: 30, // Updated max range
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  return (
    <>
      <Helmet>
        <title>Technisol - Carte Interactive</title>
        <meta name="description" content="Explorez la carte interactive des études géotechniques au Mali avec des données détaillées sur la lithologie, la nappe phréatique et la capacité portante." />
      </Helmet>
      <div className="h-screen w-screen bg-slate-900 overflow-hidden flex flex-col">
        <Header 
          language={language} 
          setLanguage={setLanguage}
          onNavigate={onNavigate}
          currentPage="map"
          onAdminClick={() => setShowAdminLogin(true)}
          isAdmin={isAdmin}
        />
        
        <div className="flex-1 relative flex overflow-hidden w-full h-full">
          <div className="hidden lg:block h-full z-10 w-80 shrink-0">
            <FilterPanel 
              language={language}
              filters={filters}
              setFilters={setFilters}
              className="h-full border-r border-slate-700"
            />
          </div>

          <div className="lg:hidden absolute top-24 left-4 z-[400]">
            <Button
              onClick={() => setShowMobileFilters(true)}
              className="bg-slate-900/90 backdrop-blur border border-slate-700 shadow-lg"
              size="sm"
            >
              <Filter className="w-4 h-4 mr-2 text-[#F39C12]" />
              {language === 'fr' ? 'Filtres' : language === 'en' ? 'Filters' : 'Filɛw'}
            </Button>
          </div>

          {showMobileFilters && (
            <div className="fixed inset-0 z-[500] lg:hidden">
              <div 
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setShowMobileFilters(false)}
              />
              <div className="absolute inset-y-0 left-0 w-4/5 max-w-xs bg-slate-900 shadow-2xl animate-in slide-in-from-left duration-300">
                <FilterPanel 
                  language={language}
                  filters={filters}
                  setFilters={setFilters}
                  onClose={() => setShowMobileFilters(false)}
                  isMobile={true}
                />
              </div>
            </div>
          )}
          
          <div className="flex-1 relative w-full h-full min-h-0">
            <MapView 
              language={language}
              filters={filters}
              onSiteSelect={setSelectedSite}
            />
          </div>

          {selectedSite && (
            <SiteDetailsPanel 
              language={language}
              site={selectedSite}
              onClose={() => setSelectedSite(null)}
            />
          )}
        </div>

        {showAdminLogin && (
          <AdminLogin
            language={language}
            onClose={() => setShowAdminLogin(false)}
            onLogin={() => {
              setIsAdmin(true);
              setShowAdminLogin(false);
            }}
          />
        )}
      </div>
    </>
  );
};

export default MapPage;