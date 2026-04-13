# 🧪 Guide de Test Rapide - Technisol Mali

## ✅ Vérifications rapides

### 1. Accès à l'application
1. Ouvrir votre navigateur
2. Aller sur **http://localhost:3000**
3. Vérifier que la page d'accueil s'affiche

### 2. Test de navigation
- [ ] Cliquer sur "Carte" dans le menu → doit afficher la carte
- [ ] Cliquer sur "Accueil" → doit revenir à la page d'accueil
- [ ] Tester le sélecteur de langue (FR/EN/BM)

### 3. Test de la carte
- [ ] La carte du Mali s'affiche
- [ ] Des marqueurs colorés apparaissent (points sur la carte)
- [ ] Cliquer sur un marqueur → panneau de détails s'ouvre
- [ ] Vérifier les couleurs :
  - 🟢 Vert = capacité portante élevée (≥300 kPa)
  - 🟠 Orange = moyenne (200-299 kPa)
  - 🔴 Rouge = faible (<200 kPa)

### 4. Test des filtres
1. Ouvrir le panneau de filtres (à gauche sur desktop, bouton "Filtres" sur mobile)
2. Tester chaque filtre :
   - [ ] Zone : sélectionner une zone → les marqueurs se filtrent
   - [ ] Lithologie : sélectionner un type → les marqueurs se filtrent
   - [ ] Recherche ID : taper un ID → les marqueurs se filtrent
   - [ ] Nappe phréatique : déplacer le slider → les marqueurs se filtrent

### 5. Test des exports
- [ ] Cliquer sur "CSV" → un fichier CSV se télécharge
- [ ] Cliquer sur "GeoJSON" → un fichier GeoJSON se télécharge
- [ ] Ouvrir les fichiers → vérifier qu'ils contiennent les données

### 6. Test du rapport PDF
1. Cliquer sur un marqueur pour ouvrir les détails
2. Cliquer sur "Voir le rapport PDF"
3. [ ] Un fichier PDF se télécharge
4. [ ] Ouvrir le PDF → vérifier qu'il contient les informations du site

### 7. Test de l'actualisation
- [ ] Cliquer sur le bouton "Actualiser" (icône de rafraîchissement)
- [ ] Vérifier que les données se rechargent

## 🐛 Problèmes courants

### La carte ne s'affiche pas
- Vérifier la console du navigateur (F12) pour les erreurs
- Vérifier que les tuiles OpenStreetMap se chargent

### Les marqueurs n'apparaissent pas
- Vérifier que les données se chargent (voir la console)
- Vérifier que les coordonnées sont converties correctement

### Erreur CORS
- Normal si SharePoint n'est pas accessible directement
- L'application utilise les données locales en fallback
- Pour utiliser SharePoint, configurer le proxy backend

### Le PDF ne se génère pas
- Vérifier la console pour les erreurs
- Vérifier que jsPDF est installé

## 📊 Vérification des données

### Données attendues
L'application devrait afficher **6 sites** par défaut (données locales) :
- PROJ-001 (Sotuba)
- PROJ-002 (ACI 2000)
- PROJ-003 (Badalabougou)
- PROJ-004 (Sebenikoro)
- PROJ-006 (Kayes)
- PROJ-007 (Mopti)

### Vérifier les coordonnées
Les sites doivent apparaître aux bonnes positions :
- Bamako : environ 12.6°N, -8.0°W
- Kayes : environ 14.4°N, -11.4°W
- Mopti : environ 14.5°N, -4.2°W

## 🎯 Tests à effectuer

1. **Test fonctionnel** : Toutes les fonctionnalités de base
2. **Test visuel** : Design et responsive
3. **Test de performance** : Rapidité de chargement
4. **Test de compatibilité** : Différents navigateurs
5. **Test d'erreurs** : Gestion des cas d'erreur

## 📝 Rapport de test

Après les tests, remplir le fichier `TEST_CHECKLIST.md` avec vos observations.

---

**Bon test ! 🚀**



