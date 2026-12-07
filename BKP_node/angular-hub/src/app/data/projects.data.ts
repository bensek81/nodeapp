import { AdminRouteItem, NodeAppProject, OrphanViewDoc, RouteCategory } from '../models/hub.models';

export const NODE_APP_PROJECTS: NodeAppProject[] = [
  {
    id: 'nodeapp_cpp',
    name: 'nodeapp_cpp',
    db: 'db_cpp',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_css',
    name: 'nodeapp_css',
    db: 'db_css',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_html',
    name: 'nodeapp_html',
    db: 'db_html',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_java',
    name: 'nodeapp_java',
    db: 'db_java',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_python',
    name: 'nodeapp_python',
    db: 'db_python',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_shell_bkp_1',
    name: 'nodeapp_shell_bkp_1',
    db: 'db_shell',
    defaultPort: 3000,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: false,
    hasCheckData: false,
    hasMongoEnabled: true,
    note: 'Routeur /file désactivé ; routeurs MongoDB actifs dans app.js.'
  },
  {
    id: 'nodeapp_sql',
    name: 'nodeapp_sql',
    db: 'db_sql',
    defaultPort: 3001,
    searchPath: '/search/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false,
    note: 'Moteur de recherche monté sur /search/search.'
  },
  {
    id: 'nodeapp_js',
    name: 'nodeapp_js',
    db: 'db_javascript',
    defaultPort: 3002,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_php',
    name: 'nodeapp_php',
    db: 'db_php',
    defaultPort: 3003,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_shell',
    name: 'nodeapp_shell',
    db: 'db_shell',
    defaultPort: 3006,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: false,
    hasMongoEnabled: false,
    note: 'Ne expose pas /file/checkData dans routes/file-route.js.'
  },
  {
    id: 'nodeapp_nodejs',
    name: 'nodeapp_nodejs',
    db: 'db_node',
    defaultPort: 3010,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  },
  {
    id: 'nodeapp_test',
    name: 'nodeapp_test',
    db: 'db_javascript',
    defaultPort: 3014,
    searchPath: '/search',
    readPath: '/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false,
    note: 'Recherche sur /search, lecture sur /read (redirige vers /login si déconnecté).'
  },
  {
    id: 'nodeapp_test_bkp_1',
    name: 'nodeapp_test_bkp_1',
    db: 'db_shell',
    defaultPort: 3014,
    searchPath: '/search',
    readPath: '/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false,
    note: 'Recherche sur /search, lecture sur /read (redirige vers /login si déconnecté).'
  },
  {
    id: 'nodeapp_test_bkp_2',
    name: 'nodeapp_test_bkp_2',
    db: 'db_test',
    defaultPort: 3014,
    searchPath: '/search',
    readPath: '/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false,
    note: 'Recherche sur /search, lecture sur /read (redirige vers /login si déconnecté).'
  },
  {
    id: 'nodeapp_tryit',
    name: 'nodeapp_tryit',
    db: 'db_tryit',
    defaultPort: 3015,
    searchPath: '/crud/search',
    readPath: '/crud/read',
    hasFileRouter: true,
    hasCheckData: true,
    hasMongoEnabled: false
  }
];

