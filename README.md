# SupTaskFlow - Application Kanban Collaborative

## Description

SupTaskFlow est une application de gestion de tâches collaborative basée sur la méthodologie Kanban. Elle permet aux utilisateurs de créer des tableaux (Boards), organiser des colonnes (Lists) et gérer des cartes (Cards) avec descriptions, labels et dates d'échéance.

L'application repose sur une architecture décentralisée avec :
- **Backend** : Headless CMS Strapi (API REST robuste)
- **Frontend** : React 19 + Vite (Interface réactive et responsive)
- **Drag & Drop** : @dnd-kit (manipulation fluide des cartes)

---

##  Schéma Relationnel

### Modèle de Données

```
┌─────────────────────────────────┐
│           BOARD                 │
├─────────────────────────────────┤
│ id (PK)                         │
│ title: string                   │
│ createdAt: datetime             │
│ updatedAt: datetime             │
│ users_permissions_users (M-M)   │◄─────────┐
│ lists (1-N) ★                   │          │
└─────────────────────────────────┘          │
           │ 1                                 │
           │                                   │
           │ N                                 │
┌─────────────────────────────────┐          │
│           LIST                  │          │
├─────────────────────────────────┤          │
│ id (PK)                         │          │
│ title: string                   │          │
│ order: integer                  │          │
│ board (FK) ★                    │          │
│ cards (1-N) ★                   │          │
└─────────────────────────────────┘          │
           │ 1                                 │
           │                                   │
           │ N                                 │
┌─────────────────────────────────┐          │
│           CARD                  │          │
├─────────────────────────────────┤          │
│ id (PK)                         │          │
│ title: string                   │          │
│ description: text               │          │
│ order: integer                  │          │
│ dueDate: date                   │          │
│ list (FK) ★                     │          │
│ labels (M-M) ★                  │          │
└─────────────────────────────────┘          │
           │                                   │
           │ M                                 │
           │                                   │
           └────────────────────────────────┬─┘
                                            │
┌─────────────────────────────────┐        │
│         LABEL                   │        │
├─────────────────────────────────┤        │
│ id (PK)                         │        │
│ name: string                    │        │
│ color: string (hex)             │        │
│ cards (M-M)◄────────────────────┼────────┘
└─────────────────────────────────┘

┌──────────────────────────────────────┐
│ USER (users_permissions_users)       │
├──────────────────────────────────────┤
│ id (PK)                              │
│ username: string (unique)            │
│ email: string (unique)               │
│ password: string (hashed)            │
│ boards (M-M)◄──────────────────────┐ │
│ createdAt: datetime                  │
└──────────────────────────────────────┘
```

### Relations Clés
- **Board → List** : 1 Board peut avoir N Lists (OneToMany)
- **List → Card** : 1 List peut avoir N Cards (OneToMany)
- **Card → Label** : 1 Card peut avoir N Labels (ManyToMany)
- **Board → User** : N Boards peuvent être partagés avec M Users (ManyToMany)

---

##  Procédure d'Installation

### Prérequis
- **Node.js** : v18+ 
- **npm** : v9+
- **Git**

### 1️ Installation du Backend (Strapi)

```bash
# Naviguer vers le dossier backend
cd suptaskflow-backend

# Installer les dépendances
npm install

# Créer le fichier .env à partir du template
cp .env.example .env

# Lancer le serveur Strapi
npm run develop
# Accès: http://localhost:1337
# Admin panel: http://localhost:1337/admin
```

**Restauration des données initiales** :
Les collections Strapi sont créées automatiquement. Les données de test sont accessibles via l'interface admin.

### 2️ Installation du Frontend (React)

```bash
# Naviguer vers le dossier frontend
cd suptaskflow-frontend

# Installer les dépendances
npm install

# Créer le fichier .env
cp .env.example .env

# Lancer le serveur de développement
npm run dev
# Accès: http://localhost:5173
```

