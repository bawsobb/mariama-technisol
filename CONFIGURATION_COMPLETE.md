# ✅ Configuration complète - Google Sheets

## 📋 Résumé de la configuration

### ✅ Ce qui est configuré :

1. **Serveur proxy Google Sheets** créé et prêt
2. **Code frontend** mis à jour pour utiliser Google Sheets
3. **SPREADSHEET_ID** : `1CGnytfRvzHNUg3P7HeHoq8vWjN-dK1sWW0otbNzrU6w`
4. **GOOGLE_API_KEY** : `AIzaSyDMYGFi980k5tYL_K0-J-CofbcjILvJWQI`

### ⚠️ Action requise :

**Le Google Sheet doit être partagé publiquement** (voir `PARTAGER_GOOGLE_SHEET.md`)

---

## 🚀 Une fois le fichier partagé :

### 1. Tester la connexion

```bash
cd backend-proxy-example
node test-connection.js
```

Vous devriez voir : `✅ Connexion réussie !`

### 2. Démarrer le serveur proxy

```bash
cd backend-proxy-example
node start-google-sheets.js
```

Le serveur démarre sur le port 3001.

### 3. Configurer le frontend

Le fichier `.env.local` devrait contenir :
```
VITE_API_URL=http://localhost:3001
VITE_DATA_SOURCE_TYPE=google-sheets
```

### 4. Redémarrer le serveur Vite

```bash
# Arrêter le serveur actuel (Ctrl+C)
npm run dev
```

### 5. Tester l'application

Ouvrir http://localhost:3000

Les données du Google Sheet devraient s'afficher sur la carte ! 🎉

---

## 📊 Structure attendue du Google Sheet

Votre Google Sheet devrait avoir cette structure :

| ID Projet | N_Sondage | Zone | Coordonnées X (UTM/MGRS Est) | Coordonnées Y (UTM/MGRS Nord) | Lithologie | Nappe phréatique (m) | Capacité portante (bars) | ... |
|-----------|-----------|------|------------------------------|------------------------------|------------|---------------------|-------------------------|-----|
| PROJ-001  | S-01      | Sotuba | 30N 184533 | 1397223 | Latérite | 8.2 | 3.5 | ... |

- **Première ligne** = En-têtes (colonnes)
- **Lignes suivantes** = Données

---

## 🔧 Commandes utiles

### Tester la connexion
```bash
cd backend-proxy-example
node test-connection.js
```

### Démarrer le proxy
```bash
cd backend-proxy-example
node start-google-sheets.js
```

### Vérifier que le proxy fonctionne
```bash
curl http://localhost:3001/health
curl http://localhost:3001/api/google-sheets/data
```

---

## ✅ Checklist

- [ ] Google Sheet partagé publiquement (Viewer)
- [ ] Test de connexion réussi (`node test-connection.js`)
- [ ] Serveur proxy démarré sur port 3001
- [ ] `.env.local` configuré avec `VITE_DATA_SOURCE_TYPE=google-sheets`
- [ ] Serveur Vite redémarré
- [ ] Application fonctionne sur http://localhost:3000

---

**Tout est prêt, il ne reste plus qu'à partager le fichier ! 🚀**

