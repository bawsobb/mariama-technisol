# 🔧 Correction du mapping des colonnes

## Problème identifié

Les noms de colonnes du Google Sheet ne correspondent pas exactement à ceux attendus par le frontend :

**Google Sheet utilise** :
- `Coordonnées X` (sans "UTM/MGRS Est")
- `Coordonnées Y` (sans "UTM/MGRS Nord")  
- `Profondeur d_arret` (avec underscore)
- `Nappe phréatique (m)` peut contenir "NEANT"

**Frontend attend** :
- `Coordonnées X (UTM/MGRS Est)`
- `Coordonnées Y (UTM/MGRS Nord)`
- `Profondeur d'arrêt` (avec apostrophe)
- `Nappe phréatique (m)` en nombre

## ✅ Solution appliquée

Le serveur proxy a été modifié pour :
1. **Mapper automatiquement** les noms de colonnes
2. **Convertir "NEANT"** en 0 pour la nappe phréatique
3. **Normaliser les nombres** pour la capacité portante

## 🔄 Redémarrer le serveur proxy

Pour que les changements prennent effet :

1. **Arrêter le serveur proxy** actuel (Ctrl+C dans la fenêtre)
2. **Redémarrer** :
   ```bash
   cd backend-proxy-example
   node start-google-sheets.js
   ```

3. **Actualiser le navigateur** (F5)

## ✅ Vérification

Après redémarrage, vous devriez voir :
- ✅ **107 sites** chargés (au lieu de 0)
- ✅ Les marqueurs apparaissent sur la carte
- ✅ Les coordonnées sont correctement converties

---

**Redémarrez le serveur proxy et actualisez l'application ! 🔄**

