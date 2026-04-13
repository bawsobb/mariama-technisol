# 🔄 Redémarrer le serveur proxy

## ⚠️ Important

Les modifications du code nécessitent un **redémarrage du serveur proxy** pour prendre effet.

## 🔄 Étapes pour redémarrer

1. **Dans la fenêtre PowerShell du serveur proxy** :
   - Appuyer sur **Ctrl+C** pour arrêter le serveur

2. **Redémarrer le serveur** :
   ```bash
   cd backend-proxy-example
   node start-google-sheets.js
   ```

3. **Vérifier que le serveur démarre correctement** :
   Vous devriez voir :
   ```
   🚀 Serveur proxy Google Sheets démarré sur http://localhost:3001
   ```

4. **Actualiser le navigateur** (F5) sur http://localhost:3000

## ✅ Résultat attendu

Après redémarrage :
- ✅ Les coordonnées sont extraites depuis les index 4 et 5
- ✅ 107 sites avec coordonnées valides
- ✅ Les marqueurs apparaissent sur la carte
- ✅ Plus d'erreurs "Coordonnées manquantes"

---

**Redémarrez le serveur proxy maintenant ! 🔄**

