# Spécification Complète des API REST — DevJournal V1

Ce document constitue la référence technique officielle définissant les contrats d'interface **API REST** de l'application **DevJournal V1**. Il formalise l'ensemble des endpoints HTTP nécessaires à la couverture du Backlog Fonctionnel (US-001 à US-017) et au respect strict des règles de gestion métiers (R1 à R9).

---

## 1. Principes d'Architecture REST & Conventions Globales

### 1.1 Contexte & Configuration du Serveur
L'ensemble des endpoints de l'API est préfixé par la route racine `/api`. Les échanges de données s'effectuent exclusivement en JSON UTF-8.

* **Base URL** : `http://localhost:5000/api`
* **Header de requête obligatoire** : `Content-Type: application/json`
* **Header de réponse** : `Content-Type: application/json; charset=utf-8`

### 1.2 Structure Unifiée des Réponses HTTP
Toutes les réponses renvoyées par l'API suivent une structure JSON cohérente et prévisible.

#### Réponse de Succès (Exemple HTTP 200 OK / 201 Created)
```json
{
  "success": true,
  "data": { ... }
}
```

#### Réponse d'Erreur (Exemple HTTP 400 / 404 / 500)
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Description précise de l'erreur ou de la règle métier enfreinte."
  }
}
```

### 1.3 Codes de Statut HTTP Utilisés
* `200 OK` : Requête exécutée avec succès (consultation, modification, suppression).
* `201 Created` : Ressource créée avec succès (création d'une documentation, d'une technologie ou d'une solution).
* `400 Bad Request` : Erreur de validation des données entrantes ou violation d'une règle métier (ex: titre non unique, catégorie invalide).
* `404 Not Found` : Ressource demandée inexistante en base de données.
* `500 Internal Server Error` : Erreur interne non gérée du serveur HTTP.

---

## 2. Spécification de l'API Documentations (`/api/documentations`)

Le module Documentation gère les fiches de concepts et de problèmes techniques. Il interagit avec les tables `DOCUMENTATION`, `STATUT`, `TECHNOLOGIE` et la table de liaison `CONNAISSANCE`.

---

### 2.1 POST `/api/documentations` — Créer une documentation
* **User Story associée** : **US-001** (Must Have)
* **Description** : Enregistre une nouvelle fiche de concept ou de problème.
* **Règles métier appliquées** :
  * **R1** : Unicité stricte du titre.
  * **R2** : Si `categorie` = `'Problème'`, le statut initial est obligatoirement défini à `'Non résolu'`. Si `categorie` = `'Concept'`, le statut doit être `'Maîtrisé'` ou `'À revoir'`.
  * **R3** : La catégorie doit être exclusivement `'Concept'` ou `'Problème'`.
  * **R4** : La documentation doit être liée à au moins une technologie existante (tableau d'identifiants `technologies`).

#### Corps de la requête (`Request Body`)
```json
{
  "titre": "Comprendre les Hooks en React",
  "categorie": "Concept",
  "description": "Explication détaillée du fonctionnement de useState et useEffect.",
  "id_statut": 1,
  "technologies": [1, 3]
}
```

#### Réponses HTTP
* **`201 Created`** — Fiche créée avec succès :
```json
{
  "success": true,
  "data": {
    "num_doc": 12,
    "titre": "Comprendre les Hooks en React",
    "categorie": "Concept",
    "description": "Explication détaillée du fonctionnement de useState et useEffect.",
    "date_creation": "2026-12-19T16:30:00.000Z",
    "statut": {
      "id_statut": 1,
      "libelle": "Maîtrisé"
    },
    "technologies": [
      { "id_techno": 1, "nom": "React", "type": "Framework" },
      { "id_techno": 3, "nom": "JavaScript", "type": "Langage" }
    ]
  }
}
```
* **`400 Bad Request`** — Titre déjà existant (Violation R1) :
```json
{
  "success": false,
  "error": {
    "code": "DUPLICATE_TITLE",
    "message": "Un titre identique existe déjà dans le système (Règle R1)."
  }
}
```

---

### 2.2 GET `/api/documentations` — Lister les documentations (avec filtres & recherche)
* **User Stories associées** : **US-004**, **US-006**, **US-007**, **US-008**
* **Description** : Récupère la liste de toutes les fiches, avec possibilités de filtrage dynamique et de recherche par mot-clé.
* **Paramètres d'URL (`Query Parameters`)** :
  * `categorie` *(optionnel)* : Filtre par `'Concept'` ou `'Problème'` (US-006).
  * `statut` *(optionnel)* : Filtre par libellé de statut ex: `'Résolu'`, `'Non résolu'`, `'Maîtrisé'`, `'À revoir'` (US-007).
  * `search` *(optionnel)* : Recherche dynamique par mot-clé sur le titre ou le nom d'une technologie liée (US-008).

#### Exemple de requête HTTP
`GET /api/documentations?categorie=Problème&statut=Non%20résolu&search=React`

#### Réponses HTTP
* **`200 OK`** :
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "num_doc": 5,
      "titre": "Erreur de rendu infini sur useEffect",
      "categorie": "Problème",
      "description": "Boucle infinie lors de l'appel d'API dans useEffect sans tableau de dépendances.",
      "date_creation": "2026-12-18T10:15:00.000Z",
      "statut": {
        "id_statut": 4,
        "libelle": "Non résolu"
      },
      "technologies": [
        { "id_techno": 1, "nom": "React", "type": "Framework" }
      ]
    }
  ]
}
```

