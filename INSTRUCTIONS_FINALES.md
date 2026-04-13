# 🎯 Instructions Finales - Configuration Google Sheets

## ✅ Ce qui est fait

1. ✅ Serveur proxy créé avec vos identifiants
2. ✅ Code frontend configuré pour Google Sheets
3. ✅ Scripts de test et démarrage créés

## ⚠️ Action requise IMMÉDIATE

**Votre Google Sheet doit être partagé publiquement pour que l'API fonctionne.**

### Comment faire (2 minutes) :

1. **Ouvrir le Google Sheet** :
   - Aller sur https://sheets.google.com
   - Ouvrir le fichier : `1CGnytfRvzHNUg3P7HeHoq8vWjN-dK1sWW0otbNzrU6w`

2. **Cliquer sur "Partager"** (bouton bleu en haut à droite)

3. **Changer l'accès** :
   - Cliquer sur "Modifier l'accès" ou "Change access"
   - Sélectionner **"N'importe qui disposant du lien"** ou **"Anyone with the link"**
   - Choisir **"Lecteur"** ou **"Viewer"** (pas Éditeur)
   - Cliquer sur **"Terminé"**

## 🧪 Tester la connexion

Après avoir partagé le fichier :

```bash
cd backend-proxy-example
node test-connection.js
```

**Résultat attendu** :
```
✅ Connexion réussie !
📋 Nombre de lignes: X
```

## 🚀 Démarrer l'application

### 1. Démarrer le proxy (terminal 1)
```bash
cd backend-proxy-example
node start-google-sheets.js
```

### 2. Démarrer le frontend (terminal 2)
```bash
# À la racine du projet
npm run dev
```

### 3. Ouvrir dans le navigateur
```
http://localhost:3000
```

## 📝 Fichiers créés

- `backend-proxy-example/server-google-sheets.js` - Serveur proxy
- `backend-proxy-example/start-google-sheets.js` - Script de démarrage
- `backend-proxy-example/test-connection.js` - Test de connexion
- Configuration frontend mise à jour

## ✅ Résultat attendu

Une fois le fichier partagé et les serveurs démarrés :
- ✅ Les données du Google Sheet s'affichent sur la carte
- ✅ Les filtres fonctionnent
- ✅ L'export CSV/GeoJSON fonctionne
- ✅ La génération PDF fonctionne
- ✅ Pas d'erreur CORS !

---

**Partagez le fichier Google Sheet et testez ! 🎉**

