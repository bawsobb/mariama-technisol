/**
 * Serveur proxy avec authentification Microsoft Graph API
 * 
 * Pour utiliser ce serveur, fournir :
 * - CLIENT_ID : ID de l'application Azure AD
 * - CLIENT_SECRET : Secret de l'application
 * - TENANT_ID : ID du locataire Microsoft 365
 * 
 * Installation:
 *   npm install express node-fetch @azure/msal-node
 * 
 * Usage:
 *   CLIENT_ID=xxx CLIENT_SECRET=yyy TENANT_ID=zzz node server-with-auth.js
 */

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const { ConfidentialClientApplication } = require('@azure/msal-node');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration Azure AD
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const TENANT_ID = process.env.TENANT_ID;

// Configuration SharePoint
const SHAREPOINT_URL = process.env.SHAREPOINT_URL || 
  'https://technisolmali2-my.sharepoint.com/:x:/g/personal/mariambah_technisol-mali_com/IQCMszqfN-P_RI_z0U_GsgApAXeuRqdCvSY7amjARW58k4Y?rtime=nWi_lvA03kg';

// Configuration MSAL
const msalConfig = {
  auth: {
    clientId: CLIENT_ID,
    authority: `https://login.microsoftonline.com/${TENANT_ID}`,
    clientSecret: CLIENT_SECRET,
  },
};

const msalInstance = new ConfidentialClientApplication(msalConfig);

/**
 * Obtient un token d'accès Microsoft Graph
 */
async function getAccessToken() {
  try {
    const tokenRequest = {
      scopes: ['https://graph.microsoft.com/.default'],
    };

    const response = await msalInstance.acquireTokenByClientCredential(tokenRequest);
    return response.accessToken;
  } catch (error) {
    console.error('Erreur lors de l\'obtention du token:', error);
    throw error;
  }
}

/**
 * Extrait l'ID du fichier depuis l'URL SharePoint
 */
function extractFileIdFromUrl(url) {
  try {
    // Les URLs SharePoint contiennent souvent l'ID dans le chemin
    const match = url.match(/[a-zA-Z0-9_-]{40,}/);
    return match ? match[0] : null;
  } catch (error) {
    return null;
  }
}

/**
 * Récupère le fichier depuis SharePoint via Microsoft Graph API
 */
async function fetchFileFromGraph(fileId, accessToken) {
  try {
    // Endpoint Graph API pour télécharger le contenu d'un fichier
    const graphUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${fileId}/content`;
    
    const response = await fetch(graphUrl, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'text/csv, application/vnd.ms-excel',
      },
    });

    if (!response.ok) {
      throw new Error(`Erreur Graph API: ${response.status} - ${response.statusText}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Erreur lors de la récupération via Graph API:', error);
    throw error;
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
 * Endpoint pour récupérer les données SharePoint avec authentification
 */
app.get('/api/sharepoint/data', async (req, res) => {
  try {
    // Vérifier que les credentials sont configurés
    if (!CLIENT_ID || !CLIENT_SECRET || !TENANT_ID) {
      return res.status(500).json({
        success: false,
        error: 'Configuration manquante: CLIENT_ID, CLIENT_SECRET, et TENANT_ID requis',
      });
    }

    // Obtenir un token d'accès
    const accessToken = await getAccessToken();
    
    // Extraire l'ID du fichier
    const fileId = extractFileIdFromUrl(SHAREPOINT_URL);
    
    if (!fileId) {
      return res.status(400).json({
        success: false,
        error: 'Impossible d\'extraire l\'ID du fichier depuis l\'URL SharePoint',
      });
    }

    // Récupérer le fichier via Graph API
    const csvText = await fetchFileFromGraph(fileId, accessToken);
    const data = parseCSV(csvText);
    
    res.json({
      success: true,
      data,
      source: 'sharepoint-graph-api',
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
 * Endpoint de santé
 */
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    authConfigured: !!(CLIENT_ID && CLIENT_SECRET && TENANT_ID)
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur proxy avec authentification démarré sur http://localhost:${PORT}`);
  console.log(`📊 Endpoint: http://localhost:${PORT}/api/sharepoint/data`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
  
  if (!CLIENT_ID || !CLIENT_SECRET || !TENANT_ID) {
    console.warn('⚠️  Configuration manquante: CLIENT_ID, CLIENT_SECRET, TENANT_ID');
    console.warn('   Utilisez des variables d\'environnement ou un fichier .env');
  }
});



