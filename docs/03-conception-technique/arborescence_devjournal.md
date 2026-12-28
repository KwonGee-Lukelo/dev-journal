# Arborescence et Architecture Technique

Ce document décrit l'arborescence complète et détaillée du projet **DevJournal**, ainsi que le rôle de chaque dossier et fichier dans l'architecture logicielle (Backend et Frontend).

---

## Vue d'ensemble de l'arborescence globale

```text
DevJournal/
├── docs/
│   ├── 01-analyse-metier/
│   │   ├── glossaire.md
│   │   ├── catalogue-exigences.md
│   │   ├── backlog-fonctionnel.md
│   │   └── cas-utilisation.md
│   ├── 02-modelisation-donnees/
│   │   ├── mcd.png
│   │   ├── mld.png
│   │   ├── dictionnaire-donnees.md
│   │   └── script-sql-mpd.md
│   └── 03-conception-technique/
│       ├── arborescence.md
│       ├── document-architecture-technique.md
│       └── specification-api-rest.md
│
├── backend/
│   ├── config/
│   │   └── db.js                  # Pool et configuration de connexion à la base de données SQL
│   ├── db/
│   │   ├── documentation.db.js    # Requêtes SQL brutes (SELECT, INSERT...) pour la table DOCUMENTATION
│   │   ├── solution.db.js         # Requêtes SQL brutes pour la table SOLUTION
│   │   ├── technology.db.js       # Requêtes SQL brutes pour la table TECHNOLOGIE
│   │   └── connaissance.db.js     # Requêtes SQL brutes pour la table de liaison CONNAISSANCE
│   ├── middlewares/
│   │   ├── validateDocumentation.middleware.js # Validation des payload fiches et catégories
│   │   ├── validateSolution.middleware.js      # Validation des données de solutions
│   │   └── errorHandler.middleware.js         # Gestion centralisée des erreurs serveur
│   ├── routes/
│   │   ├── documentation.routes.js# Endpoints HTTP pour la gestion des documentations (/api/documentations)
│   │   ├── solution.routes.js     # Endpoints HTTP pour la gestion des solutions (/api/solutions)
│   │   └── technology.routes.js   # Endpoints HTTP pour la gestion des technologies (/api/technologies)
│   ├── controllers/
│   │   ├── documentation.controller.js # Contrôleur HTTP pour les documentations (req, res, statuts HTTP)
│   │   ├── solution.controller.js      # Contrôleur HTTP pour les solutions
│   │   └── technology.controller.js    # Contrôleur HTTP pour les technologies
│   ├── services/
│   │   ├── documentation.service.js # Logique métier & validation des règles (R1, R2, R3, R7)
│   │   ├── solution.service.js      # Logique métier des solutions & basculement des statuts (R5, R9)
│   │   └── technology.service.js    # Logique métier des technologies & contrôle d'attache (R6, R8)
│   ├── .env                       # Fichier local d'environnement et secrets (IGNORÉ par Git)
│   ├── .env.example               # Modèle public des variables d'environnement (COMMITÉ sur Git)
│   ├── .gitignore                 # Fichier d'exclusion (node_modules, .env, logs)
│   ├── package.json               # Configuration du projet Node.js et dépendances (express, mysql2/pg, dotenv, cors)
│   ├── app.js                     # Configuration Express (middlewares, montage des routes, gestion des erreurs)
│   └── server.js                  # Point d'entrée du serveur HTTP (initialisation BDD et écoute du port)
│    └── test-db.js                # Fichier de test avec la BDD
│
└── frontend/
    ├── assets/
    │   ├── css/
    │   │   ├── main.css           # Styles globaux (variables CSS, reset, typographie)
    │   │   ├── components.css     # Styles des composants UI (cartes, boutons, formulaires, badges de statut)
    │   │   └── layout.css         # Structure de mise en page (header, grille, disposition)
    │   ├── js/
    │   │   ├── api.js             # Client HTTP centralisé (fonctions fetch() vers l'API REST)
    │   │   ├── dom.js             # Rendu visuel (génération d'éléments HTML et manipulation du DOM)
    │   │   └── main.js            # Chef d'orchestre Frontend (écouteurs d'événements, initialisation)
    │   └── image/
    │       ├── logo.svg           # Identité visuelle du projet
    │       └── icons/             # Icônes SVG (recherche, filtres, édition, suppression)
    ├── pages/
    │   ├── documentation-detail.html # Page de vue détaillée d'une fiche et de son volet de solutions
    │   ├── documentation-form.html   # Formulaire de création/édition d'une fiche avec <select> des technologies
    │   └── technologies.html         # Page d'administration du catalogue des technologies
    └── index.html                    # Page d'accueil (Recherche, filtres par catégorie/statut, liste des fiches)
```

