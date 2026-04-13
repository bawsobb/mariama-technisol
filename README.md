# 🗺️ Technisol Mali - Plateforme Cartographique Géotechnique

Plateforme web interactive pour la visualisation et l'analyse de données géotechniques au Mali.

## ✨ Fonctionnalités

- 🗺️ **Carte interactive** avec Leaflet et OpenStreetMap
- 📊 **Filtres dynamiques** : Zone, Lithologie, Nappe phréatique, ID
- 📥 **Export de données** : CSV et GeoJSON
- 📄 **Rapports PDF** : Génération automatique de fiches techniques
- 🔄 **Mise à jour automatique** : Synchronisation avec SharePoint/OneDrive
- 🌍 **Multilingue** : Français, Anglais, Bambara
- 📱 **Responsive** : Optimisé pour mobile et desktop

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <repository-url>
cd mariama-technisol

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env et ajouter votre URL SharePoint

# Lancer en développement
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

### Build de production

```bash
npm run build
npm run preview
```

## ⚙️ Configuration

### Variables d'environnement

Créer un fichier `.env` à la racine :

```env
# URL du fichier Excel SharePoint
VITE_SHAREPOINT_URL=https://technisolmali2-my.sharepoint.com/...

# Intervalle de mise à jour automatique (ms)
VITE_REFRESH_INTERVAL=300000
```

### Connexion SharePoint

L'application peut se connecter à SharePoint de plusieurs façons :

1. **Export CSV direct** (si le fichier est partagé publiquement)
2. **Microsoft Graph API** (nécessite authentification OAuth2)
3. **Proxy backend** (recommandé - voir `backend-proxy-example/`)

Pour plus de détails, consulter [DOCUMENTATION.md](./DOCUMENTATION.md).

## 📖 Documentation

- [Documentation technique complète](./DOCUMENTATION.md)
- [Guide de déploiement](./DOCUMENTATION.md#déploiement)
- [API et services](./DOCUMENTATION.md#api-et-services)

## 🛠️ Technologies

- **React 18** + **Vite**
- **Leaflet** / **react-leaflet** (cartographie)
- **Tailwind CSS** (styling)
- **Radix UI** (composants)
- **jsPDF** (génération PDF)
- **proj4** (conversion de coordonnées)

## 📋 Structure du projet

```
src/
├── components/       # Composants React
├── hooks/           # Hooks personnalisés
├── lib/             # Services et utilitaires
│   ├── sharepoint-service.js  # Service SharePoint
│   ├── utils.js               # Utilitaires (conversion, export)
│   └── report-generator.js    # Génération PDF
└── pages/           # Pages de l'application
```

## 🌍 Gestion des coordonnées

L'application convertit automatiquement les coordonnées UTM/MGRS vers Latitude/Longitude (WGS84).

**Formats supportés** :
- `"30N 184533"` (format standard)
- `"30 N : 184533"` (avec espaces)
- `"184533"` (numérique seul, zone 30 par défaut)

Pour plus de détails, voir [DOCUMENTATION.md](./DOCUMENTATION.md#gestion-des-coordonnées).

## 🎨 Légende de capacité portante

- 🟢 **Vert** : ≥ 300 kPa (Élevée)
- 🟠 **Orange** : 200-299 kPa (Moyenne)
- 🔴 **Rouge** : < 200 kPa (Faible)

## 📝 Scripts disponibles

```bash
npm run dev      # Lancer en développement
npm run build    # Build de production
npm run preview  # Prévisualiser le build
```

## 🔒 Sécurité

- **HTTPS** : Recommandé en production
- **Authentification** : Système d'authentification pour les contributeurs (à implémenter)
- **CORS** : Utiliser un proxy backend pour SharePoint (voir `backend-proxy-example/`)

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour toute question ou suggestion, ouvrir une issue.

## 📄 Licence

[À définir]

---

**Technisol Mali** - Plateforme cartographique des études géotechniques



