/**
 * Script de test pour vérifier la connexion Google Sheets
 */

const { google } = require('googleapis');

const SPREADSHEET_ID = '1wanQpUitWzQCgsRZNdeIkoJ-Dai7dyoW9kSSRNMEYq4';
const GOOGLE_API_KEY = 'AIzaSyDMYGFi980k5tYL_K0-J-CofbcjILvJWQI';

async function testConnection() {
  try {
    console.log('🔍 Test de connexion à Google Sheets...');
    console.log('📊 SPREADSHEET_ID:', SPREADSHEET_ID);
    
    const sheets = google.sheets({ 
      version: 'v4', 
      auth: GOOGLE_API_KEY 
    });
    
    console.log('📥 Récupération des données...');
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'A:Z',
    });
    
    const rows = response.data.values;
    console.log('✅ Connexion réussie !');
    console.log(`📋 Nombre de lignes: ${rows ? rows.length : 0}`);
    
    if (rows && rows.length > 0) {
      console.log('\n📊 Première ligne (en-têtes):');
      console.log(rows[0]);
      
      if (rows.length > 1) {
        console.log('\n📊 Deuxième ligne (premières données):');
        console.log(rows[1]);
      }
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    if (error.response) {
      console.error('📄 Détails:', error.response.data);
    }
  }
}

testConnection();

