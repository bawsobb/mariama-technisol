import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import proj4 from "proj4";

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function downloadBlob(content, filename, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateCSV(data) {
  if (!data || !data.length) return '';
  
  const headers = Object.keys(data[0]).join(',');
  
  const rows = data.map(obj => {
    return Object.values(obj).map(val => {
      const stringVal = String(val);
      return stringVal.includes(',') ? `"${stringVal}"` : stringVal;
    }).join(',');
  });
  
  return [headers, ...rows].join('\n');
}

export function generateGeoJSON(sites) {
  const features = sites.map(site => ({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [site.lng, site.lat] // Assumes lng/lat have been added
    },
    properties: { ...site }
  }));
  
  return JSON.stringify({
    type: 'FeatureCollection',
    features
  }, null, 2);
}

/**
 * Conversion UTM/MGRS vers Latitude/Longitude (WGS84)
 * Gère plusieurs formats :
 * - "30N 184533" (format standard UTM)
 * - "29P 253450" (avec bande de latitude)
 * - "30 N : 184533" (avec espaces et deux-points)
 * - "184533" (numérique seul, zone par défaut 30)
 */
export function convertUtmToLatLng(coordX, northing) {
  // Validation des entrées
  if (!coordX || coordX === '' || northing === undefined || northing === null || northing === 0) {
    // Ne pas logger si les coordonnées sont simplement vides (évite le spam)
    return null;
  }
  
  // Convertir coordX en string si nécessaire
  const coordXStr = String(coordX).trim();
  
  // Validation du northing
  const northingNum = typeof northing === 'number' ? northing : parseFloat(northing);
  if (isNaN(northingNum) || northingNum <= 0) {
    console.error(`Northing invalide: ${northing}`);
    return null;
  }

  // Patterns pour différents formats UTM/MGRS
  const patterns = [
    // Format: "30N 184533" ou "30 N 184533"
    /^(\d{2})\s*([A-Z])\s*:?\s*(\d+)$/i,
    // Format: "30N184533" (sans espace)
    /^(\d{2})([A-Z])(\d+)$/i,
    // Format: "30 184533" (sans bande de latitude)
    /^(\d{2})\s*:?\s*(\d+)$/,
    // Format numérique seul
    /^(\d+)$/,
  ];

  let zoneNumber = null;
  let easting = null;
  let band = null;

  for (const pattern of patterns) {
    const match = coordXStr.match(pattern);
    if (match) {
      if (match.length === 4) {
        // Format avec bande: "30N 184533"
        zoneNumber = parseInt(match[1], 10);
        band = match[2].toUpperCase();
        easting = parseInt(match[3], 10);
      } else if (match.length === 3) {
        // Format sans bande: "30 184533"
        zoneNumber = parseInt(match[1], 10);
        easting = parseInt(match[2], 10);
      } else if (match.length === 2) {
        // Format numérique seul
        easting = parseInt(match[1], 10);
        // Zone par défaut pour le Mali (zone 30)
        zoneNumber = 30;
      }
      break;
    }
  }

  // Si aucun pattern ne correspond, essayer de parser comme nombre
  if (zoneNumber === null && easting === null) {
    const numericEasting = parseFloat(coordXStr);
    if (!isNaN(numericEasting)) {
      easting = numericEasting;
      zoneNumber = 30; // Zone par défaut pour le Mali
      console.warn(`Format UTM non reconnu: "${coordXStr}". Utilisation de la zone 30 par défaut.`);
    } else {
      console.error(`Impossible de parser les coordonnées UTM: "${coordXStr}"`);
        return null;
    }
  }
  
  // Validation
  if (isNaN(easting) || isNaN(zoneNumber)) {
    console.error(`Valeurs UTM invalides: zone=${zoneNumber}, easting=${easting}`);
    return null;
  }

  // Validation de la zone UTM (Mali: zones 28-31)
  if (zoneNumber < 28 || zoneNumber > 31) {
    console.warn(`Zone UTM ${zoneNumber} peut être en dehors du Mali (zones attendues: 28-31)`);
  }

  return convertWithZone(easting, northingNum, zoneNumber);
}

/**
 * Convertit les coordonnées UTM vers WGS84 avec validation
 */
function convertWithZone(easting, northing, zone) {
  try {
    // Validation des valeurs
    if (easting < 0 || northing < 0) {
      console.error(`Coordonnées UTM négatives: easting=${easting}, northing=${northing}`);
      return null;
    }

    // Définition de la projection UTM
    const utmProjection = `+proj=utm +zone=${zone} +ellps=WGS84 +datum=WGS84 +units=m +no_defs`;
    const wgs84Projection = '+proj=longlat +datum=WGS84 +no_defs';
    
    // Conversion avec proj4
    const [lon, lat] = proj4(utmProjection, wgs84Projection, [easting, northing]);

    // Validation géographique pour le Mali
    // Mali approximatif: 10°N-25°N, 13°W-5°E
    const maliBounds = {
      latMin: 10,
      latMax: 25,
      lonMin: -13,
      lonMax: 5,
    };

    if (lat < maliBounds.latMin || lat > maliBounds.latMax || 
        lon < maliBounds.lonMin || lon > maliBounds.lonMax) {
      console.warn(
        `Coordonnées converties [${lat.toFixed(6)}, ${lon.toFixed(6)}] ` +
        `pour la zone ${zone} peuvent être en dehors du Mali. ` +
        `UTM: [${easting}, ${northing}]`
      );
    }

    // Validation de la plage de valeurs
    if (isNaN(lat) || isNaN(lon) || !isFinite(lat) || !isFinite(lon)) {
      console.error(`Conversion UTM échouée: valeurs NaN ou infinies`);
      return null;
    }

    return { lat, lng: lon };
  } catch(error) {
    console.error(`Erreur lors de la conversion UTM (zone ${zone}):`, error);
    return null;
  }
}