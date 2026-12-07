# ANALYSE DU CODE — Espace de travail E:\BKP_node\BKP_node

Date d'analyse : 07 décembre 2026

---

## 1. Vue d'ensemble

Ce projet est un **workspace Node.js partagé** contenant :
- 15 applications web Express (dossiers `nodeapp_*`), chacune connectée à sa propre base de données MariaDB
- 1 portail Angular (`angular-hub`) servant de point d'entrée central
- 11 dossiers de scripts de scraping/web-crawling (`Crawling/Example1` à `Example11`)
- 1 serveur MariaDB 10.11 portable (`tools/mariadb`)
- 1 guide d'exécution (`GUIDE_EXECUTION_ET_BDD.md`)

Toutes les applications `nodeapp_*` partagent **exactement la même architecture MVC Express**. Elles diffèrent seulement par :
- La base de données utilisée (`db_cpp`, `db_css`, etc.)
- Le port d'écoute par défaut (3000, 3001, 3002, 3003, 3006, 3010, 3014, 3015)
- Quelques variantes mineures (routes MongoDB activées dans `nodeapp_shell_bkp_1`, route `/search` au lieu de `/crud` dans `nodeapp_sql`)

---

## 2. Arborescence globale

```
E:\BKP_node\BKP_node/
├── angular-hub/                 # Portail Angular (port 4200)
├── nodeapp_cpp/                 # App Express + base db_cpp        (port 3000)
├── nodeapp_css/                 # App Express + base db_css        (port 3000)
├── nodeapp_html/                # App Express + base db_html       (port 3000)
├── nodeapp_java/                # App Express + base db_java       (port 3000)
├── nodeapp_python/              # App Express + base db_python     (port 3000)
├── nodeapp_shell/               # App Express + base db_shell      (port 3006)
├── nodeapp_nodejs/              # App Express + base db_node       (port 3010)
├── nodeapp_js/                  # App Express + base db_javascript (port 3002)
├── nodeapp_php/                 # App Express + base db_php        (port 3003)
├── nodeapp_sql/                 # App Express + base db_sql        (port 3001)
├── nodeapp_test/                # App Express + base db_javascript (port 3014)
├── nodeapp_tryit/               # App Express + base db_tryit      (port 3015)
├── nodeapp_shell_bkp_1/         # App Express + MongoDB activé
├── nodeapp_test_bkp_1/          # App Express + base db_shell
├── nodeapp_test_bkp_2/          # App Express + base db_test
├── Crawling/                    # 11 exemples de scraping (axios + cheerio)
├── the_database_backup/         # Dumps SQL d'origine
├── Bash_Files/                  # Sauvegarde shell Ubuntu
├── UBUNTU_NODE/                 # Binaires Node.js Linux (non exécutables sous Windows)
├── package.json                 # Dépendances mutualisées (à la racine du workspace)
└── GUIDE_EXECUTION_ET_BDD.md    # Guide d'exécution complet
```

---

## 3. Structure interne de chaque application nodeapp_*

Chaque dossier `nodeapp_XXX/` contient exactement les mêmes éléments :

```
nodeapp_XXX/
├── bin/www              # Point d'entrée (serveur HTTP)
├── app.js               # Configuration Express (middlewares, routes)
├── database.js          # Pool de connexions MySQL
├── database_mongodb.js  # Connexion MongoDB (optionnelle, généralement commentée)
├── gruntfile.js         # Tâches Grunt
├── package.json         # Dépendances de l'app
├── controllers/         # Logique métier
├── models/              # Accès base de données
├── routes/              # Définition des routes Express
├── views/               # Templates EJS
├── public/              # Fichiers statiques (CSS, JS, images)
├── data_files/          # Fichiers .js générés par les recherches
├── export/              # Copie de sauvegarde de l'app
├── work_on_files/       # Fichiers de travail (PHP, etc.)
├── middlewares/         # Middleware d'upload d'image (multer)
└── favicon.ico
```

