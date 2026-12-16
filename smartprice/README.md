# SmartPrice

Mini-site responsive en français pour comparer des produits. Il s'agit d'une première version statique, sans dépendance ni clé API.

## Aperçu local
Ouvrir `index.html` dans un navigateur. Les filtres, la recherche et les fiches détails fonctionnent côté navigateur.

## Déploiement
Le projet se trouve dans le dossier `smartprice/` du dépôt parent. Pour le publier indépendamment, importer le dépôt dans Vercel et définir **Root Directory** sur `smartprice`. Le site peut aussi être servi par tout hébergeur de fichiers statiques.

## Important avant publication
- Les produits, caractéristiques et prix actuels sont fictifs et servent uniquement à la démonstration.
- Ne pas présenter ces exemples comme des offres réelles ou des prix en direct.
- Pour afficher de vrais prix, intégrer des flux/API de vendeurs autorisés, mettre à jour les données régulièrement et afficher la date de vérification.
- Pour l'affiliation, rejoindre des programmes adaptés, utiliser des liens de suivi autorisés et signaler clairement les liens rémunérés.
- Ajouter des pages légales adaptées (mentions légales, confidentialité, cookies si nécessaire) et remplacer l'adresse de contact d'exemple dans `index.html`.
- Ne jamais placer de clé API secrète dans le JavaScript public.

## Structure
- `index.html` : structure de la page
- `styles.css` : design responsive
- `app.js` : catalogue de démonstration, recherche et filtres
