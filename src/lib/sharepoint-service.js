/**
 * Service pour récupérer les données depuis SharePoint/OneDrive
 * Supporte plusieurs méthodes :
 * 1. Export CSV direct depuis SharePoint (si le fichier est partagé publiquement)
 * 2. Microsoft Graph API (nécessite authentification)
 * 3. Fallback sur données locales
 */

// URL du fichier SharePoint (à configurer dans les variables d'environnement)
const SHAREPOINT_URL = import.meta.env.VITE_SHAREPOINT_URL || 
  'https://technisolmali2-my.sharepoint.com/:x:/g/personal/mariambah_technisol-mali_com/IQCMszqfN-P_RI_z0U_GsgApAXeuRqdCvSY7amjARW58k4Y?rtime=nWi_lvA03kg';

// URL du proxy backend (optionnel)
const API_URL = import.meta.env.VITE_API_URL || null;

// Type de source de données (sharepoint ou google-sheets)
const DATA_SOURCE_TYPE = import.meta.env.VITE_DATA_SOURCE_TYPE || 'sharepoint';

// URL d'export CSV (convertir le lien SharePoint en export CSV)
function getSharePointExportUrl(sharePointUrl) {
  // Convertir le lien SharePoint en URL d'export CSV
  // Format: https://...sharepoint.com/:x:/g/... -> https://...sharepoint.com/:x:/r/g/...?d=...&download=1
  try {
    const url = new URL(sharePointUrl);
    // Remplacer /:x:/g/ par /:x:/r/g/ pour obtenir l'export
    const path = url.pathname.replace('/:x:/g/', '/:x:/r/g/');
    return `${url.origin}${path}?${url.searchParams.toString()}&download=1&format=csv`;
  } catch (error) {
    console.error('Erreur lors de la conversion de l\'URL SharePoint:', error);
    return null;
  }
}

/**
 * Parse un fichier CSV en tableau d'objets
 */
function parseCSV(csvText) {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length === 0) return [];

  // Détecter le séparateur (virgule ou point-virgule)
  const firstLine = lines[0];
  const separator = firstLine.includes(';') ? ';' : ',';
  
  // Parser la première ligne comme en-têtes
  const headers = firstLine.split(separator).map(h => h.trim().replace(/^"|"$/g, ''));
  
  // Parser les lignes de données
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Parser la ligne en tenant compte des guillemets
    const values = [];
    let currentValue = '';
    let inQuotes = false;
    
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === separator && !inQuotes) {
        values.push(currentValue.trim());
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue.trim()); // Dernière valeur
    
    // Créer l'objet avec les en-têtes
    const row = {};
    headers.forEach((header, index) => {
      let value = values[index] || '';
      // Nettoyer les guillemets
      value = value.replace(/^"|"$/g, '');
      // Convertir les nombres
      if (value && !isNaN(value) && value !== '') {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          row[header] = numValue;
        } else {
          row[header] = value;
        }
      } else {
        row[header] = value;
      }
    });
    
    // Ne garder que les lignes avec des données valides
    if (row['ID Projet'] || row['N_Sondage']) {
      data.push(row);
    }
  }
  
  return data;
}

/**
 * Récupère les données depuis SharePoint via export CSV
 * Utilise le proxy backend si disponible, sinon essaie l'accès direct
 */
export async function fetchDataFromSharePoint() {
  // Méthode 1: Utiliser le proxy backend si disponible (recommandé)
  if (API_URL) {
    try {
      const response = await fetch(`${API_URL}/api/sharepoint/data`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success) {
        return {
          success: true,
          data: result.data,
          source: 'sharepoint-proxy',
          lastUpdate: result.lastUpdate || new Date().toISOString(),
        };
      } else {
        throw new Error(result.error || 'Erreur inconnue');
      }
    } catch (error) {
      console.error('Erreur lors de la récupération via proxy:', error);
      // Continuer avec la méthode directe en cas d'échec
    }
  }

  // Méthode 2: Essayer l'export CSV direct
  try {
    const exportUrl = getSharePointExportUrl(SHAREPOINT_URL);
    
    if (!exportUrl) {
      throw new Error('Impossible de générer l\'URL d\'export');
    }

    // Note: SharePoint nécessite généralement une authentification
    // Pour un accès public, le fichier doit être partagé publiquement
    const response = await fetch(exportUrl, {
      method: 'GET',
      headers: {
        'Accept': 'text/csv, application/vnd.ms-excel, */*',
      },
      // mode: 'no-cors' ne fonctionne pas pour lire la réponse
      // Il faudra probablement un backend proxy pour contourner CORS
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
    }

    const csvText = await response.text();
    const data = parseCSV(csvText);
    
    return {
      success: true,
      data,
      source: 'sharepoint',
      lastUpdate: new Date().toISOString(),
    };
  } catch (error) {
    // Ne pas logger les erreurs CORS comme des erreurs critiques - c'est normal
    const isCorsError = error.message.includes('CORS') || 
                       error.message.includes('Failed to fetch') ||
                       error.message.includes('ERR_FAILED') ||
                       error.name === 'TypeError';
    
    if (isCorsError) {
      // Erreur CORS est normale - SharePoint bloque les requêtes cross-origin
      // Le fallback local sera utilisé automatiquement
      console.info('SharePoint inaccessible (CORS) - utilisation des données locales');
    } else {
      console.error('Erreur lors de la récupération depuis SharePoint:', error);
    }
    
    return {
      success: false,
      error: isCorsError ? 'CORS_ERROR' : error.message,
      source: 'sharepoint',
    };
  }
}

/**
 * Récupère les données via Microsoft Graph API
 * Nécessite un token d'authentification OAuth2
 */
export async function fetchDataFromGraphAPI(accessToken) {
  try {
    // Extraire l'ID du fichier depuis l'URL SharePoint
    const fileId = extractFileIdFromSharePointUrl(SHAREPOINT_URL);
    
    if (!fileId) {
      throw new Error('Impossible d\'extraire l\'ID du fichier depuis l\'URL');
    }

    // Endpoint Graph API pour télécharger le contenu d'un fichier Excel
    const graphUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${fileId}/content`;
    
    const response = await fetch(graphUrl, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur Graph API: ${response.status}`);
    }

    // Pour Excel, il faudrait utiliser une bibliothèque comme xlsx
    // Pour l'instant, on suppose que le fichier peut être exporté en CSV
    const blob = await response.blob();
    const text = await blob.text();
    const data = parseCSV(text);
    
    return {
      success: true,
      data,
      source: 'graph-api',
      lastUpdate: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Erreur lors de la récupération via Graph API:', error);
    return {
      success: false,
      error: error.message,
      source: 'graph-api',
    };
  }
}