---

### 2.3 GET `/api/documentations/:num_doc` — Afficher le détail d'une documentation
* **User Story associée** : **US-003** (Must Have)
* **Description** : Renvoie l'intégralité du contenu d'une fiche. Si la fiche est de catégorie `Problème`, la réponse inclut également la liste des solutions rattachées.

#### Paramètres de chemin (`Path Parameters`)
* `num_doc` *(obligatoire, integer)* : Numéro unique de la documentation.

#### Réponses HTTP
* **`200 OK`** — Documentation trouvée :
```json
{
  "success": true,
  "data": {
    "num_doc": 5,
    "titre": "Erreur de rendu infini sur useEffect",
    "categorie": "Problème",
    "description": "Boucle infinie lors de l'appel d'API dans useEffect sans tableau de dépendances.",
    "date_creation": "2026-12-18T10:15:00.000Z",
    "statut": {
      "id_statut": 3,
      "libelle": "Résolu"
    },
    "technologies": [
      { "id_techno": 1, "nom": "React", "type": "Framework" }
    ],
    "solutions": [
      {
        "id_solution": 2,
        "correctif": "Ajouter le tableau de dépendances vide [] comme second argument de useEffect.",
        "methode": "Analyse du cycle de vie du composant React et profilage des re-rendus.",
        "date_creation": "2026-12-18T11:30:00.000Z"
      }
    ]
  }
}
```
* **`404 Not Found`** — Fiche inexistante :
```json
{
  "success": false,
  "error": {
    "code": "DOCUMENTATION_NOT_FOUND",
    "message": "La documentation avec le numéro 999 n'existe pas."
  }
}
```

---

### 2.4 PUT `/api/documentations/:num_doc` — Modifier une documentation
* **User Story associée** : **US-002** (Must Have)
* **Description** : Mettre à jour le titre, la description, le statut ou les technologies rattachées d'une fiche.
* **Règles métier appliquées** :
  * **R1** : Le nouveau titre doit rester unique s'il est modifié.
  * **R3** : La catégorie (`Concept` ou `Problème`) est immuable et ne peut pas être changée.
  * **R7** : La modification se répercute immédiatement sur l'ensemble des vues de l'application.

#### Corps de la requête (`Request Body`)
```json
{
  "titre": "Erreur de rendu infini avec useEffect (Corrigé)",
  "description": "Description mise à jour avec précision du cas limite.",
  "id_statut": 3,
  "technologies": [1]
}
```

#### Réponses HTTP
* **`200 OK`** — Fiche mise à jour avec succès.
* **`400 Bad Request`** — Violation d'unicité de titre ou tentative de modification de la catégorie (R3).

---

### 2.5 DELETE `/api/documentations/:num_doc` — Supprimer une documentation
* **User Story associée** : **US-005** (Must Have)
* **Description** : Supprime définitivement une fiche de la base de données.
* **Règles métier appliquées** :
  * **R5** : Si la fiche est de catégorie `Problème`, la suppression entraîne la suppression automatique en cascade de l'ensemble des solutions qui lui sont rattachées (`ON DELETE CASCADE`).

#### Réponses HTTP
* **`200 OK`** :
```json
{
  "success": true,
  "message": "La documentation n°5 et l'ensemble de ses solutions liées ont été supprimées avec succès (Règle R5)."
}
```
* **`404 Not Found`** : Numéro de fiche introuvable.

---

## 3. Spécification de l'API Technologies (`/api/technologies`)

Le module Technologie administre le catalogue des langages, frameworks et outils.

---

### 3.1 POST `/api/technologies` — Créer une technologie
* **User Story associée** : **US-009** (Must Have)
* **Description** : Ajoute une nouvelle technologie au catalogue.
* **Règles métier appliquées** :
  * **R6** : Unicité stricte du nom de la technologie (`nom`).

#### Corps de la requête (`Request Body`)
```json
{
  "nom": "PostgreSQL",
  "type": "SGBD"
}
```

