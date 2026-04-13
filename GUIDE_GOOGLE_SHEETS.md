# 📊 Guide : Connexion à Google Sheets

## 🎯 Avantages de Google Sheets

- ✅ **Pas de problème CORS** (API publique bien documentée)
- ✅ **Gratuit** jusqu'à un certain quota
- ✅ **Facile à partager** et collaborer
- ✅ **Mise à jour en temps réel**
- ✅ **Interface familière** (Excel-like)

---

## 📋 Étape 1 : Créer un Google Sheet

1. Aller sur https://sheets.google.com
2. Créer un nouveau fichier
3. **Copier l'ID du spreadsheet** depuis l'URL :
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
   ```
   L'ID est la partie entre `/d/` et `/edit`

4. **Structurer les données** :
   - Première ligne = en-têtes (colonnes)
   - Lignes suivantes = données
   - Exemple :
     ```
     ID Projet | N_Sondage | Zone | Coordonnées X (UTM/MGRS Est) | Coordonnées Y (UTM/MGRS Nord) | ...
     PROJ-001  | S-01      | Sotuba | 30N 184533 | 1397223 | ...
     ```

---

## 🔑 Étape 2 : Obtenir les credentials Google

### Option A : API Key (Simple - pour sheets publics ou partagés)

1. **Aller sur** https://console.cloud.google.com
2. **Créer un projet** (ou utiliser un existant)
3. **Activer Google Sheets API** :
   - APIs & Services → Library
   - Chercher "Google Sheets API"
   - Cliquer sur "Enable"
4. **Créer une API Key** :
   - APIs & Services → Credentials
   - Cliquer sur "Create Credentials" → "API Key"
   - **Copier la clé** (elle commence par `AIza...`)
   - (Optionnel) Restreindre la clé aux APIs Google Sheets

5. **Partager le Google Sheet** :
   - Ouvrir le sheet
   - Cliquer sur "Partager" (Share)
   - Ajouter l'email du service account OU rendre public en lecture seule
   - Pour public : "Get shareable link" → "Anyone with the link can view"

### Option B : Service Account (Recommandé pour production)

1. **Aller sur** https://console.cloud.google.com
2. **Créer un projet** (ou utiliser un existant)
3. **Activer Google Sheets API** (comme ci-dessus)
4. **Créer un Service Account** :
   - APIs & Services → Credentials
   - Cliquer sur "Create Credentials" → "Service Account"
   - Nom : "technisol-sheets-reader"
   - Cliquer sur "Create and Continue"
   - Rôle : "Viewer" (ou aucun rôle)
   - Cliquer sur "Done"
5. **Créer une clé** :
   - Cliquer sur le service account créé
   - Onglet "Keys"
   - "Add Key" → "Create new key"
   - Format : JSON
   - Télécharger le fichier JSON
6. **Noter les informations** du fichier JSON :
   ```json
   {
     "client_email": "technisol-sheets-reader@project-id.iam.gserviceaccount.com",
     "private_key": "-----BEGIN PRIVATE KEY-----\n..."
   }
   ```
7. **Partager le Google Sheet avec le service account** :
   - Ouvrir le Google Sheet
   - Cliquer sur "Partager"
   - Ajouter l'email du service account (celui dans `client_email`)
   - Permission : "Viewer"

---

## ⚙️ Étape 3 : Configurer le serveur proxy

### Installation des dépendances

```bash
cd backend-proxy-example
npm install googleapis
```

### Configuration avec API Key (Option A)

Créer un fichier `.env` dans `backend-proxy-example/` :

```env
SPREADSHEET_ID=votre-spreadsheet-id-ici
GOOGLE_API_KEY=AIzaSyC...votre-api-key
PORT=3001
```

### Configuration avec Service Account (Option B)

Créer un fichier `.env` dans `backend-proxy-example/` :

```env
SPREADSHEET_ID=votre-spreadsheet-id-ici
GOOGLE_SERVICE_ACCOUNT_EMAIL=technisol-sheets-reader@project-id.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
PORT=3001
```

**⚠️ Important** : Pour `GOOGLE_PRIVATE_KEY`, mettre toute la clé entre guillemets et garder les `\n`

### Démarrer le serveur

```bash
# Avec API Key
node server-google-sheets.js

