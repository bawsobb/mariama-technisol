import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { REAL_SITES_DATA } from '@/lib/real-data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const translations = {
  fr: {
    filters: 'Filtres',
    search: 'Rechercher par ID ou Zone',
    region: 'Zone',
    allRegions: 'Toutes les zones',
    lithology: 'Lithologie',
    allLithologies: 'Toutes',
    waterTable: 'Nappe phréatique (m)',
    reliability: 'Fiabilité',
    allReliability: 'Toutes',
    high: 'Élevée',
    medium: 'Moyenne',
    low: 'Faible'
  },
  en: {
    filters: 'Filters',
    search: 'Search by ID or Zone',
    region: 'Zone',
    allRegions: 'All zones',
    lithology: 'Lithology',
    allLithologies: 'All',
    waterTable: 'Water table (m)',
    reliability: 'Reliability',
    allReliability: 'All',
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  },
  bm: {
    filters: 'Filɛw',
    search: 'Ka ɲini ID walima Zone la',
    region: 'Zone',
    allRegions: 'Zone bɛɛ',
    lithology: 'Kabakurun',
    allLithologies: 'Bɛɛ',
    waterTable: 'Ji hakɛ (m)',
    reliability: 'Tiɲɛni',
    allReliability: 'Bɛɛ',
    high: 'Ka bon',
    medium: 'Cɛma',
    low: 'Dɔgɔ'
  }
};

// Dynamically get unique regions and lithologies from the real data
const regions = [...new Set(REAL_SITES_DATA.map(site => site["Zone"]))].sort();
const lithologies = [...new Set(REAL_SITES_DATA.map(site => site["Lithologie"]))].sort();

const FilterPanel = ({ language, filters, setFilters, onClose, isMobile, className }) => {
  const t = translations[language];

  return (
    <div className={cn("w-full lg:w-80 bg-slate-900 flex flex-col h-full", className)}>
      <div className="p-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#F39C12]" />
            <h2 className="text-xl font-bold text-white">{t.filters}</h2>
          </div>
          {isMobile && (
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white/70 hover:text-white">
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="search" className="text-white/80 text-sm mb-2 block">
              {t.search}
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                id="search"
                placeholder={t.search}
                value={filters.id || ''}
                onChange={(e) => setFilters({...filters, id: e.target.value})}
                className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-white/40"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="region" className="text-white/80 text-sm mb-2 block">
              {t.region}
            </Label>
            <Select 
              value={filters.region || "all"} 
              onValueChange={(value) => setFilters({...filters, region: value === "all" ? "" : value})}
            >
              <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                <SelectValue placeholder={t.allRegions} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 z-[600]">
                <SelectItem value="all" className="text-white hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">{t.allRegions}</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region} className="text-white hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="lithology" className="text-white/80 text-sm mb-2 block">
              {t.lithology}
            </Label>
            <Select 
              value={filters.lithology || "all"} 
              onValueChange={(value) => setFilters({...filters, lithology: value === "all" ? "" : value})}
            >
              <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                <SelectValue placeholder={t.allLithologies} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 z-[600]">
                <SelectItem value="all" className="text-white hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">{t.allLithologies}</SelectItem>
                {lithologies.map(litho => (
                  <SelectItem key={litho} value={litho} className="text-white hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
                    {litho}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white/80 text-sm mb-3 block">
              {t.waterTable}: {filters.waterTableMin}m - {filters.waterTableMax}m
            </Label>
            <Slider
              min={0}
              max={30} // Increased max range
              step={1}
              value={[filters.waterTableMin, filters.waterTableMax]}
              onValueChange={([min, max]) => setFilters({...filters, waterTableMin: min, waterTableMax: max})}
              className="mt-2"
            />
          </div>

        </div>
      </div>
      
      {isMobile && (
        <div className="p-4 border-t border-slate-700 bg-slate-900">
          <Button onClick={onClose} className="w-full bg-[#16A085] hover:bg-[#16A085]/90">
            {language === 'fr' ? 'Appliquer' : language === 'en' ? 'Apply' : 'Ka sɔrɔ'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;