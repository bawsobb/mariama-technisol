# Backend Proxy pour SharePoint

Ce serveur proxy permet de récupérer les données SharePoint depuis le backend, contournant ainsi les restrictions CORS du navigateur.

## Installation

```bash
cd backend-proxy-example
npm install
```

## Configuration

Créer un fichier `.env` :

```env
PORT=3001
SHAREPOINT_URL=https://technisolmali2-my.sharepoint.com/...
```

## Utilisation

```bash
# Démarrer le serveur
npm start

# Ou en mode développement avec auto-reload
npm run dev
```

Le serveur sera accessible sur `http://localhost:3001`

## Endpoints

### GET /api/sharepoint/data

Récupère les données depuis SharePoint et les retourne en JSON.

**Réponse** :
```json
{
  "success": true,
  "data": [...],
  "source": "sharepoint",
  "lastUpdate": "2024-01-01T00:00:00.000Z",
  "count": 10
}
```

### GET /api/sharepoint/check-update?lastUpdate=...

Vérifie si les données ont été mises à jour.

**Réponse** :
```json
{
  "hasUpdate": true,
  "lastUpdate": "2024-01-01T00:00:00.000Z"
}
```

### GET /health

Vérifie l'état du serveur.

## Configuration du frontend

Dans le fichier `.env` du frontend, ajouter :

```env
VITE_API_URL=http://localhost:3001
```

Puis modifier `sharepoint-service.js` pour utiliser l'API proxy au lieu de SharePoint directement.



