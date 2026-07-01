# Guide d'hébergement gratuit — Iconic Ashad

Ce guide explique comment publier gratuitement le site sur **GitHub Pages** et sur **Netlify**. Aucune des deux méthodes ne nécessite de serveur payant ni de configuration complexe : le site est 100% statique (HTML/CSS/JS), ce qui les rend idéales.

---

## Option A — GitHub Pages

### Étape 1 : Créer un compte GitHub
Si ce n'est pas déjà fait, créez un compte gratuit sur [github.com](https://github.com).

### Étape 2 : Créer un nouveau dépôt (repository)
1. Cliquez sur **"New repository"**.
2. Donnez-lui un nom, par exemple `iconic-ashad`.
3. Laissez-le en **Public**.
4. Cliquez sur **"Create repository"**.

### Étape 3 : Envoyer les fichiers du projet
**Sans utiliser la ligne de commande (interface web) :**
1. Sur la page du dépôt, cliquez sur **"uploading an existing file"**.
2. Glissez-déposez tout le contenu du dossier `iconic-ashad` (fichiers et sous-dossiers : `index.html`, `css/`, `js/`, `assets/`, etc.).
3. Cliquez sur **"Commit changes"**.

**Avec Git en ligne de commande :**
```bash
cd iconic-ashad
git init
git add .
git commit -m "Premier déploiement d'Iconic Ashad"
git branch -M main
git remote add origin https://github.com/VOTRE-NOM-UTILISATEUR/iconic-ashad.git
git push -u origin main
```

### Étape 4 : Activer GitHub Pages
1. Dans le dépôt, allez dans **Settings** (Paramètres).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous **"Build and deployment"** → **Source**, sélectionnez **"Deploy from a branch"**.
4. Choisissez la branche **`main`** et le dossier **`/ (root)`**.
5. Cliquez sur **Save**.

### Étape 5 : Accéder au site
Après 1 à 2 minutes, le site sera accessible à l'adresse :
```
https://VOTRE-NOM-UTILISATEUR.github.io/iconic-ashad/
```

### Mettre à jour le site
Il suffit de renvoyer (push) les nouveaux fichiers modifiés sur la branche `main` — GitHub Pages republie automatiquement.

---

## Option B — Netlify

### Méthode 1 : Glisser-déposer (la plus simple, sans compte GitHub)

1. Créez un compte gratuit sur [netlify.com](https://www.netlify.com).
2. Une fois connecté, allez sur la page **"Sites"** de votre tableau de bord.
3. Repérez la zone indiquant **"Drag and drop your site output folder here"**.
4. Glissez-déposez directement le dossier complet `iconic-ashad` (celui qui contient `index.html` à la racine).
5. Netlify déploie automatiquement le site et fournit une URL du type :
   ```
   https://nom-aleatoire-genere.netlify.app
   ```
6. Vous pouvez renommer ce sous-domaine dans **Site settings → Change site name**.

### Méthode 2 : Connexion via GitHub (déploiement automatique)

1. Poussez d'abord le projet sur un dépôt GitHub (voir Option A, étapes 1 à 3).
2. Sur Netlify, cliquez sur **"Add new site" → "Import an existing project"**.
3. Choisissez **GitHub** et autorisez Netlify à accéder à vos dépôts.
4. Sélectionnez le dépôt `iconic-ashad`.
5. Laissez les champs **Build command** vides et **Publish directory** sur `/` (le site est statique, aucune compilation n'est nécessaire).
6. Cliquez sur **Deploy site**.

Avec cette méthode, chaque nouveau `push` sur GitHub redéploie automatiquement le site sur Netlify.

### Ajouter un nom de domaine personnalisé (optionnel, sur les deux plateformes)
Dans les paramètres du site (GitHub Pages : *Settings → Pages → Custom domain* ; Netlify : *Domain settings → Add custom domain*), vous pouvez relier un nom de domaine que vous possédez déjà.

---

## Vérifications après déploiement

- Vérifiez que la page s'affiche correctement et que les polices Google Fonts se chargent (connexion internet requise pour les polices).
- Testez l'ajout d'un défi, d'un objectif et la sauvegarde des paramètres pour confirmer que le `localStorage` fonctionne sur le domaine publié.
- Testez le site sur mobile pour confirmer le responsive.

---

## Récapitulatif rapide

| Plateforme | Compte requis | Vitesse de mise en ligne | Déploiement continu |
|---|---|---|---|
| GitHub Pages | Compte GitHub | ~2 minutes | Oui (via push) |
| Netlify (glisser-déposer) | Compte Netlify | Quelques secondes | Non (manuel) |
| Netlify (via GitHub) | Compte GitHub + Netlify | ~2 minutes | Oui (automatique) |

Les deux solutions sont entièrement gratuites pour un projet statique comme Iconic Ashad.
