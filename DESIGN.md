---
name: Résidence BARNOR
description: La façade afro-brésilienne d'une résidence familiale à Aitchedji (Calaví) ; chaque logement est une baie en arc qu'on ouvre.
colors:
  ocre: "#D9A43A"
  ocre-fonce: "#B7841F"
  turquoise: "#2F7F86"
  turquoise-fonce: "#22616A"
  rose: "#C9675A"
  rose-fonce: "#A3473B"
  terre: "#8A3B22"
  brun-inscription: "#64270F"
  persienne-bleu: "#2B6F8F"
  persienne-vert: "#3C7A6E"
  chaux: "#F1EFE8"
  chaux-ombre: "#E2DED2"
  blanc: "#FFFFFF"
  encre: "#1E2422"
  encre-70: "#444C49"
  trait: "rgba(30, 36, 34, 0.16)"
  fond-ocre: "#F6E9CB"
  fond-turquoise: "#DCEBEC"
  fond-rose: "#F4DFDA"
  fond-avis: "#FBF3DF"
  texte-avis: "#5E4310"
typography:
  inscription:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(40px, 4.8vw, 66px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(34px, 4.6vw, 54px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(30px, 3.4vw, 42px)"
    fontWeight: 400
    lineHeight: 1.12
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.2
  chiffre:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
  body-large:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"lnum\" 1"
  label-fort:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.2
  note:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  etiquette: "2px"
  sm: "4px"
  arc: "50% 50% 0 0 / 33% 33% 0 0"
  petite-baie: "22px 22px 2px 2px"
  cadre-arc: "130px 130px 4px 4px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "48px"
  gouttiere: "clamp(20px, 4vw, 48px)"
  section: "clamp(64px, 9vw, 112px)"
  conteneur: "1120px"
  conteneur-fiche: "860px"
components:
  button-plaque:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.blanc}"
    typography: "{typography.label-fort}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-plaque-hover:
    backgroundColor: "{colors.turquoise-fonce}"
  button-plaque-petite:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
    height: "44px"
  button-plaque-chaux:
    backgroundColor: "{colors.chaux}"
    textColor: "{colors.encre}"
    typography: "{typography.label-fort}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-plaque-chaux-hover:
    backgroundColor: "{colors.blanc}"
  button-contour:
    backgroundColor: "transparent"
    textColor: "{colors.encre}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-contour-hover:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.chaux}"
  onglet-scenario:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  onglet-scenario-actif:
    backgroundColor: "{colors.turquoise-fonce}"
    textColor: "{colors.blanc}"
  plaque-centrale:
    backgroundColor: "{colors.chaux}"
    textColor: "{colors.encre}"
    rounded: "{rounded.sm}"
    padding: "clamp(28px, 4vw, 44px)"
  carte:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
    rounded: "{rounded.sm}"
    padding: "24px"
  bande-terre:
    backgroundColor: "{colors.terre}"
    textColor: "{colors.chaux}"
    rounded: "{rounded.sm}"
    padding: "24px 28px"
  porte:
    backgroundColor: "{colors.turquoise}"
    textColor: "{colors.blanc}"
    padding: "24px 28px"
  avis:
    backgroundColor: "{colors.fond-avis}"
    textColor: "{colors.texte-avis}"
    rounded: "{rounded.sm}"
    padding: "16px 20px"
---

# Design System: Résidence BARNOR

## Overview

**Creative North Star: "La façade qu'on ouvre"**

Le site est la façade d'une maison afro-brésilienne de Porto-Novo ou de Ouidah : murs passés à la chaux colorée, moulures blanc de chaux, persiennes à lames, corniche en haut, soubassement en terre de barre en bas. Chaque logement est une baie en arc ; ses persiennes s'ouvrent et laissent voir ce qu'il rapporte. Le système ne décore pas un site immobilier avec des motifs : il construit la page avec les matériaux de la maison, et chaque élément d'interface y a un équivalent bâti (bouton = plaque de porte, en-tête = corniche, pied = soubassement, section de clôture = porte turquoise).

L'ambiance est chaude, locale et franche, jamais « luxe éditorial » : pas de crème neutre avec serif fin et filets, pas de grille promoteur à cartes égales. Le lettrage du fronton est peint, robuste (Young Serif) ; le texte courant est hyperlisible (Atkinson Hyperlegible Next) parce qu'on lit sur téléphone, en plein soleil, sur données mobiles. La densité est confortable : de grandes sections aérées, des chiffres tabulaires, des encadrés à plat.

Tout est dessiné en code (CSS, SVG inline, dégradés). Les seules images matricielles sont les photos réelles du chantier (`assets/images/rdc/`) et le portrait du gestionnaire (`assets/images/gestionnaire/`, provisoire). Aucune image générée.

**Key Characteristics:**
- Couleurs de chaux pleines et assumées : ocre, turquoise, rose fané, terre de barre, sur fond blanc de chaux.
- Arcs partout où une forme compte : baies, pastilles, numéros d'étapes, cadre du portrait.
- Profondeur par moulures : ombres dures décalées sans flou, lues comme du relief de chaux.
- Persiennes animées une seule fois, ouvertes d'emblée quand le mouvement est réduit ou l'écran tactile.
- Chiffres en Young Serif tabulaire, toujours accompagnés de leurs hypothèses.

## Colors

Une palette de chaux colorée méditerranéo-béninoise : trois couleurs de façade saturées mais terreuses, une terre de barre profonde, et une encre presque noire sur un blanc de chaux chaud.

### Primary
- **Turquoise de persienne** (#2F7F86) : couleur d'action. Plaques de porte (boutons WhatsApp), lien WhatsApp de la corniche, section de clôture « porte », barre de contact des fiches, anneau de focus. Façade de la fiche R+1.
- **Turquoise profond** (#22616A) : survol des plaques, ombre-moulure sous la plaque, numéros d'étapes, texte d'accent du thème R+1.

### Secondary
- **Ocre de façade** (#D9A43A) : le mur. Fond pleine largeur du premier écran, façade de la fiche RDC, pastilles du RDC, puces en arc sur la terre de barre, valeur peinte à l'intérieur des baies (sur fond encre uniquement), sélection de texte.
- **Ocre ombré** (#B7841F) : moulure dure sous la plaque centrale, liseré des encadrés d'avis.

### Tertiary
- **Rose fané** (#C9675A) : façade de la fiche studio, pastille du studio.
- **Rose profond** (#A3473B) : texte d'accent du thème studio.
- **Terre de barre** (#8A3B22) : soubassement, pied de page, section « ce que vous obtenez / ce que vous engagez », message clé des fiches, nom peint dans la corniche, texte d'accent du thème RDC, étiquette du lieu sous l'inscription.
- **Brun d'inscription** (#64270F) : lettrage peint du fronton posé sur l'ocre.
- **Persiennes** : chaque baie a sa couleur de lames, distincte de sa façade : turquoise (#2F7F86) pour le RDC, bleu de persienne (#2B6F8F) pour le R+1, vert de persienne (#3C7A6E) pour le studio. Les mêmes valeurs servent sur l'accueil et sur le bandeau de chaque fiche.

### Neutral
- **Blanc de chaux** (#F1EFE8) : fond de lecture de toutes les pages, corniche, plaque centrale, moulures autour des arcs, texte sur terre de barre. Exception de détecteur enregistrée dans `.impeccable/config.json` : c'est la chaux du monde, pas un crème de gabarit.
- **Chaux ombrée** (#E2DED2) : ombre-moulure de la corniche et des arcs, filet au-dessus du soubassement, fond des photos en chargement.
- **Blanc** (#FFFFFF) : surfaces de cartes, registre comparatif, cadre du portrait, texte sur turquoise.
- **Encre** (#1E2422) : texte principal, intérieur sombre des baies.
- **Encre 70** (#444C49) : texte secondaire (≥ 7:1 sur chaux).
- **Trait** (rgba(30, 36, 34, 0.16)) : filets, contours d'1 px des cartes et du registre.
- **Fonds d'accent** (#F6E9CB ocre, #DCEBEC turquoise, #F4DFDA rose) : surfaces teintées du thème de chaque fiche (résultat mis en avant, colonne « droit d'usage », encadré piscine).
- **Avis** (#FBF3DF fond, #5E4310 texte) : encadré « À construire », ligne clé du registre.

### Named Rules
**The Accent Lisible Rule.** Une couleur de façade ne s'écrit jamais en texte sur la chaux. Le texte d'accent prend la version profonde : terre (#8A3B22) pour l'ocre, turquoise profond (#22616A), rose profond (#A3473B). L'ocre n'apparaît en texte que sur l'encre, à l'intérieur des baies.

**The Une Fiche, Une Chaux Rule.** Chaque logement garde sa couleur partout : RDC ocre, R+1 turquoise, studio rose. Pastille, bandeau de fiche, fond d'accent et texte d'accent en dérivent ; on n'en mélange jamais deux sur une même fiche.

**The Porte Turquoise Rule.** Le turquoise est la couleur de l'action et de la porte. Un appel à écrire au gestionnaire est turquoise (ou plaque de chaux sur fond turquoise) ; aucune autre couleur ne prend ce rôle.

## Typography

**Display Font:** Young Serif (repli Georgia, serif), auto-hébergée, graisse 400 seule
**Body Font:** Atkinson Hyperlegible Next (repli system-ui, sans-serif), auto-hébergée, graisses 200 à 800

**Character:** Un serif robuste de lettrage peint au fronton, face à un sans-serif conçu pour la lisibilité. Le premier nomme et chiffre, le second explique.

### Hierarchy
- **Inscription** (400, clamp(40px, 4.8vw, 66px), 1, capitales, +0.04em) : le nom peint sur le mur de la façade, avec un relief de chaux en text-shadow. Une seule par page, décorative (aria-hidden), masquée sous 960 px.
- **Display** (400, clamp(34px, 4.6vw, 54px), 1.08, −0.01em) : titre de la plaque centrale et titre de la porte.
- **Headline** (400, clamp(30px, 3.4vw, 42px), 1.12) : titres de section de l'accueil ; titre de fiche à clamp(30px, 4.4vw, 44px), sections de fiche à clamp(24px, 3vw, 30px).
- **Title** (400, 18 à 24px, 1.2) : noms de logements, en-têtes du registre, message clé, nom du contact, nom peint de la corniche (22px, terre).
- **Chiffre** (Young Serif 400, 28px, 1, lining + tabular) : chiffres clés des fiches ; 30px pour le résultat mis en avant, clamp(20px, 2.1vw, 27px) à l'intérieur des baies.
- **Body** (400, 17px, 1.6 ; 16px sous 720 px) : texte courant, 56 à 75ch selon le bloc. Chapeau et intros à 18px en encre 70.
- **Label fort** (Atkinson 700, 16 à 19px) : boutons, titres d'étapes et de colonnes, lignes chiffrées.
- **Note** (400, 15px) : notes d'hypothèses, conditions, détails de baie. Libellés auxiliaires (14px) : libellé de chiffre clé, équivalent en euros.

### Named Rules
**The Seize Pixels Rule.** Le corps de texte ne descend jamais sous 16px, y compris sur mobile. Les notes restent à 15px, les libellés auxiliaires à 14px au minimum.

**The Peint Ou Lisible Rule.** Young Serif uniquement en graisse 400 pour ce qui est peint (titres, noms, chiffres) ; jamais pour un paragraphe. Atkinson pour tout ce qui se lit en continu.

**The Chiffres Alignés Rule.** Tout montant ou durée est en chiffres lining et tabulaires, pour comparer d'un logement à l'autre sans que les colonnes bougent.

## Layout

Conteneur de 1120px pour l'accueil, colonne de 860px pour les fiches, gouttière fluide clamp(20px, 4vw, 48px). L'accueil est une façade lue de haut en bas : corniche, mur ocre en deux colonnes (plaque centrale 0.9fr, mur des baies 1.15fr), soubassement, puis sections de lecture sur chaux espacées de clamp(64px, 9vw, 112px), une bande terre de barre au milieu, la porte turquoise, le pied en terre.

Rythme d'espacement observé : 8, 12, 16, 24, 40, 48px, avec des grilles de 3 colonnes (étapes, logements, comparatif) qui passent à une colonne.

Points de rupture : 960px (façade en une colonne, inscription masquée, logements empilés), 720px (accueil : navigation masquée, baies en rangées arc à gauche et légende à droite, registre comparatif remplacé par les cartes de logements, barre WhatsApp fixe en bas), 768px et 520px (fiches : chiffres clés en 2 colonnes, onglets pleine largeur, lignes de projection empilées).

**The Tout Reste Visible Rule.** Sur téléphone, prix, gain estimé et contact restent à l'écran : la barre WhatsApp fixe n'apparaît qu'une fois le bouton principal sorti de la vue (IntersectionObserver), et le corps réserve 76px en bas pour elle.

## Elevation & Depth

Le système est plat en lumière, sculpté en relief. La profondeur vient des moulures : des ombres dures, décalées vers le bas, sans flou, qui imitent l'épaisseur d'une moulure de chaux sous un élément. C'est une exception sanctionnée au plancher de craft : dans ce monde, l'ombre dure décalée est la moulure badigeonnée, pas un tic néobrutaliste. Les cartes et tableaux restent à plat, contour d'1 px en trait.

### Shadow Vocabulary
- **Moulure de corniche** (`border-bottom: 6px solid #E2DED2; box-shadow: 0 6px 0 rgba(30, 36, 34, 0.08)`) : sous la corniche de l'accueil ; la corniche des fiches garde la bordure de 6px.
- **Double moulure de plaque** (`box-shadow: inset 0 0 0 8px var(--chaux), inset 0 0 0 9px var(--trait), 0 3px 0 var(--ocre-fonce)`) : la plaque centrale posée sur l'ocre.
- **Moulure d'arc** (`box-shadow: 0 0 0 7px var(--chaux), 0 0 0 8px var(--trait), 0 10px 0 7px var(--chaux-ombre)`) : encadrement blanc de chaux de chaque baie et son appui ; 5px/6px/8px sur mobile.
- **Plaque de porte** (`box-shadow: inset 0 0 0 2px rgba(255,255,255,.35), 0 2px 0 var(--turquoise-fonce), 0 6px 14px rgba(30,36,34,.18)`) : seul flou du système, réservé au bouton principal pour qu'il se lise comme une plaque vissée.
- **Contour plat** (`box-shadow: 0 0 0 1px var(--trait)`) : cartes, registre, chiffres clés.

### Named Rules
**The Moulure Rule.** Une ombre décalée est toujours dure, vers le bas, dans une teinte de chaux ombrée ou la version profonde de la couleur qu'elle porte. Jamais d'ombre noire diffuse sous une carte.

## Shapes

Coins nets à peine adoucis (4px) pour tout ce qui est surface : boutons, cartes, photos, encadrés. 2px pour les petites étiquettes (état de baie, lieu). L'arc est la forme signature : arc plein des baies (50% 50% 0 0 / 33% 33% 0 0), petite baie pour les numéros d'étapes (22px 22px 2px 2px), cadre en arc du portrait (130px 130px 4px 4px ; 100px sur mobile), pastilles et puces en arc miniature (6px 6px 1px 1px). Les persiennes sont posées au ras de l'arc, rognées par lui (overflow hidden) : c'est l'arc qui découpe les lames, pas un cadre ajouté. Persiennes : lames horizontales de 9px séparées d'un joint sombre de 2px et d'un reflet clair de 1px (7px et 2px sur le bandeau des fiches).

## Components

### Buttons
Tactiles et posés, comme une plaque de porte.
- **Shape:** coins doux (4px), hauteur minimale 48px (44px pour la petite plaque).
- **Plaque de porte (primaire) :** turquoise, texte blanc 17px gras, 12px 24px, icône SVG WhatsApp 20px à gauche, liseré intérieur clair et moulure turquoise profond.
- **Hover / Focus :** passe au turquoise profond en 0.2s ; enfoncement de 1px à l'appui ; focus en anneau turquoise de 3px décalé de 3px.
- **Plaque de chaux :** même plaque en blanc de chaux et texte encre, pour poser une action sur le turquoise de la porte ; survol en blanc.
- **Contour :** bordure encre de 2px, fond transparent, s'inverse en encre au survol (export PDF des fiches).
- **Lien doux :** lien souligné en trait, soulignement plein au survol, 10px de marge verticale pour atteindre 44px.

### Chips (onglets de scénario)
- **Style :** surface blanche, contour intérieur d'1 px, 44px de haut, libellé d'hypothèse et taux (« Hypothèse réaliste · 60 % »).
- **State :** survol en contour de 2px dans l'accent du thème ; actif plein dans l'accent du thème, texte blanc gras.

### Cards / Containers
- **Corner Style :** 4px.
- **Background :** blanc sur chaux ; fond d'accent du thème pour la mise en avant ; terre de barre pour le message clé ; turquoise pour la barre de contact.
- **Shadow Strategy :** contour plat d'1 px (voir Elevation & Depth).
- **Border :** aucune autre ; le titre d'une carte de logement porte une pastille en arc à sa couleur.
- **Internal Padding :** 24px (22px pour les colonnes du comparatif, 16 à 20px pour les encadrés).

### Navigation
- **Corniche :** bande blanc de chaux avec moulure inférieure de 6px. Nom peint en Young Serif terre à gauche, liens 16px en encre 70 (encre et soulignés au survol, 10px de marge verticale), plaque WhatsApp compacte à droite. Sous 720px, seuls le nom et la barre WhatsApp fixe restent. Sur les fiches, la corniche est collante et porte retour, titre et export PDF.

### Baie en arc (signature)
Une baie par logement : arc encadré de moulure blanche, intérieur encre éclairé par le bas, deux persiennes à lames qui pivotent sur leurs gonds (perspective 600px). Au repos elles sont entrouvertes (74°) ; au survol et au focus elles s'ouvrent (88°) et révèlent le gain estimé peint en ocre avec son astérisque. Une seule ouverture orchestrée au chargement (1.4s, cubic-bezier(.16, 1, .3, 1), décalage de 0.15s par baie). En mouvement réduit ou sur écran tactile, ouvertes d'emblée (84°), sans animation. Légende sous l'arc : nom en Young Serif, ticket et état. Sur mobile, les baies passent en rangées : arc de 92px à gauche, légende à droite.

### Bandeau de fiche
La façade de la fiche à la couleur du logement, posée sur 18px de terre de barre, avec la baie du logement ouverte sur le soubassement. Masqué à l'impression.

### Registre comparatif
Tableau blanc à contour plat, en-têtes en Young Serif 18px sur chaux, première colonne collante, ligne clé sur fond d'avis en gras, pastilles en arc devant chaque logement, équivalents en euros à 14px sous les FCFA. Remplacé par les cartes de logement sous 720px.

### Soubassement
Bande de 34px en terre de barre rythmée de joints verticaux tous les 120px, filet de chaux ombrée de 5px au-dessus. Ferme la façade ; le pied de page reprend la terre.

## Do's and Don'ts

### Do:
- **Do** construire chaque nouvel élément avec un matériau de la façade : chaux, moulure, arc, persienne, plaque, terre de barre.
- **Do** écrire les accents en version profonde sur chaux : terre (#8A3B22), turquoise profond (#22616A), rose profond (#A3473B).
- **Do** garder le corps à 16px minimum, le contraste AA partout et des cibles tactiles de 44px minimum (48px pour la plaque principale).
- **Do** ouvrir les persiennes d'emblée sous `prefers-reduced-motion: reduce` et `hover: none` ; limiter l'animation à une ouverture au chargement.
- **Do** dessiner les icônes en SVG inline, 16 à 20px, en `currentColor`.
- **Do** accompagner chaque estimation de son astérisque et de la mention « non garanti », et nommer le contrat « droit d'usage », jamais « bail » ni « deal ».
- **Do** garder les chiffres en lining et tabulaires.

### Don't:
- **Don't** poser l'ocre (#D9A43A) en texte sur la chaux : il échoue le contraste.
- **Don't** placer de surtitre (kicker, eyebrow) au-dessus d'un titre : le titre parle seul.
- **Don't** utiliser d'émoji ni de caractère glyphe comme icône.
- **Don't** glisser vers le gabarit « luxe éditorial » : crème neutre, serif fin, filets décoratifs, numéros fantômes.
- **Don't** aligner les logements en cartes égales de promoteur comme seule présentation : ils sont d'abord des baies sur une façade.
- **Don't** ajouter d'ombre diffuse sous les cartes ; la profondeur passe par la moulure dure.
- **Don't** introduire d'image générée ou de rendu 3D : seules les photos réelles du chantier et du gestionnaire.
