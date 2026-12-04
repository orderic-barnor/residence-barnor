# Résidence Aitchedji — Calaví, Bénin

Site vitrine statique (HTML/CSS/JS, sans build) qui présente trois opportunités
d'investissement en **droit d'usage exclusif de 12 ans** dans la résidence familiale
d'Aitchedji, avec gestion locative incluse.

## Structure

```
.
├── index.html                  Accueil : présentation et liste des 3 opportunités
├── projets/
│   ├── rdc/index.html          Appartement 2 chambres, rez-de-chaussée (gros œuvre achevé)
│   ├── r1/index.html           Appartement 3 pièces, premier étage (à construire)
│   └── studio-piscine/index.html  Studio + piscine semi-couverte (à construire)
├── assets/
│   ├── css/
│   │   ├── accueil.css         Styles de la page d'accueil
│   │   └── fiche.css           Styles communs aux 3 fiches (+ thèmes de couleur)
│   ├── js/
│   │   └── fiche.js            Projection locative, galerie, export PDF
│   └── images/
│       ├── rdc/                Photos web du RDC (WebP, 1600 px)
│       ├── r1/                 Plans du R+1 (plan-1.jpg, plan-2.jpg, plan-3.jpg)
│       └── studio-piscine/     Plans du studio (plan-1.jpg, plan-2.jpg, plan-3.jpg)
└── _originaux/                 Photos haute définition — exclues de Git
```

## Modifier une fiche

Les paramètres de calcul sont sur la balise `<body>` de chaque fiche :

```html
<body class="theme-rdc" data-night="30000" data-extra="0" data-ticket="25000000" data-pdf="...">
```

| Attribut      | Rôle                                                  |
|---------------|-------------------------------------------------------|
| `class`       | Thème de couleur : `theme-rdc`, `theme-r1`, `theme-studio` |
| `data-night`  | Tarif nuit (FCFA)                                     |
| `data-extra`  | Revenu annuel additionnel, ex. location piscine (FCFA) |
| `data-ticket` | Ticket d'entrée (FCFA)                                |
| `data-pdf`    | Nom du fichier PDF téléchargé                         |

Hypothèses de calcul (dans `assets/js/fiche.js`) : 25 % de frais sur le brut
(10 % gestion + 15 % charges), durée 12 ans, scénario par défaut 60 % d'occupation.

Le tableau de projection est recalculé au chargement. En revanche, les chiffres
écrits en dur (cartes en haut des fiches, annonces de l'accueil)
sont à mettre à jour à la main si un tarif ou un ticket change.

## Ajouter des images

- **Plans R+1 / studio** : déposer `plan-1.jpg`, `plan-2.jpg`, `plan-3.jpg` dans le
  dossier du projet. Tant qu'une image manque, la galerie affiche « Plans à venir ».
- **Photos** : garder l'original dans `_originaux/`, puis créer une version web :

  ```sh
  cwebp -q 80 -metadata none -resize 1600 0 _originaux/rdc/image.jpeg -o assets/images/rdc/photo-8.webp
  ```

  et l'ajouter dans la galerie de la fiche (`<div class="gallery" id="gallery">`).

## Prévisualiser et publier

- En local : ouvrir `index.html` dans un navigateur, ou lancer
  `python3 -m http.server` puis aller sur http://localhost:8000.
- En ligne : le site est compatible GitHub Pages (Settings → Pages → branche `main`,
  dossier racine).

## Contact

Orderic Barnor — gestionnaire du projet · WhatsApp +229 66 32 53 53
