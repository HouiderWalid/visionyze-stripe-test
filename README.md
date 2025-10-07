# Visionyze – Test Fullstack

## ⚙️ Étapes d'installation
```bash
# Ces étapes permettent de tester l'application directement.
# Elles ne sont pas recommandées pour le développement, 
# car les changements dans le code ne sont pas reflétés.

# Générer le fichier .env et ajouter les informations Stripe
cp .env.example .env
docker compose up --build
# Installer et authentifier Stripe avant de lancer stripe listen, 
# et mettre le webhook secret dans le .env
stripe listen --forward-to http://localhost:3000/api/webhook
```

- Pourquoi ce mode d'intégration Stripe ?

  Le choix d'utiliser du code backend dans Next.js permet d'exploiter
  le côté serveur de Next.js sans avoir à créer un backend séparé.
  De plus, il n'y a aucun risque pour les informations sensibles,
  car Next.js génère un bundle séparé pour le serveur qui n'est jamais envoyé au client.
  Normalement, les gens utilisent ce mode d'intégration s'ils veulent un déploiement serverless.
  Ce mode est intéressant, car il n'y a pas de serveur toujours en attente :
  la requête est exécutée uniquement lorsqu'elle est nécessaire.


- Limites en production ?

  Un déploiement serverless a un temps d'exécution limité, contrairement à un serveur classique
  toujours en attente. De plus, avec ce mode de déploiement, il n'est pas possible
  d'utiliser facilement des tâches en arrière-plan.


- Points à améliorer:

  Il est possible d'authentifier les utilisateurs pour qu'ils puissent voir la liste des paiements
  uniquement s'ils ont les permissions requises. On peut également utiliser le repository design pattern
  pour abstraire le travail avec la base de données. Même si Prisma peut gérer plusieurs bases de données,
  il est recommandé d'implémenter cette abstraction pour rester dans les bonnes pratiques. et aussi 
  utiliser le singleton pattern pour prisma et stripe instance pour assurer qu'une seule instance créer.