#### Réponses HTTP
* **`201 Created`** :
```json
{
  "success": true,
  "data": {
    "id_techno": 4,
    "nom": "PostgreSQL",
    "type": "SGBD"
  }
}
```
* **`400 Bad Request`** — Technologie déjà existante (R6) :
```json
{
  "success": false,
  "error": {
    "code": "DUPLICATE_TECHNOLOGY",
    "message": "La technologie 'PostgreSQL' existe déjà dans le catalogue (Règle R6)."
  }
}
```

---

### 3.2 GET `/api/technologies` — Lister les technologies
* **User Story associée** : **US-011** (Must Have)
* **Description** : Récupère la liste globale des technologies avec le nombre de fiches de documentation associées.

#### Réponses HTTP
* **`200 OK`** :
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id_techno": 1,
      "nom": "React",
      "type": "Framework",
      "total_documentations": 5
    },
    {
      "id_techno": 2,
      "nom": "Docker",
      "type": "Outil",
      "total_documentations": 0
    }
  ]
}
```

---

### 3.3 PUT `/api/technologies/:id_techno` — Modifier une technologie
* **User Story associée** : **US-010** (Should Have)
* **Description** : Modifie le nom ou le type d'une technologie existante.
* **Règles métier appliquées** :
  * **R6** : Unicité du nom.
  * **R7** : La modification du nom ou du type se répercute instantanément sur toutes les fiches associées.

#### Corps de la requête (`Request Body`)
```json
{
  "nom": "React.js",
  "type": "Framework Frontend"
}
```

#### Réponses HTTP
* **`200 OK`** — Technologie mise à jour avec succès.
* **`400 Bad Request`** — Nom déjà utilisé par une autre technologie.

---

### 3.4 DELETE `/api/technologies/:id_techno` — Supprimer une technologie
* **User Story associée** : **US-012** (Should Have)
* **Description** : Retire une technologie du catalogue.
* **Règles métier appliquées** :
  * **R8** : Interdiction absolue de supprimer une technologie si elle est rattachée à au moins une fiche de documentation (`ON DELETE RESTRICT`).

#### Réponses HTTP
* **`200 OK`** — Suppression autorisée (0 fiche rattachée) :
```json
{
  "success": true,
  "message": "La technologie 'Docker' (id: 2) a été supprimée avec succès."
}
```
* **`400 Bad Request`** — Suppression bloquée (Violation R8) :
```json
{
  "success": false,
  "error": {
    "code": "TECHNOLOGY_HAS_DOCUMENTATIONS",
    "message": "Impossible de supprimer la technologie 'React' car 5 documentations y sont rattachées (Règle R8)."
  }
}
```

---

## 4. Spécification de l'API Solutions (`/api/solutions`)

Le module Solution gère les démarches d'investigation et les correctifs rattachés aux problèmes.

---

### 4.1 POST `/api/solutions` — Ajouter une solution à un problème
* **User Story associée** : **US-013** (Must Have)
* **Exigences fonctionnelles** : **EXF-013**, **EXF-015**
* **Description** : Enregistre une solution et la rattache à une fiche problème.
* **Règles métier appliquées** :
  * **EXF-013** : Raccordement obligatoire à une fiche de catégorie `Problème`.
  * **R2 / R9** : Dès la création de la première solution, le statut de la fiche problème bascule automatiquement de `'Non résolu'` à `'Résolu'`.
  * **EXF-015** : Un problème peut posséder `N` solutions.

#### Corps de la requête (`Request Body`)
```json
{
  "num_doc": 5,
  "correctif": "Ajouter le tableau de dépendances vide [] comme second argument de useEffect.",
  "methode": "Analyse du cycle de vie du composant et profilage des appels réseau."
}
```

#### Réponses HTTP
* **`201 Created`** :
```json
{
  "success": true,
  "data": {
    "id_solution": 2,
    "num_doc": 5,
    "correctif": "Ajouter le tableau de dépendances vide [] comme second argument de useEffect.",
    "methode": "Analyse du cycle de vie du composant et profilage des appels réseau.",
    "date_creation": "2026-12-19T16:40:00.000Z",
    "statut_fiche_mis_a_jour": "Résolu"
  }
}
```
* **`400 Bad Request`** — Tentative d'ajout d'une solution à une fiche de catégorie `Concept` :
```json
{
  "success": false,
  "error": {
    "code": "INVALID_DOCUMENTATION_CATEGORY",
    "message": "Une solution ne peut être rattachée qu'à une documentation de catégorie 'Problème' (Exigence EXF-013)."
  }
}
```

---

### 4.2 GET `/api/solutions` — Lister toutes les solutions
* **User Story associée** : **US-016** (Should Have)
* **Description** : Renvoie l'historique global de l'ensemble des solutions consignées avec les informations de la fiche problème associée.

#### Réponses HTTP
* **`200 OK`** :
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id_solution": 2,
      "correctif": "Ajouter le tableau de dépendances vide []...",
      "methode": "Analyse du cycle de vie...",
      "date_creation": "2026-12-19T16:40:00.000Z",
      "documentation": {
        "num_doc": 5,
        "titre": "Erreur de rendu infini sur useEffect"
      }
    }
  ]
}
```

