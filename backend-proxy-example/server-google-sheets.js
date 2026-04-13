/**
 * Serveur proxy pour récupérer les données depuis Google Sheets
 * 
 * Ce serveur permet de contourner CORS et d'accéder aux données Google Sheets
 * 
 * Installation:
 *   npm install express googleapis cors
 * 
 * Configuration:
 *   1. Créer un projet Google Cloud
 *   2. Activer Google Sheets API
 *   3. Créer des credentials (API Key ou Service Account)
 *   4. Partager le Google Sheet avec le service account (si utilisé)
 * 
 * Usage:
 *   GOOGLE_API_KEY=votre-api-key SPREADSHEET_ID=votre-spreadsheet-id node server-google-sheets.js
 * 
 * Ou avec Service Account:
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL=votre-email GOOGLE_PRIVATE_KEY=votre-key SPREADSHEET_ID=votre-id node server-google-sheets.js
 */

const express = require('express');
const { google } = require('googleapis');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration Google Sheets
const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

// Nom de la feuille (optionnel, par défaut la première feuille)
const SHEET_NAME = process.env.SHEET_NAME || null;

/**
 * Initialise l'API Google Sheets
 */
function getGoogleSheetsClient() {
  if (GOOGLE_SERVICE_ACCOUNT_EMAIL && GOOGLE_PRIVATE_KEY) {
    // Utiliser Service Account (recommandé pour production)
    const auth = new google.auth.JWT(
      GOOGLE_SERVICE_ACCOUNT_EMAIL,
      null,
      GOOGLE_PRIVATE_KEY,
      ['https://www.googleapis.com/auth/spreadsheets.readonly']
    );
    
    return google.sheets({ version: 'v4', auth });
  } else if (GOOGLE_API_KEY) {
    // Utiliser API Key (plus simple, mais le sheet doit être public ou partagé)
    // Pour API Key, on passe directement la clé dans l'auth
    return google.sheets({ 
      version: 'v4', 
      auth: GOOGLE_API_KEY 
    });
  } else {
    throw new Error('Configuration manquante: GOOGLE_API_KEY ou GOOGLE_SERVICE_ACCOUNT_EMAIL requis');
  }
}

/**
 * Convertit les données Google Sheets en format standard
 */
function convertSheetDataToSites(rows) {
  if (!rows || rows.length === 0) return [];

  // Première ligne = en-têtes
  const headers = rows[0].map(h => String(h).trim());
  
  // Lignes suivantes = données
  const data = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length === 0) continue;
    
    // Extraire les coordonnées DIRECTEMENT depuis les index 4 et 5 AVANT le mapping
    // Index 4 = Coordonnées X (colonne 5 en base 1), Index 5 = Coordonnées Y (colonne 6 en base 1)
    const coordX = row[4] !== undefined && row[4] !== null && row[4] !== '' 
      ? String(row[4]).trim() 
      : '';
    const coordY = row[5] !== undefined && row[5] !== null && row[5] !== '' 
      ? (typeof row[5] === 'number' ? row[5] : parseFloat(String(row[5])) || 0)
      : 0;
    
    // Créer l'objet avec les en-têtes
    const site = {};
    headers.forEach((header, index) => {
      let value = row[index];
      
      // Gérer les valeurs undefined/null/vides
      if (value === undefined || value === null) {
        value = '';
      } else if (index === 5) {
        // Index 5 = Coordonnées Y (toujours un nombre)
        value = typeof value === 'number' ? value : (value === '' ? 0 : parseFloat(value) || 0);
      } else {
        value = String(value).trim();
      }
      
      // Convertir les nombres (sauf pour les colonnes texte qui doivent rester des strings)
      const textColumns = ['ID Projet', 'N_Sondage', 'Zone', 'Type de Sondage', 'Lithologie', 'Date d\'étude', 'Coordonnées X'];
      if (!textColumns.includes(header) && value !== '' && typeof value === 'string' && !isNaN(value) && index !== 4) {
        // Ne pas convertir l'index 4 (Coordonnées X qui contient "29 P : 603010")
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          site[header] = numValue;
        } else {
          site[header] = value;
        }
      } else {
        site[header] = value;
      }
    });
    
    // Ne garder que les lignes avec des données valides
    if (site['ID Projet'] || site['N_Sondage']) {
      // Les coordonnées sont déjà extraites au-dessus depuis row[4] et row[5]
      
      // Normaliser la profondeur
      const profondeur = typeof site['Profondeur d_arret'] === 'number' 
        ? site['Profondeur d_arret'] 
        : parseFloat(site['Profondeur d_arret']) || 0;
      
      // Normaliser la nappe phréatique (convertir "NEANT" en 0 ou valeur numérique)
      let nappePhreatique = site['Nappe phréatique (m)'];
      if (nappePhreatique === 'NEANT' || nappePhreatique === '' || !nappePhreatique) {
        nappePhreatique = 0;
      } else if (typeof nappePhreatique !== 'number') {
        nappePhreatique = parseFloat(nappePhreatique) || 0;
      }
      
      // Normaliser la capacité portante
      let capacitePortante = site['Capacité portante (bars)'];
      if (capacitePortante === '' || !capacitePortante || capacitePortante === null) {
        capacitePortante = 0;
      } else if (typeof capacitePortante !== 'number') {
        capacitePortante = parseFloat(capacitePortante) || 0;
      }
      
      // Normaliser la profondeur de calcul
      let profondeurCalcul = site['Profondeur de calcul'];
      if (profondeurCalcul === '' || !profondeurCalcul) {
        profondeurCalcul = 0;
      } else if (typeof profondeurCalcul !== 'number') {
        profondeurCalcul = parseFloat(profondeurCalcul) || 0;
      }
      
      // Créer l'objet normalisé avec tous les champs + les colonnes mappées pour le frontend
      const normalizedSite = {
        // Conserver tous les champs originaux
        ...site,
        // Ajouter les colonnes mappées avec les noms attendus par le frontend
        'Coordonnées X (UTM/MGRS Est)': coordX,
        'Coordonnées Y (UTM/MGRS Nord)': coordY,
        'Profondeur d\'arrêt': profondeur,
        // Normaliser les valeurs numériques
        'Nappe phréatique (m)': nappePhreatique,
        'Capacité portante (bars)': capacitePortante,
        'Profondeur de calcul': profondeurCalcul,
      };
      data.push(normalizedSite);
    }
  }
  
  return data;
}

