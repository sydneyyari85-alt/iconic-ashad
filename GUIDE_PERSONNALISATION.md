# Guide de personnalisation — Iconic Ashad

Ce document explique comment modifier facilement chaque élément du site : images, logo, icônes, couleurs, polices, textes, citations, récompenses, badges, défis et objectifs par défaut, slogan et footer.

Pour chaque élément : le **fichier concerné**, la **section / le commentaire à rechercher**, **ce qu'il faut remplacer**, et un **exemple avant/après**.

> Astuce : dans un éditeur comme VS Code, utilisez `Ctrl+F` (ou `Cmd+F` sur Mac) et recherchez le texte du commentaire indiqué (ex. `SECTION DÉFIS`) pour sauter directement au bon endroit — les numéros de ligne peuvent changer si vous modifiez le fichier.

---

## 1. Couleurs (palette du site)

**Fichier :** `css/style.css`
**Section à rechercher :** `1. RESET & VARIABLES` → bloc `:root{ ... }`

Toutes les couleurs du site sont centralisées en variables CSS en haut du fichier.

```css
:root{
  --color-bg:            #0A0A0F;   /* fond principal (noir) */
  --color-bg-alt:        #0F1B2E;   /* fond dégradé (bleu nuit) */
  --color-gold:          #C9A24B;   /* couleur d'accent principale (doré) */
  --color-gold-bright:   #E4C077;   /* variante claire du doré */
  --color-text:          #F5F3EC;   /* couleur du texte principal */
  --color-text-dim:      #8B8D98;   /* texte secondaire / gris */
}
```

**Exemple avant/après** — passer l'accent doré à un violet :
```css
/* Avant */
--color-gold: #C9A24B;

/* Après */
--color-gold: #8B5CF6;
```

> Remarque : la couleur d'accent peut aussi être changée **sans toucher au code**, directement depuis la page **Paramètres** du site (sélecteur de couleur), mais cela ne change que `--color-gold` en direct via JavaScript, pas les autres variables.

---

## 2. Polices

**Fichier :** `index.html`
**Section à rechercher :** balise `<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk...`

```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
```

**Fichier :** `css/style.css`
**Section à rechercher :** `2. TYPOGRAPHIE` et variables `--font-display`, `--font-body`, `--font-mono` dans `:root`.

**Exemple avant/après** — remplacer "Space Grotesk" par "Poppins" :
1. Dans `index.html`, remplacer `Space+Grotesk:wght@400;500;600;700` par `Poppins:wght@400;500;600;700` dans l'URL Google Fonts.
2. Dans `css/style.css` :
```css
/* Avant */
--font-display: 'Space Grotesk', sans-serif;

/* Après */
--font-display: 'Poppins', sans-serif;
```

---

## 3. Logo / nom du site

**Fichier :** `index.html`
**Section à rechercher :** commentaire `<!-- HEADER / NAVIGATION -->`, classe `.nav-logo`

```html
<a href="#hero" class="nav-logo">ICONIC <span>ASHAD</span></a>
```

Le même texte apparaît aussi dans le footer :
**Section à rechercher :** commentaire `<!-- FOOTER -->`, classe `.footer-logo`

```html
<p class="footer-logo">ICONIC <span>ASHAD</span></p>
```

**Exemple avant/après** :
```html
<!-- Avant -->
<a href="#hero" class="nav-logo">ICONIC <span>ASHAD</span></a>

<!-- Après -->
<a href="#hero" class="nav-logo">TEAM <span>DISCIPLINE</span></a>
```

---

## 4. Favicon et icônes

**Fichier :** `assets/icons/favicon.svg`

Remplacez ce fichier SVG par votre propre icône (même nom de fichier `favicon.svg`, ou modifiez le chemin dans `index.html` à la ligne `<link rel="icon" ...>`).

Les icônes des **6 piliers** sont des SVG intégrés directement dans le HTML.
**Fichier :** `index.html` → commentaire `<!-- SECTION LES PILIERS -->`, classe `.pillar-icon svg`. Chaque icône peut être remplacée par n'importe quel chemin SVG (par exemple depuis [heroicons.com](https://heroicons.com) ou [feathericons.com](https://feathericons.com), en respectant la licence de la source).

---

## 5. Photo de profil par défaut

**Fichier :** `assets/images/default-avatar.svg`

Remplacez ce fichier par votre propre image (vous pouvez utiliser un `.png` ou `.jpg` — dans ce cas, mettez à jour le chemin dans `index.html`, attribut `src` de `#settings-avatar-preview`).

---

## 6. Slogan et texte du Hero

**Fichier :** `index.html`
**Section à rechercher :** commentaire `<!-- HERO -->`

```html
<p class="hero-eyebrow">Discipline. Mental. Ascension.</p>
<h1 class="hero-title">Deviens <span class="gold-text">Iconic</span>.<br>Un jour à la fois.</h1>
<p class="hero-subtitle">
  Iconic Ashad transforme ta discipline en jeu : défis quotidiens, objectifs suivis,
  récompenses méritées et progression mesurée. Ce n'est pas de la motivation passagère —
  c'est un système.
</p>
```

**Exemple avant/après** :
```html
<!-- Avant -->
<h1 class="hero-title">Deviens <span class="gold-text">Iconic</span>.<br>Un jour à la fois.</h1>

<!-- Après -->
<h1 class="hero-title">Construis ta <span class="gold-text">Légende</span>.<br>Un jour à la fois.</h1>
```