---

## Dossier de Documentation du Projet (`docs/`)

Le dossier `docs/` regroupe l'ensemble de la documentation produite durant les phases d'ingénierie logicielle. Il valorise les compétences d'analyse, de modélisation et d'architecture.

### 1. Phase 1 — Analyse Métier (`docs/01-analyse-metier/`)

- **`glossaire.md`** : Définitions et vocabulaire métier du domaine DevJournal.
- **`catalogue-exigences.md`** : Exigences fonctionnelles (EXF) et non fonctionnelles (EXNF) du système.
- **`backlog-fonctionnel.md`** : Ensembles des 17 User Stories (US-001 à US-017) avec critères d'acceptation.
- **`cas-utilisation.md`** : Structuration des cas d'utilisation UML et scénarios d'interaction.

### 2. Phase 2 — Modélisation des Données (`docs/02-modelisation-donnees/`)

- **`mcd.png`** : Modèle Conceptuel des Données (entités, associations et cardinalités Merise).
- **`mld.png`** : Modèle Logique des Données (tables relationnelles et clés étrangères).
- **`dictionnaire-donnees.md`** : Description détaillée des attributs, types, contraintes de domaine et traçabilité.
- **`script-sql-mpd.md`** : Script SQL complet de création des tables (avec la table de liaison `CONNAISSANCE` en majuscules).

### 3. Phase 3 — Conception Technique (`docs/03-conception-technique/`)

- **`arborescence.md`** : Cartographie complète des fichiers du dépôt et séparation des responsabilités.
- **`document-architecture-technique.md`** : DAT formalisant la stack, l'architecture 4 couches, la gestion des erreurs et la traçabilité des règles R1-R9.
- **`specification-api-rest.md`** : Contrats d'interface des endpoints HTTP (`GET`, `POST`, `PUT`, `DELETE`), payloads JSON et codes de statut.

---

## Architecture du Backend (`backend/`)

Le serveur backend suit une **architecture en couches modulaire (4 Layered Architecture)** afin de séparer strictement les responsabilités.

### 1. Point d'entrée et Configuration

- **`server.js`** : Point d'entrée exécutable du serveur. Il charge les variables d'environnement depuis `.env`, vérifie la connexion à la BDD, et démarre le serveur HTTP via `app.listen(PORT)`.
- **`app.js`** : Construit et configure l'application Express. Il déclare les middlewares globaux (`express.json()`, `cors`), attache les groupes de routes (`/api/...`), et fournit la gestion centralisée des erreurs.
- **`config/db.js`** : Instancie et exporte le pool de connexion à la base de données SQL (MySQL/PostgreSQL) en lisant la configuration dans `.env`.
- **`.env` & `.env.example`** : Le fichier `.env` stocke les vraies variables locales (port, identifiants BDD) et reste hors de Git. `.env.example` sert de modèle versionné pour l'équipe.

### 2. Couche Accès aux Données (`db/`)

Chaque fichier dans `db/` contient les requêtes SQL préparées pour interagir avec une table spécifique :

- **`documentation.db.js`** : Requêtes SQL pour la table `DOCUMENTATION` (CRUD, filtres par catégorie/statut, recherche par mot-clé).
- **`solution.db.js`** : Requêtes SQL pour la table `SOLUTION` (création, consultation, suppression).
- **`technology.db.js`** : Requêtes SQL pour la table `TECHNOLOGIE` (CRUD et comptage des rattachements).
- **`connaissance.db.js`** : Requêtes SQL pour la table de liaison `CONNAISSANCE` (gestion de la relation n:n entre fiches et technologies).

