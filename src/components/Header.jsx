import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSelector from '@/components/LanguageSelector';
import { useToast } from '@/components/ui/use-toast';

const translations = {
  fr: {
    home: 'Accueil',
    map: 'Carte',
    about: 'À propos',
    contact: 'Contact'
  },
  en: {
    home: 'Home',
    map: 'Map',
    about: 'About',
    contact: 'Contact'
  },
  bm: {
    home: 'Sɔgɔ',
    map: 'Map',
    about: 'Kɔnɔ',
    contact: 'Kuma'
  }
};

const Header = ({ language, setLanguage, onNavigate, currentPage, onAdminClick, isAdmin }) => {
  const { toast } = useToast();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];

  const handleMenuClick = () => {
    toast({
      title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
      description: "Vous pouvez la demander dans votre prochain message! 🚀"
    });
    setIsMobileMenuOpen(false);
  };

  const handleNavigate = (page) => {
    if (currentPage !== page) {
      onNavigate();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="absolute top-0 left-0 right-0 z-[500] bg-transparent pointer-events-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8 pointer-events-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer z-50"
              onClick={() => handleNavigate('home')}
            >
              <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-[#F39C12]">Tech</span>
                <span>nisol</span>
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 pointer-events-auto">
              <button
                onClick={() => handleNavigate('home')}
                className={`text-sm font-medium transition-colors hover:text-[#F39C12] ${
                  currentPage === 'home' ? 'text-[#F39C12]' : 'text-white/90'
                }`}
              >
                {t.home}
              </button>
              <button
                onClick={() => handleNavigate('map')}
                className={`text-sm font-medium transition-colors hover:text-[#F39C12] ${
                  currentPage === 'map' ? 'text-[#F39C12]' : 'text-white/90'
                }`}
              >
                {t.map}
              </button>
              <button
                onClick={handleMenuClick}
                className="text-sm font-medium text-white/90 transition-colors hover:text-[#F39C12]"
              >
                {t.about}
              </button>
              <button
                onClick={handleMenuClick}
                className="text-sm font-medium text-white/90 transition-colors hover:text-[#F39C12]"
              >
                {t.contact}
              </button>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4 z-50 pointer-events-auto">
            {currentPage === 'map' && onAdminClick && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onAdminClick}
                className="hidden sm:flex text-white hover:text-[#F39C12] hover:bg-white/10"
              >
                <Shield className={`w-5 h-5 ${isAdmin ? 'text-[#F39C12]' : ''}`} />
              </Button>
            )}
            
            <div className="hidden sm:block">
              <LanguageSelector language={language} setLanguage={setLanguage} />
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-[#F39C12] hover:bg-white/10"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-slate-900/95 backdrop-blur-lg p-6 pt-20 shadow-xl md:hidden border-b border-slate-700 z-40 pointer-events-auto"
          >
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => handleNavigate('home')}
                className={`text-lg font-medium text-left p-2 rounded-md transition-colors ${
                  currentPage === 'home' ? 'text-[#F39C12] bg-white/5' : 'text-white'
                }`}
              >
                {t.home}
              </button>
              <button
                onClick={() => handleNavigate('map')}
                className={`text-lg font-medium text-left p-2 rounded-md transition-colors ${
                  currentPage === 'map' ? 'text-[#F39C12] bg-white/5' : 'text-white'
                }`}
              >
                {t.map}
              </button>
              <button
                onClick={handleMenuClick}
                className="text-lg font-medium text-white text-left p-2 hover:text-[#F39C12] transition-colors"
              >
                {t.about}
              </button>
              <button
                onClick={handleMenuClick}
                className="text-lg font-medium text-white text-left p-2 hover:text-[#F39C12] transition-colors"
              >
                {t.contact}
              </button>
              
              <div className="h-px bg-slate-700 my-2" />
              
              <div className="flex items-center justify-between p-2">
                <span className="text-white/60 text-sm">Langue</span>
                <LanguageSelector language={language} setLanguage={setLanguage} />
              </div>
              
              {currentPage === 'map' && onAdminClick && (
                <div className="flex items-center justify-between p-2">
                  <span className="text-white/60 text-sm">Admin</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onAdminClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-white hover:text-[#F39C12]"
                  >
                    <Shield className={`w-5 h-5 ${isAdmin ? 'text-[#F39C12]' : ''}`} />
                  </Button>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;