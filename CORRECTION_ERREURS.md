# 🔧 Correction des erreurs

## ⚠️ Erreur détectée

L'application affiche :
- "Erreur SharePoint" 
- "Impossible de récupérer les données Google Sheets via proxy: Failed to fetch"

## ✅ Solution

Le serveur proxy doit être démarré dans un terminal séparé et rester actif.

### Méthode 1 : Terminal séparé (Recommandé)

1. **Ouvrir un nouveau terminal PowerShell**
2. **Naviguer vers le dossier** :
   ```bash
   cd "C:\Users\CITY SKILL\Downloads\mariama-technisol\backend-proxy-example"
   ```
3. **Démarrer le serveur** :
   ```bash
   node start-google-sheets.js
   ```

4. **Laisser ce terminal ouvert** - Le serveur doit rester actif

5. **Dans un autre terminal**, démarrer le frontend :
   ```bash
   cd "C:\Users\CITY SKILL\Downloads\mariama-technisol"
   npm run dev
   ```

### Méthode 2 : Utiliser le script automatique

J'ai créé un script qui ouvre automatiquement le serveur dans une nouvelle fenêtre.

## ✅ Vérification

Une fois le serveur démarré, vous devriez voir :
```
🚀 Serveur proxy Google Sheets démarré sur http://localhost:3001
📊 Endpoint: http://localhost:3001/api/google-sheets/data
```

## 🔄 Actualiser l'application

1. Une fois le serveur proxy démarré
2. Ouvrir ou actualiser http://localhost:3000
3. Les erreurs devraient disparaître
4. Les 108 sites devraient apparaître sur la carte

## ⚠️ Important

- Le serveur proxy doit rester actif pendant que vous utilisez l'application
- Si vous fermez le terminal du serveur proxy, l'application ne pourra plus récupérer les données
- Gardez les deux terminaux ouverts : un pour le proxy, un pour le frontend

---

**Démarrez le serveur proxy dans un terminal séparé et actualisez l'application ! 🚀**

