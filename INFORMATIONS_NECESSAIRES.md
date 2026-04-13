# 📋 Informations nécessaires pour éviter CORS

## 🎯 Option la plus simple : Vérifier l'accès au fichier

### Question 1 : Le fichier est-il accessible sans login ?

**Test rapide** :
1. Ouvrir un navigateur en navigation privée
2. Aller sur l'URL du fichier SharePoint
3. Le fichier s'ouvre-t-il sans demander de login ?

- ✅ **Oui** → Le proxy actuel devrait fonctionner
- ❌ **Non** → Besoin d'authentification (voir ci-dessous)

---

## 🔑 Option avec authentification : Microsoft Graph API

### Informations à fournir :

#### 1. **Client ID (Application ID)**
```
Format : xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
Exemple : 12345678-1234-1234-1234-123456789abc
```

#### 2. **Client Secret**
```
Format : Chaîne de caractères générée
Exemple : abc~DEF123ghi456JKL789mno
```

#### 3. **Tenant ID (Directory ID)**
```
Format : xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
Exemple : 87654321-4321-4321-4321-cba987654321
```

### Comment obtenir ces informations :

#### Méthode 1 : Via Azure Portal (Recommandé)

1. **Aller sur** https://portal.azure.com
2. **Se connecter** avec votre compte Microsoft 365
3. **Aller dans** : Azure Active Directory → App registrations
4. **Créer une nouvelle application** :
   - Cliquer sur "New registration"
   - Nom : "Technisol SharePoint Access"
   - Supported account types : "Accounts in this organizational directory only"
   - Cliquer sur "Register"
5. **Noter le Client ID** (Application ID) affiché
6. **Créer un Client Secret** :
   - Aller dans "Certificates & secrets"
   - Cliquer sur "New client secret"
   - Description : "Technisol Secret"
   - Expires : Choisir une durée (ex: 24 months)
   - Cliquer sur "Add"
   - **⚠️ IMPORTANT : Copier immédiatement la valeur** (elle ne sera plus visible après)
7. **Noter le Tenant ID** :
   - Dans "Overview" de l'application
   - Directory (tenant) ID
8. **Ajouter les permissions** :
   - Aller dans "API permissions"
   - Cliquer sur "Add a permission"
   - Sélectionner "Microsoft Graph"
   - Choisir "Application permissions"
   - Ajouter : `Files.Read.All` ou `Sites.Read.All`
   - Cliquer sur "Grant admin consent"

#### Méthode 2 : Via PowerShell (Alternative)

```powershell
# Se connecter à Azure AD
Connect-AzureAD

# Créer une application
$app = New-AzureADApplication -DisplayName "Technisol SharePoint Access"

# Obtenir le Client ID
$app.AppId

# Créer un secret
$secret = New-AzureADApplicationPasswordCredential -ObjectId $app.ObjectId

# Obtenir le Tenant ID
(Get-AzureADTenantDetail).ObjectId
```

---

## 📝 Format de réponse attendu

Une fois que vous avez les informations, vous pouvez me les donner dans ce format :

```
CLIENT_ID=12345678-1234-1234-1234-123456789abc
CLIENT_SECRET=abc~DEF123ghi456JKL789mno
TENANT_ID=87654321-4321-4321-4321-cba987654321
```

**⚠️ SÉCURITÉ** : Ne partagez jamais ces informations publiquement. Envoyez-les de manière sécurisée.

---

## 🚀 Ce que je ferai avec ces informations

Une fois que vous me donnez les informations, je vais :

1. ✅ Créer un fichier `.env` sécurisé dans `backend-proxy-example/`
2. ✅ Modifier le serveur proxy pour utiliser l'authentification
3. ✅ Installer les dépendances nécessaires (`@azure/msal-node`)
4. ✅ Tester la connexion
5. ✅ Configurer le frontend pour utiliser le proxy authentifié

---

## 🔄 Alternative : Token d'accès direct

Si vous avez déjà un **token d'accès** valide, je peux l'utiliser directement :

```
ACCESS_TOKEN=eyJ0eXAiOiJKV1QiLCJub...
```

**Note** : Les tokens expirent généralement après 1 heure, donc cette solution est temporaire.

---

## ❓ Questions rapides

1. **Avez-vous accès à Azure Portal ?**
   - Oui → On crée l'application ensemble
   - Non → On cherche une autre solution

2. **Le fichier SharePoint est-il dans OneDrive personnel ou SharePoint site ?**
   - OneDrive personnel → Besoin de permissions `Files.Read`
   - SharePoint site → Besoin de permissions `Sites.Read.All`

3. **Préférez-vous** :
   - 🔑 Authentification complète (recommandé pour production)
   - 🔄 Token temporaire (pour test rapide)
   - 🌐 Partage public (si possible)

---

**Dites-moi quelle option vous convient et je vous guiderai étape par étape ! 🚀**



