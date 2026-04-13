# 🔒 Notes sur les erreurs CORS avec SharePoint

## ⚠️ Erreur CORS normale

L'erreur CORS que vous voyez est **normale et attendue**. SharePoint bloque les requêtes cross-origin depuis le navigateur pour des raisons de sécurité.

## ✅ Solution automatique

L'application gère automatiquement cette situation :

1. **Tentative de connexion SharePoint** → Échoue à cause de CORS
2. **Basculement automatique** → Utilise les données locales (`real-data.js`)
3. **Application fonctionnelle** → Tout continue de fonctionner normalement

## 📊 État actuel

- ✅ **Application opérationnelle** avec les données locales
- ✅ **6 sites** disponibles pour les tests
- ✅ **Toutes les fonctionnalités** fonctionnent (carte, filtres, export, PDF)
- ℹ️ **Message informatif** affiché : "Mode local - Données locales chargées"

## 🔧 Solutions pour utiliser SharePoint

### Option 1 : Proxy Backend (Recommandé)

1. Démarrer le serveur proxy :
```bash
cd backend-proxy-example
npm install
npm start
```

2. Créer un fichier `.env` à la racine du projet :
```env
VITE_API_URL=http://localhost:3001
```

3. Redémarrer l'application frontend

### Option 2 : Partager le fichier SharePoint publiquement

1. Ouvrir le fichier dans SharePoint
2. Cliquer sur "Partager"
3. Sélectionner "Toute personne avec le lien"
4. Copier l'URL dans `.env`

**Note** : Cette option peut ne pas fonctionner à cause des restrictions SharePoint.

### Option 3 : Microsoft Graph API

Nécessite une configuration OAuth2 et un backend. Voir la documentation.

## 🎯 Pour l'instant

**Vous pouvez continuer à tester l'application normalement !**

Les données locales contiennent 6 sites de test qui permettent de tester toutes les fonctionnalités :
- Visualisation sur la carte
- Filtres
- Export CSV/GeoJSON
- Génération de rapports PDF
- Conversion de coordonnées UTM

L'erreur CORS n'empêche pas l'utilisation de l'application.

---

**L'application fonctionne parfaitement avec les données locales ! 🚀**