---

## 4. Brique par brique — Analyse détaillée

### Brique 1 : Point d'entrée — `bin/www`

Fichier qui lance le serveur. Il importe `app.js`, crée un serveur HTTP avec `http.createServer(app)` et écoute sur un port configuré via variable d'environnement `PORT` (défaut 3000).

**Extrait (`nodeapp_cpp/bin/www`) :**
```js
var app = require('../app');
var debug = require('debug')('nodeapp:server');
var http = require('http');

var port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

var server = http.createServer(app);
server.listen(port);
server.on('error', onError);
server.on('listening', onListening);
```

**Variante `nodeapp_sql`** : le bin/www est plus simple — le port est configuré directement dans `app.js` via un bloc `if (require.main === module)` sur le port 8080 par défaut (mais le guide indique le port 3001).

---

### Brique 2 : Configuration Express — `app.js`

C'est le cœur de chaque application. Toujours le même schéma :

1. **Middleware CORS** — autorise l'iframe du Angular Hub et les requêtes depuis `localhost`/`127.0.0.1`, retire l'en-tête `X-Frame-Options`, gère les préflights `OPTIONS` (réponse 204).

2. **Middleware préttier conditionnel** — si l'URL contient `?beautify=yes`, charge `express-prettier` pour formater le HTML à la volée.

3. **View engine** : `ejs`, vues dans le dossier `views/`.

4. **Middlewares standards** :
   - `morgan('dev')` — logging des requêtes HTTP
   - `express.json()` et `express.urlencoded({ extended: false })` — parsing du corps des requêtes
   - `cookie-parser()` — gestion des cookies
   - `express-session({ secret: '123456cat', cookie: { maxAge: 60000 } })` — sessions utilisateur (cookie de 60 secondes)

5. **Fichiers statiques** servis depuis `public/`.

6. **Montage des routes** :
   ```js
   app.use('/crud', createRouter);     // CRUD
   app.use('/crud', readRouter);
   app.use('/crud', updateRouter);
   app.use('/crud', deleteRouter);
   app.use('/crud', searchRouter);
   app.use('/', indexRouter);
   app.use('/', imageRouter);
   app.use('/users', usersRouter);
   app.use('/links', linksRouter);
   app.use('/file', fileRouter);
   app.use('/crudy', crudRouter);
   app.use('/keywords', keywordsRouter);
   app.use('/', registrationRouter);   // Authentification
   app.use('/', loginRouter);
   app.use('/', dashboardRouter);
   app.use('/', logoutRouter);
   app.use('/', emailRouter);
   ```

7. **Gestionnaire d'erreurs 404 et 500** en fin de chaîne.

---

### Brique 3 : Base de données — `database.js`

Chaque app crée un **pool de connexions MySQL** avec le package `mysql` :

```js
var mysql = require('mysql');

var pool = mysql.createPool({
    connectionLimit: 10,
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '123',
    port: Number(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME || 'db_cpp'  // ← change selon l'app
});
pool.getConnection(function(err, conn) {
    if (err) { console.error('Database connection error:', err.message); return; }
    if (conn) conn.release();
    console.log('Database (db_cpp) is connected successfully !');
});
module.exports = pool;
```

**Les 15 bases de données** (liste du guide `GUIDE_EXECUTION_ET_BDD.md`) :

| App | Base | Table principale | Lignes approx. | Tables partagées |
|-----|------|-----------------|----------------|------------------|
| cpp | `db_cpp` | `general_cpp` | 4 327 | crud, general_keywords, images, registration, search |
| css | `db_css` | `general_css` | 4 828 | idem |
| html | `db_html` | `general_html` | 4 248 | idem |
| java | `db_java` | `general_java` | 4 275 | idem |
| javascript | `db_javascript` | `general_javascript` | 4 781 | idem |
| php | `db_php` | `general_php` | 5 329 | idem |
| python | `db_python` | `general_python` | 4 738 | idem |
| shell | `db_shell` | `general_shell` | 5 131 | idem |
| sql | `db_sql` | `general_sql` | 4 748 | idem |
| node | `db_node` | `general_node` | 1 004 | idem |
| tryit | `db_tryit` | `general_tryit` | 1 589 | idem |
| test | `db_test` | `general_test` | 327 | crud, general_gw, general_keywords, general_users, images, registration, search |
| express | `db_express` | `general_express` | 277 | idem |
| jquery | `db_jquery` | `general_jquery` | 1 095 | idem |
| react | `db_react` | `general_react` | 2 096 | idem |