export const PUBLIC_ROUTE_CATEGORIES: RouteCategory[] = [
  {
    id: 'A',
    letter: 'A',
    title: 'Accueil & Moteur de recherche',
    subtitle: 'Point d’entrée et recherche plein texte avec sélecteur de rendu',
    accent: '#4f46e5',
    items: [
      {
        id: 'home',
        title: 'Accueil Express',
        pathTemplate: '/',
        viewFile: 'index.ejs',
        description: 'Page racine par défaut du serveur Express (Welcome to Express).'
      },
      {
        id: 'main-search',
        title: 'Moteur de recherche principal',
        pathTemplate: '/crud/search',
        dynamicKind: 'search',
        viewFile: 'crud_search.ejs',
        badge: 'Adaptatif',
        description:
          'Formulaire principal (POST vers search_term_key). Adapte automatiquement l’URL selon le projet (/crud/search, /search/search ou /search).',
        searchModes: ['titles', 'titles_descriptions', 'titles_links', 'all']
      }
    ]
  },
  {
    id: 'B',
    letter: 'B',
    title: 'Consultation & CRUD Principal',
    subtitle: 'Lecture, création et édition des extraits dans MariaDB',
    accent: '#0284c7',
    items: [
      {
        id: 'crud-read',
        title: 'Tableau complet des extraits',
        pathTemplate: '/crud/read',
        dynamicKind: 'read',
        viewFile: 'crud-table.ejs',
        badge: 'LIMIT 200',
        description: 'Affiche les 200 premières entrées avec recherche DataTables et liens Edit / Delete.'
      },
      {
        id: 'crud-form',
        title: 'Formulaire d’ajout',
        pathTemplate: '/crud/form',
        viewFile: 'crud-form.ejs',
        description: 'Création d’un nouvel enregistrement (email, titre, description, lien).'
      },
      {
        id: 'crud-edit',
        title: 'Modification rapide par ID',
        pathTemplate: '/crud/edit/:id',
        dynamicKind: 'crud-edit',
        viewFile: 'crud-form.ejs',
        description: 'Charge l’enregistrement correspondant à l’ID saisi pour le modifier puis redirige vers /crud/read.'
      }
    ]
  },
  {
    id: 'C',
    letter: 'C',
    title: 'Liens & Extraits',
    subtitle: 'Navigation, détail formaté et API JSON d’autocomplétion',
    accent: '#0d9488',
    items: [
      {
        id: 'links-list',
        title: 'Liste des extraits',
        pathTemplate: '/links/links-list',
        viewFile: 'links-list.ejs',
        badge: 'LIMIT 200',
        description: 'Tableau des 200 premiers extraits avec recherche AJAX et lien Show.'
      },
      {
        id: 'links-show',
        title: 'Détail d’un extrait par ID',
        pathTemplate: '/links/show/:id',
        dynamicKind: 'link-show',
        viewFile: 'link-form.ejs',
        description: 'Affiche un extrait unique nettoyé/formaté par ID (renvoie 404 si l’ID est absent).'
      },
      {
        id: 'links-search-ui',
        title: 'Recherche de liens (UI)',
        pathTemplate: '/links/link-search',
        viewFile: 'link_search.ejs',
        description: 'Interface dédiée à la recherche dynamique d’extraits.'
      },
      {
        id: 'links-search-json',
        title: 'Testeur API JSON (/links/search)',
        pathTemplate: '/links/search?key=cout',
        dynamicKind: 'links-api',
        viewFile: 'JSON brut',
        badge: 'API JSON',
        description: 'Interroge directement la route JSON d’autocomplétion sur SELECT title LIKE.'
      }
    ]
  },
  {
    id: 'D',
    letter: 'D',
    title: 'Fichiers, Mots-clés & Démos',
    subtitle: 'Exploration disque/BDD, mots-clés et test AJAX jQuery',
    accent: '#7c3aed',
    items: [
      {
        id: 'file-files',
        title: 'Liste des fichiers locaux',
        pathTemplate: '/file/files',
        viewFile: 'files_list.ejs',
        description: 'Liste les titres des fichiers du dossier work_on_files du projet.'
      },
      {
        id: 'file-checkdata',
        title: 'Liste des fichiers en BDD',
        pathTemplate: '/file/checkData',
        viewFile: 'files_list.ejs',
        badge: 'LIMIT 500',
        description: 'Affiche jusqu’à 500 titres enregistrés dans la table principale MySQL.'
      },
      {
        id: 'keywords',
        title: 'Ajout de mots-clés',
        pathTemplate: '/keywords',
        viewFile: 'keywords.ejs',
        description: 'Formulaire d’insertion dans la table general_keywords.'
      },
      {
        id: 'ajax',
        title: 'Démo AJAX',
        pathTemplate: '/ajax',
        viewFile: 'ajax.ejs',
        description: 'Démonstration simple de soumission de citation via jQuery/AJAX.'
      }
    ]
  },
  {
    id: 'E',
    letter: 'E',
    title: 'Espace Compte & Session Express',
    subtitle: 'Inscription, authentification par session et tableau de bord',
    accent: '#ea580c',
    items: [
      {
        id: 'register',
        title: 'Inscription',
        pathTemplate: '/register',
        viewFile: 'registration-form.ejs',
        description: 'Crée un compte dans la table registration avec vérification d’unicité e-mail.'
      },
      {
        id: 'login',
        title: 'Connexion',
        pathTemplate: '/login',
        viewFile: 'login-form.ejs',
        description: 'Ouvre une session Express puis redirige vers /dashboard.'
      },
      {
        id: 'dashboard',
        title: 'Tableau de bord protégé',
        pathTemplate: '/dashboard',
        viewFile: 'dashboard.ejs',
        requiresAuth: true,
        badge: 'Session 60s',
        warningNote:
          'Session Express configurée avec maxAge: 60000 ms (60 secondes). Sans connexion préalable sur /login ou après 60 s d’inactivité, vous êtes redirigé vers /login.',
        description: 'Affiche l’adresse e-mail connectée et le lien de déconnexion.'
      },
      {
        id: 'logout',
        title: 'Déconnexion',
        pathTemplate: '/logout',
        viewFile: 'Redirection /login',
        description: 'Détruit la session Express active et redirige vers /login.'
      }
    ]
  },
  {
    id: 'F',
    letter: 'F',
    title: 'Médias & Outils',
    subtitle: 'Upload d’images, envoi d’e-mail SMTP et test d’erreur 404',
    accent: '#db2777',
    items: [
      {
        id: 'store-image',
        title: 'Envoi d’image (Multer)',
        pathTemplate: '/store-image',
        viewFile: 'upload-form.ejs',
        description: 'Formulaire multipart/form-data (champ image) enregistrant le fichier et son nom en BDD.'
      },
      {
        id: 'display-image',
        title: 'Galerie d’images',
        pathTemplate: '/display-image',
        viewFile: 'display-image.ejs',
        description: 'Affiche les images enregistrées dans la table images.'
      },
      {
        id: 'send-mail',
        title: 'Formulaire e-mail (Nodemailer)',
        pathTemplate: '/send-mail',
        viewFile: 'email-form.ejs',
        description: 'Formulaire d’envoi SMTP (nécessite SMTP_USER et SMTP_PASS valides pour l’envoi réel).'
      },
      {
        id: 'not-found-test',
        title: 'Test page 404',
        pathTemplate: '/nimporte-quoi',
        viewFile: 'error.ejs',
        badge: '404',
        description: 'Déclenche volontairement le gestionnaire d’erreur Express pour visualiser error.ejs.'
      }
    ]
  }
];

