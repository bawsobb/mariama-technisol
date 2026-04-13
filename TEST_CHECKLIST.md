# ✅ Checklist de Test - Technisol Mali

## 🚀 Tests de Base

### 1. Démarrage de l'application
- [x] Serveur démarre sans erreur
- [ ] Application accessible sur http://localhost:3000
- [ ] Pas d'erreurs dans la console du navigateur

### 2. Page d'accueil
- [ ] Page d'accueil s'affiche correctement
- [ ] Navigation fonctionne (Accueil → Carte)
- [ ] Sélecteur de langue fonctionne (FR/EN/BM)
- [ ] Design responsive (mobile/desktop)

### 3. Carte interactive
- [ ] Carte Leaflet s'affiche
- [ ] Marqueurs des sites apparaissent sur la carte
- [ ] Couleurs des marqueurs correspondent à la capacité portante :
  - 🟢 Vert : ≥ 300 kPa
  - 🟠 Orange : 200-299 kPa
  - 🔴 Rouge : < 200 kPa
- [ ] Légende s'affiche correctement
- [ ] Zoom et pan fonctionnent

### 4. Filtres
- [ ] Filtre par Zone fonctionne
- [ ] Filtre par Lithologie fonctionne
- [ ] Filtre par ID (recherche) fonctionne
- [ ] Slider nappe phréatique fonctionne
- [ ] Les filtres se combinent correctement
- [ ] Panneau de filtres responsive (mobile)

### 5. Détails des sites
- [ ] Clic sur un marqueur ouvre le panneau de détails
- [ ] Toutes les informations s'affichent :
  - ID Projet / N° Sondage
  - Zone
  - Type de sondage
  - Coordonnées (UTM et Lat/Lng)
  - Lithologie
  - Nappe phréatique
  - Capacité portante
  - Profondeur d'arrêt
  - Date d'étude
- [ ] Bouton "Voir le rapport PDF" fonctionne
- [ ] Bouton "Télécharger" fonctionne
- [ ] Panneau se ferme correctement

### 6. Export de données
- [ ] Export CSV fonctionne
- [ ] Export GeoJSON fonctionne
- [ ] Les fichiers téléchargés contiennent les bonnes données
- [ ] Les données exportées respectent les filtres actifs

### 7. Génération PDF
- [ ] Rapport PDF se génère correctement
- [ ] Le PDF contient toutes les informations du site
- [ ] Le PDF est multilingue (FR/EN)
- [ ] Le nom du fichier est correct

### 8. Mise à jour automatique
- [ ] Les données se chargent au démarrage
- [ ] Le bouton "Actualiser" fonctionne
- [ ] L'indicateur de chargement s'affiche
- [ ] Les erreurs sont affichées correctement
- [ ] Le fallback sur données locales fonctionne si SharePoint est inaccessible

### 9. Conversion de coordonnées
- [ ] Les coordonnées UTM sont converties correctement
- [ ] Les sites apparaissent aux bonnes positions sur la carte
- [ ] Les formats UTM variés sont supportés :
  - "30N 184533"
  - "30 N : 184533"
  - "30N184533"
  - "184533" (numérique seul)

### 10. Multilingue
- [ ] Français fonctionne
- [ ] Anglais fonctionne
- [ ] Bambara fonctionne
- [ ] Tous les textes sont traduits
- [ ] La langue persiste lors de la navigation

## 🔧 Tests Techniques

### 11. Performance
- [ ] Chargement initial < 3 secondes
- [ ] Pas de lag lors du filtrage
- [ ] Carte fluide (zoom, pan)
- [ ] Pas de fuites mémoire

### 12. Compatibilité navigateurs
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (si disponible)
- [ ] Mobile (Chrome Mobile, Safari Mobile)

### 13. Responsive Design
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Navigation mobile fonctionne
- [ ] Filtres mobile fonctionnent

### 14. Accessibilité
- [ ] Contraste des couleurs suffisant
- [ ] Navigation au clavier fonctionne
- [ ] Les infobulles sont présentes
- [ ] Les labels sont corrects

## 📊 Tests de données

### 15. Données locales (fallback)
- [ ] Les données de `real-data.js` s'affichent
- [ ] Tous les sites sont visibles
- [ ] Les coordonnées sont converties correctement

### 16. Connexion SharePoint (si configurée)
- [ ] Les données SharePoint se chargent
- [ ] Le proxy backend fonctionne (si utilisé)
- [ ] Les erreurs CORS sont gérées
- [ ] Le fallback fonctionne en cas d'erreur

## 🐛 Tests d'erreurs

### 17. Gestion d'erreurs
- [ ] Erreur de connexion SharePoint affichée
- [ ] Erreur de conversion de coordonnées gérée
- [ ] Erreur de génération PDF gérée
- [ ] Messages d'erreur clairs et utiles

## 📝 Notes de test

### Date du test : ___________
### Testeur : ___________
### Navigateur : ___________
### Version Node.js : ___________

### Problèmes rencontrés :
1. 
2. 
3. 

### Commentaires :
___________________________________________________