Connexion MariaDB : `127.0.0.1:3306`, user `root`, mot de passe `123`.

---

### Brique 4 : Routes — `routes/`

Chaque route est un `express.Router()`. Voici les routes communes et leur rôle :

| Fichier | Préfixe | Rôle |
|---------|---------|------|
| `index.js` | `/` | Page d'accueil + exemple AJAX |
| `crud-route.js` | `/crud` | CRUD complet (form, create, fetch, edit, update, delete) |
| `search-route.js` | `/crud` | Recherche de snippets (`/search`, `/search_term_key`, `/data_files/:name`) |
| `read-route.js` | `/crud` | Lecture / affichage des données (`/read`) |
| `create-route.js` | `/crud` | Formulaire de création (`/form`, `/create`) |
| `update-route.js` | `/crud` | Modification (`/edit/:id`, `/update/:id`) |
| `delete-route.js` | `/crud` | Suppression (`/delete/:id`) |
| `registration-route.js` | `/` | Inscription (`/register` GET/POST) |
| `login-route.js` | `/` | Connexion (`/login` GET/POST) |
| `dashboard-route.js` | `/` | Tableau de bord protégé par session |
| `logout-route.js` | `/` | Déconnexion |
| `file-route.js` | `/file` | Gestion fichiers (`/files`, `/store`, `/checkData`) |
| `image-route.js` | `/` | Upload/affichage d'images (`/store-image`, `/display-image`) |
| `email-route.js` | `/` | Envoi d'email (`/send-mail`, `/send-email`) via nodemailer |
| `links-route.js` | `/links` | Liste et recherche de liens (`/links-list`, `/link-search`, `/search`) |
| `keywords.js` | `/keywords` | Gestion des mots-clés |
| `users.js` | `/users` | Liste des utilisateurs (`/user-list`) |

**Exemple de route (`crud-route.js`) :**
```js
var express = require('express');
var crudController = require('../controllers/crud-controller');
var router = express.Router();
router.get('/form', crudController.crudForm);
router.post('/create', crudController.createCrud);
router.get('/fetch', crudController.fetchCrud);
router.get('/edit/:id', crudController.editCrud);
router.post('/edit/:id', crudController.UpdateCrud);
router.get('/delete/:id', crudController.deleteCrud;
module.exports = router;
```

**Note sur `nodeapp_sql`** : la route de recherche est montée sous `/search` au lieu de `/crud`, et l'URL principale est `http://localhost:3001/search/search`.

---

### Brique 5 : Contrôleurs — `controllers/`

Les contrôleurs font le pont entre les routes et les modèles. Ils appellent les méthodes des modèles et rendent les vues EJS.

**`search-controller.js`** (le plus complet) :
- `display_search_Data` : rend la vue de recherche `crud_search`
- `send_to_file` : envoie un fichier depuis `data_files/`
- `search_term_Data` : reçoit le terme de recherche, appelle le modèle, puis pour chaque résultat :
  - Beautifie la description avec la lib `beautify`
  - Génère un fichier `.js` nommé par l'id dans `data_files/` et `public/data_files/`
  - Rend l'une des 4 vues selon le mode d'affichage choisi : `titles`, `titles_descriptions`, `titles_links`, ou `all` (table complète)

**`read-controller.js`** :
- `readData` : lit toutes les données (LIMIT 200), génère un fichier `.js` par enregistrement, rend `crud-table`

