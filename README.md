# 🌍 Voyage Découverte - Site de Recommandation de Voyage

Un site web interactif et moderne pour découvrir les meilleures destinations de voyage en fonction de vos préférences.

## 📋 Structure du Projet

```
travel-recommender/
├── index.html           # Page d'accueil
├── about.html           # Page À propos
├── contact.html         # Page Contact
├── css/
│   └── style.css        # Styles CSS complets
├── js/
│   └── app.js           # Logique JavaScript
├── images/              # Dossier pour les images (6 images)
│   ├── beach1.jpg       # Image plage 1
│   ├── beach2.jpg       # Image plage 2
│   ├── temple1.jpg      # Image temple 1
│   ├── temple2.jpg      # Image temple 2
│   ├── country1.jpg     # Image pays 1
│   └── country2.jpg     # Image pays 2
└── README.md            # Ce fichier
```

## ✨ Fonctionnalités

### 🏠 Page d'Accueil (index.html)
- **Navigation** fonctionnelle vers toutes les pages
- **Section héros** avec titre et sous-titre attrayants
- **Formulaire interactif** pour sélectionner:
  - Type de voyage (Plage, Temple, Nature, Ville)
  - Pays (Thaïlande, France, Indonésie, Brésil, Nouvelle-Zélande, Japon)
- **Affichage dynamique** de recommandations personnalisées
- **Section de destinations en vedette** avec images

### 📖 Page À Propos (about.html)
- Présentation de la mission du site
- Approche centrée utilisateur
- Avantages et raisons de choisir le service
- Navigation complète

### 📧 Page Contact (contact.html)
- **Formulaire de contact** avec validation JavaScript
- Champs: Nom, Email, Message
- **Validation en temps réel** des entrées utilisateur
- **Message de confirmation** après envoi réussi
- Informations de contact complètes
- Horaires d'ouverture

## 🎨 Design & Technologie

### Technologies Utilisées
- **HTML5** - Structure sémantique
- **CSS3** - Design responsive moderne
- **JavaScript Vanille** - Logique interactive sans frameworks

### Caractéristiques du Design
- ✅ **Responsive** - Fonctionne sur tous les appareils (mobile, tablette, desktop)
- ✅ **Moderne** - Design épuré avec dégradés et ombres
- ✅ **Accessible** - Code sémantique et facile à naviguer
- ✅ **Coloré** - Palette de couleurs attrayante et cohérente
- ✅ **Rapide** - Pas de dépendances externes, site statique optimisé

### Couleurs Principales
- Primaire: `#FF6B6B` (Rouge coral)
- Secondaire: `#4ECDC4` (Turquoise)
- Accent: `#FFE66D` (Jaune doré)
- Texte: `#2C3E50` (Gris foncé)

## 🚀 Comment Utiliser

### Installation Local
1. **Cloner ou télécharger** le projet
2. **Ouvrir** `index.html` dans un navigateur web
3. **Naviguer** entre les pages en utilisant le menu de navigation

### Ajouter des Images
1. Placer vos images dans le dossier `images/`
2. Utiliser les noms de fichiers suivants:
   - `beach1.jpg`, `beach2.jpg`
   - `temple1.jpg`, `temple2.jpg`
   - `country1.jpg`, `country2.jpg`
   - `beach_phuket1.jpg`, `beach_phuket2.jpg`
   - `beach_bali1.jpg`, `beach_bali2.jpg`
   - (et autres selon les recommandations)

**Note**: Si les images ne sont pas trouvées, le site utilisera des images placeholder automatiquement.

## 🔧 Fonctionnalités JavaScript

### Recommandations Dynamiques
- Sélectionnez un type de voyage et un pays
- Cliquez sur "Obtenir une Recommandation"
- Une description détaillée s'affiche avec 2 images

### Validation du Formulaire de Contact
- Validation du nom (min 2 caractères)
- Validation de l'email (format correct)
- Validation du message (min 10 caractères)
- Erreurs affichées en temps réel
- Message de confirmation après envoi réussi

### Navigation Intelligente
- Lien actif highlighté dans la navbar
- Scroll fluide vers les sections
- Animations lors de l'affichage des résultats

## 📱 Responsivité

Le site est entièrement responsive avec des breakpoints pour:
- **Desktop**: Plus de 1200px
- **Tablette**: Entre 768px et 1200px
- **Mobile**: Moins de 768px
- **Petit mobile**: Moins de 480px

## 🌐 Déploiement

### GitHub Pages
1. Créer un nouveau repository sur GitHub
2. Pousser les fichiers du projet
3. Aller dans "Settings" → "Pages"
4. Sélectionner "main" ou "master" comme source
5. Le site sera accessible à: `https://votre-username.github.io/travel-recommender/`

### Autres Hébergeurs
Le site peut être hébergé sur n'importe quel serveur web statique:
- Netlify
- Vercel
- Firebase Hosting
- AWS S3

## 📝 Notes Développement

### Architecture du Code
- **HTML**: Structure sémantique avec sections logiques
- **CSS**: Utilisation de variables CSS pour la maintenabilité
- **JavaScript**: Fonctions bien documentées avec commentaires détaillés

### Recommandations Stockées
Le fichier `js/app.js` contient une base de données locale avec les recommandations:
- Beach (Plage) - 3 destinations
- Temple - 3 destinations
- Nature - 2 destinations
- City (Ville) - 3 destinations

### Performance
- Aucune requête réseau (site statique complet)
- Chargement instantané
- Pas de dépendances externes sauf les images (qui utilisent des fallbacks)

## 🐛 Troubleshooting

**Les images ne s'affichent pas?**
- Vérifiez que les fichiers images sont dans le dossier `images/`
- Vérifiez les chemins dans les recommandations de `app.js`
- Les images placeholder s'afficheront automatiquement si les fichiers manquent

**Le formulaire ne valide pas?**
- Assurez-vous que JavaScript est activé dans votre navigateur
- Ouvrez la console du navigateur (F12) pour voir les erreurs

**Les styles ne s'appliquent pas?**
- Vérifiez que `css/style.css` est accessible
- Videz le cache du navigateur (Ctrl+Shift+Del)

## 📄 Licence

Ce projet est libre d'utilisation à des fins éducatives et commerciales.

## 👨‍💻 Créateur

Projet créé pour démontrer un site web interactif complet avec HTML, CSS et JavaScript pur.

---

**Prêt à explorer le monde? 🌍✈️**

Pour commencer, ouvrez `index.html` et découvrez votre prochaine destination!