# Ou avec variables d'environnement
GOOGLE_API_KEY=xxx SPREADSHEET_ID=yyy node server-google-sheets.js
```

---

## 🎨 Étape 4 : Configurer le frontend

Créer/modifier le fichier `.env.local` à la racine du projet :

```env
VITE_API_URL=http://localhost:3001
VITE_DATA_SOURCE_TYPE=google-sheets
```

Redémarrer le serveur Vite :

```bash
npm run dev
```

---

## ✅ Vérification

1. **Tester l'endpoint du proxy** :
   ```
   http://localhost:3001/api/google-sheets/data
   ```
   Vous devriez voir du JSON avec vos données.

2. **Tester l'application** :
   - Ouvrir http://localhost:3000
   - Les données du Google Sheet devraient s'afficher sur la carte

3. **Vérifier les logs** :
   - Le serveur proxy affiche les requêtes
   - Vérifier qu'il n'y a pas d'erreurs

---

## 🔧 Dépannage

### Erreur : "PERMISSION_DENIED"

**Solution** :
- Vérifier que le Google Sheet est partagé avec le service account (si utilisé)
- Ou rendre le sheet public en lecture seule
- Vérifier que l'API Key a les bonnes restrictions

### Erreur : "NOT_FOUND"

**Solution** :
- Vérifier que le `SPREADSHEET_ID` est correct
- L'ID est dans l'URL : `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

### Erreur : "API key not valid"

**Solution** :
- Vérifier que l'API Key est correcte
- Vérifier que Google Sheets API est activée dans le projet
- Vérifier les restrictions de l'API Key

### Erreur : "Invalid credentials"

**Solution** :
- Vérifier le format de `GOOGLE_PRIVATE_KEY` (doit inclure `\n`)
- Vérifier que le service account email est correct
- Vérifier que le service account a accès au sheet

---

## 📊 Structure des données recommandée

Votre Google Sheet devrait avoir cette structure :

| ID Projet | N_Sondage | Type de Sondage | Zone | Coordonnées X (UTM/MGRS Est) | Coordonnées Y (UTM/MGRS Nord) | Profondeur d'arrêt | Lithologie | Nappe phréatique (m) | Capacité portante (bars) | Profondeur de calcul | Date d'étude |
|-----------|-----------|-----------------|------|------------------------------|------------------------------|-------------------|------------|---------------------|-------------------------|---------------------|--------------|
| PROJ-001  | S-01      | Carottage       | Sotuba | 30N 184533 | 1397223 | 15.5 | Latérite | 8.2 | 3.5 | 2.0 | 2024-05-15 |

---

## 🚀 Avantages vs SharePoint

| Fonctionnalité | Google Sheets | SharePoint |
|----------------|---------------|------------|
| CORS | ✅ Pas de problème | ❌ Problème CORS |
| Configuration | ✅ Simple (API Key) | ⚠️ Complexe (OAuth) |
| Coût | ✅ Gratuit | ⚠️ Nécessite licence |
| Partage | ✅ Facile | ⚠️ Plus complexe |
| Mise à jour | ✅ Temps réel | ⚠️ Selon configuration |

---

## 📝 Résumé rapide

1. ✅ Créer un Google Sheet avec vos données
2. ✅ Obtenir une API Key Google (ou Service Account)
3. ✅ Configurer le proxy avec `SPREADSHEET_ID` et `GOOGLE_API_KEY`
4. ✅ Démarrer le serveur proxy
5. ✅ Configurer le frontend avec `VITE_DATA_SOURCE_TYPE=google-sheets`
6. ✅ Tester !

---

**C'est beaucoup plus simple que SharePoint ! 🎉**

