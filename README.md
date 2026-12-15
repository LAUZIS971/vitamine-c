# Site vitrine « Le cadre » – Vitamine C Production

Démo en ligne : https://lauzis971.github.io/vitamine-c/

Prototype d'un nouveau site vitrine pour Vitamine C Production. Le site officiel de l'entreprise reste www.vitaminec-prod.com.

Devoir R3.12 « Mon composant vitrine » (BUT2 MMI, Développement Front et Intégration), parcours B.

## Contexte

- **Entreprise :** Vitamine C Production (SARL Vitamine C), producteur audiovisuel indépendant créé en 2002 et basé à Baie-Mahault, en Guadeloupe. Il réalise des documentaires, des films publicitaires, des fictions et des contenus de marque pour les chaînes, les institutions et les entreprises.
- **Outil utilisé :** le site actuel, www.vitaminec-prod.com, est fait avec Adobe Muse (version 2018.1.1.386) et hébergé sur un serveur Apache. Adobe n'ajoute plus de fonctions à Muse depuis 2018 et ne l'assiste plus depuis 2020. La page d'accueil charge 20 fichiers JavaScript, dont jQuery 3.1.1 et WOW.js.
- **Besoin :** un site lisible sur mobile et accessible. Aujourd'hui, sur téléphone, le titre est recouvert par le sous-titre, les liens du menu ne font que 22 px de haut et le texte gris des paragraphes n'atteint pas le contraste minimum (4,00:1 pour 4,5:1 demandés). Le nouveau site doit rester en HTML, CSS et JavaScript natifs pour être hébergé tel quel sur le serveur actuel.

## Contraintes

- **Charte graphique :** orange de la marque `#F8971F`, police Bebas Neue pour les titres et les boutons, logo existant. Les logos des partenaires (ecoprod, FEDER Guadeloupe) ne sont pas modifiés.
- **Technique :** HTML, CSS et JavaScript statiques, sans CMS, framework ni bibliothèque, pour un hébergement simple sur le serveur Apache actuel.
- **Écrans :** de 320 à 1920 px de large, sans défilement horizontal.
- **Navigateurs :** versions récentes de Chrome, Edge, Firefox et Safari. Le site utilise `<dialog>`, `clamp()` et `IntersectionObserver`.
- **Accessibilité :** niveau AA du RGAA et des WCAG.
- **Contenu :** seulement les informations fournies par l'entreprise, sans chiffre, client, avis ni prix inventé. Les pages légales existantes sont reprises telles quelles, avec leurs passages « [à compléter] ».
- **Formulaire :** envoi par Formspree, un service externe, donc aucun code serveur à maintenir. Tant que l'identifiant Formspree n'est pas renseigné, le formulaire ouvre la messagerie du visiteur avec le message prérempli.

## Ce que j'ai fait

- **Mise en page mobile first :** grille CSS de 4 colonnes sur mobile, 8 dès 40rem et 12 dès 64rem. Flexbox pour la barre de navigation et les boutons, variables CSS pour les couleurs, les espacements et les deux thèmes, tailles fluides avec `clamp()`. Six pages : accueil, le studio, productions, contact, mentions légales, confidentialité.
- **Interactions en JavaScript natif :**
  - navigation : sur ordinateur, sous-menus au clic, au survol, à la flèche bas et à Échap ; sur mobile, menu plein écran (`<dialog>`) avec des rubriques dépliables (`<details>`) ;
  - barre de navigation qui se retire quand on descend et revient quand on remonte ;
  - mode clair ou sombre, gardé d'une page à l'autre avec `localStorage` ;
  - vidéo d'accueil avec un bouton pause, arrêtée quand elle sort de l'écran ;
  - apparitions au défilement avec `IntersectionObserver`, jouées une seule fois ;
  - formulaire de contact : message d'erreur précis sous chaque champ, résumé des erreurs, focus sur le premier champ à corriger, piège à robots, envoi par `fetch` vers Formspree.