/**
 * Extrait l'ID du fichier depuis une URL SharePoint
 */
function extractFileIdFromSharePointUrl(url) {
  try {
    // Les URLs SharePoint contiennent souvent l'ID dans le chemin
    const match = url.match(/[a-zA-Z0-9_-]{40,}/);
    return match ? match[0] : null;
  } catch (error) {
    return null;
  }
}

/**
 * Service principal - Utilise SharePoint ou Google Sheets (via proxy)
 * Pas de fallback local - échoue si la source n'est pas accessible
 */
export async function fetchSitesData() {
  // Utiliser le proxy backend si configuré
  if (API_URL) {
    try {
      // Déterminer l'endpoint selon le type de source
      const endpoint = DATA_SOURCE_TYPE === 'google-sheets' 
        ? `${API_URL}/api/google-sheets/data`
        : `${API_URL}/api/sharepoint/data`;

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success) {
        return {
          success: true,
          data: result.data,
          source: result.source || (DATA_SOURCE_TYPE === 'google-sheets' ? 'google-sheets' : 'sharepoint-proxy'),
          lastUpdate: result.lastUpdate || new Date().toISOString(),
        };
      } else {
        throw new Error(result.error || 'Erreur lors de la récupération via proxy');
      }
    } catch (error) {
      console.error('Erreur lors de la récupération via proxy:', error);
      throw new Error(
        `Impossible de récupérer les données ${DATA_SOURCE_TYPE === 'google-sheets' ? 'Google Sheets' : 'SharePoint'} via proxy: ${error.message}`
      );
    }
  }

  // Si pas de proxy, essayer SharePoint direct (peut échouer à cause de CORS)
  if (DATA_SOURCE_TYPE === 'sharepoint') {
    const result = await fetchDataFromSharePoint();
    
    if (result.success) {
      return result;
    }
    
    throw new Error(
      result.error === 'CORS_ERROR' 
        ? 'SharePoint inaccessible (CORS). Veuillez configurer le proxy backend (voir backend-proxy-example/)'
        : `Impossible de récupérer les données SharePoint: ${result.error}`
    );
  }

  // Google Sheets nécessite toujours un proxy
  throw new Error('Google Sheets nécessite un proxy backend. Configurez VITE_API_URL dans .env.local');
}

/**
 * Vérifie si les données ont été mises à jour
 * Compare le timestamp de dernière modification
 */
export async function checkDataUpdate(lastKnownUpdate) {
  try {
    // Utiliser le proxy backend si disponible
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/api/sharepoint/check-update?lastUpdate=${encodeURIComponent(lastKnownUpdate || '')}`, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        });

        if (response.ok) {
          const result = await response.json();
          return {
            hasUpdate: result.hasUpdate || false,
            lastUpdate: result.lastUpdate || lastKnownUpdate,
          };
        }
      } catch (error) {
        console.warn('Erreur lors de la vérification via proxy, utilisation de la méthode directe:', error);
      }
    }

    // Méthode de fallback : récupérer les données et comparer
    const result = await fetchDataFromSharePoint();
    if (result.success && result.lastUpdate) {
      return {
        hasUpdate: result.lastUpdate !== lastKnownUpdate,
        lastUpdate: result.lastUpdate,
      };
    }
    return { hasUpdate: false };
  } catch (error) {
    console.error('Erreur lors de la vérification des mises à jour:', error);
    return { hasUpdate: false };
  }
}

