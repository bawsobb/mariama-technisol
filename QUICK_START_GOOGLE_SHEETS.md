# ⚡ Démarrage rapide - Google Sheets

## 🎯 En 5 minutes

### 1. Créer le Google Sheet
- Aller sur https://sheets.google.com
- Créer un nouveau fichier
- Copier l'ID depuis l'URL : `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

### 2. Obtenir une API Key
- Aller sur https://console.cloud.google.com
- Créer un projet → Activer "Google Sheets API"
- Créer une API Key (Credentials → Create Credentials → API Key)
- Partager le sheet publiquement (Share → Anyone with the link can view)

### 3. Configurer le proxy
```bash
cd backend-proxy-example
npm install googleapis
```

Créer `.env` :
```env
SPREADSHEET_ID=votre-id-ici
GOOGLE_API_KEY=votre-api-key-ici
PORT=3001
```

Démarrer :
```bash
node server-google-sheets.js
```

### 4. Configurer le frontend
Créer `.env.local` à la racine :
```env
VITE_API_URL=http://localhost:3001
VITE_DATA_SOURCE_TYPE=google-sheets
```

Redémarrer Vite :
```bash
npm run dev
```

### 5. Tester
- Ouvrir http://localhost:3000
- Les données du Google Sheet s'affichent ! 🎉

---

**C'est tout ! Beaucoup plus simple que SharePoint ! 🚀**

