# Iconic Ashad

Plateforme web de développement personnel gamifiée : défis quotidiens, objectifs, récompenses, système d'XP et de niveaux, calendrier de discipline, journal personnel, statistiques, badges et citations — le tout construit en **HTML5, CSS3 et JavaScript natif (Vanilla JS)**, sans framework ni bibliothèque externe.

---

## 1. Présentation du projet

Iconic Ashad transforme la construction de bonnes habitudes en un système visible et gratifiant. Chaque défi terminé rapporte de l'expérience (XP), fait progresser un niveau, alimente un streak sur un calendrier, et peut être échangé contre des récompenses personnalisées. L'ensemble des données de l'utilisateur est sauvegardé localement dans le navigateur (`localStorage`) : aucun serveur, aucune base de données, aucune dépendance réseau n'est nécessaire pour faire fonctionner le site.

Le projet a été conçu pour être présentable dans un cadre académique ou professionnel : code commenté, structure claire, accessibilité soignée, et documentation complète.

---

## 2. Fonctionnalités

- **Hero** animé avec anneau de progression XP (élément signature du design).
- **À propos** : mission et philosophie du projet.
- **Les piliers** : 6 cartes (Discipline, Mental, Habitudes, Productivité, Objectifs, Santé) avec animations au survol.
- **Défis quotidiens** : ajout, modification, suppression, choix de difficulté (facile / moyen / difficile / très difficile), icône emoji, date limite, couleur personnalisée. Filtres (tous / en cours / terminés).
- **Mes objectifs** : ajout, modification, suppression, priorité (haute / moyenne / basse), date cible, barre de progression ajustable par curseur.
- **Récompenses** : création, modification, suppression, coût en XP, déblocage automatique quand l'XP est suffisant.
- **Système d'XP** : facile = 10 XP, moyen = 25 XP, difficile = 50 XP, très difficile = 100 XP. Historique des gains, barre de progression, anneau circulaire animé.
- **Niveaux** : de "Débutant" (niveau 1) à "Ashad Legend" (niveau 50), avec paliers intermédiaires (Discipliné, Mental d'acier, Iconic...).
- **Calendrier interactif** : chaque jour peut être marqué réussi (vert), partiel (jaune) ou échoué (rouge) d'un simple clic. Navigation mois par mois.
- **Journal personnel** : humeur du jour (sélecteur d'emojis), ce qui a été appris, ce qu'il faut améliorer. Historique des entrées.
- **Statistiques** : défis réalisés, objectifs atteints, XP gagnés, streak actuel, meilleur streak, taux de réussite, temps estimé investi — avec graphiques en barres 100% CSS/JS (aucune bibliothèque de graphique).
- **Badges** : 7 badges débloquables automatiquement selon la progression (premier défi, 7 jours de suite, 30 jours, 100 défis, etc.).
- **Citation du jour** : citation déterministe par jour + bouton "nouvelle citation", gestion complète (ajout/suppression) des citations personnelles.
- **Paramètres** : nom affiché, photo de profil, couleur principale personnalisable, mode sombre/clair, réinitialisation complète des données.
- **Contact** : formulaire professionnel avec validation native et message de confirmation.
- **Footer** moderne avec navigation secondaire.
- **Responsive** : adapté ordinateur / tablette / smartphone, menu burger sur mobile.
- **Accessibilité** : balises sémantiques, alternatives textuelles, navigation clavier, focus visibles, contraste soigné.
- **SEO** : meta description, mots-clés, Open Graph, favicon, structure de titres logique (h1 → h2 → h3).

---

## 3. Architecture des dossiers

```
iconic-ashad/
├── index.html                 → Structure complète de la page (une seule page, ancres de navigation)
├── css/
│   └── style.css               → Tous les styles (variables, layout, animations, responsive)
├── js/
│   └── script.js                → Toute la logique applicative (état, LocalStorage, CRUD, rendu)
├── assets/
│   ├── images/
│   │   └── default-avatar.svg   → Avatar par défaut (paramètres)
│   ├── icons/
│   │   └── favicon.svg          → Favicon du site
│   └── fonts/                   → Dossier réservé si des polices locales sont ajoutées
├── README.md                    → Ce document
├── GUIDE_PERSONNALISATION.md    → Guide détaillé pour personnaliser le site
└── GUIDE_HEBERGEMENT.md         → Guide pour publier le site gratuitement (GitHub Pages / Netlify)
```

---

## 4. Technologies utilisées

| Technologie | Usage |
|---|---|
| HTML5 | Structure sémantique de la page |
| CSS3 | Mise en page (Grid/Flexbox), variables CSS, animations, responsive |
| JavaScript (Vanilla JS, ES6+) | Toute la logique interactive, gestion d'état, LocalStorage |
| Google Fonts | Polices *Space Grotesk*, *Inter*, *JetBrains Mono* (chargées via lien `<link>`, aucun JS externe) |

Aucun framework CSS (Bootstrap, Tailwind...), aucune bibliothèque JavaScript (jQuery, GSAP, React...) n'est utilisé.

---

## 5. Procédure d'installation

Aucune installation n'est nécessaire : le projet ne dépend d'aucun gestionnaire de paquets (npm, etc.) et ne nécessite aucune compilation.

1. Télécharger et extraire le dossier `iconic-ashad`.
2. Vérifier que la structure de fichiers ci-dessus est intacte (surtout les chemins relatifs `css/style.css` et `js/script.js`).

---

## 6. Lancement en local

Trois méthodes possibles :

**Méthode 1 — Ouverture directe**
Double-cliquer sur `index.html`. Il s'ouvrira dans le navigateur par défaut. (Certaines fonctionnalités comme l'upload de photo peuvent nécessiter un vrai serveur local selon le navigateur.)

**Méthode 2 — Serveur local avec Python** (recommandé)
```bash
cd iconic-ashad
python3 -m http.server 8000
```
Puis ouvrir `http://localhost:8000` dans le navigateur.

**Méthode 3 — Extension VS Code "Live Server"**
Installer l'extension *Live Server*, clic droit sur `index.html` → "Open with Live Server".

---

## 7. Personnalisation

Voir le fichier **`GUIDE_PERSONNALISATION.md`** pour un guide détaillé, section par section, expliquant comment modifier les couleurs, polices, textes, citations, récompenses, badges, défis et objectifs par défaut, slogan et footer.

---

## 8. Maintenance

- **Données utilisateur** : toutes les données (défis, objectifs, récompenses, XP, journal, calendrier, paramètres) sont stockées dans le `localStorage` du navigateur sous la clé `iconicAshad_state_v1`. Vider le cache du navigateur ou cliquer sur "Réinitialiser toutes les données" dans les Paramètres efface ces données.
- **Ajout de fonctionnalités** : le fichier `js/script.js` est découpé en sections numérotées et commentées (état, navigation, XP, défis, objectifs, récompenses, calendrier, journal, statistiques, badges, citations, paramètres, contact, modales, initialisation). Chaque nouvelle fonctionnalité peut suivre ce même découpage.
- **Compatibilité** : le projet utilise des fonctionnalités JavaScript modernes (ES6+, `IntersectionObserver`, `localStorage`, `FileReader`) supportées par tous les navigateurs récents (Chrome, Firefox, Edge, Safari).
- **Sauvegarde/export** : pour l'instant, aucune fonction d'export/import n'est fournie ; les données restent locales à l'appareil et au navigateur utilisés.

---

## 9. Auteur

Projet conçu et développé par **Ashad**.
