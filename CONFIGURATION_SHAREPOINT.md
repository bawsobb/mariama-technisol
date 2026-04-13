# 🔧 Configuration pour utiliser uniquement SharePoint

## ✅ Configuration effectuée

1. **Serveur proxy démarré** sur le port 3001
2. **Code modifié** pour utiliser uniquement SharePoint (pas de fallback local)
3. **Fichier .env.local créé** avec l'URL du proxy

## 📋 Vérifications

### 1. Serveur proxy
Le serveur proxy doit être en cours d'exécution :
```bash
# Vérifier que le port 3001 est actif
netstat -ano | findstr :3001
```

### 2. Fichier .env.local
Le fichier `.env.local` doit contenir :
```
VITE_API_URL=http://localhost:3001
```

### 3. Redémarrer l'application frontend
Après avoir créé/modifié `.env.local`, **redémarrer le serveur Vite** :
```bash
# Arrêter le serveur (Ctrl+C)
# Puis relancer
npm run dev
```

## 🚀 Fonctionnement

1. **Frontend** (port 3000) → Appelle le proxy backend
2. **Proxy backend** (port 3001) → Récupère les données SharePoint
3. **SharePoint** → Retourne le fichier Excel/CSV
4. **Proxy** → Parse et retourne JSON au frontend
5. **Frontend** → Affiche les données sur la carte

## ⚠️ Si ça ne fonctionne pas

### Erreur : "Impossible de récupérer les données SharePoint"

1. **Vérifier que le proxy est démarré** :
   ```bash
   cd backend-proxy-example
   npm start
   ```

2. **Vérifier l'URL SharePoint** dans `backend-proxy-example/server.js`

3. **Vérifier les logs du proxy** pour voir les erreurs

4. **Tester l'endpoint directement** :
   ```
   http://localhost:3001/api/sharepoint/data
   ```

### Erreur : "CORS" ou "Failed to fetch"

- Le proxy devrait résoudre ce problème
- Vérifier que `VITE_API_URL` est bien défini dans `.env.local`
- Redémarrer le serveur Vite après modification de `.env.local`

## 📝 Notes

- **Pas de données locales** : L'application n'utilise plus les données de fallback
- **Erreur si SharePoint inaccessible** : L'application affichera une erreur claire
- **Proxy obligatoire** : Le proxy est nécessaire pour contourner CORS

---

**L'application utilise maintenant uniquement les données SharePoint ! 🎯**



