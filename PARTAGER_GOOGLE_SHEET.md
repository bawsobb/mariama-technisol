# 🔓 Partager votre Google Sheet

## ⚠️ Problème détecté

Le Google Sheet n'est pas accessible avec l'API Key. Il faut le partager publiquement.

## ✅ Solution : Partager le Google Sheet

### Étape 1 : Ouvrir votre Google Sheet

1. Aller sur https://sheets.google.com
2. Ouvrir le fichier avec l'ID : `1CGnytfRvzHNUg3P7HeHoq8vWjN-dK1sWW0otbNzrU6w`

### Étape 2 : Partager publiquement

1. **Cliquer sur le bouton "Partager"** (en haut à droite)
2. Dans la fenêtre qui s'ouvre, cliquer sur **"Modifier l'accès"** ou **"Change to anyone with the link"**
3. Sélectionner **"N'importe qui disposant du lien"** ou **"Anyone with the link"**
4. Choisir **"Lecteur"** ou **"Viewer"** (pas "Éditeur")
5. Cliquer sur **"Terminé"** ou **"Done"**

### Alternative : Via les paramètres

1. Ouvrir le Google Sheet
2. **Fichier** → **Partager** → **Publier sur le Web**
3. Sélectionner **"Feuille de calcul entière"** ou **"Entire spreadsheet"**
4. Choisir le format **"CSV"** (optionnel, pour l'export)
5. Cocher **"Publier le contenu sur le Web"**
6. Cliquer sur **"Publier"**

---

## 🔍 Vérification

Après avoir partagé le fichier, tester à nouveau :

```bash
cd backend-proxy-example
node test-connection.js
```

Vous devriez voir :
```
✅ Connexion réussie !
📋 Nombre de lignes: X
```

---

## 📝 Note importante

⚠️ **Sécurité** : Partager un fichier publiquement signifie que n'importe qui avec le lien peut le voir.

✅ **Lecture seule** : Le partage en "Viewer" empêche la modification.

🔒 **Alternative sécurisée** : Si vous ne voulez pas partager publiquement, utilisez un Service Account (voir GUIDE_GOOGLE_SHEETS.md).

---

## 🚀 Une fois partagé

1. Le test de connexion devrait fonctionner
2. Démarrer le serveur proxy : `node start-google-sheets.js`
3. L'application frontend pourra récupérer les données

---

**Partagez le fichier et testez à nouveau ! 🔓**

