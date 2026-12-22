# Document d'Architecture Technique (DAT) — DevJournal V1

---

## 1. Contextualisation et Principes Directeurs

### 1.1 Contexte et Vision Produit
DevJournal est une application web personnelle de capitalisation et d'organisation des connaissances techniques. Elle est conçue pour permettre à un développeur de documenter ses apprentissages théoriques et d'enregistrer les problèmes techniques rencontrés au quotidien, ainsi que les solutions apportées au fil du temps.

Le système opère sur deux types de fiches de documentation distinctes :
* **Les Concepts** : Fiches pédagogiques résumant une notion théorique ou technique apprise (par exemple, la gestion des middlewares dans Express.js ou l'utilisation de CSS Grid).
* **Les Problèmes** : Fiches décrivant un bug, un comportement inattendu ou une difficulté pratique. Ces fiches peuvent être consignées sans solution initiale, puis enrichies ultérieurement par un ou plusieurs correctifs validés.

L'objectif du présent Document d'Architecture Technique est de fixer les orientations d'ingénierie, la structure applicative et les conventions de développement pour la Phase 3, garantissant la qualité, la maintenabilité et la traçabilité du système.

### 1.2 Périmètre Applicatif et Exclusions
Le périmètre fonctionnel de cette première version (MVP V1) se concentre exclusivement sur les besoins d'un utilisateur unique, conformément aux arbitrages établis dans le catalogue des exigences.

Le tableau ci-dessous formalise la frontière exacte entre le périmètre inclus dans le MVP V1 et les fonctionnalités repoussées aux versions ultérieures.

| Domaine | Périmètre Inclus dans le MVP (V1) | Exclusions et Évolutions (V2+) |
| :--- | :--- | :--- |
| **Gestion des Documentations** | Création, modification, consultation, suppression, filtres par catégorie/statut et recherche textuelle (`US-001` à `US-008`). | Historique des révisions, versionning d'explications, export PDF/Markdown. |
| **Gestion des Technologies** | Catalogue réutilisable de technologies, création, édition et suppression sécurisée (`US-009` à `US-012`). | Fusion de technologies, icônes personnalisées par outil. |
| **Gestion des Solutions** | Raccordement de solutions aux fiches problèmes, modification, affichage et suppression (`US-013` à `US-017`). | Évaluation/vote sur la qualité des solutions. |
| **Sécurité & Infrastructure** | Application mono-utilisateur locale, architecture REST, stockage relationnel SQL. | Authentification, multi-utilisateurs (`HP-001`), Dashboard analytique (`HP-002`). |

---

## 2. Stack Technique et Dépendances Logicielles

### 2.1 Choix de l'Écosystème Technique
Le choix de la pile technologique s'appuie sur des standards éprouvés de l'industrie web pour assurer une exécution performante, un déploiement simplifié et une excellente lisibilité du code.

La chaîne de traitement est découpée en trois niveaux d'infrastructure :
1. **Client Web (Frontend)** : Conçu en HTML5, CSS3 natif (variables CSS, Flexbox, Grid) et JavaScript ES6+ (Modules ECMAScript natifs). L'absence de framework SPA lourd sur la V1 supprime la complexité de compilation et garantit un chargement instantané.
2. **Serveur Applicatif (Backend)** : Propulsé par Node.js (v18+) et le framework Express.js (v4.x). Express assure la gestion du routage HTTP, l'exécution des middlewares de validation et la sérialisation JSON.
3. **Base de Données Relationnelle (SGBDR)** : S'appuie sur MySQL (v8.0+) ou MariaDB/PostgreSQL. Le moteur de stockage retenu est InnoDB, associé à l'encodage `utf8mb4` pour garantir la prise en charge complète des caractères spéciaux, des symboles techniques et des blocs de code.

### 2.2 Dépendances Node.js du Backend
Le fichier `package.json` à la racine du backend intègre une sélection stricte de dépendances de production :
* **`express`** : Noyau du serveur HTTP et gestionnaire du cycle requête/réponse.
* **`mysql2`** (ou `pg`) : Driver d'accès au SGBD gérant le pool de connexions et l'exécution de requêtes SQL préparées.
* **`dotenv`** : Module de chargement des variables d'environnement isolées dans le fichier `.env`.
* **`cors`** : Middleware de configuration des règles de sécurité Cross-Origin Resource Sharing pour l'interface client.

---

## 3. Architecture Logicielle Backend (`backend/`)

### 3.1 Motif d'Architecture en Couches (4-Layered Architecture)
Le backend adopte une architecture en couches étanches. Chaque couche est cantonnée à un domaine de responsabilité précis et communique uniquement avec les couches directement adjacentes.

Le flux de traitement d'une requête HTTP suit une séquence rigoureuse :
* La requête HTTP entrante est captée par la **Couche Routage (`routes/`)**.
* Elle est immédiatement soumise aux **Middlewares de Validation (`middlewares/`)** pour vérifier la conformité des données.
* Une fois validée, la requête est transmise au **Contrôleur (`controllers/`)**, qui extrait les paramètres et sollicite la logique métier.
* La **Couche Service (`services/`)** applique les règles de gestion métier (`R1` à `R9`) et contrôle l'intégrité des opérations.
* La **Couche d'Accès aux Données (`db/`)** exécute les requêtes SQL préparées sur la base de données via le pool de connexions.

### 3.2 Distinction entre `server.js` et `app.js`
Pour faciliter les tests d'intégration automatisés et séparer le démarrage du réseau de la configuration applicative, le backend sépare la construction d'Express du serveur HTTP :
* **`backend/app.js`** : Fichier responsable de l'instanciation d'Express, de la déclaration des middlewares globaux (`express.json()`, `cors`), du montage des routeurs (`/api/documentations`, `/api/technologies`, `/api/solutions`) et de l'enregistrement du middleware global de gestion d'erreurs.
* **`backend/server.js`** : Point d'entrée exécutable du serveur réseau. Il vérifie l'état de la connexion à la base de données via `config/db.js`, puis démarre l'écouteur HTTP (`app.listen(PORT)`).

### 3.3 Arborescence et Structure des Dossiers Backend

```text
backend/
├── config/
│   └── db.js                  # Pool de connexion et configuration SGBDR
├── db/
│   ├── documentation.db.js    # Requêtes SQL brutes pour la table DOCUMENTATION
│   ├── solution.db.js         # Requêtes SQL brutes pour la table SOLUTION
│   ├── technology.db.js       # Requêtes SQL brutes pour la table TECHNOLOGIE
│   └── connaissance.db.js     # Requêtes SQL brutes pour la table CONNAISSANCE
├── routes/
│   ├── documentation.routes.js# Endpoints HTTP /api/documentations
│   ├── solution.routes.js     # Endpoints HTTP /api/solutions
│   └── technology.routes.js   # Endpoints HTTP /api/technologies
├── middlewares/
│   ├── validateDocumentation.middleware.js # Validation du schéma des documentations
│   ├── validateSolution.middleware.js      # Validation du schéma des solutions
│   ├── validateTechnology.middleware.js    # Validation du schéma des technologies
│   └── errorHandler.middleware.js          # Middleware global de traitement des erreurs 500
├── controllers/
│   ├── documentation.controller.js # Gestion des requêtes/réponses HTTP documentations
│   ├── solution.controller.js      # Gestion des requêtes/réponses HTTP solutions
│   └── technology.controller.js    # Gestion des requêtes/réponses HTTP technologies
├── services/
│   ├── documentation.service.js # Logique d'affaires et validation des règles R1, R2, R3, R7
│   ├── solution.service.js      # Logique d'affaires des solutions (R5, R9 - basculement de statut)
│   └── technology.service.js    # Logique d'affaires des technologies (R6, R8 - contrôle d'attache)
├── .env                       # Variables locales et identifiants de BDD (ignoré par Git)
├── .env.example               # Modèle public des variables d'environnement
├── package.json               # Manifeste des dépendances Node.js
├── app.js                     # Assemblage Express, middlewares et routage
└── server.js                  # Point d'entrée d'écoute réseau (app.listen)
```

---

## 4. Modélisation Physiques des Données et Traçabilité des Règles

### 4.1 Définition du Schéma Relational (MPD)
La base de données repose sur 5 tables relationnelles normalisées créées via le script SQL officiel du projet :
1. **`STATUT`** : Table de référence stockant les 4 libellés fonctionnels (`Maîtrisé`, `À revoir`, `Résolu`, `Non résolu`).
2. **`TECHNOLOGIE`** : Catalogue des langages, frameworks et outils. Le champ `nom` est restreint par une contrainte d'unicité `UNIQUE`.
3. **`DOCUMENTATION`** : Entité centrale des fiches de connaissances. Le champ `titre` est unique. Le champ `categorie` est contrôlé par une contrainte de domaine `CHECK (categorie IN ('Concept', 'Problème'))`.
4. **`SOLUTION`** : Consigne les correctifs rattachés aux fiches problèmes. La clé étrangère `num_doc` pointe sur `DOCUMENTATION` avec `ON DELETE CASCADE`.
5. **`CONNAISSANCE`** : Table de jonction gérant la relation n:n entre `DOCUMENTATION` et `TECHNOLOGIE`. Elle possède une clé primaire composée `(id_techno, num_doc)`. La clé étrangère vers `TECHNOLOGIE` utilise `ON DELETE RESTRICT`.

### 4.2 Matrice de Traçabilité des Règles de Gestion (R1 à R9)
Chaque règle de gestion métier définie lors de la Phase 1 est verrouillée à la fois dans la couche de persistence SQL et au niveau de la couche service du backend.

| Code Règle | Règle de Gestion Métier | Implémentation en Base de Données | Implémentation dans la Couche Service |
| :--- | :--- | :--- | :--- |
| **R1** | Unicité du titre d'une documentation | Contrainte `uk_documentation_titre UNIQUE (titre)` | Verification d'existence par titre dans `documentation.service.js` avant insertion. |
| **R2** | Statut initial "Non résolu" pour les problèmes / Interdiction de passer à "Résolu" sans solution | Enregistrement initial avec `id_statut` correspondant à "Non résolu" | `solution.service.js` vérifie la présence d'au moins 1 solution avant d'autoriser le statut "Résolu". |
| **R3** | Immuabilité de la catégorie (`Concept` / `Problème`) | Contrainte `chk_documentation_categorie CHECK` | Interdiction de modifier la catégorie lors d'une mise à jour dans `documentation.service.js`. |
| **R4** | Relation N-N entre Documentations et Technologies | Table de liaison `CONNAISSANCE` avec clé `(id_techno, num_doc)` | Gestion des associations et dissociations multi-technologies via `connaissance.db.js`. |
| **R5** | Suppression en cascade des solutions d'une fiche | Clé étrangère `fk_solution_documentation` avec `ON DELETE CASCADE` | Nettoyage automatique assuré par le SGBDR lors de la suppression de la documentation. |
| **R6** | Unicité du nom d'une technologie | Contrainte `uk_technologie_nom UNIQUE (nom)` | Contrôle d'unicité du nom dans `technology.service.js`. |
| **R7** | Répercussion globale des modifications | Clés étrangères avec `ON UPDATE CASCADE` | Données toujours à jour dynamiquement à travers les requêtes `JOIN`. |
| **R8** | Interdiction de supprimer une technologie rattachée | Clé étrangère `fk_connaissance_technologie` avec `ON DELETE RESTRICT` | `technology.service.js` effectue un décompte des fiches rattachées et lève une erreur si `count > 0`. |
| **R9** | Basculement automatique du statut lors de la gestion des solutions | Mis à jour via transactions SQL lors des modifications de solutions | `solution.service.js` passe la fiche à "Résolu" à la 1ère solution et repasse à "Non résolu" à la suppression de la dernière. |

---

## 5. Architecture Applicative Frontend (`frontend/`)

### 5.1 Séparation des Modules Client JavaScript
Le frontend applique une séparation stricte des responsabilités afin d'éviter la création d'un script client monolithique. La logique JavaScript est découpée en 3 modules ES6 autonomes :

* **`assets/js/api.js` (Client Réseau REST)** : Module responsable exclusivement des appels HTTP vers le serveur via l'API `fetch()`. Il envoie et reçoit du JSON et gère la conversion des erreurs HTTP. **Il ne touche jamais au DOM**.
* **`assets/js/dom.js` (Gestionnaire d'Affichage UI)** : Module de rendu visuel. Il prend en entrée des tableaux ou objets JavaScript et génère dynamiquement le HTML (cartes de documentation, badges de statut, listes déroulantes `<select>`). **Il n'effectue aucun appel réseau**.
* **`assets/js/main.js` (Chef d'Orchestre Client)** : Point d'entrée exécuté par les pages web. Il initialise les composants, écoute les événements utilisateur (`submit`, `click`, `change`), fait appel aux fonctions de `api.js` puis transmet les données retournées à `dom.js` pour la mise à jour de l'écran.

### 5.2 Arborescence des Fichiers Frontend

```text
frontend/
├── assets/
│   ├── css/
│   │   ├── main.css           # Reset CSS, variables de thèmes et typographie
│   │   ├── components.css     # Styles des composants (cartes, formulaires, boutons, badges)
│   │   └── layout.css         # Structure de mise en page (header, grille responsive)
│   ├── js/
│   │   ├── api.js             # Client HTTP REST (fonctions fetch() centralisées)
│   │   ├── dom.js             # Fonctions de rendu HTML et manipulation du DOM
│   │   └── main.js            # Initialisation et écouteurs d'événements
│   └── image/
│       ├── logo.svg           # Logo du système DevJournal
│       └── icons/             # Banque d'icônes SVG (action, filtre, recherche)
├── pages/
│   ├── documentation-detail.html # Vue détaillée d'une fiche et de ses solutions
│   ├── documentation-form.html   # Formulaire de création / édition de fiche
│   └── technologies.html         # Interface d'administration des technologies
└── index.html                    # Page d'accueil (Recherche, filtres, grille de fiches)
```

---

## 6. Politique de Gestion des Erreurs et Sécurité

### 6.1 Format Standardisé des Réponses d'Erreur API REST
Afin de permettre une interception homogène des anomalies par le module `frontend/assets/js/api.js`, l'ensemble des réponses d'erreur retournées par l'API REST respecte un schéma JSON unifié :

```json
{
  "error": true,
  "code": "BAD_REQUEST",
  "message": "Le titre de la documentation existe déjà dans le système (Règle R1).",
  "timestamp": "2026-12-19T16:00:00.000Z"
}
```

### 6.2 Signification des Codes de Statut HTTP
* **`200 OK`** : Succès de la requête de lecture (`GET`), de mise à jour (`PUT`) ou de suppression (`DELETE`).
* **`201 Created`** : Création réussie d'une ressource (`POST`).
* **`400 Bad Request`** : Données en entrée invalides ou violation d'une règle de gestion métier (`R1` à `R9`).
* **`404 Not Found`** : Ressource demandée inexistante en base de données.
* **`500 Internal Server Error`** : Erreur inattendue au niveau du serveur ou de la base de données.

### 6.3 Sécurité et Isolation de la Configuration
* **Prévention des Injections SQL** : L'ensemble des requêtes SQL rédigées dans la couche `db/` utilise exclusivement des requêtes préparées avec échappement automatique des paramètres (`?`).
* **Prévention XSS** : Le module `dom.js` injecte les données textuelles à l'aide de `textContent` ou de fonctions d'échappement HTML pour neutraliser tout script malveillant.
* **Gestion des Secrets** : Les paramètres sensibles (port, hôte BDD, identifiants) sont isolés dans le fichier `.env` non versionné. Le fichier modèle `.env.example` sert de référence de configuration pour l'environnement de développement.

---

## 7. Stratégie de Qualification et Tests Logiciels

### 7.1 Plan de Test Applicatif
La stratégie d'assurance qualité du projet s'articule autour de trois niveaux de vérification complémentaires :

1. **Tests Unitaires (Couche Services)** : Validation isolée des règles métier `R1` à `R9` au sein du dossier `services/` à l'aide de mocks pour la couche d'accès aux données `db/`.
2. **Tests d'Intégration d'API REST** : Exécution de suites de tests HTTP avec **Supertest** et **Jest** directement sur l'instance d'application exportée par `app.js`.
3. **Tests de Recette Bout en Bout** : Vérification manuelle et automatisée de la couverture intégrale des 17 User Stories (`US-001` à `US-017`) depuis l'interface client HTML/JS.

### 7.2 Validation des Cas Limites et Scénarios d'Exception
Les cas d'erreur identifiés dans le document des cas d'utilisation font l'objet d'un suivi spécifique :
* **Tentative de création avec un titre existant (R1)** : Doit renvoyer un statut `400 Bad Request` avec le message explicatif.
* **Suppression d'une technologie active (R8)** : Doit être bloquée et renvoyer un statut `400 Bad Request` indiquant le nombre de fiches rattachées.
* **Bascule de statut sur ajout/suppression de solution (R9)** : Doit garantir l'atomicité de la mise à jour du statut de la documentation hôte de "Non résolu" à "Résolu" (et inversement) lors de l'exécution des opérations sur la table `SOLUTION`.