---

### 4.3 GET `/api/solutions/:id_solution` — Afficher une solution en détail
* **User Story associée** : **US-015** (Must Have)
* **Description** : Consulte le détail complet d'un correctif et de sa démarche.

#### Réponses HTTP
* **`200 OK`** — Détail de la solution renvoyé.
* **`404 Not Found`** — Identifiant de solution introuvable.

---

### 4.4 PUT `/api/solutions/:id_solution` — Modifier une solution
* **User Story associée** : **US-014** (Should Have)
* **Description** : Mettre à jour le correctif ou la démarche d'investigation d'une solution.

#### Corps de la requête (`Request Body`)
```json
{
  "correctif": "Correctif affiné avec explications complémentaires sur les dépendances.",
  "methode": "Profilage React DevTools."
}
```

#### Réponses HTTP
* **`200 OK`** — Solution mise à jour avec succès.

---

### 4.5 DELETE `/api/solutions/:id_solution` — Supprimer une solution
* **User Story associée** : **US-017** (Must Have)
* **Description** : Supprime une solution enregistrée.
* **Règles métier appliquées** :
  * **R9** : Si la solution supprimée était la **dernière solution** rattachée à la fiche problème, le statut de la fiche bascule automatiquement à `'Non résolu'`.

#### Réponses HTTP
* **`200 OK`** :
```json
{
  "success": true,
  "message": "La solution n°2 a été supprimée. La fiche n°5 n'ayant plus de solution, son statut est repassé à 'Non résolu' (Règle R9).",
  "statut_fiche_mis_a_jour": "Non résolu"
}
```
* **`404 Not Found`** — Solution inexistante.

---

## 5. Matrice de Traçabilité Globale (API REST ↔ Backlog ↔ Rules)

| Méthode HTTP | URN Endpoint | User Story | Exigence / Règle | Statut HTTP succès | Code d'erreur principal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`POST`** | `/api/documentations` | **US-001** | R1, R2, R3, R4 | `201 Created` | `400 DUPLICATE_TITLE` |
| **`GET`** | `/api/documentations` | **US-004, 006, 007, 008** | EXF-004 à 009 | `200 OK` | `500 SERVER_ERROR` |
| **`GET`** | `/api/documentations/:num_doc` | **US-003** | EXF-003, EXF-016 | `200 OK` | `404 DOCUMENTATION_NOT_FOUND` |
| **`PUT`** | `/api/documentations/:num_doc` | **US-002** | R1, R3, R7 | `200 OK` | `400 BAD_REQUEST` |
| **`DELETE`** | `/api/documentations/:num_doc` | **US-005** | **R5** | `200 OK` | `404 DOCUMENTATION_NOT_FOUND` |
| **`POST`** | `/api/technologies` | **US-009** | **R6** | `201 Created` | `400 DUPLICATE_TECHNOLOGY` |
| **`GET`** | `/api/technologies` | **US-011** | EXF-012 | `200 OK` | `500 SERVER_ERROR` |
| **`PUT`** | `/api/technologies/:id_techno` | **US-010** | R6, R7 | `200 OK` | `400 DUPLICATE_TECHNOLOGY` |
| **`DELETE`** | `/api/technologies/:id_techno` | **US-012** | **R8** | `200 OK` | `400 TECHNOLOGY_HAS_DOCUMENTATIONS` |
| **`POST`** | `/api/solutions` | **US-013** | EXF-013, **R2 / R9** | `201 Created` | `400 INVALID_DOCUMENTATION_CATEGORY` |
| **`GET`** | `/api/solutions` | **US-016** | EXF-016 | `200 OK` | `500 SERVER_ERROR` |
| **`GET`** | `/api/solutions/:id_solution` | **US-015** | EXF-015 | `200 OK` | `404 SOLUTION_NOT_FOUND` |
| **`PUT`** | `/api/solutions/:id_solution` | **US-014** | EXF-014 | `200 OK` | `404 SOLUTION_NOT_FOUND` |
| **`DELETE`** | `/api/solutions/:id_solution` | **US-017** | **R9** | `200 OK` | `404 SOLUTION_NOT_FOUND` |