export const ADMIN_CRITICAL_ROUTES: AdminRouteItem[] = [
  {
    id: 'file-store',
    title: 'Réimportation massive en BDD',
    path: '/file/store',
    viewFile: 'Redirige /file/checkData',
    severity: 'critical',
    requireConfirm: true,
    description:
      'Lit l’ensemble des fichiers du répertoire local work_on_files et exécute un INSERT en masse dans la table principale MariaDB.',
    warningDetail:
      'Action destructive/duplicatrice : risque d’insérer plusieurs milliers de lignes en double dans la base de données active.'
  }
];

export const ADMIN_BROKEN_ROUTES: AdminRouteItem[] = [
  {
    id: 'users-list',
    title: 'Liste table search',
    path: '/users/user-list',
    viewFile: 'user-list.ejs',
    severity: 'warning',
    description: 'Affiche jusqu’à 200 lignes de la table search.',
    warningDetail:
      'Les boutons internes Edit (/users/edit/:id) et Delete (/users/delete/:id) sont inactifs : leurs routes n’existent pas dans routes/users.js (404).'
  },
  {
    id: 'crudy-form',
    title: 'Démo CRUD statique — Formulaire',
    path: '/crudy/form',
    viewFile: 'crud-operation.ejs',
    severity: 'warning',
    description: 'Vue de démonstration statique montrant les formulaires de test /crudy.'
  , warningDetail: 'Route de démonstration sans persistance MariaDB réelle.'
  },
  {
    id: 'crudy-edit',
    title: 'Démo CRUD statique — Édition ID 5',
    path: '/crudy/edit/5',
    viewFile: 'crud-operation.ejs',
    severity: 'warning',
    description: 'Charge crud-operation.ejs avec editId=5.',
    warningDetail: 'Donnée simulée en mémoire par crud-model.js.'
  },
  {
    id: 'crudy-fetch',
    title: 'Démo CRUD statique — Fetch brut',
    path: '/crudy/fetch',
    viewFile: 'HTML brut (<h1>...</h1>)',
    severity: 'warning',
    description: 'Renvoie uniquement une chaîne HTML brute <h1>...</h1> sans template EJS.',
    warningDetail: 'Pas de vue complète : retour texte/HTML minimal.'
  },
  {
    id: 'crudy-delete',
    title: 'Démo CRUD statique — Delete ID 5',
    path: '/crudy/delete/5',
    viewFile: 'HTML brut (<h1>...</h1>)',
    severity: 'warning',
    description: 'Renvoie uniquement une chaîne HTML brute <h1>...</h1> sans template EJS.',
    warningDetail: 'Démonstration brute sans suppression réelle en base.'
  }
];

export const ADMIN_ORPHAN_VIEWS: OrphanViewDoc[] = [
  {
    file: 'crud_mongo_form.ejs',
    group: 'MongoDB (désactivé dans app.js)',
    routers: 'crud_mongo_route.js (commenté)',
    reason: 'Routeur MongoDB commenté dans app.js ; requiert une instance MongoDB active.'
  },
  {
    file: 'crud_mongo_list.ejs',
    group: 'MongoDB (désactivé dans app.js)',
    routers: 'crud_mongo_route.js (commenté)',
    reason: 'Liste des documents MongoDB non montée dans app.js.'
  },
  {
    file: 'user-mongo-form.ejs',
    group: 'MongoDB (désactivé dans app.js)',
    routers: 'update-mongo-route.js (commenté)',
    reason: 'Formulaire de mise à jour MongoDB non monté dans app.js.'
  },
  {
    file: 'user-table.ejs',
    group: 'MongoDB (désactivé dans app.js)',
    routers: 'fetch-route.js (commenté)',
    reason: 'Tableau des utilisateurs MongoDB non monté dans app.js.'
  },
  {
    file: 'user-form.ejs',
    group: 'MongoDB (désactivé dans app.js)',
    routers: 'user-route.js (commenté)',
    reason: 'Formulaire d’insertion utilisateur MongoDB non monté dans app.js.'
  },
  {
    file: 'create-table.ejs',
    group: 'Vue orpheline',
    routers: 'Aucun routeur / aucun contrôleur',
    reason: 'Aucun res.render("create-table") dans tout le projet.'
  }
];