- **Accessibilité :**
  - lien d'évitement, navigation complète au clavier, focus visible ;
  - attributs ARIA (`aria-expanded`, `aria-pressed`, `aria-invalid`) et textes alternatifs des images ;
  - boutons de la barre de navigation de 44 px de haut sur mobile ;
  - contraste des paragraphes de l'accueil entre 10,14:1 et 19,55:1 dans les deux thèmes (le niveau AA demande 4,5:1) ;
  - animations réduites quand le visiteur l'a demandé dans les réglages de son appareil (`prefers-reduced-motion`) ;
  - score Lighthouse accessibilité : 100 sur mobile.
- **Référencement et performance :**
  - un titre et une description par page, balises Open Graph, données structurées (JSON-LD `Organization`), `robots.txt` et `sitemap.xml` ;
  - images WebP chargées en différé (`loading="lazy"`), vidéo de 2,25 Mo sur mobile au lieu de 5,62 Mo ;
  - score Lighthouse performances : 99 sur mobile.
- **Mise en ligne :** dépôt Git et hébergement sur GitHub Pages.

## Avant / après

| | Avant : site actuel (Adobe Muse) | Après : ce prototype |
|---|---|---|
| Mobile | <img src="docs/avant-mobile.png" alt="Accueil du site actuel sur mobile : le titre est recouvert par le sous-titre" width="260"> | <img src="docs/apres-mobile.png" alt="Accueil du prototype sur mobile : vidéo, titre lisible et deux boutons" width="260"> |
| Ordinateur | <img src="docs/avant-ordinateur.jpg" alt="Accueil du site actuel sur ordinateur" width="400"> | <img src="docs/apres-ordinateur.jpg" alt="Accueil du prototype sur ordinateur" width="400"> |

Captures de la page d'accueil du 15 décembre 2026, à 375 × 812 px (mobile) et 1280 × 800 px (ordinateur).

Scores Lighthouse de la page d'accueil sur mobile, mesurés avec PageSpeed Insights le 15 décembre 2026 :

| Lighthouse (mobile) | Avant | Après |
|---|---|---|
| Performances | 58 | 99 |
| Accessibilité | 75 | 100 |
| Bonnes pratiques | 69 | 100 |
| SEO | 100 | 100 |