### 3️⃣ Vérification

Ouvrir le navigateur :
- Frontend : http://localhost:5173
- Backend API : http://localhost:1337
- Admin Strapi : http://localhost:1337/admin

---

## Variables d'Environnement

### Backend (.env - Strapi)

```env
# Database Configuration
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db

# Server Configuration
HOST=127.0.0.1
PORT=1337
APP_KEYS=test1,test2,test3,test4
API_TOKEN_SALT=test_salt_token
ADMIN_JWT_SECRET=test_admin_secret
JWT_SECRET=test_jwt_secret

# CORS Configuration (pour communiquer avec le frontend)
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env - React)

```env
# API Configuration
VITE_API_URL=http://localhost:1337/api

# Variable de debug (optionnel)
VITE_DEBUG=false
```

---

##  Choix Techniques

### Framework Frontend : React 19 + Vite

**Justification :**
- **React 19** : Dernière version, hooks modernes, excellente performance
- **Vite** : Build ultra-rapide (< 500ms), HMR instantané, bundle optimisé
- **Raison du choix** : Écosystème mature, grande communauté, parfait pour une app interactive comme Kanban

### Styling : Tailwind CSS

**Justification :**
- Utility-first CSS, responsive en natif
- Thème dark mode intégré facilement
- Zéro CSS custom, maintenabilité maximale
- Performance : purge automatique des classes inutilisées

### Drag & Drop : @dnd-kit

**Justification :**
- Bibliothèque **bas niveau** (conforme au projet, non forbidding)
- Headless (zéro UI imposée) → contrôle total sur la logique
- Excellente performance (transformations GPU)
- API simple pour les cas complexes (multi-containers, reordering)

### Backend : Strapi 5

**Justification :**
- Headless CMS spécialisé, pas overkill contrairement à Laravel/Django
- Admin panel auto-générée
- Permissions granulaires natifs
- Population de relations efficace (pas de N+1)
- Extensibilité via custom controllers/services


### Gestion d'État : React Context + localStorage

**Justification :**
- Pas besoin de Redux pour ce scope simple
- Context suffisant pour Auth + Board context
- localStorage pour persistance session (Token + User)

---

##  Guide Utilisateur

### 1. Authentification

#### Créer un compte
1. Cliquer sur **"S'inscrire"** (page de login)
2. Remplir :
   - **Username** (unique)
   - **Email** (unique)
   - **Mot de passe** (min. 6 caractères)
3. Cliquer **"Créer mon compte"**
4.  Redirection automatique vers login

#### Se connecter
1. Entrer **Email** et **Mot de passe**
2. Cliquer **"Se connecter"**
3.  Token JWT sauvegardé → Accès à la home

#### Se déconnecter
1. Cliquer sur bouton **"Déconnexion"** (top-right)
2.  Session effacée, redirection login

---

### 2. Gestion des Tableaux (Boards)

#### Créer un Board
1. Depuis la **Home**, cliquer bouton **"+ Nouveau tableau"**
2. Remplir le **titre** du board
3. Cliquer **"Créer"**
4.  Board apparaît dans la liste

#### Ouvrir un Board
1. Cliquer sur la **carte** du board dans la liste
2.  Redirection vers la vue détaillée du board

#### Supprimer un Board
1. Naviguer vers le board (ou depuis la list)
2. Cliquer icône **Corbeille** sur la carte
3. Confirmer si prompt
4.  Board supprimé avec toutes ses lists et cartes

---

### 3. Gestion des Colonnes (Lists)

#### Ajouter une Colonne
1. Depuis la vue Board, cliquer **"+ Ajouter une liste"**
2. Entrer le **titre** de la colonne (ex: "To Do", "In Progress", "Done")
3. Cliquer **"Ajouter"**
4. Colonne apparaît à droite

#### Renommer une Colonne
1. Cliquer icône **Crayon** ou **[...]** sur le titre de la colonne
2. Modifier le titre
3. Cliquer **"Sauvegarder"** ou Entrée
4.  Titre mis à jour

#### Supprimer une Colonne
1. Cliquer icône **Corbeille** sur la colonne
2. Confirmer
3.  Colonne et toutes ses cartes supprimées

---

### 4. Gestion des Cartes (Cards)

#### Créer une Carte
1. Cliquer **"+ Ajouter une carte"** au bas d'une colonne
2. Entrer le **titre** de la carte
3. Cliquer **"Créer"**
4.  Carte ajoutée à la colonne

#### Éditer une Carte
1. Cliquer sur la **carte**
2. Modal d'édition s'ouvre avec :
   - **Titre** (modifiable)
   - **Description** (texte long)
   - **Date d'échéance** (sélecteur date)
   - **Labels** (cases à cocher)
3. Apporter les changements
4. Cliquer **"Sauvegarder"**
5.  Carte mise à jour

#### Ajouter une Description
1. Éditer la carte
2. Remplir le champ **"Description"**
3. Sauvegarder
4.  Description affichée dans la modale

#### Ajouter une Date d'Échéance
1. Éditer la carte
2. Cliquer sur le champ **"Date d'échéance"**
3. Sélectionner une date dans le calendrier
4. Sauvegarder
5.  Icône 📅 visible sur la carte

#### Ajouter des Labels
1. Éditer la carte
2. Cocher les **labels** existants ou en créer de nouveaux
3. Sauvegarder
4.  Badges colorés apparaissent sur la carte

#### Supprimer une Carte
1. Éditer la carte
2. Cliquer icône **Corbeille**
3. Confirmer
4.  Carte supprimée

---

### 5. Drag & Drop (Réorganisation)

#### Déplacer une Carte vers une autre Colonne
1. Cliquer et **maintenir** une carte
2. **Glisser** vers la colonne cible
3. **Relâcher** dans la colonne
4.  Carte déplacée, position sauvegardée en BD

#### Réorganiser les Cartes dans une Colonne
1. Cliquer et **maintenir** une carte
2. **Glisser** vers une autre position (haut/bas)
3. **Relâcher**
4.  Ordre sauvegardé en BD

#### Comportement en Cas d'Erreur
- Si l'API échoue (serveur down, erreur réseau) :
  -  Notification toast "Erreur lors du déplacement"
  - Carte **revient à sa position initiale**
  - Réessayer après stabilisation du serveur

---

### 6. Thème Dark Mode

#### Basculer vers Dark Mode
1. Cliquer icône **Lune** (Moon) top-right
2.  Interface passe en thème sombre
3. Préférence **sauvegardée** dans localStorage

#### Basculer vers Light Mode
1. Cliquer icône **Soleil** (Sun)
2. Interface revient en clair
3. Préférence mémorisée

---

##  Troubleshooting

### Le frontend ne se connecte pas à l'API
- Vérifier que Strapi tourne sur http://localhost:1337
- Vérifier la variable `VITE_API_URL` dans `.env`
- Rechargez la page (Ctrl+F5)

### Erreur "401 Unauthorized"
- Token expiré → Re-login
- Vérifier JWT_SECRET identique en backend/frontend

### Les cartes ne se sauvegardent pas
-  Vérifier les logs Strapi : http://localhost:1337

### Dark mode ne persiste pas
-  localStorage doit être activé (vérifier settings du navigateur)

---

##  Structure du Projet

### Backend
```
suptaskflow-backend/
├── src/
│   ├── api/
│   │   ├── board/
│   │   ├── list/
│   │   ├── card/
│   │   └── label/
│   ├── extensions/
│   │   └── users-permissions/
│   └── config/
├── .env
└── package.json
```

### Frontend
```
suptaskflow-frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Board/
│   │   └── Common/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── api.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── BoardView.jsx
│   └── App.jsx
├── .env
└── package.json
```

---

**Dernière mise à jour** : 25 février 2026