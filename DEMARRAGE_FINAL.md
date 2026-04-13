# 🚀 Instructions de démarrage final

## ✅ Configuration terminée avec succès !

Votre Google Sheet est connecté et testé :
- ✅ **108 sites** récupérés avec succès
- ✅ **Connexion Google Sheets** fonctionnelle
- ✅ **Données formatées** correctement

## 📋 Pour démarrer l'application

### Terminal 1 - Serveur Proxy Google Sheets

```bash
cd backend-proxy-example
node start-google-sheets.js
```

**Vous devriez voir** :
```
🚀 Serveur proxy Google Sheets démarré sur http://localhost:3001
📊 Endpoint: http://localhost:3001/api/google-sheets/data
```

### Terminal 2 - Application Frontend

```bash
# À la racine du projet (mariama-technisol)
npm run dev
```

**Vous devriez voir** :
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Ouvrir dans le navigateur

```
http://localhost:3000
```

## ✅ Vérifications

1. **Proxy démarré** : Vérifier dans le terminal 1 qu'il n'y a pas d'erreurs
2. **Frontend démarré** : Vérifier dans le terminal 2 que Vite est prêt
3. **Application accessible** : Ouvrir http://localhost:3000
4. **Données affichées** : La carte devrait montrer 108 sites

## 🎯 Résultat attendu

- ✅ La carte du Mali s'affiche
- ✅ **108 marqueurs** apparaissent sur la carte
- ✅ Les filtres fonctionnent (Zone, Lithologie, etc.)
- ✅ L'export CSV/GeoJSON fonctionne
- ✅ La génération PDF fonctionne

## 🔧 En cas de problème

### Le proxy ne démarre pas

Vérifier que vous êtes dans le bon répertoire :
```bash
cd backend-proxy-example
node start-google-sheets.js
```

### Erreur "Cannot find module"

Installer les dépendances :
```bash
cd backend-proxy-example
npm install
```

### Le frontend ne charge pas les données

Vérifier que `.env.local` existe et contient :
```
VITE_API_URL=http://localhost:3001
VITE_DATA_SOURCE_TYPE=google-sheets
```

Puis redémarrer Vite (Ctrl+C puis `npm run dev`)

## 📊 Vos données

- **108 sites géotechniques**
- Zones : KATI, KAYES, etc.
- Coordonnées UTM format : `29 P : 603010`
- Conversion automatique vers Lat/Lng

---

**Tout est prêt ! Démarrez les deux serveurs et profitez de votre application ! 🎉**