/**
 * Endpoint pour récupérer les données depuis Google Sheets
 */
app.get('/api/google-sheets/data', async (req, res) => {
  try {
    if (!SPREADSHEET_ID) {
      return res.status(400).json({
        success: false,
        error: 'SPREADSHEET_ID manquant dans les variables d\'environnement',
      });
    }

    const sheets = getGoogleSheetsClient();
    
    // Déterminer la plage à lire
    let range = SHEET_NAME ? `${SHEET_NAME}!A:Z` : 'A:Z';
    
    // Récupérer les données
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: range,
      key: GOOGLE_API_KEY, // Ajouter la clé API si utilisée
    });

    const rows = response.data.values;
    
    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Aucune donnée trouvée dans le Google Sheet',
      });
    }

    // Convertir en format standard
    const data = convertSheetDataToSites(rows);
    
    res.json({
      success: true,
      data,
      source: 'google-sheets',
      lastUpdate: new Date().toISOString(),
      count: data.length,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération Google Sheets:', error);
    
    let errorMessage = error.message;
    
    // Messages d'erreur plus clairs
    if (error.message.includes('PERMISSION_DENIED')) {
      errorMessage = 'Permission refusée. Vérifiez que le Google Sheet est partagé avec le service account ou est public.';
    } else if (error.message.includes('NOT_FOUND')) {
      errorMessage = 'Google Sheet non trouvé. Vérifiez le SPREADSHEET_ID.';
    } else if (error.message.includes('API key')) {
      errorMessage = 'Erreur d\'API key. Vérifiez votre GOOGLE_API_KEY.';
    }
    
    res.status(500).json({
      success: false,
      error: errorMessage,
      source: 'google-sheets',
    });
  }
});

/**
 * Endpoint pour lister les feuilles disponibles
 */
app.get('/api/google-sheets/sheets', async (req, res) => {
  try {
    if (!SPREADSHEET_ID) {
      return res.status(400).json({
        success: false,
        error: 'SPREADSHEET_ID manquant',
      });
    }

    const sheets = getGoogleSheetsClient();
    
    const response = await sheets.spreadsheets.get({
      spreadsheetId: SPREADSHEET_ID,
      key: GOOGLE_API_KEY, // Ajouter la clé API si utilisée
    });

    const sheetNames = response.data.sheets.map(sheet => ({
      title: sheet.properties.title,
      sheetId: sheet.properties.sheetId,
    }));

    res.json({
      success: true,
      sheets: sheetNames,
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des feuilles:', error);
    res.status(500).json({
      success: false,
      error: error.message,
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
    configured: !!(SPREADSHEET_ID && (GOOGLE_API_KEY || GOOGLE_SERVICE_ACCOUNT_EMAIL))
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur proxy Google Sheets démarré sur http://localhost:${PORT}`);
  console.log(`📊 Endpoint: http://localhost:${PORT}/api/google-sheets/data`);
  console.log(`📋 Liste des feuilles: http://localhost:${PORT}/api/google-sheets/sheets`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
  
  if (!SPREADSHEET_ID) {
    console.warn('⚠️  SPREADSHEET_ID manquant');
  }
  
  if (!GOOGLE_API_KEY && !GOOGLE_SERVICE_ACCOUNT_EMAIL) {
    console.warn('⚠️  GOOGLE_API_KEY ou GOOGLE_SERVICE_ACCOUNT_EMAIL requis');
  }
});

