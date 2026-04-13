import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, ZoomControl, useMap } from 'react-leaflet';
import { Download, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useSitesData } from '@/hooks/useSitesData';
import { generateCSV, generateGeoJSON, downloadBlob, convertUtmToLatLng } from '@/lib/utils';
import MapLegend from '@/components/MapLegend';

const MALI_COORDINATES = [17.5707, -3.9962];

const MapController = () => {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
  }, [map]);
  return null;
};

const MapView = ({ language, filters, onSiteSelect }) => {
  const { sites: allSites, loading, error, dataSource, refresh } = useSitesData({
    autoRefresh: true,
    refreshInterval: 5 * 60 * 1000, // 5 minutes
  });
  const [sites, setSites] = useState([]);
  const { toast } = useToast();

  // Filtrer et convertir les sites
  useEffect(() => {
    if (!allSites || allSites.length === 0) {
      setSites([]);
      return;
    }
    
    const filteredAndConverted = allSites
      .map((site, index) => ({...site, rowNumber: index + 1})) // Add row number
      .filter(site => {
        const filterRegion = filters.region || '';
        const filterLithology = filters.lithology || '';
        const filterId = filters.id || '';
        const waterTableMin = filters.waterTableMin ?? 0;
        const waterTableMax = filters.waterTableMax ?? 30;

        // Filtre par ID (recherche dans ID Projet ou N_Sondage)
        if (filterId) {
          const idLower = filterId.toLowerCase();
          const projectId = String(site["ID Projet"] || '').toLowerCase();
          const sondageId = String(site["N_Sondage"] || '').toLowerCase();
          if (!projectId.includes(idLower) && !sondageId.includes(idLower)) {
            return false;
          }
        }

        if (filterRegion && site["Zone"] !== filterRegion) return false;
        if (filterLithology && site["Lithologie"] !== filterLithology) return false;
        // Gérer la nappe phréatique (peut être un nombre ou "NEANT")
        const waterTableValue = typeof site["Nappe phréatique (m)"] === 'number' 
          ? site["Nappe phréatique (m)"] 
          : (site["Nappe phréatique (m)"] === 'NEANT' || site["Nappe phréatique (m)"] === '' ? 0 : parseFloat(site["Nappe phréatique (m)"]) || 0);
        if (waterTableValue < waterTableMin || waterTableValue > waterTableMax) return false;
        
        return true;
      })
      .map(site => {
        const coords = convertUtmToLatLng(site["Coordonnées X (UTM/MGRS Est)"], site["Coordonnées Y (UTM/MGRS Nord)"]);
        if (coords) {
          return { ...site, lat: coords.lat, lng: coords.lng };
        }
        console.warn(`Impossible de convertir les coordonnées pour le site ${site["ID Projet"]}`);
        return null;
      })
      .filter(site => site !== null); // Remove sites that failed conversion

    setSites(filteredAndConverted);
  }, [allSites, filters]);

  const handleExport = (format) => {
    try {
      if (sites.length === 0) {
        toast({ title: "Aucune donnée", description: "Aucun site à exporter.", variant: "destructive" });
        return;
      }
      const dateStr = new Date().toISOString().split('T')[0];
      
      if (format === 'CSV') {
        const csvContent = generateCSV(sites);
        downloadBlob(csvContent, `technisol_data_${dateStr}.csv`, 'text/csv;charset=utf-8;');
        toast({ title: "Export CSV réussi", description: `${sites.length} sites exportés.` });
      } else if (format === 'GeoJSON') {
        const geoJsonContent = generateGeoJSON(sites);
        downloadBlob(geoJsonContent, `technisol_data_${dateStr}.geojson`, 'application/geo+json');
        toast({ title: "Export GeoJSON réussi", description: `${sites.length} sites exportés.` });
      }
    } catch (error) {
      console.error("Export error:", error);
      toast({ title: "Erreur", description: "L'export a échoué", variant: "destructive" });
    }
  };

  const getBearingCapacityColor = (capacityInBars) => {
    const capacityInKPa = (capacityInBars || 0) * 100;
    if (capacityInKPa >= 300) return '#16A085'; // Green
    if (capacityInKPa >= 200) return '#F39C12'; // Gold
    return '#E74C3C'; // Red
  };

  const t = (key) => {
    const dict = {
      fr: { id: "ID", litho: "Litho", water: "Nappe", cap: "Cap.", details: "Toucher pour détails", row: "Ligne" },
      en: { id: "ID", litho: "Litho", water: "Water", cap: "Cap.", details: "Tap for details", row: "Row" },
      bm: { id: "ID", litho: "Kabakurun", water: "Ji hakɛ", cap: "Seko", details: "Digi ka kunnafoniw ye", row: "Lɔn" }
    };
    return dict[language][key] || dict['fr'][key];
  };

  const handleRefresh = () => {
    refresh();
    toast({
      title: "Actualisation",
      description: "Rechargement des données en cours...",
    });
  };

  return (
    <div className="w-full h-full relative bg-slate-800 isolate">
      <div className="absolute top-24 lg:top-4 right-4 z-[400] flex flex-col sm:flex-row gap-2 pointer-events-auto">
        <Button 
          size="sm" 
          onClick={handleRefresh} 
          disabled={loading}
          className="bg-slate-700/90 backdrop-blur hover:bg-slate-600 text-white border border-slate-600 shadow-lg"
          title="Actualiser les données"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Chargement...' : 'Actualiser'}
        </Button>
        <Button size="sm" onClick={() => handleExport('CSV')} className="bg-slate-700/90 backdrop-blur hover:bg-slate-600 text-white border border-slate-600 shadow-lg"><Download className="w-4 h-4 mr-2" />CSV</Button>
        <Button size="sm" onClick={() => handleExport('GeoJSON')} className="bg-slate-700/90 backdrop-blur hover:bg-slate-600 text-white border border-slate-600 shadow-lg"><Download className="w-4 h-4 mr-2" />GeoJSON</Button>
      </div>
      
      {error && (
        <div className="absolute top-32 lg:top-12 right-4 z-[400] bg-red-900/90 backdrop-blur text-white p-3 rounded-lg shadow-lg border border-red-700 max-w-xs text-sm">
          <strong>❌ Erreur SharePoint</strong>
          <div className="mt-2 text-xs text-red-200">
            {error}
          </div>
          <div className="mt-2 text-xs text-red-300">
            Vérifiez que le serveur proxy est démarré (port 3001)
          </div>
        </div>
      )}
      
      {!error && !loading && dataSource && (
        <div className="absolute top-32 lg:top-12 right-4 z-[400] bg-green-900/90 backdrop-blur text-white p-3 rounded-lg shadow-lg border border-green-700 max-w-xs text-sm">
          <strong>✅ Données SharePoint</strong>
          <div className="mt-1 text-xs text-green-200">
            {sites.length} sites chargés depuis {dataSource}
          </div>
        </div>
      )}

      <MapLegend language={language} />

      <MapContainer center={MALI_COORDINATES} zoom={6} scrollWheelZoom={true} zoomControl={false} className="w-full h-full z-0" style={{ background: '#1e293b' }}>
        <MapController />
        <ZoomControl position="bottomright" />
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {sites.map((site) => (
          <CircleMarker
            key={`${site["ID Projet"]}-${site["N_Sondage"]}-${site.rowNumber}`}
            center={[site.lat, site.lng]}
            pathOptions={{ fillColor: getBearingCapacityColor(site["Capacité portante (bars)"]), color: 'white', weight: 2, opacity: 1, fillOpacity: 0.8 }}
            radius={10}
            eventHandlers={{ click: () => onSiteSelect(site) }}
          >
            <Tooltip direction="top" offset={[0, -10]} opacity={1}>
              <div className="text-sm font-sans min-w-[280px] max-w-xs">
                <div className="font-bold text-slate-800 mb-2 border-b pb-1">
                  {site["ID Projet"]} / {site["N_Sondage"]}
                </div>
                <div className="space-y-1 text-slate-600">
                  <DetailRow tooltip label={t('row')} value={site.rowNumber} />
                  <DetailRow tooltip label="Zone" value={site["Zone"]} />
                  <DetailRow tooltip label={t('litho')} value={site["Lithologie"]} />
                  <DetailRow tooltip label={t('water')} value={`${site["Nappe phréatique (m)"]}m`} />
                  <DetailRow tooltip label={t('cap')} value={`${site["Capacité portante (bars)"]} bar`} />
                  <DetailRow tooltip label="X" value={site["Coordonnées X (UTM/MGRS Est)"]} />
                  <DetailRow tooltip label="Y" value={site["Coordonnées Y (UTM/MGRS Nord)"]} />
                  <DetailRow tooltip label="Date" value={site["Date d'étude"]} />
                </div>
                <div className="mt-2 text-xs text-slate-400 italic text-center">
                  {t('details')}
                </div>
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
      
      <style>{`
        .leaflet-tooltip { background-color: rgba(255, 255, 255, 0.95); border: 1px solid #cbd5e1; border-radius: 0.5rem; padding: 0.75rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
        .leaflet-bottom .leaflet-control { margin-bottom: 80px; }
        @media (min-width: 1024px) { .leaflet-bottom .leaflet-control { margin-bottom: 20px; } }
        .leaflet-tile-container img { filter: brightness(0.9); }
      `}</style>
    </div>
  );
};

const DetailRow = ({ label, value, tooltip }) => (
  <div className={`flex justify-between ${tooltip ? 'items-center' : 'items-start'}`}>
    <span className="font-semibold mr-2">{label}:</span> 
    <span className="text-right truncate">{value}</span>
  </div>
);

export default MapView;