### 3. Couche Métier (`services/`)

Contient la logique d'affaires et garantit le respect strict des **Règles de Gestion (R1 à R9)** :

- **`documentation.service.js`** :
  - Vérification d'unicité du titre (**R1**).
  - Assignation du statut initial « Non résolu » pour les catégories _Problème_ (**R2**).
  - Contrôle des catégories autorisées (_Concept_ / _Problème_) (**R3**).
  - Répercussion des mises à jour sur l'ensemble du système (**R7**).
- **`solution.service.js`** :
  - Contrôle du rattachement obligatoire d'une solution à une fiche _Problème_ (**EXF-013**).
  - Basculement automatique du statut du problème à « Résolu » lors de l'ajout d'une solution (**R2 / R9**).
  - Réversion automatique du statut à « Non résolu » si la dernière solution est supprimée (**R9**).
  - Suppression en cascade des solutions associées (**R5**).
- **`technology.service.js`** :
  - Vérification d'unicité du nom de la technologie (**R6**).
  - Interdiction de supprimer une technologie si elle est rattachée à au moins une fiche (**R8**).

### 4. Couche Middlewares (`middlewares/`)

Isolement des fonctions de validation des payloads et de traitement des erreurs avant les contrôleurs :

- **`validateDocumentation.middleware.js`** : Contrôle des champs obligatoires et valeurs autorisées.
- **`validateSolution.middleware.js`** : Validation du format des données pour la création de solutions.
- **`errorHandler.middleware.js`** : Middleware global de capture d'erreurs serveur 500.

### 5. Couche Contrôleur (`controllers/`)

Transforme les requêtes HTTP entrantes (`req.params`, `req.body`) en appels vers les services métier et renvoie la réponse au format JSON avec les codes de statut HTTP appropriés (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `500 Server Error`).

### 6. Couche Routage (`routes/`)

Définit la cartographie des endpoints API REST et associe chaque route et méthode HTTP (`GET`, `POST`, `PUT`, `DELETE`) aux middlewares et à la fonction de contrôleur correspondante.

---

## Architecture du Frontend (`frontend/`)

Le frontend adopte une séparation nette entre l'intégration UI, la manipulation du DOM, et les appels réseau HTTP.

### 1. Modules JavaScript (`assets/js/`)

- **`api.js`** : Client HTTP centralisé. Contient uniquement les fonctions `fetch()` envoyant et recevant du JSON depuis l'API REST backend (`getDocumentations()`, `createSolution()`, etc.). **Ne manipule jamais le HTML**.
- **`dom.js`** : Module de rendu visuel. Reçoit des objets/tableaux JavaScript et génère les éléments HTML correspondants (cartes de documentation, badges de statut, listes déroulantes `<select>`). **Ne fait aucun appel HTTP**.
- **`main.js`** : Chef d'orchestre de la page. Initialise l'application, pose les écouteurs d'événements (`submit`, `click`, `change`), fait appel à `api.js` pour traiter les données, puis passe le résultat à `dom.js` pour la mise à jour de l'affichage.

### 2. Vues HTML (`index.html` & `pages/`)

- **`index.html`** : Page d'accueil regroupant la barre de recherche dynamique, les filtres par catégorie/statut et la grille des cartes de documentation.
- **`pages/documentation-detail.html`** : Vue détaillée d'une fiche spécifique avec affichage du contenu, des technologies rattachées et du volet des solutions associées.
- **`pages/documentation-form.html`** : Formulaire de création ou d'édition d'une fiche avec alimentation dynamique du sélecteur `<select>` de technologies.
- **`pages/technologies.html`** : Interface de gestion du catalogue des technologies (ajout, modification, suppression protégée par la règle R8).

### 3. Ressources Graphiques (`assets/css/` & `assets/image/`)

- **`css/`** : Découpage modulaire des styles entre variables globales (`main.css`), composants UI (`components.css`) et disposition structurelle (`layout.css`).
- **`image/`** : Logotype et banque d'icônes SVG pour les actions utilisateur.