---

## 7. Citations par défaut

**Fichier :** `js/script.js`
**Section à rechercher :** commentaire `1. ÉTAT GLOBAL & LOCALSTORAGE`, constante `DEFAULT_QUOTES`

```js
const DEFAULT_QUOTES = [
  { text: "La discipline est le pont entre les objectifs et les résultats.", author: "Jim Rohn" },
  { text: "Chaque jour est un vote pour la personne que tu veux devenir.", author: "James Clear" },
  // ...
];
```

**Exemple avant/après** — ajouter une citation :
```js
/* Avant */
const DEFAULT_QUOTES = [
  { text: "La discipline est le pont entre les objectifs et les résultats.", author: "Jim Rohn" },
];

/* Après */
const DEFAULT_QUOTES = [
  { text: "La discipline est le pont entre les objectifs et les résultats.", author: "Jim Rohn" },
  { text: "Le succès est la somme de petits efforts répétés jour après jour.", author: "Robert Collier" },
];
```

> Ces citations ne sont utilisées que pour un **nouvel utilisateur** (première visite). Une fois le site utilisé, les citations sont gérées directement depuis l'interface (section "Citation du jour" → "Gérer mes citations").

---

## 8. Récompenses par défaut

**Fichier :** `js/script.js`
**Section à rechercher :** fonction `defaultState()`, propriété `rewards`

```js
rewards: [
  { id: uid(), title:"Regarder un film", cost:50, claimed:false },
  { id: uid(), title:"Commander une pizza", cost:150, claimed:false },
  { id: uid(), title:"Acheter un vêtement", cost:400, claimed:false }
],
```

**Exemple avant/après** :
```js
/* Avant */
{ id: uid(), title:"Regarder un film", cost:50, claimed:false },

/* Après */
{ id: uid(), title:"Soirée jeux vidéo", cost:80, claimed:false },
```

---

## 9. Badges

**Fichier :** `js/script.js`
**Section à rechercher :** constante `BADGES_DEF`

```js
const BADGES_DEF = [
  { id:"first-challenge", icon:"🔥", name:"Premier défi", desc:"Termine ton tout premier défi.", check: s => s.stats.challengesCompleted >= 1 },
  // ...
];
```

Chaque badge a :
- `id` : identifiant unique (ne pas dupliquer) ;
- `icon` : emoji affiché ;
- `name` / `desc` : texte affiché ;
- `check` : fonction qui reçoit l'état du site (`state`) et retourne `true` quand le badge doit se débloquer.

**Exemple avant/après** — ajouter un badge "50 défis" :
```js
/* Ajouter dans le tableau BADGES_DEF */
{ id:"50-challenges", icon:"⭐", name:"50 défis", desc:"Termine 50 défis au total.", check: s => s.stats.challengesCompleted >= 50 },
```

---

## 10. Défis par défaut

**Fichier :** `js/script.js`
**Section à rechercher :** fonction `defaultState()`, propriété `challenges`

```js
challenges: [
  { id: uid(), title:"30 min de lecture", icon:"📖", difficulty:"facile", deadline:"", color:"#C9A24B", done:false, createdAt: todayISO() },
  // ...
],
```

Difficultés possibles : `"facile"` (10 XP), `"moyen"` (25 XP), `"difficile"` (50 XP), `"tresdifficile"` (100 XP).

---

## 11. Objectifs par défaut

**Fichier :** `js/script.js`
**Section à rechercher :** fonction `defaultState()`, propriété `goals`

```js
goals: [
  { id: uid(), title:"Terminer mon projet académique", priority:"haute", date:"", progress:40 },
  // ...
],
```

Priorités possibles : `"haute"`, `"moyenne"`, `"basse"`.

---

## 12. Système d'XP et niveaux

**Fichier :** `js/script.js`
**Section à rechercher :** constantes `XP_TABLE` et `LEVELS`

```js
const XP_TABLE = { facile:10, moyen:25, difficile:50, tresdifficile:100 };

const LEVELS = [
  { level:1, name:"Débutant", xpRequired:0 },
  { level:5, name:"Discipliné", xpRequired:700 },
  // ...
];
```

**Exemple avant/après** — changer l'XP d'un défi facile :
```js
/* Avant */
const XP_TABLE = { facile:10, moyen:25, difficile:50, tresdifficile:100 };

/* Après */
const XP_TABLE = { facile:15, moyen:25, difficile:50, tresdifficile:100 };
```

---

## 13. Footer

**Fichier :** `index.html`
**Section à rechercher :** commentaire `<!-- FOOTER -->`

```html
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <p class="footer-logo">ICONIC <span>ASHAD</span></p>
      <p>La discipline comme identité, pas comme contrainte.</p>
    </div>
    ...
    <p>&copy; <span id="footer-year"></span> Iconic Ashad. Créé par Ashad.</p>
  </div>
</footer>
```

L'année est mise à jour automatiquement par JavaScript (`footer-year`). Le reste du texte peut être modifié directement dans le HTML.

---

## 14. Rythme des sections et mise en page

**Fichier :** `css/style.css`, variable `--section-pad` dans `:root` (espacement vertical entre sections) et `--container-w` (largeur maximale du contenu).

```css
--section-pad: 7rem;   /* espace au-dessus/en dessous de chaque section */
--container-w: 1180px; /* largeur maximale du contenu centré */
```
