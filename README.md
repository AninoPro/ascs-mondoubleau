# ASCS Mondoubleau — Site vitrine

Site vitrine statique pour **ASCS** (boulangerie, pâtisserie & restauration rapide), 14 rue Gheerbrant, 41170 Mondoubleau.

## Contenu

- Page unique responsive (mobile-first)
- Carte interactive par onglets (entrées, plats, pizzas, desserts, menus, boissons)
- Galerie photos, coordonnées, horaires et carte Google Maps

## Déploiement sur GitHub Pages

1. Créez un dépôt GitHub et poussez ce dossier :

```bash
git init
git add .
git commit -m "Site vitrine ASCS Mondoubleau"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/ascs-mondoubleau.git
git push -u origin main
```

2. Sur GitHub : **Settings → Pages**
3. **Source** : Deploy from a branch → `main` → `/ (root)`
4. Enregistrez. Le site sera disponible sous `https://VOTRE_COMPTE.github.io/ascs-mondoubleau/`

> Le fichier `.nojekyll` à la racine évite que Jekyll ignore certains fichiers.

## Prévisualisation locale

Aucune installation requise. Ouvrez `index.html` dans un navigateur, ou servez le dossier :

```bash
python3 -m http.server 8080
# puis http://localhost:8080
```

## Structure

```
├── index.html
├── css/styles.css
├── js/main.js
├── js/menu-data.js
├── assets/
│   ├── logo.png          # Logo officiel
│   ├── favicon-32.png
│   └── img/              # Photos ASCS (ascs-*.jpg/webp) + menus + burger.jpg (Unsplash)
├── .nojekyll
└── README.md
```

## Modifier la carte

Éditez `js/menu-data.js` pour mettre à jour les plats et les prix.

## Horaires affichés

Lundi au dimanche : **11h30–15h00** et **18h00–20h30** (selon carte menu).

## Crédits image

- Photos produits : fournies par l’enseigne (`assets/img/ascs-*`).
- `assets/img/burger.jpg` : [Unsplash](https://unsplash.com/photos/1568901346375) — licence [Unsplash](https://unsplash.com/license) (illustration restauration rapide).