**`create-controller.js`** :
- `createData` : insère un nouveau snippet (email, title, description, link) puis redirige

**`update-controller.js`** :
- `editData` : récupère un enregistrement par id, beautifie sa description, rend le formulaire pré-rempli
- `updateData` : met à jour l'enregistrement puis redirige vers `/crud/read`

**`delete-controller.js`** :
- `deleteData` : supprime par id puis redirige vers `/crud/read`

---

### Brique 6 : Modèles — `models/`

Les modèles contiennent les requêtes SQL. Ils importent le pool `database.js`.

**`search-model.js`** — Recherche complexe avec calcul de pertinence (`best_match`) :
```js
var db = require('../database');
var mysql = require('mysql');

module.exports = {
    search_term_Data: function(inputData, callback) {
        // Construit une requête qui somme les LIKE sur title et description
        // ex: SELECT ..., (LOWER(title) LIKE '%mot1%' + LOWER(description) LIKE '%mot1%' + ...) AS best_match
        // FROM general_cpp HAVING best_match >= 1 ORDER BY best_match DESC LIMIT N
        db.query(txt_sql, function(err, data, fields) {
            return callback(data);
        });
    }
}
```

**`read-model.js`** :
```js
var sql = 'SELECT * FROM db_cpp.general_cpp LIMIT 200';
db.query(sql, function(err, data, fields) {
    return callback(data);
});
```

**`create-model.js`** :
```js
var sql = 'INSERT INTO db_cpp.general_cpp SET ?';
db.query(sql, inputData, function(err, data) {
    return callback(data);
});
```

**`update-model.js`** :
```js
var sql = `SELECT * FROM db_cpp.general_cpp WHERE id = ?`;
// puis
var sql = `UPDATE db_cpp.general_cpp SET ? WHERE id= ?`;
```

**`delete-model.js`** :
```js
var sql = 'DELETE FROM db_cpp.general_cpp WHERE id = ?';
```

Le modèle `crud-model.js` est intéressant : c'est un **stub** qui ne fait pas de vraie requête SQL — il retourne simplement des chaînes de texte ("Form data was inserted", etc.). Cela suggère qu'il a été créé comme squelette ou exemple.

---

### Brique 7 : Vues — `views/`

Templates **EJS** (Embedded JavaScript). Les vues principales :

