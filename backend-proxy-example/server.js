/**
 * Exemple de serveur proxy pour récupérer les données SharePoint
 * 
 * Ce serveur backend permet de contourner les restrictions CORS
 * et de gérer l'authentification SharePoint de manière sécurisée.
 * 
 * Installation:
 *   npm install express node-fetch
 * 
 * Usage:
 *   node server.js
 * 
 * L'API sera accessible sur http://localhost:3001/api/sharepoint/data
 */

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Autoriser les requêtes depuis le frontend
app.use(express.json());

// Configuration SharePoint
const SHAREPOINT_URL = process.env.SHAREPOINT_URL || 
  'https://technisolmali2-my.sharepoint.com/:x:/g/personal/mariambah_technisol-mali_com/IQCMszqfN-P_RI_z0U_GsgApAXeuRqdCvSY7amjARW58k4Y?rtime=nWi_lvA03kg';

/**
 * Convertit une URL SharePoint en URL d'export CSV
 */
function getSharePointExportUrl(sharePointUrl) {
  try {
    const url = new URL(sharePointUrl);
    const path = url.pathname.replace('/:x:/g/', '/:x:/r/g/');
    return `${url.origin}${path}?${url.searchParams.toString()}&download=1&format=csv`;
  } catch (error) {
    console.error('Erreur lors de la conversion de l\'URL:', error);
    return null;
  }
}

/**
 * Parse un fichier CSV en tableau d'objets
 */
function parseCSV(csvText) {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length === 0) return [];

  const separator = lines[0].includes(';') ? ';' : ',';
  const headers = lines[0].split(separator).map(h => h.trim().replace(/^"|"$/g, ''));
  
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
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
    values.push(currentValue.trim());
    
    const row = {};
    headers.forEach((header, index) => {
      let value = values[index] || '';
      value = value.replace(/^"|"$/g, '');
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
    
    if (row['ID Projet'] || row['N_Sondage']) {
      data.push(row);
    }
  }
  
  return data;
}

/**
 * Endpoint pour récupérer les données SharePoint
 */
app.get('/api/sharepoint/data', async (req, res) => {
  try {
    const exportUrl = getSharePointExportUrl(SHAREPOINT_URL);
    
    if (!exportUrl) {
      return res.status(400).json({
        success: false,
        error: 'Impossible de générer l\'URL d\'export'
      });
    }

    // Récupérer le fichier CSV depuis SharePoint
    const response = await fetch(exportUrl, {
      method: 'GET',
      headers: {
        'Accept': 'text/csv, application/vnd.ms-excel, */*',
        // Ajouter ici les headers d'authentification si nécessaire
        // 'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
    }

    const csvText = await response.text();
    const data = parseCSV(csvText);
    
    res.json({
      success: true,
      data,
      source: 'sharepoint',
      lastUpdate: new Date().toISOString(),
      count: data.length,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération SharePoint:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      source: 'sharepoint',
    });
  }
});

/**
 * Endpoint pour vérifier les mises à jour
 */
app.get('/api/sharepoint/check-update', async (req, res) => {
  try {
    const lastKnownUpdate = req.query.lastUpdate;
    
    // Pour une vraie implémentation, comparer avec le timestamp du fichier SharePoint
    // Ici, on simule en récupérant les données
    const exportUrl = getSharePointExportUrl(SHAREPOINT_URL);
    const response = await fetch(exportUrl, {
      method: 'HEAD', // Seulement les headers pour vérifier la date de modification
    });

    const lastModified = response.headers.get('last-modified');
    const hasUpdate = lastModified && lastModified !== lastKnownUpdate;

    res.json({
      hasUpdate,
      lastUpdate: lastModified || new Date().toISOString(),
    });
  } catch (error) {
    console.error('Erreur lors de la vérification:', error);
    res.status(500).json({
      hasUpdate: false,
      error: error.message,
    });
  }
});

/**
 * Endpoint de santé
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur proxy démarré sur http://localhost:${PORT}`);
  console.log(`📊 Endpoint: http://localhost:${PORT}/api/sharepoint/data`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
});



