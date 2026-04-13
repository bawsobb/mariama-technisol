# Documentation Technique - Technisol Mali

## 📋 Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Architecture](#architecture)
3. [Pipeline de données](#pipeline-de-données)
4. [Gestion des coordonnées](#gestion-des-coordonnées)
5. [Configuration](#configuration)
6. [Déploiement](#déploiement)
7. [API et services](#api-et-services)
8. [Bibliothèques utilisées](#bibliothèques-utilisées)

---

## Vue d'ensemble

**Technisol Mali** est une plateforme cartographique web pour la visualisation et l'analyse de données géotechniques au Mali. L'application permet de :

- Visualiser des sites géotechniques sur une carte interactive
- Filtrer les données par zone, lithologie, nappe phréatique, etc.
- Exporter les données en CSV et GeoJSON
- Générer des rapports PDF pour chaque site
- Accéder aux données depuis SharePoint/OneDrive en temps réel

---

## Architecture

### Stack technique

- **Frontend**: React 18 + Vite
- **Cartographie**: Leaflet + react-leaflet
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **PDF**: jsPDF + jspdf-autotable
- **Projections**: proj4

### Structure du projet

```
src/
├── components/          # Composants React
│   ├── MapView.jsx     # Carte principale
│   ├── FilterPanel.jsx # Panneau de filtres
│   ├── SiteDetailsPanel.jsx # Détails d'un site
│   └── ui/             # Composants UI réutilisables
├── hooks/              # Hooks React personnalisés
│   └── useSitesData.js # Hook pour gérer les données
├── lib/                # Utilitaires et services
│   ├── sharepoint-service.js # Service SharePoint
│   ├── utils.js        # Utilitaires (conversion coordonnées, export)
│   ├── report-generator.js # Génération PDF
│   └── real-data.js    # Données locales (fallback)
└── pages/              # Pages de l'application
    ├── HomePage.jsx
    └── MapPage.jsx
```

---

## Pipeline de données

### Flux de données

```
SharePoint/OneDrive Excel
    ↓
sharepoint-service.js (fetchDataFromSharePoint)
    ↓
useSitesData Hook (gestion état + polling)
    ↓
MapView Component (filtrage + conversion coordonnées)
    ↓
Affichage sur carte Leaflet
```

### 1. Récupération des données

Le service `sharepoint-service.js` gère la récupération des données depuis SharePoint :

**Méthode 1 : Export CSV direct**
- Convertit l'URL SharePoint en URL d'export CSV
- Télécharge et parse le fichier CSV
- **Limitation** : Nécessite que le fichier soit partagé publiquement ou un proxy backend pour contourner CORS

**Méthode 2 : Microsoft Graph API**
- Utilise l'API Microsoft Graph avec authentification OAuth2
- Nécessite un token d'accès valide
- Plus sécurisé mais nécessite une configuration

**Méthode 3 : Fallback local**
- Si SharePoint est inaccessible, utilise `real-data.js`
- Garantit que l'application fonctionne même hors ligne

### 2. Mise à jour automatique

Le hook `useSitesData` implémente un système de polling :

- Vérifie les mises à jour toutes les 5 minutes (configurable)
- Compare le timestamp de dernière modification
- Recharge automatiquement les données si une mise à jour est détectée
- Affiche une notification à l'utilisateur

### 3. Traçabilité

Chaque site contient les métadonnées suivantes :
- `ID Projet` : Identifiant unique du projet
- `N_Sondage` : Numéro de sondage
- `Date d'étude` : Date de l'étude
- `Zone` : Zone géographique
- Source des données : SharePoint, Graph API, ou local

---

## Gestion des coordonnées

### Format UTM/MGRS

Les données utilisent le format UTM (Universal Transverse Mercator) avec bande de latitude :
- Format : `"30N 184533"` (zone 30, bande N, easting 184533)
- Format alternatif : `"29P 253450"` (zone 29, bande P, easting 253450)

### Conversion UTM → WGS84

La fonction `convertUtmToLatLng()` dans `utils.js` :

1. **Parsing** : Détecte automatiquement plusieurs formats :
   - `"30N 184533"` (standard)
   - `"30 N : 184533"` (avec espaces et deux-points)
   - `"30N184533"` (sans espace)
   - `"184533"` (numérique seul, zone 30 par défaut)

2. **Validation** :
   - Vérifie que la zone UTM est valide (28-31 pour le Mali)
   - Valide les coordonnées géographiques (10°N-25°N, 13°W-5°E)
   - Affiche des avertissements si les coordonnées sont suspectes

3. **Conversion** : Utilise `proj4` pour la projection :
   ```javascript
   UTM (zone 30, WGS84) → WGS84 (Lat/Lng)
   ```

### Exemple de conversion

```javascript
import { convertUtmToLatLng } from '@/lib/utils';

const coords = convertUtmToLatLng("30N 184533", 1397223);
// Résultat: { lat: 12.6392, lng: -8.0 }
```

### Zones UTM pour le Mali

- **Zone 28** : Ouest du Mali (Kayes)
- **Zone 29** : Centre-Ouest
- **Zone 30** : Centre (Bamako) - **Zone par défaut**
- **Zone 31** : Est

---

## Configuration

### Variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
# URL du fichier SharePoint
VITE_SHAREPOINT_URL=https://technisolmali2-my.sharepoint.com/...

# Intervalle de mise à jour (ms)
VITE_REFRESH_INTERVAL=300000

# Microsoft Graph API (optionnel)
VITE_GRAPH_CLIENT_ID=your-client-id
VITE_GRAPH_TENANT_ID=your-tenant-id
```

### Configuration SharePoint

Pour permettre l'accès direct au fichier :

1. **Option 1 : Partage public**
   - Ouvrir le fichier dans SharePoint
   - Cliquer sur "Partager" → "Toute personne avec le lien"
   - Copier l'URL dans `VITE_SHAREPOINT_URL`

2. **Option 2 : Proxy backend** (recommandé)
   - Créer un endpoint backend qui récupère le fichier
   - Le backend gère l'authentification SharePoint
   - Le frontend appelle le proxy au lieu de SharePoint directement

3. **Option 3 : Microsoft Graph API**
   - Enregistrer l'application dans Azure AD
   - Configurer les permissions (Files.Read)
   - Implémenter le flux OAuth2

---

## Déploiement

### Prérequis

- Node.js 18+
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

### Build de production

```bash
npm run build
```

Les fichiers sont générés dans `dist/`.

### Configuration HTTPS

Pour activer HTTPS en production :

1. **Serveur web** (Nginx, Apache) :
   - Configurer un certificat SSL (Let's Encrypt recommandé)
   - Rediriger HTTP → HTTPS

2. **Vite Preview** :
   ```bash
   vite preview --https
   ```

---

## API et services

### Hook useSitesData

```javascript
import { useSitesData } from '@/hooks/useSitesData';

const {
  sites,        // Tableau des sites
  loading,      // État de chargement
  error,         // Erreur éventuelle
  lastUpdate,    // Timestamp de dernière mise à jour
  dataSource,   // Source des données ('sharepoint', 'graph-api', 'local-fallback')
  refresh,       // Fonction pour forcer le rafraîchissement
} = useSitesData({
  autoRefresh: true,        // Mise à jour automatique
  refreshInterval: 300000,  // 5 minutes
  onDataUpdate: (data) => { // Callback personnalisé
    console.log('Données mises à jour:', data);
  }
});
```

### Service SharePoint

```javascript
import { fetchSitesData, checkDataUpdate } from '@/lib/sharepoint-service';

// Récupérer les données
const result = await fetchSitesData();
if (result.success) {
  console.log('Sites:', result.data);
  console.log('Source:', result.source);
  console.log('Dernière mise à jour:', result.lastUpdate);
}

// Vérifier les mises à jour
const updateCheck = await checkDataUpdate(lastKnownUpdate);
if (updateCheck.hasUpdate) {
  console.log('Nouvelles données disponibles!');
}
```

### Conversion de coordonnées

```javascript
import { convertUtmToLatLng } from '@/lib/utils';

// Format standard
const coords1 = convertUtmToLatLng("30N 184533", 1397223);

// Format avec espaces
const coords2 = convertUtmToLatLng("30 N : 184533", 1397223);

// Format numérique seul (zone 30 par défaut)
const coords3 = convertUtmToLatLng("184533", 1397223);
```

### Export de données

```javascript
import { generateCSV, generateGeoJSON, downloadBlob } from '@/lib/utils';

// Générer CSV
const csv = generateCSV(sites);
downloadBlob(csv, 'sites.csv', 'text/csv');

// Générer GeoJSON
const geoJson = generateGeoJSON(sites);
downloadBlob(geoJson, 'sites.geojson', 'application/geo+json');
```

### Génération de rapports PDF

```javascript
import { generateSiteReport } from '@/lib/report-generator';

const doc = generateSiteReport(site, 'fr'); // 'fr', 'en', ou 'bm'
doc.save('rapport.pdf');
```

---

## Bibliothèques utilisées

### Core

- **react** (^18.2.0) : Bibliothèque UI
- **react-dom** (^18.2.0) : Rendu DOM
- **vite** (^4.4.5) : Build tool et dev server

### Cartographie

- **leaflet** (^1.9.4) : Bibliothèque de cartographie
- **react-leaflet** (^4.2.1) : Bindings React pour Leaflet
- **proj4** (^2.11.0) : Projections cartographiques

### UI

- **tailwindcss** (^3.4.17) : Framework CSS
- **@radix-ui/** : Composants UI accessibles
- **framer-motion** (^11.15.0) : Animations
- **lucide-react** (^0.469.0) : Icônes

### Utilitaires

- **jspdf** (^2.5.1) : Génération PDF
- **jspdf-autotable** (^3.8.1) : Tables dans PDF
- **clsx** (^2.1.1) : Gestion de classes CSS
- **tailwind-merge** (^2.6.0) : Fusion de classes Tailwind

---

## Exemples de conversion

### Format UTM standard

```javascript
// Entrée
coordX = "30N 184533"
northing = 1397223

// Conversion
const result = convertUtmToLatLng(coordX, northing);
// { lat: 12.6392, lng: -8.0 }
```

### Format avec variations

```javascript
// Tous ces formats sont supportés :
convertUtmToLatLng("30N 184533", 1397223);
convertUtmToLatLng("30 N : 184533", 1397223);
convertUtmToLatLng("30N184533", 1397223);
convertUtmToLatLng("184533", 1397223); // Zone 30 par défaut
```

---

## Dépannage

### Problème : CORS lors de la récupération SharePoint

**Solution** : Utiliser un proxy backend ou activer CORS sur SharePoint (non recommandé pour la sécurité).

### Problème : Coordonnées incorrectes

**Vérifier** :
1. Le format UTM est correct (zone + bande + easting)
2. Le northing est un nombre valide
3. La zone UTM correspond à la région (28-31 pour le Mali)

### Problème : Données non mises à jour

**Vérifier** :
1. L'URL SharePoint est correcte dans `.env`
2. Le fichier est accessible (partagé publiquement ou via Graph API)
3. Le polling est activé (`autoRefresh: true`)

---

## Support

Pour toute question ou problème :
- Consulter les logs de la console navigateur
- Vérifier les variables d'environnement
- Tester la connexion SharePoint manuellement

---

**Dernière mise à jour** : 2024