| Fichier | Rôle |
|---------|------|
| `index.ejs` | Page d'accueil |
| `crud_search.ejs` | Formulaire de recherche (mot-clé, terme, nombre de rendus, mode d'affichage) |
| `crud-table.ejs` | Table de résultats avec filtres par colonne (DataTables), boutons Delete/Edit, liens de téléchargement des fichiers générés |
| `crud-form.ejs` | Formulaire d'ajout/modification de snippet |
| `crud-operation.ejs` | Page d'opération CRUD |
| `login-form.ejs` | Formulaire de connexion |
| `registration-form.ejs` | Formulaire d'inscription |
| `dashboard.ejs` | Tableau de bord utilisateur |
| `error.ejs` | Page d'erreur |
| `files_list.ejs` | Liste des fichiers |
| `links-list.ejs` / `link_search.ejs` | Listes de liens |
| `user-list.ejs` / `user-form.ejs` | Gestion utilisateurs |
| `display-image.ejs` / `upload-form.ejs` | Upload/affichage d'images |
| `email-form.ejs` | Formulaire d'envoi d'email |
| `ajax.ejs` | Exemple AJAX |

Les vues utilisent **jQuery, jQuery UI, DataTables, Bootstrap** pour l'interface. La table `crud-table.ejs` inclut des filtres en temps réel par colonne (regex, smart search).

---

### Brique 8 : Front-end — `public/`

```
public/
├── stylesheets/
│   ├── style.css
│   ├── agate.min.css
│   └── css/ (bootstrap.css, dataTables.bootstrap5.min.css, bootstrap.min.css, main.css)
├── javascripts/
│   └── js/
│       ├── jquery.js, jquery.min.js, jquery-latest.min.js
│       ├── jquery-ui-1.12.1/ (complet)
│       ├── DataTables/ (datatables.min.js, css, plugins)
│       ├── ajax-script.js, autocomplete.js, crud_search.js, crud_table.js
│       ├── main.js, update-ajax.js, test_script.js
│       ├── prettier_standalone.js, prettier_plugin_standalone.js
│       ├── highlight.min.js, jquery.mark.min.js, typeahead.min.js, tidy.js
│       └── extended_jquery_highlight.js
├── images/
├── ajax_with_nodejs_express.js
├── crud_arbre.txt
├── favicon.ico
├── magic.js
└── prettier_demo.js
```

---

### Brique 9 : Données générées — `data_files/`

Ce dossier contient **des milliers de fichiers `.js`** (nommés par l'id de l'enregistrement, ex: `1.js`, `42.js`, `2560.js`). Chaque fichier est généré lors d'une recherche et contient :
1. L'id
2. La date d'enregistrement (`reg_date`)
3. Le titre
4. La description (beautifiée avec la lib `beautify`, format `js`)
5. Le lien

Ces fichiers sont créés à la fois dans `data_files/` (à la racine de l'app) et dans `public/data_files/` (accessibles via HTTP pour téléchargement).

---

### Brique 10 : Middleware d'upload — `middlewares/image-middleware.js`

Utilise `multer` avec `diskStorage` pour stocker les images uploadées dans `public/images/`. N'accepte que les extensions `.jpg`, `.jpeg`, `.png`, `.gif`.

---

### Brique 11 : Scripts de crawling — `Crawling/`

11 dossiers (`Example1` à `Example11`), chacun contenant des scripts Node.js autonomes (`node exN.js`). Ils utilisent principalement **`axios` + `cheerio`** (et parfois le package `crawler`) pour scraper des sites externes.

**Pattern type (`ex3.js`, `ex4.js`) :**
1. `fetchData(url)` — fait une requête HTTP avec axios, vérifie le status 200
2. `cheerio.load(html)` — parse le HTML
3. Sélecteurs CSS pour extraire des données (ex: `$('textarea#textareaCode')`, `$('a')`)
4. Écriture des résultats dans des fichiers `.txt` dans des dossiers `*_q_r/` (question/result)
5. Gestion d'erreurs avec `try/catch` et fichier `__LOG__ERR__.txt`

**Exemples de cibles de scraping :**
- `w3schools.com` — Java, PHP, SQL, CSS, JavaScript, React, jQuery, Bootstrap
- `codegrepper.com` — snippets de code
- `iban.com` — taux de change (avec `worker_threads` et `firebase-admin` dans `Example1/main.js` + `dbworker.js`)

**Note importante** : `Example1/main.js` + `dbworker.js` nécessitent `firebase-admin` et de vraies clés Firebase pour écrire dans Firestore (les clés sont masquées par des `X`).

---

### Brique 12 : Hub Angular — `angular-hub/`

Application Angular standard (CLI) sur le port 4200. Elle sert de **portail central** qui peut iframe les applications Express. Le script `start-hub.ps1` vérifie que MariaDB est running puis lance `npm start -- --open`.

---

## 5. Différences entre les applications

Bien que le pattern soit identique, il y a des variantes :

| Spécificité | nodeapp_sql | nodeapp_shell_bkp_1 | nodeapp_test | Autres |
|-------------|-------------|---------------------|--------------|--------|
| Base de données | `db_sql` | `db_shell` + MongoDB | `db_javascript` | chacune sa base `db_*` |
| Port par défaut | 3001 | 3000 | 3014 | 3000 / 3002 / 3003 / 3006 / 3010 / 3015 |
| Route de recherche | `/search` | `/crud` | `/search` | `/crud` |
| Dépendance spéciale | `sql-formatter` | `firebase-admin` (optionnel) | `config.js` en plus | — |
| bin/www | simple (pas de normalizePort) | standard | standard | standard |
| Routes MongoDB | commentées | **activées** | commentées | commentées |
| Dossier `base/` | non | non | oui | non |

---

## 6. Flux d'exécution complet

1. **Prérequis** : Démarrer MariaDB (`start-mariadb.ps1`) sur `127.0.0.1:3306`, user `root` / mdp `123`.

2. **Lancer une app** : `cd nodeapp_XXX && npm start` (ou `npm run live` avec nodemon). L'app écoute sur son port.

3. **Utilisateur navigue** vers `http://localhost:3000/crud/search` → la route `search-route.js` rend `crud_search.ejs`.

4. **Utilisateur soumet une recherche** → `POST /crud/search_term_key` → `search-controller.search_term_Data` → `search-model.search_term_Data` exécute une requête SQL avec calcul de `best_match` sur `general_cpp`.

5. **Résultats** : pour chaque enregistrement pertinent, un fichier `.js` est généré dans `data_files/` et `public/data_files/`. La vue correspondante est rendue (`crud-table`, `crud-titles`, etc.).

6. **CRUD complet** : `/crud/form` (création), `/crud/read` (lecture), `/crud/edit/:id` + `/crud/update/:id` (modification), `/crud/delete/:id` (suppression).

7. **Authentification** : `/register`, `/login` (stockage en session), `/dashboard` (protégé), `/logout`.

---

## 7. Résumé de la construction "brique par brique"

| # | Brique | Fichier/Dossier | Technologie | Rôle |
|---|--------|-----------------|-------------|------|
| 1 | Point d'entrée | `bin/www` | Node.js `http` | Lance le serveur HTTP |
| 2 | Configuration | `app.js` | Express 4.16 | Middlewares, routes, view engine EJS, sessions |
| 3 | Base de données | `database.js` | MySQL (`mysql` npm) | Pool de connexions MariaDB |
| 4 | Routes | `routes/*.js` | Express Router | Définition des endpoints HTTP |
| 5 | Contrôleurs | `controllers/*.js` | JavaScript | Logique métier, appel aux modèles, rendu des vues |
| 6 | Modèles | `models/*.js` | MySQL + `mysql.escape()` | Requêtes SQL (SELECT, INSERT, UPDATE, DELETE) |
| 7 | Vues | `views/*.ejs` | EJS + Bootstrap + jQuery + DataTables | Interface utilisateur |
| 8 | Front-end | `public/` | JS/CSS statiques | jQuery, jQuery UI, DataTables, scripts custom |
| 9 | Données générées | `data_files/` | Fichiers `.js` | Résultats de recherche exportés par id |
| 10 | Upload images | `middlewares/image-middleware.js` | Multer | Stockage d'images dans `public/images/` |
| 11 | Crawling | `Crawling/Example*/` | axios + cheerio | Scraping de sites web externes |
| 12 | Hub | `angular-hub/` | Angular | Portail central (port 4200) |
| 13 | Serveur SQL | `tools/mariadb/` | MariaDB 10.11.10 | Serveur SQL portable (Windows) |

---

## 8. Conclusion

Ce projet est essentiellement une **plateforme de gestion de snippets de code** dupliquée 15 fois (une par langage/technologie : C++, CSS, HTML, Java, JavaScript, PHP, Python, Shell, SQL, Node.js, Tryit, Test, Express, jQuery, React). Chaque instance est connectée à sa propre base de données MariaDB, avec un portail Angular central et des outils de scraping pour alimenter les bases. C'est un espace de travail d'apprentissage/démonstration qui met en œuvre :
- Le pattern MVC avec Express
- Le templating EJS
- La gestion de sessions
- L'authentification (inscription/connexion)
- Le CRUD complet sur MySQL
- L'upload de fichiers (multer)
- L'envoi d'email (nodemailer)
- Le scraping web (axios + cheerio)