Rapports complets : [avant](https://pagespeed.web.dev/analysis/https-www-vitaminec-prod-com/gtm7sbp6ldp13swyywyq4q?form_factor=mobile) · [après](https://pagespeed.web.dev/analysis/https-lauzis971-github-io-vitamine-c/6mroofd7yla118bjfctlj4?form_factor=mobile)

Mesures faites dans le navigateur le même jour, sur un écran de 375 px de large :

| | Avant | Après |
|---|---|---|
| Hauteur des liens et boutons de la barre de navigation | 22 px | 44 px |
| Taille du texte des paragraphes | 14 px | 17 à 19,6 px |
| Contraste du texte des paragraphes | 4,00:1 (gris `#7F7F7F` sur blanc) | de 10,14:1 à 19,55:1 |
| Titres `h1` sur l'accueil | 5 | 1 |
| Zone `<main>` et lien d'évitement | absents | présents |
| Fichiers JavaScript chargés par l'accueil | 20 | 1 (`main.js`) |

## Intégrer le site dans l'outil de l'entreprise

Le prototype ne dépend d'aucun logiciel : ce sont des fichiers statiques qui peuvent remplacer les pages exportées par Adobe Muse sur le serveur Apache actuel.

1. Copier `index.html`, `robots.txt`, `sitemap.xml` et les dossiers `pages/`, `css/`, `js/`, `images/` et `videos/` à la racine de l'hébergement. Le dossier `docs/` ne sert qu'à ce README.
2. Dans `pages/contact.html`, remplacer `VOTRE_ID_FORMSPREE` par l'identifiant du formulaire Formspree.
3. Rediriger les anciennes adresses du site Muse vers les nouvelles pages (redirections 301 dans le fichier `.htaccess` d'Apache), pour garder les liens existants et le référencement.

**Dépendances :** aucun framework ni aucune bibliothèque. Les polices Bebas Neue et Instrument Sans sont chargées depuis Google Fonts, et le formulaire envoie ses messages à Formspree.

**Arborescence :**

```
index.html          accueil
pages/              studio, productions, contact, mentions légales, confidentialité
css/style.css       toute la mise en forme
js/main.js          toutes les interactions
images/             photos, logos et icônes (WebP, JPG, PNG, SVG)
videos/             vidéo d'accueil et sa version mobile
robots.txt          consignes pour les moteurs de recherche
sitemap.xml         plan du site pour les moteurs de recherche
docs/               captures utilisées dans ce README
README.md           ce document
```

**Variables CSS** (dans `:root`, fichier `css/style.css`) :

| Variable | Rôle |
|---|---|
| `--orange` | orange de la marque (`#f8971f`) |
| `--fond`, `--fond-2`, `--surface` | fonds, redéfinis en thème sombre |
| `--encre`, `--encre-2` | texte principal et texte secondaire |
| `--filet` | filets et bordures |
| `--accent`, `--erreur`, `--ok` | couleur d'accent (dont le focus clavier), erreurs, confirmations |
| `--titre`, `--texte` | polices des titres et du texte |
| `--cols`, `--g`, `--m`, `--max` | grille (4, 8 puis 12 colonnes), gouttière, marges, largeur maximale |
| `--y` | espace vertical entre les sections |
| `--r`, `--R` | arrondis de 10 px et 20 px |
| `--doux`, `--sortie` | courbes des animations |

Le thème sombre s'active avec `data-theme="dark"` sur l'élément `<html>`. Sans choix du visiteur, le site suit le réglage de son appareil (`prefers-color-scheme`).

**Classes et attributs utilisés par le JavaScript :**

| Élément | Rôle |
|---|---|
| `.barre` | barre de navigation, qui reçoit `.cachee` quand on descend |
| `.nav li.a-sous`, son `button` et `.sous` | sous-menus sur ordinateur (`li.ouvert` et `aria-expanded` quand l'un est déplié) |
| `dialog#menu`, `.burger`, `.menu__fermer` | menu plein écran sur mobile |
| `[data-mode]` | bouton du mode clair ou sombre (`aria-pressed`) |
| `.ouverture--accueil` | viseur de l'accueil, dont les bandes se referment au défilement |
| `.ouverture video`, `.pause` | vidéo d'accueil et son bouton pause |
| `.repere` | coins orange posés sur une image quand elle arrive à l'écran |
| `[data-entre]`, `[data-delai]`, `[data-rangs]` | apparitions au défilement |
| `.liste-films a[data-image]` | aperçu d'une affiche au survol d'un titre de film |
| `form#contact-form`, `#form-etat` | formulaire de contact et son message d'état ; chaque champ a son message d'erreur dans l'élément `id="(id du champ)-erreur"` |
| `[data-year]` | année en cours dans le pied de page |

## Compétences mobilisées

HTML sémantique, CSS responsive (Grid, Flexbox, variables CSS, `clamp()`), JavaScript natif (DOM, événements, `IntersectionObserver`, `<dialog>`, `fetch`), accessibilité (clavier, ARIA, contrastes), référencement technique, Git et GitHub Pages.

## Pistes d'amélioration

- Renseigner l'identifiant Formspree, pour que les messages partent sans ouvrir la messagerie du visiteur.
- Tester sur Safari (iPhone) et Firefox : le site n'a été vérifié que dans un navigateur Chromium.
- Remplacer les images provisoires par des photogrammes des films et ajouter les affiches dans les emplacements prévus.
- Compléter les mentions légales (passages « [à compléter] »), puis faire pointer le domaine vitaminec-prod.com vers le nouveau site.

## Outils et méthode

HTML, CSS et JavaScript natifs, Git et GitHub Pages. Scores mesurés avec PageSpeed Insights (Lighthouse).

Le code, les mesures et ce README ont été réalisés avec l'aide de Claude, une IA d'Anthropic. De mon côté, j'ai fourni le brief, choisi la direction graphique « Le cadre » parmi plusieurs propositions et validé chaque version avant la mise en ligne.
