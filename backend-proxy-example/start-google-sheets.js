/**
 * Script de démarrage pour le serveur Google Sheets
 * Utilise les variables d'environnement ou des valeurs par défaut
 */

// Configuration
process.env.SPREADSHEET_ID = process.env.SPREADSHEET_ID || '1wanQpUitWzQCgsRZNdeIkoJ-Dai7dyoW9kSSRNMEYq4';
process.env.GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyDMYGFi980k5tYL_K0-J-CofbcjILvJWQI';
process.env.PORT = process.env.PORT || '3001';

// Démarrer le serveur
require('./server-google-sheets.js');

